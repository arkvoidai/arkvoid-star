import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../lib/lenis';
import { createAuroraGLProgram } from '../../shaders/auroraMistShader';

export interface AuroraShaderCanvasProps {
  className?: string;
}

type NavigatorWithMemory = Navigator & {
  deviceMemory?: number;
};

function getDeviceTier(): 'skip' | 'low' | 'full' {
  if (typeof navigator === 'undefined') return 'full';
  const cores = navigator.hardwareConcurrency ?? 8;
  const mem = (navigator as NavigatorWithMemory).deviceMemory ?? 8;
  if (cores <= 2 || mem <= 2) return 'skip';
  if (cores <= 4 || mem <= 4) return 'low';
  return 'full';
}

export const AuroraShaderCanvas: React.FC<AuroraShaderCanvasProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [webglReady, setWebglReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  const pointerTarget = useRef({ x: 0.55, y: 0.42 });
  const pointerCurrent = useRef({ x: 0.55, y: 0.42 });
  const inViewRef = useRef(true);

  useEffect(() => {
    const tier = getDeviceTier();
    if (reducedMotion || tier === 'skip') {
      setWebglFailed(true);
      return;
    }

    let cancelled = false;
    let cleanupImpl: (() => void) | null = null;

    const bootShaderAfterFirstPaint = () => {
      if (cancelled) return;
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      let gl: WebGLRenderingContext | null = null;
      try {
        gl =
          (canvas.getContext('webgl', {
            alpha: false,
            antialias: false,
            depth: false,
            stencil: false,
            powerPreference: 'low-power',
          }) as WebGLRenderingContext | null) ||
          (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null);
      } catch {
        gl = null;
      }

      if (!gl) {
        setWebglFailed(true);
        return;
      }

      const aurora = createAuroraGLProgram(gl);
      if (!aurora) {
        setWebglFailed(true);
        return;
      }

      setWebglReady(true);

      const isMobileViewport = () => window.innerWidth < 768;

      const resize = () => {
        const rect = container.getBoundingClientRect();
        const maxDpr = tier === 'low' ? 1 : 1.5;
        const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
        const scale = tier === 'low' ? 0.42 : isMobileViewport() ? 0.52 : 0.7;
        const w = Math.max(120, Math.floor(rect.width * dpr * scale));
        const h = Math.max(120, Math.floor(rect.height * dpr * scale));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        gl?.viewport(0, 0, w, h);
      };

      resize();

      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
      ro?.observe(container);

      let rafId = 0;
      const start = performance.now();

      const renderFrame = (now: number) => {
        if (cancelled || !inViewRef.current || document.visibilityState === 'hidden' || !gl) {
          rafId = 0;
          return;
        }

        const elapsed = (now - start) * 0.001;
        const driftX = 0.52 + Math.sin(elapsed * 0.18) * 0.08;
        const driftY = 0.46 + Math.cos(elapsed * 0.14) * 0.06;

        pointerCurrent.current.x +=
          ((pointerTarget.current.x || driftX) - pointerCurrent.current.x) * 0.04;
        pointerCurrent.current.y +=
          ((pointerTarget.current.y || driftY) - pointerCurrent.current.y) * 0.04;

        gl.useProgram(aurora.program);
        gl.bindBuffer(gl.ARRAY_BUFFER, aurora.positionBuffer);
        gl.enableVertexAttribArray(aurora.aPosition);
        gl.vertexAttribPointer(aurora.aPosition, 2, gl.FLOAT, false, 0, 0);

        if (aurora.uTime) gl.uniform1f(aurora.uTime, elapsed);
        if (aurora.uResolution) gl.uniform2f(aurora.uResolution, canvas.width, canvas.height);
        if (aurora.uPointer) {
          gl.uniform2f(aurora.uPointer, pointerCurrent.current.x, pointerCurrent.current.y);
        }

        gl.drawArrays(gl.TRIANGLES, 0, 6);
        rafId = requestAnimationFrame(renderFrame);
      };

      const startLoop = () => {
        if (!rafId && inViewRef.current && document.visibilityState !== 'hidden') {
          rafId = requestAnimationFrame(renderFrame);
        }
      };

      const stopLoop = () => {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      };

      const io =
        typeof IntersectionObserver !== 'undefined'
          ? new IntersectionObserver(
              ([entry]) => {
                inViewRef.current = entry.isIntersecting;
                if (entry.isIntersecting) startLoop();
                else stopLoop();
              },
              { threshold: 0.02 },
            )
          : null;
      io?.observe(container);

      const onVisibility = () => {
        if (document.visibilityState === 'hidden') stopLoop();
        else startLoop();
      };
      document.addEventListener('visibilitychange', onVisibility);

      const onPointerMove = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        const rect = container.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        pointerTarget.current.x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
        pointerTarget.current.y = Math.min(
          1,
          Math.max(0, 1 - (e.clientY - rect.top) / rect.height),
        );
      };

      const onDeviceOrientation = (e: DeviceOrientationEvent) => {
        if (e.gamma === null || e.beta === null) return;
        const nx = 0.5 + Math.max(-30, Math.min(30, e.gamma)) / 90;
        const ny = 0.5 + Math.max(-30, Math.min(30, e.beta - 35)) / 90;
        pointerTarget.current.x = nx;
        pointerTarget.current.y = ny;
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      if (typeof window !== 'undefined' && 'DeviceOrientationEvent' in window) {
        window.addEventListener('deviceorientation', onDeviceOrientation, { passive: true });
      }

      startLoop();

      const onContextLost = (e: Event) => {
        e.preventDefault();
        stopLoop();
        setWebglFailed(true);
      };
      canvas.addEventListener('webglcontextlost', onContextLost);

      cleanupImpl = () => {
        stopLoop();
        ro?.disconnect();
        io?.disconnect();
        document.removeEventListener('visibilitychange', onVisibility);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('deviceorientation', onDeviceOrientation);
        canvas.removeEventListener('webglcontextlost', onContextLost);
        gl?.deleteBuffer(aurora.positionBuffer);
        gl?.deleteProgram(aurora.program);
      };
    };

    // Defer shader compilation until after first paint
    let deferTimer = 0;
    const rafBoot = requestAnimationFrame(() => {
      deferTimer = window.setTimeout(bootShaderAfterFirstPaint, 32);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafBoot);
      window.clearTimeout(deferTimer);
      cleanupImpl?.();
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`.trim()}
      style={{
        background:
          'radial-gradient(96% 78% at 80% 18%, rgba(156, 196, 255, 0.56) 0%, rgba(122, 92, 255, 0.22) 38%, rgba(42, 59, 255, 0.10) 62%, #F4F5F8 100%)',
      }}
    >
      {!webglFailed ? (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block transition-opacity duration-500"
          style={{ opacity: webglReady ? 1 : 0 }}
        />
      ) : null}
    </div>
  );
};
