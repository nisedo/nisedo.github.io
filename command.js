(() => {
  const activeSection = document.querySelector('.content-section');
  if (!activeSection) return;

  const dock = document.querySelector('.site-dock');
  const main = document.querySelector('main');
  const pageContent = document.querySelector('.page-content');
  const scrollFade = document.querySelector('.scroll-fade');
  let activeTrigger;
  let activeTooltip;
  let dismissTimer;

  function hideTooltip() {
    clearTimeout(dismissTimer);
    if (activeTooltip) activeTooltip.hidden = true;
    activeTrigger = undefined;
    activeTooltip = undefined;
  }

  function showTooltip(trigger, tooltip) {
    hideTooltip();
    activeTrigger = trigger;
    activeTooltip = tooltip;
    tooltip.hidden = false;
    positionTooltip();
  }

  function positionTooltip() {
    const rect = activeTrigger.getBoundingClientRect();
    const gutter = 12;
    const gap = 8;
    const width = activeTooltip.offsetWidth;
    const height = activeTooltip.offsetHeight;
    const left = rect.left + (rect.width - width) / 2;
    const top = rect.top - gap - height;
    const bottomLimit = dock.getBoundingClientRect().top - gutter;
    activeTooltip.style.left = `${Math.max(gutter, Math.min(left, document.documentElement.clientWidth - width - gutter))}px`;
    activeTooltip.style.top = `${top >= gutter ? top : Math.max(gutter, Math.min(rect.bottom + gap, bottomLimit - height))}px`;
  }

  for (const [index, trigger] of [...main.querySelectorAll('[data-context]')].entries()) {
    const tooltip = document.createElement('div');
    tooltip.id = `context-tooltip-${index + 1}`;
    tooltip.className = 'tooltip context-tooltip';
    tooltip.setAttribute('role', 'tooltip');
    tooltip.textContent = trigger.dataset.context;
    tooltip.hidden = true;
    document.body.append(tooltip);
    trigger.setAttribute('aria-describedby', tooltip.id);
    if (!trigger.matches('a[href]')) trigger.tabIndex = 0;

    function scheduleDismiss() {
      if (activeTooltip !== tooltip) return;
      clearTimeout(dismissTimer);
      dismissTimer = setTimeout(() => {
        if (!trigger.matches(':hover, :focus-visible') && !tooltip.matches(':hover')) hideTooltip();
      }, 160);
    }

    trigger.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse' || (event.pointerType === 'pen' && !event.buttons)) {
        showTooltip(trigger, tooltip);
      }
    });
    trigger.addEventListener('pointerleave', scheduleDismiss);
    trigger.addEventListener('focus', () => {
      if (trigger.matches(':focus-visible')) showTooltip(trigger, tooltip);
    });
    trigger.addEventListener('blur', scheduleDismiss);
    tooltip.addEventListener('pointerenter', () => clearTimeout(dismissTimer));
    tooltip.addEventListener('pointerleave', scheduleDismiss);
  }

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') hideTooltip();
  });
  window.addEventListener('resize', hideTooltip);

  dock.querySelector('[aria-current="page"]').addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    hideTooltip();
    main.scrollTop = 0;
  });

  function updateScrollFade() {
    // Grow the fade with the first few pixels of scroll so the heading stays clear at rest.
    const fade = Math.min(1, Math.max(0, main.scrollTop / 40));
    main.style.setProperty('--top-fade', fade);
    if (main.scrollHeight - main.clientHeight - main.scrollTop <= 2) {
      scrollFade.hidden = true;
      return;
    }
    const scrollBottom = main.getBoundingClientRect().bottom;
    const visibleBottom = Math.min(scrollBottom, dock.getBoundingClientRect().top - 6);
    const textNodes = document.createTreeWalker(activeSection, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    let contentBottom = 0;
    while (textNodes.nextNode()) {
      if (!textNodes.currentNode.textContent.trim()) continue;
      range.selectNodeContents(textNodes.currentNode);
      for (const rect of range.getClientRects()) {
        if (rect.height) contentBottom = Math.max(contentBottom, rect.bottom);
      }
    }
    for (const element of activeSection.querySelectorAll('img, svg, video, canvas')) {
      const rect = element.getBoundingClientRect();
      if (rect.height) contentBottom = Math.max(contentBottom, rect.bottom);
    }
    scrollFade.hidden = contentBottom <= visibleBottom + 2;
    if (!scrollFade.hidden) {
      const rect = pageContent.getBoundingClientRect();
      const height = Math.min(52, main.clientHeight);
      scrollFade.style.left = `${rect.left}px`;
      scrollFade.style.width = `${rect.width}px`;
      scrollFade.style.top = `${visibleBottom - height}px`;
      scrollFade.style.height = `${height + scrollBottom - visibleBottom}px`;
    }
  }

  main.addEventListener('scroll', () => {
    if (activeTrigger?.matches(':focus-visible')) {
      const rect = activeTrigger.getBoundingClientRect();
      if (rect.bottom > main.getBoundingClientRect().top && rect.top < dock.getBoundingClientRect().top) {
        positionTooltip();
      } else {
        hideTooltip();
      }
    } else {
      hideTooltip();
    }
    updateScrollFade();
  }, { passive: true });
  const observer = new ResizeObserver(updateScrollFade);
  observer.observe(main);
  observer.observe(pageContent);
  observer.observe(dock);
  window.addEventListener('pageshow', updateScrollFade);
  updateScrollFade();
})();
