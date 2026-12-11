"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";

type Point = {
  x: number;
  y: number;
};

// Convert points into a smooth, closed SVG path
function createSmoothPath(points: Point[]) {
  const length = points.length;

  let d = `M ${points[0].x} ${points[0].y}`;

  for (let i = 0; i < length; i++) {
    const p0 = points[(i - 1 + length) % length];
    const p1 = points[i];
    const p2 = points[(i + 1) % length];
    const p3 = points[(i + 2) % length];

    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;

    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2.x} ${p2.y}`;
  }

  return d + " Z";
}

// Generate an organic splash based on cursor movement
function createSplashPath(
  cx: number,
  cy: number,
  vx: number,
  vy: number,
  phase: number,
) {
  const speed = Math.sqrt(vx * vx + vy * vy);

  const directionX = speed > 0.025 ? vx / speed : 1;
  const directionY = speed > 0.025 ? vy / speed : 0;

  const stretch = Math.min(speed / 0.85, 1);

  const radiusX = 145;
  const radiusY = 130;
  const segments = 28;

  const points: Point[] = [];

  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2;

    // Organic shape morphing
    const organic =
      1 +
      0.075 * Math.sin(3 * angle + phase) +
      0.045 * Math.cos(5 * angle - phase * 1.3) +
      0.025 * Math.sin(8 * angle + phase * 0.7);

    // Determine whether the contour faces forward or trails behind
    const directionDot =
      Math.cos(angle) * directionX + Math.sin(angle) * directionY;

    // Stretch the trailing side more than the leading side
    const directionalStretch =
      1 +
      stretch * (directionDot < 0 ? -directionDot * 0.85 : directionDot * 0.25);

    // Slightly offset the splash behind the cursor
    const offsetX = -directionX * stretch * 14;
    const offsetY = -directionY * stretch * 14;

    points.push({
      x:
        cx + offsetX + Math.cos(angle) * radiusX * organic * directionalStretch,

      y:
        cy + offsetY + Math.sin(angle) * radiusY * organic * directionalStretch,
    });
  }

  return createSmoothPath(points);
}

export default function LiquidCursorReveal() {
  const id = useId().replace(/:/g, "");
  const maskId = `reveal-mask-${id}`;

  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  const motion = useRef({
    x: -500,
    y: -500,

    targetX: -500,
    targetY: -500,

    vx: 0,
    vy: 0,

    targetVx: 0,
    targetVy: 0,

    lastX: 0,
    lastY: 0,
    lastTime: 0,
  });

  const [size, setSize] = useState({
    width: 1,
    height: 1,
  });

  // Both portrait PNGs are 16:9 with transparent margins around the subject.
  // Compute the tight hitbox matching the visible subject inside object-contain object-bottom.
  const IMAGE_ASPECT = 16 / 9;
  const renderedHeight = Math.min(size.height, size.width / IMAGE_ASPECT);
  const renderedWidth = renderedHeight * IMAGE_ASPECT;
  const portraitBox = {
    width: renderedWidth * 0.31,
    height: renderedHeight * 0.9,
  };

  const [active, setActive] = useState(false);

  // Measure the reveal area
  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const updateSize = () => {
      setSize({
        width: container.clientWidth || 1,
        height: container.clientHeight || 1,
      });
    };

    updateSize();

    const observer = new ResizeObserver(updateSize);
    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  // Track cursor position and velocity globally so pointer-events-none doesn't block hover on layers behind
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const isInside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      if (!isInside) {
        setActive(false);
        motion.current.targetVx = 0;
        motion.current.targetVy = 0;
        return;
      }

      const scaleX = rect.width > 0 ? container.clientWidth / rect.width : 1;
      const scaleY = rect.height > 0 ? container.clientHeight / rect.height : 1;

      const x = (e.clientX - rect.left) * scaleX;
      const y = (e.clientY - rect.top) * scaleY;

      const m = motion.current;

      if (m.lastTime > 0) {
        const deltaTime = Math.max(e.timeStamp - m.lastTime, 8);

        const dx = x - m.lastX;
        const dy = y - m.lastY;

        // Velocity in pixels per millisecond
        m.targetVx = Math.max(-1.8, Math.min(1.8, dx / deltaTime));
        m.targetVy = Math.max(-1.8, Math.min(1.8, dy / deltaTime));
      }

      m.targetX = x;
      m.targetY = y;

      m.lastX = x;
      m.lastY = y;
      m.lastTime = e.timeStamp;

      setActive(true);
    };

    const handlePointerLeave = () => {
      setActive(false);

      motion.current.targetVx = 0;
      motion.current.targetVy = 0;
    };

    window.addEventListener("pointermove", handlePointerMove);
    document.documentElement.addEventListener(
      "pointerleave",
      handlePointerLeave,
    );
    window.addEventListener("blur", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener(
        "pointerleave",
        handlePointerLeave,
      );
      window.removeEventListener("blur", handlePointerLeave);
    };
  }, []);

  // Animate the splash independently from React rendering
  useEffect(() => {
    let animationFrame = 0;

    const animate = (timestamp: number) => {
      const m = motion.current;

      // Cursor inertia
      m.x += (m.targetX - m.x) * 0.22;
      m.y += (m.targetY - m.y) * 0.22;

      // Smooth velocity changes
      m.vx += (m.targetVx - m.vx) * 0.22;
      m.vy += (m.targetVy - m.vy) * 0.22;

      // Gradually remove velocity when cursor stops
      m.targetVx *= 0.88;
      m.targetVy *= 0.88;

      // Continuously morph the organic silhouette
      const phase = timestamp * 0.0008;

      const path = pathRef.current;

      if (path) {
        path.setAttribute("d", createSplashPath(m.x, m.y, m.vx, m.vy, phase));
      }

      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-x-0 bottom-0 isolate h-[70vh] w-full overflow-hidden"
    >
      {/* BASE IMAGE */}
      <div className="absolute inset-0 h-full w-full">
        <Image
          src="/base-image.png"
          alt="Portrait"
          fill
          priority
          sizes="100vw"
          className="object-contain object-bottom"
        />
      </div>

      {/* LIQUID REVEAL */}
      <svg
        className={`absolute inset-0 h-full w-full pointer-events-none transition-opacity duration-200 ${
          active ? "opacity-100" : "opacity-0"
        }`}
        viewBox={`0 0 ${size.width} ${size.height}`}
        preserveAspectRatio="none"
      >
        <defs>
          {/* ORGANIC REVEAL MASK */}
          <mask
            id={maskId}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width={size.width}
            height={size.height}
          >
            <rect width={size.width} height={size.height} fill="black" />

            {/* Animated liquid silhouette */}
            <path ref={pathRef} fill="white" d="M -500 -500 Z" />
          </mask>
        </defs>

        {/* REVEAL IMAGE - NO DISTORTION */}
        <image
          href="/reveal-image.png"
          x="0"
          y="0"
          width={size.width}
          height={size.height}
          preserveAspectRatio="xMidYMax meet"
          mask={`url(#${maskId})`}
        />
      </svg>

      {/* TIGHT HITBOX FOR TARGET CURSOR (ONLY COVERS THE PORTRAIT SUBJECT) */}
      <div
        aria-hidden="true"
        className="cursor-target pointer-events-auto absolute bottom-0 left-1/2 -translate-x-1/2"
        style={{
          width: `${portraitBox.width}px`,
          height: `${portraitBox.height}px`,
        }}
      />
    </div>
  );
}
