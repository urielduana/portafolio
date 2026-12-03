import { useEffect } from "react";
import Lenis from "lenis";

export function useLenis(): void {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const lenis = prefersReducedMotion ? null : new Lenis({ lerp: 0.1 });
    let frame = 0;
    let disposed = false;

    if (lenis) {
      const raf = (time: number) => {
        lenis.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    }

    const focusTarget = (target: HTMLElement) => {
      if (!target.hasAttribute("tabindex")) {
        target.setAttribute("tabindex", "-1");
      }
      target.focus({ preventScroll: true });
    };

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const anchor = (event.target as Element | null)?.closest?.(
        'a[href^="#"]'
      );
      if (!(anchor instanceof HTMLAnchorElement)) {
        return;
      }

      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") {
        return;
      }

      const target = document.querySelector(hash);
      if (!(target instanceof HTMLElement)) {
        return;
      }

      event.preventDefault();
      if (lenis) {
        lenis.scrollTo(target);
      } else {
        target.scrollIntoView({ block: "start" });
      }
      focusTarget(target);
      window.history.replaceState(null, "", hash);
    };

    document.addEventListener("click", onClick);

    // A fresh load resolves the hash before the app mounts and before fonts
    // settle, so re-align once the layout is stable. Without this, deep links
    // such as /portafolio/#work land above the requested section.
    const initialHash = window.location.hash;
    let alignFrame = 0;
    let alignTimer = 0;

    if (initialHash && initialHash !== "#") {
      const target = document.querySelector(initialHash);

      if (target instanceof HTMLElement) {
        const align = () => {
          if (disposed) {
            return;
          }
          if (lenis) {
            lenis.scrollTo(target, { immediate: true });
          } else {
            target.scrollIntoView({ block: "start" });
          }
        };

        alignFrame = requestAnimationFrame(() => {
          alignFrame = requestAnimationFrame(align);
        });
        document.fonts?.ready.then(align).catch(() => {});
        alignTimer = window.setTimeout(align, 350);
      }
    }

    return () => {
      disposed = true;
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(alignFrame);
      clearTimeout(alignTimer);
      lenis?.destroy();
    };
  }, []);
}
