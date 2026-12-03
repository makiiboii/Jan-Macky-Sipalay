"use client";

import { useEffect, useRef, useState } from "react";

interface SmartAutoplayVideoProps {
  src: string;
  className?: string;
  poster?: string;
  ariaHidden?: boolean;
  /**
   * When false on mobile (< 768px), renders only the lightweight poster image
   * instead of mounting/decoding a heavy video stream (ideal for 4K cards in dense grids).
   */
  autoPlayOnMobile?: boolean;
}

/**
 * Global playback coordinator so mobile devices never decode multiple video streams
 * simultaneously (which chokes mobile hardware video decoders and causes scroll lag).
 * - Mobile (< 768px): at most 1 video playing at once (closest to viewport center).
 * - Desktop (>= 768px): up to 4 videos playing concurrently.
 */
type RegisteredVideo = {
  element: HTMLVideoElement;
  visible: boolean;
  ratio: number;
};

const registry = new Set<RegisteredVideo>();
let scheduleHandle = 0;

function reconcilePlayback() {
  scheduleHandle = 0;
  if (typeof window === "undefined") return;

  if (document.hidden) {
    registry.forEach((entry) => {
      if (!entry.element.paused) entry.element.pause();
    });
    return;
  }

  const isMobile = window.innerWidth < 768;
  const maxConcurrent = isMobile ? 1 : 4;
  const viewportCenter = window.innerHeight / 2;

  const visibleEntries: { entry: RegisteredVideo; distance: number }[] = [];
  registry.forEach((entry) => {
    if (entry.visible) {
      const rect = entry.element.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      visibleEntries.push({
        entry,
        distance: Math.abs(center - viewportCenter),
      });
    } else if (!entry.element.paused) {
      entry.element.pause();
    }
  });

  // Prioritize videos closest to the center of the viewport
  visibleEntries.sort((a, b) => a.distance - b.distance);

  visibleEntries.forEach(({ entry }, index) => {
    if (index < maxConcurrent) {
      if (entry.element.paused) {
        const promise = entry.element.play();
        if (promise !== undefined) {
          promise.catch(() => {
            entry.element.muted = true;
            entry.element.play().catch(() => {});
          });
        }
      }
    } else if (!entry.element.paused) {
      entry.element.pause();
    }
  });
}

function scheduleReconcile() {
  if (typeof window === "undefined" || scheduleHandle) return;
  scheduleHandle = window.requestAnimationFrame(reconcilePlayback);
}

/**
 * SmartAutoplayVideo:
 * - Defers video src attachment until near viewport (prevents downloading 15+ MP4s on initial page load)
 * - Coordinates global concurrency (max 1 active decoder on mobile, max 4 on desktop)
 * - Supports poster-only mode on mobile for ultra-heavy 4K grid cards
 * - Automatically pauses when scrolled out of view or tab is hidden
 */
export function SmartAutoplayVideo({
  src,
  className,
  poster,
  ariaHidden = false,
  autoPlayOnMobile = true,
}: SmartAutoplayVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isMobilePosterOnly, setIsMobilePosterOnly] = useState(false);

  // Determine mobile poster-only mode without SSR hydration mismatch
  useEffect(() => {
    if (autoPlayOnMobile || !poster) {
      setIsMobilePosterOnly(false);
      return;
    }
    const mql = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobilePosterOnly(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [autoPlayOnMobile, poster]);

  // Lazy-attach video src only when approaching the viewport
  useEffect(() => {
    if (isMobilePosterOnly) return;
    const node = containerRef.current;
    if (!node) return;

    if (!("IntersectionObserver" in window)) {
      setShouldLoad(true);
      return;
    }

    const loadObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldLoad(true);
            loadObserver.disconnect();
            break;
          }
        }
      },
      { rootMargin: "220px 0px" },
    );

    loadObserver.observe(node);
    return () => loadObserver.disconnect();
  }, [isMobilePosterOnly]);

  // Coordinate active playback when in viewport
  useEffect(() => {
    if (isMobilePosterOnly || !shouldLoad) return;
    const video = videoRef.current;
    if (!video) return;

    const entry: RegisteredVideo = {
      element: video,
      visible: false,
      ratio: 0,
    };
    registry.add(entry);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const item of entries) {
          entry.visible = item.isIntersecting;
          entry.ratio = item.intersectionRatio;
        }
        scheduleReconcile();
      },
      {
        threshold: [0.2, 0.5],
        rootMargin: "0px",
      },
    );

    observer.observe(video);

    const onVisibilityChange = () => scheduleReconcile();
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (!video.paused) video.pause();
      registry.delete(entry);
      scheduleReconcile();
    };
  }, [src, shouldLoad, isMobilePosterOnly]);

  if (isMobilePosterOnly && poster) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={poster}
        alt=""
        loading="lazy"
        decoding="async"
        aria-hidden={ariaHidden}
        className={className}
      />
    );
  }

  return (
    <div ref={containerRef} className="h-full w-full">
      <video
        ref={videoRef}
        src={shouldLoad ? src : undefined}
        poster={poster}
        muted
        loop
        playsInline
        preload={shouldLoad ? "metadata" : "none"}
        disablePictureInPicture
        disableRemotePlayback
        aria-hidden={ariaHidden}
        className={className}
      />
    </div>
  );
}
