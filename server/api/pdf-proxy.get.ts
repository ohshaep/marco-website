import { createError, defineEventHandler, getQuery, getRequestHeader } from 'h3';

const allowedOrigin = 'https://oss.macrope.cc';
const maxRedirects = 3;

function isAllowedPdfUrl(url: URL) {
  return url.origin === allowedOrigin
    && !url.username
    && !url.password
    && !url.hash
    && url.pathname.toLowerCase().endsWith('.pdf');
}

export default defineEventHandler(async (event) => {
  const rawUrl = getQuery(event).url;
  if (typeof rawUrl !== 'string') {
    throw createError({ statusCode: 400, statusMessage: 'A PDF URL is required.' });
  }

  let url: URL;
  try {
    url = new URL(rawUrl);
  }
  catch {
    throw createError({ statusCode: 400, statusMessage: 'The PDF URL is invalid.' });
  }

  if (!isAllowedPdfUrl(url)) {
    throw createError({ statusCode: 400, statusMessage: 'The PDF URL is not allowed.' });
  }

  const range = getRequestHeader(event, 'range');
  if (range && (range.length > 128 || !/^bytes=\d*-\d*(?:,\d*-\d*)*$/.test(range))) {
    throw createError({ statusCode: 400, statusMessage: 'The Range header is invalid.' });
  }

  let upstream: Response | undefined;
  for (let redirectCount = 0; redirectCount <= maxRedirects; redirectCount++) {
    try {
      upstream = await fetch(url, {
        headers: range ? { Range: range } : undefined,
        redirect: 'manual'
      });
    }
    catch (error) {
      console.error('PDF proxy request failed:', error);
      throw createError({ statusCode: 502, statusMessage: 'Unable to retrieve the PDF.' });
    }

    if (upstream.status < 300 || upstream.status >= 400) {
      break;
    }

    const location = upstream.headers.get('location');
    await upstream.body?.cancel();
    if (!location || redirectCount === maxRedirects) {
      throw createError({ statusCode: 502, statusMessage: 'The PDF source returned an invalid redirect.' });
    }

    try {
      url = new URL(location, url);
    }
    catch {
      throw createError({ statusCode: 502, statusMessage: 'The PDF source returned an invalid redirect.' });
    }

    if (!isAllowedPdfUrl(url)) {
      throw createError({ statusCode: 502, statusMessage: 'The PDF source redirected to a disallowed URL.' });
    }
  }

  if (!upstream || (upstream.status !== 200 && upstream.status !== 206)) {
    await upstream?.body?.cancel();
    throw createError({ statusCode: 502, statusMessage: 'The PDF source returned an unsuccessful response.' });
  }

  const headers = new Headers();
  for (const name of ['accept-ranges', 'cache-control', 'content-length', 'content-range', 'etag', 'last-modified']) {
    const value = upstream.headers.get(name);
    if (value) {
      headers.set(name, value);
    }
  }
  headers.set('content-type', upstream.headers.get('content-type') || 'application/pdf');

  return new Response(upstream.body, {
    status: upstream.status,
    headers
  });
});
