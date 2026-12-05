import React, { useEffect, useMemo, useRef } from "react";
import { useLocation } from "react-router-dom";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import type { LenisOptions } from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";
import { setLenisInstance } from "@/utils/scroll";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const isBodyScrollLocked = () => {
  if (typeof document === "undefined") return false;
  const bodyOverflow = document.body.style.overflow;
  const htmlOverflow = document.documentElement.style.overflow;
  return (
    bodyOverflow === "hidden" ||
    bodyOverflow === "clip" ||
    htmlOverflow === "hidden" ||
    htmlOverflow === "clip"
  );
};

const SmoothScrollSync: React.FC = () => {
  const lenis = useLenis();
  const location = useLocation();
  const prevPathnameRef = useRef(location.pathname);

  // Sync Lenis instance with global helper and GSAP ScrollTrigger
  useEffect(() => {
    if (!lenis) return;

    setLenisInstance(lenis);
    lenis.on("scroll", ScrollTrigger.update);

    const rafId = requestAnimationFrame(() => {
      lenis.resize();
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(rafId);
      lenis.off("scroll", ScrollTrigger.update);
      setLenisInstance(null);
    };
  }, [lenis]);

  // Pause Lenis whenever modals or drawers lock document/body overflow
  useEffect(() => {
    if (!lenis) return;

    const syncLockState = () => {
      if (isBodyScrollLocked()) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    syncLockState();

    const observer = new MutationObserver(syncLockState);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["style"],
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["style"],
    });

    return () => {
      observer.disconnect();
    };
  }, [lenis]);

  // Refresh Lenis dimensions and GSAP ScrollTrigger on route changes
  useEffect(() => {
    if (!lenis) return;

    const pathnameChanged = prevPathnameRef.current !== location.pathname;
    prevPathnameRef.current = location.pathname;

    if (pathnameChanged && !window.location.hash) {
      lenis.scrollTo(0, { immediate: true, force: true });
    }

    const rafId = requestAnimationFrame(() => {
      lenis.resize();
      ScrollTrigger.refresh();
    });

    const settleTimer = setTimeout(() => {
      lenis.resize();
      ScrollTrigger.refresh();
    }, 200);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(settleTimer);
    };
  }, [lenis, location.pathname]);

  return null;
};

interface SmoothScrollProps {
  children: React.ReactNode;
}

export const SmoothScroll: React.FC<SmoothScrollProps> = ({ children }) => {
  const lenisRef = useRef<LenisRef>(null);

  const options = useMemo<LenisOptions>(
    () => ({
      autoRaf: false,
      // Pure frame-rate-independent exponential damping (no fixed duration override)
      // so wheel and trackpad velocity integrates into smooth, realistic inertia.
      lerp: 0.07,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
    }),
    []
  );

  // Drive Lenis from GSAP's unified ticker for tear-free animation & ScrollTrigger sync
  useEffect(() => {
    const update = (time: number) => {
      lenisRef.current?.lenis?.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
    };
  }, []);

  return (
    <ReactLenis ref={lenisRef} root options={options}>
      <SmoothScrollSync />
      {children}
    </ReactLenis>
  );
};

export default SmoothScroll;
