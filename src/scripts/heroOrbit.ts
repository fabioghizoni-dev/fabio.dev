const DURATION = 36000;

const rootFontSize = (): number =>
  parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;

const toPixels = (value: string, root: number): number => {
  const amount = parseFloat(value);
  if (Number.isNaN(amount)) return 0;
  return value.trim().endsWith("rem") ? amount * root : amount;
};

export const setupHeroOrbit = (): void => {
  const orbit = document.querySelector<HTMLElement>("[data-hero-orbit]");
  if (!orbit || orbit.dataset.initialized) return;
  orbit.dataset.initialized = "true";

  const items = Array.from(
    orbit.querySelectorAll<HTMLElement>("[data-orbit-item]"),
  );
  if (items.length === 0) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let radiusX = 0;
  let radiusY = 0;

  const readRadii = (): void => {
    const styles = getComputedStyle(orbit);
    const root = rootFontSize();
    radiusX = toPixels(styles.getPropertyValue("--orbit-rx"), root) || radiusX;
    radiusY = toPixels(styles.getPropertyValue("--orbit-ry"), root) || radiusY;
  };

  const place = (elapsed: number): void => {
    const progress = (elapsed % DURATION) / DURATION;

    items.forEach((item, index) => {
      const angle = (index / items.length + progress) * Math.PI * 2;
      const x = Math.cos(angle) * radiusX;
      const y = Math.sin(angle) * radiusY;
      item.style.transform = `translate3d(calc(${x.toFixed(2)}px - 50%), calc(${y.toFixed(2)}px - 50%), 0)`;
    });
  };

  let startedAt: number | null = null;

  const tick = (now: number): void => {
    startedAt ??= now;
    if (orbit.offsetParent !== null) place(now - startedAt);
    requestAnimationFrame(tick);
  };

  readRadii();
  place(0);
  requestAnimationFrame(tick);

  window.addEventListener("resize", readRadii, { passive: true });
};

addEventListener("DOMContentLoaded", () => setupHeroOrbit());
addEventListener("astro:page-load", () => setupHeroOrbit());
