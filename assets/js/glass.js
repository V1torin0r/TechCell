export function initGlassPane() {
  const pane = document.querySelector(".glass-pane");
  if (!pane) return;

  if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
    pane.classList.add("is-intact");
    return;
  }

  const observer = new window.IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        pane.classList.add("is-intact");
        observer.unobserve?.(entry.target);
      }
    }
  }, { threshold: 0.35 });

  observer.observe(pane);
}

function start() {
  initGlassPane();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", start);
} else {
  start();
}
