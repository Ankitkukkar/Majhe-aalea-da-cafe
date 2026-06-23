import React, { useEffect, useRef } from "react";

interface SteamEffectProps {
  density?: number;
  height?: number;
  width?: number;
  color?: string; // e.g., "rgba(230, 210, 180, 0.05)"
  scale?: number;
}

export default function SteamEffect({
  density = 15,
  height = 300,
  width = 200,
  color = "rgba(246, 224, 181, 0.04)",
  scale = 1,
}: SteamEffectProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = width;
    canvas.height = height;

    interface Particle {
      x: number;
      y: number;
      radius: number;
      speedY: number;
      speedX: number;
      alpha: number;
      decay: number;
      angle: number;
      rotationSpeed: number;
    }

    const particles: Particle[] = [];

    // Helper to generate a single steam particle
    const createParticle = (isInitial = false): Particle => {
      return {
        x: width / 2 + (Math.random() - 0.5) * 30,
        y: isInitial ? Math.random() * height : height - Math.random() * 20,
        radius: 12 + Math.random() * 25 * scale,
        speedY: -(0.4 + Math.random() * 0.6), // float upwards
        speedX: (Math.random() - 0.5) * 0.3, // slow sway
        alpha: isInitial ? Math.random() * 0.6 : 0, // start transparent or semi-transparent
        decay: 0.001 + Math.random() * 0.002, // slow decay
        angle: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
      };
    };

    // Fill initial pool
    for (let i = 0; i < density; i++) {
      particles.push(createParticle(true));
    }

    let animationId: number;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Loop particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Update positions
        p.y += p.speedY;
        // Sway naturally using sine of y-position to simulate heavy slow vortex
        p.x += p.speedX + Math.sin(p.y * 0.02) * 0.15;
        p.angle += p.rotationSpeed;

        // Fade in initially at the bottom, then fade out gradually as it rises
        if (p.y > height - 60) {
          p.alpha = Math.min(0.7, p.alpha + 0.02);
        } else {
          p.alpha = Math.max(0, p.alpha - p.decay);
        }

        // Expand slightly as it cooler/disperses
        p.radius += 0.05;

        // Draw steam particle (radial gradient for organic look)
        if (p.alpha > 0) {
          ctx.save();
          ctx.globalAlpha = p.alpha;
          
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
          // Creamy steam warm color
          grad.addColorStop(0, color);
          grad.addColorStop(0.3, color);
          grad.addColorStop(1, "rgba(0, 0, 0, 0)");

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Reset particle if it leaves top of canvas or decays completely
        if (p.y < -p.radius * 2 || p.alpha <= 0) {
          particles[i] = createParticle(false);
        }
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [density, height, width, color, scale]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none mix-blend-screen"
      style={{ width, height }}
    />
  );
}
