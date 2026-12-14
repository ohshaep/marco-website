interface SvgAsset {
  viewBox: string;
  content: string;
}

const svgCache = new Map<string, Promise<SvgAsset>>();

export function getSvg(name: string) {
  const cachedSvg = svgCache.get(name);
  if (cachedSvg) {
    return cachedSvg;
  }

  const svgPromise = (async () => {
    const response = await fetch(`/svg/${name}.svg`);
    if (!response.ok) {
      throw new Error(`加载 SVG 失败: ${response.status} ${response.statusText}`);
    }

    const text = await response.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(text, 'image/svg+xml');
    const svg = doc.querySelector('svg');

    if (!svg) {
      throw new Error(`SVG 文件无效: /svg/${name}.svg`);
    }

    return {
      viewBox: svg.getAttribute('viewBox') || '',
      content: svg.innerHTML
    };
  })();

  svgCache.set(name, svgPromise);
  svgPromise.catch(() => {
    if (svgCache.get(name) === svgPromise) {
      svgCache.delete(name);
    }
  });

  return svgPromise;
}
