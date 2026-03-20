function initScrollSpy() {
  // Only run on the data-sources page
  if (!window.location.pathname.startsWith('/data-sources')) return;

  const ACTIVE_CLASS = 'scroll-spy-active';

  // Remove any previously set scroll-spy highlights
  function clearActive() {
    document.querySelectorAll(`.${ACTIVE_CLASS}`).forEach((el) => {
      el.classList.remove(ACTIVE_CLASS);
    });
  }

  // Given a heading id, highlight the matching sidebar link
  function setActive(id) {
    clearActive();
    const link = document.querySelector(`.menu__link[href="/data-sources/#${id}"]`);
    if (link) {
      link.classList.add(ACTIVE_CLASS);
      // Also expand the parent category if it's collapsed
      const menuList = link.closest('.menu__list');
      if (menuList) {
        menuList.style.display = '';
      }
    }
  }

  // Collect all ### headings that have sidebar links
  const headings = Array.from(
    document.querySelectorAll('.markdown h3[id]')
  ).filter((h) =>
    document.querySelector(`.menu__link[href="/data-sources/#${h.id}"]`)
  );

  if (headings.length === 0) return;

  // Track which heading is most visible
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    },
    {
      // Trigger when a heading enters the top 20% of the viewport
      rootMargin: '0px 0px -80% 0px',
      threshold: 0,
    }
  );

  headings.forEach((h) => observer.observe(h));

  // Cleanup on navigation
  return () => {
    observer.disconnect();
    clearActive();
  };
}

export function onRouteDidUpdate({ location }) {
  if (location.pathname.startsWith('/data-sources')) {
    // Small delay to let the DOM settle after route change
    const cleanup = setTimeout(() => initScrollSpy(), 100);
    return () => clearTimeout(cleanup);
  }
}
