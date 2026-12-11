(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const envelopeLink = document.querySelector('.envelope-link');
  const letterSection = document.querySelector('#carta');
  const revealItems = document.querySelectorAll('.memory-section .story, .memory-section .section-overline, .hands-section .story, .hands-section .section-overline, .video-frame, .closing-section > *');
  const video = document.querySelector('.memory-video');
  let opening = false;

  if (envelopeLink && letterSection) {
    envelopeLink.addEventListener('click', (event) => {
      if (opening) {
        event.preventDefault();
        return;
      }

      opening = true;
      envelopeLink.classList.add('is-opening');

      if (reduceMotion) {
        return;
      }

      envelopeLink.setAttribute('aria-busy', 'true');

      event.preventDefault();
      window.setTimeout(() => {
        window.history.replaceState(null, '', '#carta');
        letterSection.querySelectorAll('.reveal-ready').forEach((item) => item.classList.add('is-visible'));
        const root = document.documentElement;
        const previousScrollBehavior = root.style.scrollBehavior;
        root.style.scrollBehavior = 'auto';
        letterSection.scrollIntoView({ behavior: 'auto', block: 'start' });
        requestAnimationFrame(() => { root.style.scrollBehavior = previousScrollBehavior; });
        envelopeLink.removeAttribute('aria-busy');
      }, 640);
    });
  }

  // Progressive reveal: content is never hidden if IntersectionObserver is unavailable.
  if ('IntersectionObserver' in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

    revealItems.forEach((item) => {
      item.classList.add('reveal-ready');
      revealObserver.observe(item);
    });
  }

  // Attempt muted playback only while the original video is in view.
  // Browsers may block autoplay; native controls remain available either way.
  if (video && 'IntersectionObserver' in window) {
    const videoObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (video.readyState === 0) video.load();
          const playAttempt = video.play();
          if (playAttempt && typeof playAttempt.catch === 'function') {
            playAttempt.catch(() => {
              // Manual playback through native controls is the intentional fallback.
            });
          }
        } else {
          video.pause();
        }
      });
    }, { threshold: 0.35 });

    videoObserver.observe(video);
  }
})();
