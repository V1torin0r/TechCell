export function initNavToggle() {
  const button = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (!button || !nav) return;

  button.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(isOpen));
    button.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  });

  nav.addEventListener("click", (event) => {
    if (!event.target.closest?.("a")) return;
    nav.classList.remove("is-open");
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-label", "Abrir menu");
  });
}

export function initTicket() {
  const ticket = document.querySelector(".os-ticket");
  const link = document.querySelector(".os-submit");
  const model = document.querySelector("#os-model");
  const problem = document.querySelector("#os-problem");
  if (!ticket || !link || !model || !problem) return;

  const updateLink = () => {
    const device = model.value.trim() || "___";
    const fault = problem.value.trim() || "___";
    const message = `Olá! Vim pelo site da TechCell. Modelo: ${device}. Problema: ${fault}. Posso mandar uma foto.`;
    link.href = `https://wa.me/5591993455018?text=${encodeURIComponent(message)}`;
  };

  ticket.addEventListener("input", updateLink);
}

export function initReveal() {
  const targets = document.querySelectorAll(".reveal");
  if (!targets.length) return;

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.15 });

  targets.forEach((el) => observer.observe(el));
}

function start() {
  initNavToggle();
  initTicket();
  initReveal();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", start);
} else {
  start();
}
