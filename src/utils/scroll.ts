import type Lenis from "lenis";

let lenisInstance: Lenis | null = null;

export const setLenisInstance = (instance: Lenis | null) => {
  lenisInstance = instance;
};

export const getLenisInstance = (): Lenis | null => lenisInstance;

const easeOutExpo = (t: number) =>
  t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);

const getProportionalDuration = (distancePx: number) =>
  Math.min(1.65, Math.max(0.85, Math.abs(distancePx) / 2200));

const scrollElementWithLenis = (el: HTMLElement) => {
  if (!lenisInstance) {
    el.scrollIntoView({ behavior: "smooth" });
    return;
  }

  const performScroll = () => {
    if (!lenisInstance) {
      el.scrollIntoView({ behavior: "smooth" });
      return;
    }
    lenisInstance.resize();
    const distance = el.getBoundingClientRect().top;
    lenisInstance.scrollTo(el, {
      duration: getProportionalDuration(distance),
      easing: easeOutExpo,
    });
  };

  // If Lenis was just stopped (e.g., closing the mobile nav drawer on click),
  // wait a frame so body overflow clears and Lenis restarts before animating.
  if (lenisInstance.isStopped) {
    requestAnimationFrame(() => {
      requestAnimationFrame(performScroll);
    });
  } else {
    performScroll();
  }
};

/**
 * Smoothly scrolls to the top of the page via Lenis (with native fallback).
 */
export const scrollToTop = (immediate = false) => {
  if (lenisInstance) {
    if (immediate) {
      lenisInstance.scrollTo(0, { immediate: true, force: true });
    } else {
      lenisInstance.scrollTo(0, {
        duration: getProportionalDuration(lenisInstance.scroll),
        easing: easeOutExpo,
      });
    }
    return;
  }

  window.scrollTo({
    top: 0,
    behavior: immediate ? "auto" : "smooth",
  });
};

/**
 * Smoothly scrolls to a page section by element ID without adding '#' to the browser URL bar.
 * If currently on another page, navigates to home ('/') first.
 */
export const scrollToSection = (
  targetId: string,
  pathname: string,
  navigate?: (path: string) => void
) => {
  const cleanId = targetId.replace(/^#/, "");

  if (pathname !== "/" && navigate) {
    navigate("/");
    setTimeout(() => {
      const el = document.getElementById(cleanId);
      if (el) {
        scrollElementWithLenis(el);
      }
    }, 140);
  } else {
    const el = document.getElementById(cleanId);
    if (el) {
      scrollElementWithLenis(el);
    }
  }

  // Ensure browser address bar never contains '#'
  if (window.location.hash) {
    window.history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search
    );
  }
};
