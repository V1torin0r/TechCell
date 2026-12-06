import { buildWhatsAppUrl, composeGlassMessage, composeHomeMessage } from "./contact.js";

export const composeMessage = composeHomeMessage;

export function initNavToggle() {
  const button = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (!button || !nav) return;

  let isOpen = false;

  const close = () => {
    if (!isOpen) return;
    isOpen = false;
    nav.classList.remove("is-open");
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-label", "Abrir menu");
  };

  button.addEventListener("click", () => {
    if (isOpen) {
      close();
      return;
    }
    isOpen = true;
    nav.classList.add("is-open");
    button.setAttribute("aria-expanded", "true");
    button.setAttribute("aria-label", "Fechar menu");
  });

  nav.addEventListener("click", (event) => {
    if (!event.target.closest?.("a")) return;
    close();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !isOpen) return;
    close();
    button.focus?.();
  });

  document.addEventListener("click", (event) => {
    if (!isOpen) return;
    if (button.contains?.(event.target) || nav.contains?.(event.target)) return;
    close();
  });
}

export function initTicket() {
  const ticket = document.querySelector(".os-ticket");
  const model = document.querySelector("#os-model");
  const problem = document.querySelector("#os-problem");
  const isGlass = ticket?.dataset?.variant === "glass";
  const error = document.querySelector("#os-error");
  const preview = document.querySelector("#os-preview");
  const previewText = document.querySelector("#os-preview-text");
  const status = document.querySelector("#cta-status");
  const liveText = document.querySelector("#os-live-text");
  const ctas = Array.from(document.querySelectorAll("[data-wa-cta]") ?? []);
  if (!ticket || !model || (!isGlass && !problem)) return;

  const compose = (modelValue, problemValue) =>
    isGlass ? composeGlassMessage(modelValue) : composeHomeMessage(modelValue, problemValue);

  const isFilled = () =>
    isGlass ? Boolean(model.value.trim()) : Boolean(model.value.trim() || problem.value.trim());

  const refresh = () => {
    const message = compose(model.value, problem?.value ?? "");
    for (const cta of ctas) cta.href = buildWhatsAppUrl(message);
    if (previewText) previewText.textContent = message;
    if (status) status.hidden = true;

    const filled = isFilled();
    // The senha has one state, on the visitor's own slip: waiting or ready.
    if (filled) ticket.classList.add?.("is-ready");
    else ticket.classList.remove?.("is-ready");
    if (liveText) {
      liveText.textContent = filled
        ? (isGlass ? "Ficha pronta" : "Senha pronta")
        : "Aguardando";
    }
    if (preview) preview.hidden = !filled;
    if (error && filled) error.hidden = true;
    return { message, filled };
  };

  ticket.addEventListener("input", refresh);

  for (const cta of ctas) {
    cta.addEventListener("click", (event) => {
      if (refresh().filled) return;
      event.preventDefault();

      // The ticket's own button points the visitor to the fields right above.
      // Any other CTA answers where the visitor clicked, without scrolling away.
      if (cta.hasAttribute?.("data-wa-ticket")) {
        if (error) error.hidden = false;
        model.focus?.();
        return;
      }

      if (status) {
        status.textContent = isGlass
          ? "Preencha o modelo na ficha acima para enviar."
          : "Preencha o modelo ou o problema no ticket acima para enviar.";
        status.hidden = false;
      }
    });
  }

  refresh();
}

export function initStickyCta() {
  const bar = document.querySelector(".mobile-cta");
  const ticket = document.querySelector(".os-ticket");
  if (!bar || !ticket || typeof window === "undefined" || !("IntersectionObserver" in window)) return;

  const observer = new window.IntersectionObserver(
    ([entry]) => { bar.hidden = entry.isIntersecting; },
    { threshold: 0.35 },
  );
  observer.observe(ticket);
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

export function initMeasureRail() {
  const rail = document.querySelector(".measure-rail");
  const services = document.querySelector("#servicos");
  const board = document.querySelector(".senha-board");
  if ((!rail && !board) || typeof window === "undefined") return;

  let frame = 0;
  const update = () => {
    frame = 0;
    if (!services?.getBoundingClientRect) return;
    const rect = services.getBoundingClientRect();
    const span = rect.height - window.innerHeight * 0.4;
    const progress = span > 0 ? Math.min(1, Math.max(0, -rect.top / span)) : 0;
    const value = progress.toFixed(3);
    if (rail?.style?.setProperty) rail.style.setProperty("--measure-progress", value);
    if (board?.style?.setProperty) board.style.setProperty("--line-progress", value);
  };
  const schedule = () => {
    if (frame) return;
    frame = window.requestAnimationFrame ? window.requestAnimationFrame(update) : 0;
    if (!frame) update();
  };

  window.addEventListener?.("scroll", schedule, { passive: true });
  window.addEventListener?.("resize", schedule);
  update();
}

function start() {
  initNavToggle();
  initTicket();
  initStickyCta();
  initMeasureRail();
  initReveal();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", start);
} else {
  start();
}
