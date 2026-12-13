const DEFAULT_DURATION = 40000;

const rootFontSize = (): number =>
  parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;

const toPixels = (value: string, root: number): number => {
  const amount = parseFloat(value);
  if (Number.isNaN(amount)) return 0;
  return value.trim().endsWith("rem") ? amount * root : amount;
};

interface OrbitGroup {
  element: HTMLElement;
  items: HTMLElement[];
  duration: number;
  phase: number;
  radiusX: number;
  radiusY: number;
}

export const setupHeroOrbit = (): void => {
  const container = document.querySelector<HTMLElement>("[data-hero-orbit]");
  if (!container || container.dataset.initialized) return;
  container.dataset.initialized = "true";

  const groups: OrbitGroup[] = Array.from(
    container.querySelectorAll<HTMLElement>("[data-orbit]"),
  ).map((element) => ({
    element,
    items: Array.from(
      element.querySelectorAll<HTMLElement>("[data-orbit-item]"),
    ),
    duration: Number(element.dataset.orbitDuration) || DEFAULT_DURATION,
    phase: ((Number(element.dataset.orbitPhase) || 0) * Math.PI) / 180,
    radiusX: 0,
    radiusY: 0,
  }));

  if (groups.length === 0) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const readRadii = (): void => {
    const root = rootFontSize();

    groups.forEach((group) => {
      const styles = getComputedStyle(group.element);
      group.radiusX =
        toPixels(styles.getPropertyValue("--orbit-rx"), root) || group.radiusX;
      group.radiusY =
        toPixels(styles.getPropertyValue("--orbit-ry"), root) || group.radiusY;
    });
  };

  const place = (elapsed: number): void => {
    groups.forEach((group) => {
      const progress = (elapsed % group.duration) / group.duration;

      group.items.forEach((item, index) => {
        const angle =
          (index / group.items.length + progress) * Math.PI * 2 + group.phase;
        const x = Math.cos(angle) * group.radiusX;
        const y = Math.sin(angle) * group.radiusY;
        item.style.transform = `translate3d(calc(${x.toFixed(2)}px - 50%), calc(${y.toFixed(2)}px - 50%), 0)`;
      });
    });
  };

  let startedAt: number | null = null;

  const tick = (now: number): void => {
    startedAt ??= now;
    if (container.offsetParent !== null) place(now - startedAt);
    requestAnimationFrame(tick);
  };

  readRadii();
  place(0);
  requestAnimationFrame(tick);

  window.addEventListener("resize", readRadii, { passive: true });
};

addEventListener("DOMContentLoaded", () => setupHeroOrbit());
addEventListener("astro:page-load", () => setupHeroOrbit());
