import { animate } from "framer-motion";
import Lenis from "lenis";
export const getMotionPreference = () => matchMedia("(prefers-reduced-motion: reduce)");

export function bindScrollAwareNavigation(
  root: HTMLElement,
  navigation: readonly [HTMLElement, ...HTMLElement[]],
  getScrollTravel?: () => { available: number; total: number },
) {
  const revealThreshold = 12;
  const hideThreshold = 24;
  const readPosition = () =>
    Math.max(0, Math.min(window.scrollY, document.documentElement.scrollHeight - window.innerHeight));
  let previous = readPosition();
  let travel = 0;
  let offset = 0;
  let frame = 0;
  let idleTimer: number | undefined;
  let idleAnimation: ReturnType<typeof animate> | undefined;

  function cancelIdleHide() {
    window.clearTimeout(idleTimer);
    idleAnimation?.stop();
    idleAnimation = undefined;
  }

  function show() {
    cancelIdleHide();
    root.removeAttribute("data-navigation-away");
    if (offset !== 0) root.style.removeProperty("--navigation-offset");
    offset = 0;
    previous = readPosition();
    travel = 0;
  }

  function hasKeyboardFocus() {
    const focused = document.activeElement;
    return focused?.matches(":focus-visible") && navigation.some((element) => element.contains(focused));
  }

  function moveTo(nextOffset: number, total: number) {
    if (nextOffset === offset) return;
    offset = nextOffset;
    if (offset === 0) root.style.removeProperty("--navigation-offset");
    else root.style.setProperty("--navigation-offset", `${-offset}px`);
    root.toggleAttribute("data-navigation-away", offset === total);
  }

  function hideAfterPause() {
    if (!getScrollTravel || hasKeyboardFocus() || readPosition() !== previous) return;
    const { available, total } = getScrollTravel();
    if (available < total || offset >= total) return;
    if (getMotionPreference().matches) {
      moveTo(total, total);
      return;
    }
    idleAnimation = animate(offset, total, {
      duration: 0.5,
      ease: [1, 0, 1, 1],
      onUpdate: (value) => moveTo(value, total),
    });
  }

  function update() {
    frame = 0;
    const position = readPosition();
    const delta = position - previous;
    previous = position;
    if (position <= (getScrollTravel ? 0 : 24) || hasKeyboardFocus()) {
      show();
      return;
    }

    if (delta === 0) return;
    if (getScrollTravel) {
      cancelIdleHide();
      const { available, total } = getScrollTravel();
      moveTo(Math.max(0, Math.min(offset + delta, available, total)), total);
      // Leave enough scroll room to reveal the entire header before the tabs unstick.
      if (available >= total && offset < total) {
        idleTimer = window.setTimeout(hideAfterPause, 1000);
      }
      return;
    }

    // Filter touch jitter for headers that snap between two positions.
    if (Math.sign(delta) !== Math.sign(travel)) travel = 0;
    travel += delta;

    if (
      travel >= hideThreshold &&
      !root.hasAttribute("data-navigation-away") &&
      position >= navigation[0].offsetHeight
    ) {
      root.setAttribute("data-navigation-away", "");
    } else if (travel <= -revealThreshold) {
      show();
    }
  }

  function onScroll() {
    if (getScrollTravel) update();
    else if (!frame) frame = window.requestAnimationFrame(update);
  }

  function onFocus(event: FocusEvent) {
    const target = event.target;
    if (
      target instanceof Element &&
      target.matches(":focus-visible") &&
      navigation.some((element) => element.contains(target))
    ) {
      show();
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("pageshow", show);
  root.addEventListener("focusin", onFocus);

  return {
    show,
    destroy() {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pageshow", show);
      root.removeEventListener("focusin", onFocus);
      show();
    },
  };
}

// Match the eased wheel scrolling used by y.uno while keeping touch native.
export function bindSmoothPageScroll() {
  return new Lenis({
    duration: 1.2,
    easing: (progress) => Math.min(1, 1.001 - 2 ** (-10 * progress)),
    touchMultiplier: 2,
    // The browser may have already applied a non-cancelable wheel gesture.
    // Replaying it as a smooth scroll makes the page backtrack.
    virtualScroll: ({ event }) => event.type !== "wheel" || (event.cancelable && !event.defaultPrevented),
    autoRaf: true,
    respectReducedMotion: true,
  });
}
