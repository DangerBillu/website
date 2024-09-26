import { gsap, flip, ScrollTrigger, Observer, Draggable} from "gsap/all";
gsap.registerPlugin(flip, ScrollTrigger, Observer, Draggable);

const scripts = {
    "build:css": "tailwindcss build src/styles.css -o public/styles.css"
};

Draggable.create("#projects", {
    type: "rotation",
    inertia: true,
  });