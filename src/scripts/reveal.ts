const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (reduce || !('IntersectionObserver' in window)) {
  elements.forEach((el) => el.classList.add('is-revealed'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
  );

  elements.forEach((el, index) => {
    el.style.setProperty('--reveal-delay', `${Math.min(index % 6, 5) * 70}ms`);
    observer.observe(el);
  });
}
