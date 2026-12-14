"use client";

// Port of the portfolio's editorial CaseTabs. The gated checkout predates
// the Sanofi route, so the scroll bindings and styles are scoped here.
import { bindScrollAwareNavigation, bindSmoothPageScroll, getMotionPreference } from "./navigation";

import {
  Children,
  Fragment,
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { animate, useReducedMotion } from "framer-motion";
import ChevronLeft from "lucide-react/icons/chevron-left";
import ChevronRight from "lucide-react/icons/chevron-right";
import styles from "./case.module.css";

const uiEase: [number, number, number, number] = [0.99, -0.01, 0.36, 0.94];
const compactScreen = () => matchMedia("(max-width: 760px)");
function subscribe(callback: () => void) {
  const media = compactScreen();
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

const tabs = [
  { id: "introduction", label: "Introduction" },
  { id: "identity", label: "Identity" },
  { id: "materials", label: "Materials & labels" },
  { id: "bottle", label: "The bottle" },
  { id: "launch", label: "Launch" },
];

type CaseTabsProps = {
  children: ReactNode;
};

const initialIndicator = { x: 0, width: 0, height: 54 };

export default function CaseTabs({ children }: CaseTabsProps) {
  const reduced = useReducedMotion();
  const compact = useSyncExternalStore(
    subscribe,
    () => compactScreen().matches,
    () => false,
  );
  const panels = useMemo(() => Children.toArray(children), [children]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayedIndex, setDisplayedIndex] = useState(0);
  const displayedIndexRef = useRef(0);
  const fadingOut = activeIndex !== displayedIndex && !compact && !reduced;
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const caseNavigation = useRef<ReturnType<typeof bindScrollAwareNavigation> | null>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const textureMaskOffsetRef = useRef<SVGGElement>(null);
  const scrollerRef = useRef<ReturnType<typeof bindSmoothPageScroll> | null>(null);
  const pendingPanelScrollRef = useRef<"immediate" | "smooth" | null>(null);
  const [indicator, setIndicator] = useState(initialIndicator);
  const indicatorRef = useRef(initialIndicator);
  const [indicatorMoving, setIndicatorMoving] = useState(false);
  const fillId = useId().replace(/:/g, "");
  const viewportRef = useRef<HTMLDivElement>(null);
  const [scrollEdges, setScrollEdges] = useState({ left: false, right: false });

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const bar = barRef.current;
    const chapters = bar?.parentElement;
    const root = bar?.closest<HTMLElement>("[data-grulani-case]");
    const header = root?.querySelector<HTMLElement>(`.${styles.siteHeader}`);
    if (!viewport || !bar || !chapters || !root || !header) return;

    let headerHeight = header.offsetHeight;
    let tabBarHeight = bar.offsetHeight;
    // The tabs already move with the page until they reach their sticky position.
    const navigation = bindScrollAwareNavigation(root, [header, bar], () => ({
      available: headerHeight - chapters.getBoundingClientRect().top,
      total: headerHeight + tabBarHeight + 1,
    }));
    caseNavigation.current = navigation;

    const measure = () => {
      const track = trackRef.current;
      if (track) {
        const barBounds = bar.getBoundingClientRect();
        const trackBounds = track.getBoundingClientRect();
        textureMaskOffsetRef.current?.setAttribute(
          "transform",
          `translate(${trackBounds.left - barBounds.left} ${trackBounds.top - barBounds.top})`,
        );
      }
      const left = viewport.scrollLeft > 2;
      const right = viewport.scrollLeft + viewport.clientWidth < viewport.scrollWidth - 2;
      setScrollEdges((previous) =>
        previous.left === left && previous.right === right ? previous : { left, right },
      );
    };
    const measureLayout = () => {
      const nextHeaderHeight = header.offsetHeight;
      const nextTabBarHeight = bar.offsetHeight;
      if (nextHeaderHeight !== headerHeight || nextTabBarHeight !== tabBarHeight) {
        headerHeight = nextHeaderHeight;
        tabBarHeight = nextTabBarHeight;
        navigation.show();
      }
      measure();
    };
    measureLayout();
    viewport.addEventListener("scroll", measure, { passive: true });
    const observer = new ResizeObserver(measureLayout);
    observer.observe(viewport);
    observer.observe(bar);
    observer.observe(header);
    if (trackRef.current) observer.observe(trackRef.current);
    return () => {
      viewport.removeEventListener("scroll", measure);
      observer.disconnect();
      navigation.destroy();
      caseNavigation.current = null;
    };
  }, []);

  function scrollTabs(direction: number) {
    const viewport = viewportRef.current;
    if (!viewport) return;
    viewport.scrollBy({
      left: direction * viewport.clientWidth * 0.7,
      behavior: getMotionPreference().matches ? "instant" : "smooth",
    });
  }

  useEffect(() => {
    if (activeIndex === displayedIndexRef.current) return;
    const timer = window.setTimeout(
      () => {
        displayedIndexRef.current = activeIndex;
        setDisplayedIndex(activeIndex);
      },
      compact || getMotionPreference().matches ? 0 : 210,
    );
    return () => window.clearTimeout(timer);
  }, [activeIndex, reduced, compact]);

  useEffect(() => {
    if (
      reduced ||
      document.documentElement.dataset.performanceTier === "minimal" ||
      compact ||
      window.matchMedia("(pointer: coarse)").matches
    )
      return;
    const scroller = bindSmoothPageScroll();
    scrollerRef.current = scroller;
    return () => {
      scroller.destroy();
      scrollerRef.current = null;
    };
  }, [reduced, compact]);

  useLayoutEffect(() => {
    const button = tabRefs.current[activeIndex];
    const track = trackRef.current;
    if (!button || !track) return;

    let target: typeof initialIndicator | undefined;
    let animation: ReturnType<typeof animate> | undefined;

    function updateIndicator(geometry: typeof initialIndicator) {
      indicatorRef.current = geometry;
      setIndicator(geometry);
    }

    const measure = (animateSelection: boolean) => {
      const bounds = button.getBoundingClientRect();
      const trackBounds = track.getBoundingClientRect();
      const next = { x: bounds.left - trackBounds.left, width: bounds.width, height: bounds.height };
      if (target?.x === next.x && target.width === next.width && target.height === next.height) return;
      target = next;

      animation?.stop();
      const from = indicatorRef.current;
      if (!animateSelection || !from.width || compact || getMotionPreference().matches) {
        updateIndicator(next);
        setIndicatorMoving(false);
        return;
      }

      setIndicatorMoving(true);
      // The gradient, outline, and texture cutout use the same geometry on every frame.
      animation = animate(0, 1, {
        duration: 0.42,
        ease: uiEase,
        onUpdate: (progress) =>
          updateIndicator({
            x: from.x + (next.x - from.x) * progress,
            width: from.width + (next.width - from.width) * progress,
            height: from.height + (next.height - from.height) * progress,
          }),
        onComplete: () => setIndicatorMoving(false),
      });
    };

    measure(true);
    const observer = new ResizeObserver(() => measure(false));
    observer.observe(track);
    tabRefs.current.forEach((button) => {
      if (button) observer.observe(button);
    });
    return () => {
      animation?.stop();
      observer.disconnect();
    };
  }, [activeIndex, reduced, compact]);

  useLayoutEffect(() => {
    scrollerRef.current?.resize();
    const pendingScroll = pendingPanelScrollRef.current;
    if (!pendingScroll) return;
    pendingPanelScrollRef.current = null;
    scrollPanelToTop(pendingScroll === "immediate");
  }, [displayedIndex]);

  useEffect(() => {
    function syncFromHash() {
      const id = window.location.hash.slice(1);
      if (id === "case-tabs") {
        caseNavigation.current?.show();
        return;
      }
      const index = id === "" ? 0 : tabs.findIndex((tab) => tab.id === id);
      if (!id && index === displayedIndexRef.current) return;
      if (index < 0) return;

      scrollTabButtonIntoView(index);
      if (index !== displayedIndexRef.current) {
        pendingPanelScrollRef.current = "immediate";
        setActiveIndex(index);
      } else {
        window.requestAnimationFrame(() => scrollPanelToTop(true));
      }
    }

    const initialSync = window.setTimeout(syncFromHash, 0);
    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("popstate", syncFromHash);

    return () => {
      window.clearTimeout(initialSync);
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener("popstate", syncFromHash);
    };
  }, []);

  function scrollTabButtonIntoView(index: number) {
    const reduceMotion = getMotionPreference().matches;
    const button = tabRefs.current[index];
    const viewport = trackRef.current?.parentElement;
    if (button && viewport)
      viewport.scrollTo({
        left: Math.max(0, button.offsetLeft - (viewport.clientWidth - button.offsetWidth) / 2),
        behavior: reduceMotion ? "instant" : "smooth",
      });
  }

  function scrollPanelToTop(immediate: boolean) {
    if (!panelRef.current || !barRef.current) return;
    const reduceMotion = getMotionPreference().matches;
    const offset = (parseFloat(getComputedStyle(barRef.current).top) || 0) + barRef.current.offsetHeight;
    const target = Math.max(0, panelRef.current.getBoundingClientRect().top + window.scrollY - offset);
    if (scrollerRef.current) {
      scrollerRef.current.scrollTo(target, { immediate: immediate || reduceMotion, force: true });
    } else {
      window.scrollTo({ top: target, behavior: "instant" });
    }
    caseNavigation.current?.show();
  }

  function selectTab(index: number, moveFocus = false, historyMode: "push" | "replace" = "push") {
    const isTabChange = index !== displayedIndexRef.current;
    pendingPanelScrollRef.current = isTabChange ? "immediate" : null;
    setActiveIndex(index);

    const nextHash = `#${tabs[index].id}`;
    if (historyMode === "replace") {
      window.history.replaceState(null, "", nextHash);
    } else if (window.location.hash !== nextHash) {
      window.history.pushState(null, "", nextHash);
    }

    if (moveFocus) tabRefs.current[index]?.focus({ preventScroll: true });
    scrollTabButtonIntoView(index);
    if (!isTabChange) {
      window.requestAnimationFrame(() => scrollPanelToTop(false));
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex = index;

    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;

    if (nextIndex !== index) {
      event.preventDefault();
      selectTab(nextIndex, true, "replace");
    }
  }

  const activeTab = tabs[displayedIndex];
  const outline = `M0 ${indicator.height} A10 10 0 0 0 10 ${indicator.height - 10} V11 A10 10 0 0 1 20 1 H${indicator.width} A10 10 0 0 1 ${indicator.width + 10} 11 V${indicator.height - 10} A10 10 0 0 0 ${indicator.width + 20} ${indicator.height}`;
  const cutout = `${outline} v3 H0 Z`;

  return (
    <section aria-label="Grulani case study sections">
      <div
        className={styles.tabBar}
        id="case-tabs"
        data-indicator-ready={indicator.width > 0}
        data-overflow-left={scrollEdges.left || undefined}
        data-overflow-right={scrollEdges.right || undefined}
        ref={barRef}
      >
        <svg className={styles.tabTextureMask} aria-hidden="true" width="0" height="0">
          <defs>
            <mask
              id={`${fillId}-texture`}
              maskUnits="objectBoundingBox"
              maskContentUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="100%"
              height="100%"
            >
              <rect width="10000" height="1000" fill="white" />
              <g className={styles.tabTextureCutoutRow}>
                <g ref={textureMaskOffsetRef}>
                  <path
                    className={styles.tabTextureCutout}
                    d={cutout}
                    fill="black"
                    style={{ transform: `translateX(${indicator.x - 10}px)` }}
                  />
                </g>
              </g>
            </mask>
          </defs>
        </svg>
        <div
          className={styles.tabTexture}
          aria-hidden="true"
          style={indicator.width ? { maskImage: `url(#${fillId}-texture)` } : undefined}
        >
          <canvas data-agave-strip aria-hidden="true" />
        </div>
        <div className={styles.tabList} ref={viewportRef}>
          <div
            className={styles.tabTrack}
            data-indicator-moving={indicatorMoving}
            ref={trackRef}
            role="tablist"
            aria-label="Case study sections"
          >
            <div
              className={styles.tabIndicator}
              aria-hidden="true"
              style={{
                width: indicator.width + 20,
                height: indicator.height + 1,
                transform: `translateX(${indicator.x - 10}px)`,
                opacity: indicator.width ? 1 : 0,
              }}
            >
              <div className={styles.tabBackdrop} style={{ clipPath: `url(#${fillId}-clip)` }}>
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
              <svg
                className={styles.tabIndicatorSurface}
                viewBox={`0 0 ${indicator.width + 20} ${indicator.height + 1}`}
                preserveAspectRatio="none"
              >
                <defs>
                  <mask
                    id={`${fillId}-mask`}
                    maskUnits="userSpaceOnUse"
                    x="-10000"
                    y="-16"
                    width="20000"
                    height={indicator.height + 18}
                  >
                    <rect x="-10000" y="-16" width="20000" height={indicator.height + 18} fill="white" />
                    <path d={cutout} fill="black" />
                  </mask>
                  <clipPath id={`${fillId}-clip`} clipPathUnits="objectBoundingBox">
                    <path
                      d={cutout}
                      transform={`scale(${1 / (indicator.width + 20)} ${1 / (indicator.height + 1)})`}
                    />
                  </clipPath>
                </defs>
                <g className={styles.tabBaseline} mask={`url(#${fillId}-mask)`}>
                  <path
                    d={`M-10000 ${indicator.height} H10000`}
                    fill="none"
                    stroke="var(--masthead-line)"
                    strokeWidth="1"
                    vectorEffect="non-scaling-stroke"
                  />
                </g>
                <path className={styles.tabOutline} d={outline} />
              </svg>
            </div>
            {tabs.map((tab, index) => (
              <button
                aria-controls={`${tab.id}-panel`}
                aria-selected={activeIndex === index}
                className={styles.tabButton}
                id={`${tab.id}-tab`}
                key={tab.id}
                onClick={() => selectTab(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                role="tab"
                tabIndex={activeIndex === index ? 0 : -1}
                type="button"
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        {scrollEdges.left && (
          <button
            className={`${styles.tabScroll} ${styles.tabScrollPrevious}`}
            type="button"
            aria-label="Scroll to earlier sections"
            onClick={() => scrollTabs(-1)}
          >
            <ChevronLeft aria-hidden="true" focusable="false" />
          </button>
        )}
        {scrollEdges.right && (
          <button
            className={`${styles.tabScroll} ${styles.tabScrollNext}`}
            type="button"
            aria-label="Scroll to more sections"
            onClick={() => scrollTabs(1)}
          >
            <ChevronRight aria-hidden="true" focusable="false" />
          </button>
        )}
      </div>

      <div
        aria-labelledby={`${activeTab.id}-tab`}
        className={styles.tabPanel}
        data-fading-out={fadingOut}
        id={`${activeTab.id}-panel`}
        ref={panelRef}
        role="tabpanel"
        tabIndex={0}
      >
        <Fragment key={activeTab.id}>{panels[displayedIndex]}</Fragment>
      </div>
    </section>
  );
}
