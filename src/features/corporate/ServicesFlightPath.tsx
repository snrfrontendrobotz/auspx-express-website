"use client";

import { useEffect, useRef, useState } from "react";

const DESKTOP_VIEWBOX = "0 0 1200 640";
const DESKTOP_PATH =
  "M 54 62 " +
  "C 165 54, 260 70, 380 60 " +
  "C 500 50, 620 66, 745 56 " +
  "C 870 46, 985 58, 1075 72 " +
  "C 1148 84, 1178 128, 1162 184 " +
  "C 1146 238, 1086 264, 1094 320 " +
  "C 1102 378, 1164 414, 1152 480 " +
  "C 1142 534, 1106 574, 1076 608";

const MOBILE_VIEWBOX = "0 0 400 540";
const MOBILE_PATH =
  "M 28 44 " +
  "C 96 38, 168 50, 240 42 " +
  "C 304 35, 348 46, 366 70 " +
  "C 382 92, 378 128, 364 158 " +
  "C 350 188, 368 220, 362 254";

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function ServicesFlightPath() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<SVGGElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 760px)");
    const syncViewport = () => setIsMobile(mobileQuery.matches);
    syncViewport();

    mobileQuery.addEventListener("change", syncViewport);
    return () => mobileQuery.removeEventListener("change", syncViewport);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const path = pathRef.current;
    const plane = planeRef.current;
    if (!container || !path || !plane) return;

    const section = container.closest("section");
    if (!section) return;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const totalLength = path.getTotalLength();

    const applyPlaneAtProgress = (progress: number) => {
      const clamped = clamp(progress, 0, 1);
      const distance = clamped * totalLength;
      const point = path.getPointAtLength(distance);

      // Sample a small symmetric window around the point for smooth, continuous rotation.
      const delta = 4;
      const prev = path.getPointAtLength(Math.max(0, distance - delta));
      const next = path.getPointAtLength(Math.min(totalLength, distance + delta));
      const angle = Math.atan2(next.y - prev.y, next.x - prev.x) * (180 / Math.PI);

      // Fade out smoothly as the nose enters the final foreground cloud.
      const fadeStart = 0.82;
      const fadeEnd = 0.98;
      const opacity =
        clamped <= fadeStart
          ? 1
          : clamp(1 - (clamped - fadeStart) / (fadeEnd - fadeStart), 0, 1);

      const scale = isMobile ? 0.73 : 1;
      plane.setAttribute(
        "transform",
        `translate(${point.x.toFixed(2)} ${point.y.toFixed(2)}) rotate(${angle.toFixed(2)}) scale(${scale})`
      );
      plane.style.opacity = opacity.toFixed(3);
    };

    if (reducedMotionQuery.matches) {
      applyPlaneAtProgress(0);
      return;
    }

    let rafId = 0;

    const updateFromScroll = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;

      const startY = viewportHeight * 0.85;
      const endY = -rect.height * 0.35;
      const rawProgress = (startY - rect.top) / (startY - endY);
      applyPlaneAtProgress(rawProgress);
    };

    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateFromScroll);
    };

    updateFromScroll();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [isMobile]);

  const viewBox = isMobile ? MOBILE_VIEWBOX : DESKTOP_VIEWBOX;
  const d = isMobile ? MOBILE_PATH : DESKTOP_PATH;

  return (
    <div ref={containerRef} className="ae-flight-overlay" aria-hidden="true">
      <svg
        className="ae-flight-svg"
        viewBox={viewBox}
        preserveAspectRatio="xMidYMin meet"
        fill="none"
      >
        <defs>
          <radialGradient id="ae-cloud-soft" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="65%" stopColor="#f5f6fe" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#eaecfc" stopOpacity="0.45" />
          </radialGradient>
          <radialGradient id="ae-cloud-full" cx="48%" cy="44%" r="56%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
            <stop offset="68%" stopColor="#eef0fd" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#dfe3fa" stopOpacity="0.65" />
          </radialGradient>
        </defs>

        {/* Faint background cloud near the upper-right bend (trail stays visible through it) */}
        {!isMobile && (
          <g transform="translate(1078 68)" opacity="0.62">
            <path
              d="M -38 8 C -46 -4, -34 -20, -18 -18 C -10 -30, 12 -32, 22 -18 C 36 -20, 48 -8, 44 6 C 52 16, 42 28, 26 26 L -24 26 C -38 26, -46 16, -38 8 Z"
              fill="url(#ae-cloud-soft)"
              stroke="#eaecfc"
              strokeWidth="1"
            />
          </g>
        )}

        {/* Dotted freehand-style flight path */}
        <path
          ref={pathRef}
          d={d}
          className="ae-flight-trail"
          strokeLinecap="round"
          strokeDasharray="1.5 9.5"
        />

        {/* Straight top-down modern passenger jet (~60px long on desktop, ~44px on mobile), pivot at (0, 0), nose pointing right (+x) */}
        <g
          ref={planeRef}
          className="ae-flight-plane"
          transform={isMobile ? "translate(28 44) scale(0.73)" : "translate(54 62) scale(1)"}
        >
          {/* Matching swept wings (deep navy) */}
          <path
            d="M 8 -3.5 L -9 -26.5 L -14.5 -26.5 L -3.5 -3.5 Z"
            fill="#14143e"
          />
          <path
            d="M 8 3.5 L -9 26.5 L -14.5 26.5 L -3.5 3.5 Z"
            fill="#14143e"
          />

          {/* Electric-blue wing tip accents */}
          <path d="M -9 -26.5 L -14.5 -26.5 L -12.8 -22.5 L -7.6 -22.5 Z" fill="#303fba" />
          <path d="M -9 26.5 L -14.5 26.5 L -12.8 22.5 L -7.6 22.5 Z" fill="#303fba" />

          {/* One small engine under each wing */}
          <rect x="0.5" y="-14.5" width="7.5" height="3.2" rx="1.6" fill="#14143e" />
          <rect x="0.5" y="11.3" width="7.5" height="3.2" rx="1.6" fill="#14143e" />

          {/* Two short tail stabilisers (deep navy) */}
          <path
            d="M -20 -2 L -27.5 -11 L -30 -11 L -24.5 -2 Z"
            fill="#14143e"
          />
          <path
            d="M -20 2 L -27.5 11 L -30 11 L -24.5 2 Z"
            fill="#14143e"
          />

          {/* Slim fuselage with rounded nose, tapering toward the tail (off-white) */}
          <path
            d="M -29.5 -1.4 C -20 -3.2, 4 -4.2, 19 -3.6 C 25.5 -3.1, 30 -1.6, 30 0 C 30 1.6, 25.5 3.1, 19 3.6 C 4 4.2, -20 3.2, -29.5 1.4 C -30.3 0.8, -30.3 -0.8, -29.5 -1.4 Z"
            fill="#f7f7fc"
            stroke="#14143e"
            strokeWidth="1.1"
          />

          {/* Single dark cockpit mark behind the nose */}
          <path
            d="M 20.5 -1.7 C 23.2 -1.3, 24.8 -0.6, 25 0 C 24.8 0.6, 23.2 1.3, 20.5 1.7 C 21.3 0.6, 21.3 -0.6, 20.5 -1.7 Z"
            fill="#14143e"
          />
        </g>

        {/* Secondary light cloud along the lower-right S-curve (desktop only) */}
        {!isMobile && (
          <g transform="translate(1148 392)" opacity="0.52">
            <path
              d="M -28 6 C -34 -3, -24 -14, -12 -12 C -5 -22, 12 -22, 18 -11 C 28 -12, 36 -2, 32 7 C 37 14, 29 22, 17 20 L -18 20 C -29 20, -34 12, -28 6 Z"
              fill="url(#ae-cloud-soft)"
              stroke="#eaecfc"
              strokeWidth="0.9"
            />
          </g>
        )}

        {/* Fuller foreground cloud at the end of the path so the plane flies into it */}
        <g transform={isMobile ? "translate(358 254)" : "translate(1072 602)"}>
          <path
            d={
              isMobile
                ? "M -34 7 C -41 -3, -30 -16, -15 -14 C -7 -25, 13 -25, 20 -13 C 32 -14, 41 -3, 37 8 C 43 16, 33 25, 20 23 L -22 23 C -34 23, -41 14, -34 7 Z"
                : "M -48 10 C -58 -4, -42 -24, -22 -21 C -10 -36, 18 -37, 29 -20 C 46 -22, 59 -6, 54 10 C 62 22, 48 34, 29 32 L -31 32 C -48 32, -57 20, -48 10 Z"
            }
            fill="url(#ae-cloud-full)"
            stroke="#dfe3fa"
            strokeWidth="1.1"
          />
        </g>
      </svg>
    </div>
  );
}
