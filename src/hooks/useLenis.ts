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

      const target = document.getElementById(hash.slice(1));
      if (!target) {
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
    let removeAlignListeners = () => {};

    if (initialHash && initialHash !== "#") {
      const target = document.getElementById(initialHash.slice(1));

      if (target) {
        let cancelled = false;

        const align = () => {
          if (disposed || cancelled) {
            return;
          }
          if (lenis) {
            lenis.scrollTo(target, { immediate: true });
          } else {
            target.scrollIntoView({ block: "start" });
          }
        };

        // Late realigns must not fight a visitor who already started
        // scrolling, so the first interaction cancels them for good.
        const alignEvents = [
          "wheel",
          "touchstart",
          "keydown",
          "pointerdown",
        ] as const;

        const stopAlign = () => {
          cancelled = true;
          cancelAnimationFrame(alignFrame);
          clearTimeout(alignTimer);
          removeAlignListeners();
        };

        removeAlignListeners = () => {
          for (const event of alignEvents) {
            window.removeEventListener(event, stopAlign);
          }
        };

        for (const event of alignEvents) {
          window.addEventListener(event, stopAlign, { passive: true });
        }

        alignFrame = requestAnimationFrame(() => {
          alignFrame = requestAnimationFrame(align);
        });
        document.fonts?.ready.then(align).catch(() => {});
        alignTimer = window.setTimeout(align, 350);
      }
    }

    return () => {
      disposed = true;
      removeAlignListeners();
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(alignFrame);
      clearTimeout(alignTimer);
      lenis?.destroy();
    };
  }, []);
}
