export function useDragScroll() {
  const initDrag = (el: HTMLElement) => {
    let down = false;
    let startX = 0;
    let scrollLeft = 0;

    el.addEventListener('mousedown', (e) => {
      down = true;

      startX = e.pageX - el.offsetLeft;

      scrollLeft = el.scrollLeft;

      el.style.cursor = 'grabbing';
    });

    el.addEventListener('mouseleave', () => {
      down = false;
      el.style.cursor = 'grab';
    });

    el.addEventListener('mouseup', () => {
      down = false;
      el.style.cursor = 'grab';
    });

    el.addEventListener('mousemove', (e) => {
      if (!down)
        return;

      e.preventDefault();

      const x = e.pageX - el.offsetLeft;

      el.scrollLeft = scrollLeft - (x - startX);
    });
  };

  return {
    initDrag
  };
}
