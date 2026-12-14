const MOBILE_QUERY = "(max-width: 767px)";
const ACTIVE_ATTRIBUTE = "data-active";

export const setupProjectsFocus = (): void => {
  const cards = Array.from(
    document.querySelectorAll<HTMLElement>("[data-project-card]"),
  );
  if (cards.length === 0) return;

  const mobile = window.matchMedia(MOBILE_QUERY);
  let frame = 0;

  const clear = (): void => {
    cards.forEach((card) => card.removeAttribute(ACTIVE_ATTRIBUTE));
  };

  const update = (): void => {
    frame = 0;

    if (!mobile.matches) {
      clear();
      return;
    }

    const middle = window.innerHeight / 2;
    let closestIndex = -1;
    let closestDistance = Number.POSITIVE_INFINITY;

    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const distance = Math.abs(rect.top + rect.height / 2 - middle);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    cards.forEach((card, index) => {
      if (index === closestIndex) card.setAttribute(ACTIVE_ATTRIBUTE, "true");
      else card.removeAttribute(ACTIVE_ATTRIBUTE);
    });
  };

  const schedule = (): void => {
    if (frame) return;
    frame = requestAnimationFrame(update);
  };

  schedule();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  mobile.addEventListener("change", schedule);
};

addEventListener("DOMContentLoaded", () => setupProjectsFocus());
addEventListener("astro:page-load", () => setupProjectsFocus());
