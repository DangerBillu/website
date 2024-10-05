import { gsap, flip, ScrollTrigger, Observer, Draggable} from "gsap/all";
gsap.registerPlugin(flip, ScrollTrigger, Observer, Draggable);

const scripts = {
    "build:css": "tailwindcss build src/styles.css -o public/styles.css"
};

Draggable.create("#projects", {
    type: "rotation",
    inertia: true,
  });

document.addEventListener('DOMContentLoaded', () => {
  // GSAP animations
  gsap.from('.hero h2', { duration: 1, y: -50, opacity: 0, ease: 'bounce' });
  gsap.from('.hero p', { duration: 1, y: 50, opacity: 0, delay: 0.5, ease: 'power2.inOut' });
  gsap.from('.hero a', { duration: 1, scale: 0, opacity: 0, delay: 1, ease: 'elastic' });
  
  gsap.from('.feature', {
    scrollTrigger: {
      trigger: '.features',
      start: 'top 80%',
      toggleActions: 'play none none reverse'
    },
    duration: 1,
    opacity: 0,
    y: 50,
    stagger: 0.3,
    ease: 'power2.out'
  });
});
