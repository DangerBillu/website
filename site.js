const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const progress = document.querySelector('.read-progress');

if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  const worker = new URL('sw.js', document.currentScript.src);
  navigator.serviceWorker.register(worker).catch(() => {
    // Navigation also works in browsers that disable service workers.
  });
}

if (progress) {
  const updateProgress = () => {
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${distance > 0 ? window.scrollY / distance : 0})`;
  };

  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();
}

if ('IntersectionObserver' in window && !motion.matches) {
  const previews = document.querySelectorAll('.card-cover video');
  const played = new WeakSet();
  const playback = new IntersectionObserver(entries => {
    for (const { target, intersectionRatio } of entries) {
      if (intersectionRatio === 0) {
        target.pause();
      } else if (intersectionRatio >= 0.65 && !played.has(target) && !motion.matches) {
        played.add(target);
        target.play().catch(() => { /* Native controls remain available. */ });
      }
    }
  }, { threshold: [0, 0.65] });
  for (const video of previews) playback.observe(video);

  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.add('visible');
      observer.unobserve(target);
    }
  });

  for (const section of document.querySelectorAll('[data-reveal]')) {
    if (section.getBoundingClientRect().top < window.innerHeight) continue;
    section.classList.add('will-reveal');
    observer.observe(section);
  }
}
