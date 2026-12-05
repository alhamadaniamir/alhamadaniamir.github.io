(() => {
  'use strict';

  const hero = document.querySelector('.home-hero');
  const layout = document.querySelector('.home-page .page-layout');
  if (!hero || !layout) return;
  const body = document.body;
  const root = document.documentElement;
  const header = document.querySelector('.site-header');
  const footer = document.querySelector('.site-footer');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const socials = hero.querySelector('.hero-socials');
  const resume = hero.querySelector('.hero-resume');
  const cue = hero.querySelector('.hero-scroll-cue');
  const heroTitle = hero.querySelector('h1');
  const aboutTitle = layout.querySelector('#about-title');
  const textPieces = [...layout.querySelectorAll('.opening-title-piece, .intro-lead-text, .about-section .prose > p')];
  const space = document.createElement('div');
  space.className = 'hero-scroll-space';
  space.setAttribute('aria-hidden', 'true');
  space.hidden = true;
  hero.before(space);

  let enabled = false;
  let distance = 0;
  let lastProgress = 0;
  let frame = 0;
  let measuring = false;
  let printing = false;
  let compact = false;
  let pendingFocus = null;
  let entryFrame = 0;
  let destination = null;
  let returnOffset = 0;
  let returnTransition = null;
  let touchStart = null;
  let autoplayProgress = null;
  const sessionKey = 'portfolio-profile-welcome-seen';
  const navigationEntry = performance.getEntriesByType('navigation')[0];
  const startAtProfile = location.hash === '#top' || navigationEntry?.type === 'reload';
  const skipInitialProfile = !startAtProfile && isReturnVisit();
  const entryDuration = 920;
  const clamp = value => Math.min(1, Math.max(0, value));
  const ease = value => { const p = clamp(value); return p * p * (3 - 2 * p); };
  const mix = (a, b, p) => a + (b - a) * p;
  const px = value => `${value.toFixed(3)}px`;
  const loading = () => root.matches('.page-preparing, .page-loading, .welcome-active');
  const beforePortfolio = () => window.scrollY < distance - 1;
  const nearPortfolioStart = () => window.scrollY <= distance + 100;

  function focusContent(target) {
    if (!target.hasAttribute('tabindex')) {
      target.tabIndex = -1;
      target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
    }
    target.focus({ preventScroll: true });
  }

  function render() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    if (measuring || printing || !distance) return;
    const scrollTop = window.scrollY;
    const progress = autoplayProgress ?? (scrollTop < distance - 1 ? clamp(scrollTop / distance) : 1);
    lastProgress = progress;
    const active = progress < 1;
    const navigation = ease((progress - .4) / .46);
    header.style.setProperty('--opening-navigation', String(navigation));
    body.classList.toggle('opening-header-hidden', navigation === 0);
    body.classList.toggle('hero-morph-active', enabled && active);
    body.classList.toggle('hero-morph-complete', enabled && !active);

    // The welcome dialog owns inert state until it releases the document.
    if (!loading()) {
      if (enabled && !active && hero.contains(document.activeElement)) pendingFocus ??= aboutTitle;
      header.inert = navigation < .95;
      layout.inert = footer.inert = enabled && active;
      hero.inert = enabled && !active;
      socials.inert = resume.inert = enabled && progress > .25;
      cue.inert = enabled && progress > .35;
      if (pendingFocus && (hero.contains(pendingFocus) ? progress === 0 : !active)) {
        focusContent(pendingFocus);
        pendingFocus = null;
      }
    }
    if (!enabled || !active) return;
    const offset = returnOffset * ease(progress);
    layout.style.setProperty('--opening-offset', px(scrollTop - distance + offset));
    const departure = ease((progress - .03) / .45);
    hero.style.setProperty('--opening-extras', String(1 - departure));
    hero.style.setProperty('--opening-copy-shift', px(-12 * departure));
    hero.style.setProperty('--opening-portrait-scale', String(1 - .04 * departure));
    hero.style.setProperty('--opening-cue', String(1 - ease((progress - .12) / .25)));
    const reveal = ease((progress - .27) / .48);
    layout.style.setProperty('--opening-reveal-opacity', String(reveal));
    layout.style.setProperty('--opening-reveal-y', px(12 * (1 - reveal)));
    const travel = compact ? 8 : 18;
    textPieces.forEach((piece, index) => {
      const delay = index < 2 ? .31 + index * .04 : .42 + (index - 2) * .04;
      const p = ease((progress - delay) / .4);
      piece.style.setProperty('--piece-shift', px((index % 2 ? 1 : -1) * travel * (1 - p)));
      piece.style.setProperty('--piece-opacity', String(p));
    });
  }

  function scheduleRender() {
    if (entryFrame) return;
    if (!frame) frame = requestAnimationFrame(render);
  }

  function cancelEntry(preserveProgress = false) {
    const wasRunning = !!entryFrame;
    cancelAnimationFrame(entryFrame);
    entryFrame = 0;
    if (preserveProgress && autoplayProgress !== null && enabled) {
      window.scrollTo({ top: autoplayProgress * distance, behavior: 'instant' });
    }
    autoplayProgress = null;
    destination = null;
    returnOffset = 0;
    body.classList.remove('hero-entry-running');
    if (wasRunning) scheduleRender();
  }

  function showPortfolio() {
    stopReturnTransition();
    cancelEntry();
    if (hero.contains(pendingFocus)) pendingFocus = null;
    // Keep the scroll space above About available for the return animation.
    if (beforePortfolio()) window.scrollTo({ top: distance, behavior: 'instant' });
    render();
  }

  function showIntroduction() {
    cancelEntry();
    window.scrollTo({ top: 0, behavior: 'instant' });
    render();
  }

  // Run the introduction transition in either direction from a single scroll.
  function animateOpening(to, from, offset = 0) {
    const started = performance.now();
    const duration = (to === 0 ? 780 : entryDuration) * Math.max(.35, Math.abs(to - from));
    destination = to;
    returnOffset = offset;
    autoplayProgress = from;
    body.classList.add('hero-entry-running');
    render();
    function step(now) {
      const elapsed = clamp((now - started) / duration);
      if (elapsed === 1) {
        if (to === 0) showIntroduction();
        else showPortfolio();
        return;
      }
      autoplayProgress = mix(from, to, elapsed);
      render();
      entryFrame = requestAnimationFrame(step);
    }
    entryFrame = requestAnimationFrame(step);
  }

  function enterPortfolio() {
    if (!enabled || loading() || (destination !== 0 && (entryFrame || !beforePortfolio()))) return;
    const from = autoplayProgress ?? clamp(window.scrollY / distance);
    const offset = returnOffset;
    cancelEntry();
    stopReturnTransition();
    if (pendingFocus === heroTitle) pendingFocus = aboutTitle;
    if (hero.contains(document.activeElement)) pendingFocus ??= aboutTitle;
    animateOpening(1, from, offset);
  }

  function stopReturnTransition() {
    returnTransition?.skipTransition();
    returnTransition = null;
    root.classList.remove('profile-return');
  }

  function returnToIntroduction(focus = false) {
    if (loading() || destination === 0 || returnTransition) return;
    const active = document.activeElement;
    pendingFocus = focus || layout.contains(active) || header.contains(active) || footer.contains(active) ? heroTitle : null;
    const from = autoplayProgress ?? lastProgress;
    const offset = entryFrame ? returnOffset : distance - window.scrollY;
    cancelEntry();
    if (enabled && from > 0 && nearPortfolioStart()) {
      animateOpening(0, Math.min(from, .999), offset);
      return;
    }

    // From deeper sections, reveal the profile without passing through About.
    if (!motion.matches && typeof document.startViewTransition === 'function' && !root.classList.contains('theme-reveal')) {
      root.classList.add('profile-return');
      const transition = document.startViewTransition(() => {
        if (returnTransition === transition) showIntroduction();
      });
      returnTransition = transition;
      transition.ready.catch(() => {});
      transition.updateCallbackDone.catch(() => {});
      const cleanup = () => {
        if (returnTransition !== transition) return;
        returnTransition = null;
        root.classList.remove('profile-return');
      };
      transition.finished.then(cleanup, cleanup);
      return;
    }

    showIntroduction();
    if (!motion.matches && typeof hero.animate === 'function') {
      hero.animate([{ opacity: .55 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' });
    }
  }

  function scrollOpening(event, forward) {
    if (!enabled || loading() || event.defaultPrevented || !event.cancelable ||
        root.classList.contains('media-viewer-open')) return;
    if (forward && (entryFrame || beforePortfolio())) {
      event.preventDefault();
      enterPortfolio();
    } else if (!forward && (entryFrame || Math.abs(window.scrollY - distance) <= 2)) {
      event.preventDefault();
      returnToIntroduction();
    }
  }

  window.addEventListener('wheel', event => {
    if (event.ctrlKey || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    scrollOpening(event, event.deltaY > 0);
  }, { passive: false });

  window.addEventListener('touchstart', event => {
    touchStart = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null;
    if (event.touches.length > 1) cancelEntry(true);
  }, { passive: true });
  window.addEventListener('touchmove', event => {
    if (!touchStart || event.touches.length !== 1) return;
    const dx = touchStart.x - event.touches[0].clientX;
    const dy = touchStart.y - event.touches[0].clientY;
    if (Math.abs(dy) > Math.max(12, Math.abs(dx))) scrollOpening(event, dy > 0);
  }, { passive: false });
  const clearTouch = () => { touchStart = null; };
  window.addEventListener('touchend', clearTouch, { passive: true });
  window.addEventListener('touchcancel', clearTouch, { passive: true });

  document.addEventListener('keydown', event => {
    if (destination === 0 && ['Tab', 'Home', 'End', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', ' '].includes(event.key)) {
      event.preventDefault();
      return;
    }
    if (!loading() && event.key === 'Home' && !event.defaultPrevented && !event.shiftKey &&
        !event.altKey && !event.metaKey && !event.target.closest('input, textarea, select, [contenteditable="true"]') &&
        !root.classList.contains('media-viewer-open') && window.scrollY > 0) {
      event.preventDefault();
      returnToIntroduction(true);
      return;
    }
    if (event.key === 'Escape' || event.key === 'ArrowUp' || event.key === 'PageUp' || event.key === 'Home') cancelEntry(true);
    if (!enabled || loading() || !beforePortfolio() || event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
    if (!['ArrowDown', 'PageDown', ' '].includes(event.key) || event.target.closest('input, textarea, select, button, summary, [contenteditable="true"]')) return;
    event.preventDefault();
    pendingFocus = aboutTitle;
    enterPortfolio();
  });

  function measure() {
    if (measuring || printing || styles.media !== 'all') return;
    measuring = true;
    const previousY = window.scrollY;
    const previousDistance = distance;
    const progress = autoplayProgress ?? (distance ? clamp(previousY / distance) : 0);
    const previousDestination = destination;
    const previousOffset = returnOffset;
    cancelEntry();
    compact = window.innerWidth <= 760;
    const headerHeight = header.offsetHeight;
    root.style.setProperty('--header-height', px(headerHeight));
    hero.hidden = false;
    body.classList.add('profile-opening-ready');
    enabled = !motion.matches && window.innerHeight >= 460;
    if (enabled) {
      body.classList.add('hero-morph-ready');
      enabled = hero.clientHeight > 0 && hero.scrollHeight <= hero.clientHeight + 2;
    }
    space.hidden = !enabled;
    if (enabled) {
      distance = Math.round(hero.clientHeight * .9);
      space.style.height = `${distance}px`;
    } else {
      // Short viewports and reduced motion use ordinary document scrolling.
      body.classList.remove('hero-morph-ready');
      distance = Math.max(1, hero.offsetHeight - headerHeight);
    }
    measuring = false;

    let top = previousY;
    if (!previousDistance) {
      if (startAtProfile) top = 0;
      else if (skipInitialProfile) top = Math.max(distance, previousY);
    } else if (previousY >= previousDistance - 1) {
      top = distance + Math.max(0, previousY - previousDistance);
    } else {
      top = previousDestination === 1 && !enabled ? distance : progress * distance;
    }
    if (Math.abs(top - window.scrollY) > 1) window.scrollTo({ top, behavior: 'instant' });
    render();
    if (!previousDistance) {
      followHash();
      document.dispatchEvent(new Event('portfolio:profile-ready'));
    }
    if (previousDestination === 0) {
      if (enabled) animateOpening(0, Math.min(progress, .999), previousOffset);
      else showIntroduction();
    } else if (previousDestination === 1 && enabled) animateOpening(1, progress, previousOffset);
  }

  function navigateTo(target, behavior, focus = false) {
    showPortfolio();
    const inset = header.getBoundingClientRect().height + 24;
    const top = target.getBoundingClientRect().top + window.scrollY - inset;
    if (focus) pendingFocus = target;
    window.scrollTo({ top, behavior });
    render();
  }

  function followHash() {
    const id = location.hash.slice(1);
    if (id === 'top') {
      if (window.scrollY > 1 || destination === 1) returnToIntroduction();
      return;
    }
    let target;
    try { target = id && document.getElementById(decodeURIComponent(id)); } catch { return; }
    if (target && layout.contains(target)) navigateTo(target, 'instant');
  }

  function isReturnVisit() {
    if (location.hash || navigationEntry?.type === 'back_forward') return true;
    try {
      if (new URL(document.referrer).origin === location.origin) return true;
    } catch { /* A direct visit has no referrer. */ }
    try { return sessionStorage.getItem(sessionKey) === '1'; }
    catch { return false; }
  }

  document.addEventListener('portfolio:enter-main', showPortfolio);

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!distance || !link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.hash === '#top') {
      event.preventDefault();
      if (location.hash !== '#top') history.pushState(null, '', '#top');
      returnToIntroduction(event.detail === 0);
      return;
    }
    const target = document.getElementById(link.hash.slice(1));
    if (!target || !layout.contains(target)) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    if (link === cue) {
      if (event.detail === 0) pendingFocus = aboutTitle;
      if (enabled) enterPortfolio();
      else showPortfolio();
      return;
    }
    navigateTo(target, motion.matches ? 'instant' : 'smooth', event.detail === 0);
  });

  hero.addEventListener('keydown', event => {
    if (!enabled || event.key !== 'Tab' || event.shiftKey || document.activeElement !== cue) return;
    event.preventDefault();
    pendingFocus = aboutTitle;
    showPortfolio();
  });

  document.addEventListener('keydown', event => {
    if (!enabled || loading() || destination === 0 || event.key !== 'Tab' || (!entryFrame && window.scrollY <= 0) || !beforePortfolio()) return;
    const wasInHero = hero.contains(document.activeElement);
    showPortfolio();
    if (wasInHero) {
      event.preventDefault();
      focusContent(event.shiftKey ? header.querySelector('.site-menu > summary') : aboutTitle);
    }
  }, true);

  window.addEventListener('scroll', () => {
    // Crossing back into the intro's scroll space starts the full return.
    if (enabled && !entryFrame && lastProgress === 1 && beforePortfolio() && !printing && !loading()) {
      returnToIntroduction();
      return;
    }
    if (lastProgress < 1 || beforePortfolio()) scheduleRender();
  }, { passive: true });
  window.addEventListener('resize', measure, { passive: true });
  window.addEventListener('hashchange', () => requestAnimationFrame(followHash));
  window.addEventListener('pageshow', event => {
    if (event.persisted) render();
  });
  window.addEventListener('pagehide', () => { stopReturnTransition(); cancelEntry(); cancelAnimationFrame(frame); frame = 0; });
  window.addEventListener('beforeprint', () => { cancelEntry(true); printing = true; body.classList.remove('hero-morph-active'); });
  window.addEventListener('afterprint', () => { printing = false; measure(); });
  motion.addEventListener('change', measure);
  new MutationObserver(scheduleRender).observe(root, { attributes: true, attributeFilter: ['class'] });
  try { sessionStorage.setItem(sessionKey, '1'); } catch { /* The profile still works without storage. */ }
  const styles = document.querySelector('#site-styles');
  if ('ResizeObserver' in window) {
    let previousHeaderHeight = 0;
    new ResizeObserver(() => {
      const height = header.getBoundingClientRect().height;
      if (height !== previousHeaderHeight) { previousHeaderHeight = height; measure(); }
    }).observe(header);
  }
  measure();
  styles.addEventListener('load', measure, { once: true });
})();
