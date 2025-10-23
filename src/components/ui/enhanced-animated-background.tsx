'use client';

import { useEffect, useRef } from 'react';

interface EnhancedAnimatedBackgroundProps {
  variant?: 'tech-circuit' | 'floating-shapes' | 'network-nodes' | 'code-rain' | 'geometric-flow' | 'testimonial-bubbles';
  className?: string;
  opacity?: number;
  speed?: number;
  color?: string;
}

export default function EnhancedAnimatedBackground({ 
  variant = 'floating-shapes', 
  className = '', 
  opacity = 0.1,
  speed = 1,
  color = '#3b82f6'
}: EnhancedAnimatedBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let elements: Array<any> = [];
    let time = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initElements();
    };

    const hexToRgb = (hex: string) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      } : { r: 59, g: 130, b: 246 };
    };

    const rgb = hexToRgb(color);

    const initElements = () => {
      elements = [];
      
      switch (variant) {
        case 'tech-circuit':
          // Circuit board pattern with moving connections
          for (let i = 0; i < 20; i++) {
            elements.push({
              x: Math.random() * canvas.width,
              y: Math.random() * canvas.height,
              targetX: Math.random() * canvas.width,
              targetY: Math.random() * canvas.height,
              progress: Math.random(),
              speed: 0.002 + Math.random() * 0.003,
              size: 2 + Math.random() * 3,
              connections: []
            });
          }
          break;

        case 'floating-shapes':
          // Floating geometric shapes
          for (let i = 0; i < 15; i++) {
            elements.push({
              x: Math.random() * canvas.width,
              y: Math.random() * canvas.height,
              vx: (Math.random() - 0.5) * 0.5 * speed,
              vy: (Math.random() - 0.5) * 0.5 * speed,
              size: 20 + Math.random() * 40,
              rotation: Math.random() * Math.PI * 2,
              rotationSpeed: (Math.random() - 0.5) * 0.02 * speed,
              shape: Math.floor(Math.random() * 3), // 0: circle, 1: triangle, 2: square
              opacity: 0.3 + Math.random() * 0.4
            });
          }
          break;

        case 'network-nodes':
          // Network of connected nodes
          for (let i = 0; i < 25; i++) {
            elements.push({
              x: Math.random() * canvas.width,
              y: Math.random() * canvas.height,
              vx: (Math.random() - 0.5) * 0.3 * speed,
              vy: (Math.random() - 0.5) * 0.3 * speed,
              size: 3 + Math.random() * 4,
              pulse: Math.random() * Math.PI * 2,
              pulseSpeed: 0.02 + Math.random() * 0.03
            });
          }
          break;

        case 'code-rain':
          // Matrix-style code rain
          for (let i = 0; i < 30; i++) {
            elements.push({
              x: Math.random() * canvas.width,
              y: Math.random() * canvas.height - canvas.height,
              speed: 1 + Math.random() * 3,
              length: 10 + Math.random() * 20,
              chars: Array.from({length: 20}, () => String.fromCharCode(33 + Math.random() * 94))
            });
          }
          break;

        case 'geometric-flow':
          // Flowing geometric patterns
          for (let i = 0; i < 12; i++) {
            elements.push({
              x: Math.random() * canvas.width,
              y: Math.random() * canvas.height,
              angle: Math.random() * Math.PI * 2,
              radius: 30 + Math.random() * 50,
              speed: 0.01 + Math.random() * 0.02,
              size: 15 + Math.random() * 25,
              phase: Math.random() * Math.PI * 2
            });
          }
          break;

        case 'testimonial-bubbles':
          // Gentle floating bubbles
          for (let i = 0; i < 20; i++) {
            elements.push({
              x: Math.random() * canvas.width,
              y: Math.random() * canvas.height,
              vx: (Math.random() - 0.5) * 0.2 * speed,
              vy: -0.2 - Math.random() * 0.3 * speed,
              size: 10 + Math.random() * 30,
              opacity: 0.1 + Math.random() * 0.3,
              wobble: Math.random() * Math.PI * 2,
              wobbleSpeed: 0.01 + Math.random() * 0.02
            });
          }
          break;
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.016;

      switch (variant) {
        case 'tech-circuit':
          elements.forEach((element, i) => {
            // Move towards target
            element.progress += element.speed;
            if (element.progress >= 1) {
              element.x = element.targetX;
              element.y = element.targetY;
              element.targetX = Math.random() * canvas.width;
              element.targetY = Math.random() * canvas.height;
              element.progress = 0;
            } else {
              const dx = element.targetX - element.x;
              const dy = element.targetY - element.y;
              element.x += dx * element.speed;
              element.y += dy * element.speed;
            }

            // Draw node
            ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${opacity})`;
            ctx.beginPath();
            ctx.arc(element.x, element.y, element.size, 0, Math.PI * 2);
            ctx.fill();

            // Draw connections to nearby nodes
            elements.forEach((other, j) => {
              if (i !== j) {
                const distance = Math.sqrt((element.x - other.x) ** 2 + (element.y - other.y) ** 2);
                if (distance < 150) {
                  const alpha = (1 - distance / 150) * opacity * 0.5;
                  ctx.strokeStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
                  ctx.lineWidth = 1;
                  ctx.beginPath();
                  ctx.moveTo(element.x, element.y);
                  ctx.lineTo(other.x, other.y);
                  ctx.stroke();
                }
              }
            });
          });
          break;

        case 'floating-shapes':
          elements.forEach(element => {
            // Update position
            element.x += element.vx;
            element.y += element.vy;
            element.rotation += element.rotationSpeed;

            // Wrap around screen
            if (element.x < -element.size) element.x = canvas.width + element.size;
            if (element.x > canvas.width + element.size) element.x = -element.size;
            if (element.y < -element.size) element.y = canvas.height + element.size;
            if (element.y > canvas.height + element.size) element.y = -element.size;

            ctx.save();
            ctx.translate(element.x, element.y);
            ctx.rotate(element.rotation);
            ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${element.opacity * opacity})`;

            // Draw different shapes
            ctx.beginPath();
            if (element.shape === 0) {
              // Circle
              ctx.arc(0, 0, element.size / 2, 0, Math.PI * 2);
            } else if (element.shape === 1) {
              // Triangle
              ctx.moveTo(0, -element.size / 2);
              ctx.lineTo(-element.size / 2, element.size / 2);
              ctx.lineTo(element.size / 2, element.size / 2);
              ctx.closePath();
            } else {
              // Square
              ctx.rect(-element.size / 2, -element.size / 2, element.size, element.size);
            }
            ctx.fill();
            ctx.restore();
          });
          break;

        case 'network-nodes':
          elements.forEach((element, i) => {
            // Update position
            element.x += element.vx;
            element.y += element.vy;
            element.pulse += element.pulseSpeed;

            // Bounce off edges
            if (element.x <= 0 || element.x >= canvas.width) element.vx *= -1;
            if (element.y <= 0 || element.y >= canvas.height) element.vy *= -1;

            // Keep in bounds
            element.x = Math.max(0, Math.min(canvas.width, element.x));
            element.y = Math.max(0, Math.min(canvas.height, element.y));

            // Draw pulsing node
            const pulseSize = element.size + Math.sin(element.pulse) * 2;
            ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${opacity})`;
            ctx.beginPath();
            ctx.arc(element.x, element.y, pulseSize, 0, Math.PI * 2);
            ctx.fill();

            // Draw connections
            elements.forEach((other, j) => {
              if (i < j) {
                const distance = Math.sqrt((element.x - other.x) ** 2 + (element.y - other.y) ** 2);
                if (distance < 120) {
                  const alpha = (1 - distance / 120) * opacity * 0.3;
                  ctx.strokeStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
                  ctx.lineWidth = 0.5;
                  ctx.beginPath();
                  ctx.moveTo(element.x, element.y);
                  ctx.lineTo(other.x, other.y);
                  ctx.stroke();
                }
              }
            });
          });
          break;

        case 'testimonial-bubbles':
          elements.forEach(element => {
            // Update position with wobble
            element.wobble += element.wobbleSpeed;
            element.x += element.vx + Math.sin(element.wobble) * 0.1;
            element.y += element.vy;

            // Reset when off screen
            if (element.y < -element.size) {
              element.y = canvas.height + element.size;
              element.x = Math.random() * canvas.width;
            }
            if (element.x < -element.size) element.x = canvas.width + element.size;
            if (element.x > canvas.width + element.size) element.x = -element.size;

            // Draw bubble
            ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${element.opacity * opacity})`;
            ctx.beginPath();
            ctx.arc(element.x, element.y, element.size, 0, Math.PI * 2);
            ctx.fill();

            // Add subtle glow
            ctx.strokeStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${element.opacity * opacity * 0.5})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          });
          break;
      }

      animationId = requestAnimationFrame(animate);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, [variant, opacity, speed, color]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ zIndex: -1 }}
    />
  );
}