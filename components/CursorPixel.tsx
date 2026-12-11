"use client";

import { useEffect, useRef } from "react";

type Pixel = {
  x: number;
  y: number;
  life: number;
  size: number;
  angle: number;
  speed: number;
};

export default function CursorPixel() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const mouse = useRef({
    x: -100,
    y: -100,
    lastX: -100,
    lastY: -100,
    angle: 0,
    active: false,
  });

  const pixels = useRef<Pixel[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrame = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    // -------------------------
    // Canvas setup
    // -------------------------

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    window.addEventListener("resize", resize);

    // -------------------------
    // Mouse movement
    // -------------------------

    const handleMouseMove = (e: MouseEvent) => {
      const dx = e.clientX - mouse.current.lastX;
      const dy = e.clientY - mouse.current.lastY;

      if (Math.abs(dx) + Math.abs(dy) > 0.5) {
        mouse.current.angle = Math.atan2(dy, dx);
      }

      mouse.current.lastX = e.clientX;
      mouse.current.lastY = e.clientY;

      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      mouse.current.active = true;
    };

    const handleMouseLeave = () => {
      mouse.current.active = false;
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    // -------------------------
    // Spawn pixel particles
    // -------------------------

    const spawnPixels = () => {
      if (!mouse.current.active) return;

      // Don't spawn too many
      if (pixels.current.length > 100) return;

      const angle = mouse.current.angle;

      // Spawn behind Pac-Man
      const distance = 18;

      const x =
        mouse.current.x -
        Math.cos(angle) * distance +
        (Math.random() - 0.5) * 10;

      const y =
        mouse.current.y -
        Math.sin(angle) * distance +
        (Math.random() - 0.5) * 10;

      pixels.current.push({
        x,
        y,
        life: 1,
        size: Math.random() > 0.7 ? 5 : 3,
        angle: Math.random() * Math.PI * 2,
        speed: 0.2 + Math.random() * 0.8,
      });
    };

    // -------------------------
    // Draw Pac-Man
    // -------------------------

    const drawPacman = (time: number) => {
      if (!mouse.current.active) return;

      const x = mouse.current.x;
      const y = mouse.current.y;

      const radius = 15;

      /*
       * Mouth animation.
       *
       * Creates a simple open/close cycle.
       */
      const mouth = 0.15 + Math.abs(Math.sin(time * 0.012)) * 0.35;

      /*
       * Pac-Man starts facing right.
       * Rotate it toward cursor movement.
       */
      ctx.save();

      ctx.translate(x, y);
      ctx.rotate(mouse.current.angle);

      // Pixel-ish shadow
      ctx.globalAlpha = 0.15;
      ctx.fillStyle = "#000";
      ctx.fillRect(-radius + 3, -radius + 3, radius * 2, radius * 2);

      ctx.globalAlpha = 1;

      // -------------------------
      // Pac-Man body
      // -------------------------

      ctx.fillStyle = "#FFD84D";

      ctx.beginPath();

      ctx.moveTo(0, 0);

      ctx.arc(0, 0, radius, mouth, Math.PI * 2 - mouth);

      ctx.closePath();
      ctx.fill();

      // -------------------------
      // Pixel eye
      // -------------------------

      ctx.fillStyle = "#111";

      ctx.fillRect(3, -8, 4, 4);

      ctx.restore();
    };

    // -------------------------
    // Draw pixel trail
    // -------------------------

    const drawPixels = () => {
      for (let i = pixels.current.length - 1; i >= 0; i--) {
        const pixel = pixels.current[i];

        pixel.life -= 0.018;

        pixel.x += Math.cos(pixel.angle) * pixel.speed;
        pixel.y += Math.sin(pixel.angle) * pixel.speed;

        if (pixel.life <= 0) {
          pixels.current.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = pixel.life * 0.7;

        ctx.fillStyle = "#FFD84D";

        ctx.fillRect(
          Math.round(pixel.x / 3) * 3,
          Math.round(pixel.y / 3) * 3,
          pixel.size,
          pixel.size,
        );
      }

      ctx.globalAlpha = 1;
    };

    // -------------------------
    // Animation loop
    // -------------------------

    const animate = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      spawnPixels();

      drawPixels();

      drawPacman(time);

      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);

    // -------------------------
    // Cleanup
    // -------------------------

    return () => {
      cancelAnimationFrame(animationFrame);

      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="
        fixed
        inset-0
        w-100%
        h-screen
        pointer-events-none
        z-[9999]
      "
    />
  );
}
