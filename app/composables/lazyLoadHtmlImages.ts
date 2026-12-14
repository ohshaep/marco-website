export function lazyLoadHtmlImages(html: string | null | undefined) {
  if (!html)
    return '';

  return html.replace(/<img\b[^>]*>/gi, (image) => {
    if (/\bloading\s*=/i.test(image))
      return image;

    return image.replace(/^<img\b/i, '<img loading="lazy" decoding="async"');
  });
}
