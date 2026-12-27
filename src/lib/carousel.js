const prefersReducedMotion =
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Shared slick settings: photos advance on their own, no arrow buttons
export const AUTOPLAY = {
  autoplay: !prefersReducedMotion,
  autoplaySpeed: 4000,
  pauseOnHover: true,
  pauseOnFocus: true,
  arrows: false,
  infinite: true,
  swipeToSlide: true,
};
