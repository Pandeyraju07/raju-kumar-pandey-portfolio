"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type FlowFieldBackgroundProps = {
  className?: string;
  color?: string;
  trailOpacity?: number;
  particleCount?: number;
  speed?: number;
  bgColor?: string;
};

/**
 * Soft particle flow field for a premium dark hero atmosphere.
 * Original implementation inspired by modern space-portfolio aesthetics.
 */
export function FlowFieldBackground({
  className,
  color = "#818cf8",
  trailOpacity = 0.12,
  particleCount = 1400,
  speed = 0.95,
  bgColor = "7,7,17",
}: FlowFieldBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const isMobile = window.innerWidth < 640;
    const count = isMobile ? Math.floor(particleCount * 0.35) : particleCount;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 2);
    const frameInterval = isMobile ? 1000 / 30 : 0;

    let width = container.clientWidth;
    let height = container.clientHeight;
    let animationFrameId = 0;
    let lastFrame = 0;
    const mouse = { x: -1000, y: -1000 };

    class Particle {
      x = 0;
      y = 0;
      vx = 0;
      vy = 0;
      age = 0;
      life = 100;

      constructor() {
        this.reset(true);
      }

      reset(randomAge = false) {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = 0;
        this.vy = 0;
        this.age = randomAge ? Math.random() * 100 : 0;
        this.life = Math.random() * 200 + 100;
      }

      update() {
        const angle = (Math.cos(this.x * 0.005) + Math.sin(this.y * 0.005)) * Math.PI;
        this.vx += Math.cos(angle) * 0.2 * speed;
        this.vy += Math.sin(angle) * 0.2 * speed;

        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 150) {
          const force = (150 - distance) / 150;
          this.vx -= dx * force * 0.05;
          this.vy -= dy * force * 0.05;
        }

        this.x += this.vx;
        this.y += this.vy;
        this.vx *= 0.95;
        this.vy *= 0.95;
        this.age += 1;
        if (this.age > this.life) this.reset();

        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;
      }

      draw() {
        const alpha = Math.max(0, 1 - this.age / this.life);
        ctx!.fillStyle = color;
        ctx!.globalAlpha = alpha * 0.85;
        ctx!.beginPath();
        ctx!.arc(this.x, this.y, 1.1, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    let particles: Particle[] = [];

    function resize() {
      width = container!.clientWidth;
      height = container!.clientHeight;
      canvas!.width = Math.floor(width * dpr);
      canvas!.height = Math.floor(height * dpr);
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = Array.from({ length: count }, () => new Particle());
    }

    function onMouseMove(event: MouseEvent) {
      const rect = canvas!.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
    }

    function onMouseLeave() {
      mouse.x = -1000;
      mouse.y = -1000;
    }

    function tick(now: number) {
      animationFrameId = requestAnimationFrame(tick);
      if (frameInterval && now - lastFrame < frameInterval) return;
      lastFrame = now;

      ctx!.fillStyle = `rgba(${bgColor},${trailOpacity})`;
      ctx!.globalAlpha = 1;
      ctx!.fillRect(0, 0, width, height);

      for (const particle of particles) {
        particle.update();
        particle.draw();
      }
      ctx!.globalAlpha = 1;
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);
    animationFrameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [bgColor, color, particleCount, speed, trailOpacity]);

  return (
    <div
      ref={containerRef}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <canvas ref={canvasRef} className="size-full" />
    </div>
  );
}
