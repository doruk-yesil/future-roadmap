'use strict';
if (window.parent !== window) {
  document.documentElement.setAttribute("data-embedded-trip", "");
  const page = document.querySelector('.shell') ?? document.querySelector('main');
  if (page) {
    const report = () => window.parent.postMessage(
      { type: 'future-china-visit:size', height: Math.ceil(page.getBoundingClientRect().bottom + window.scrollY) },
      window.location.origin
    );
    new ResizeObserver(report).observe(page);
    report();
  }
}
