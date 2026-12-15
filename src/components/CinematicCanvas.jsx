import { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';
import { Network3DSystem } from './NetworkSystem';
import { canvasState } from './canvasState';

const TOTAL_A = 74;
const TOTAL_B = 69;

const imagesA = [];
const imagesB = [];
let imagesLoaded = false;

function ensureImagesLoaded() {
  if (imagesLoaded) return;
  imagesLoaded = true;

  for (let i = 1; i <= TOTAL_A; i++) {
    const img = new Image();
    img.src = `/pic/ezgif-1c8e53b2e1acb458-jpg/ezgif-frame-${String(i).padStart(3, '0')}.jpg`;
    imagesA.push(img);
  }
  for (let i = 1; i <= TOTAL_B; i++) {
    const img = new Image();
    img.src = `/pic/ezgif-1186f1d6b5d633e8-jpg/ezgif-frame-${String(i).padStart(3, '0')}.jpg`;
    imagesB.push(img);
  }
}

ensureImagesLoaded();

const CinematicCanvas = forwardRef((_props, ref) => {
  const canvasRef = useRef(null);
  const networkRef = useRef(null);
  const lerpRef = useRef({ frameA: 0, frameB: 0, blend: 0 });

  useImperativeHandle(ref, () => ({ state: canvasState }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (!networkRef.current) {
      networkRef.current = new Network3DSystem();
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      if (networkRef.current) {
        networkRef.current.init(canvas.width, canvas.height, dpr);
      }
    }
    resize();
    window.addEventListener('resize', resize);

    function drawCover(ctx, img, alpha, w, h) {
      if (!img || !img.complete || img.naturalWidth === 0) return;
      ctx.save();
      ctx.globalAlpha = alpha;

      const ir = img.naturalWidth / img.naturalHeight;
      const cr = w / h;
      let dw, dh, dx, dy;
      if (cr > ir) {
        dw = w;
        dh = w / ir;
        dx = 0;
        dy = (h - dh) / 2;
      } else {
        dh = h;
        dw = h * ir;
        dy = 0;
        dx = (w - dw) / 2;
      }

      ctx.drawImage(img, 0, 0, img.naturalWidth, img.naturalHeight, dx, dy, dw, dh);
      ctx.restore();
    }

    function drawRoyalAtmosphere(ctx, w, h) {
      // Subtle deep burgundy editorial velvet wash on top-right / bottom-left edges
      const burgundyWash = ctx.createRadialGradient(
        w * 0.82,
        h * 0.25,
        0,
        w * 0.82,
        h * 0.25,
        Math.max(w, h) * 0.72
      );
      burgundyWash.addColorStop(0, 'rgba(90, 14, 30, 0.20)');
      burgundyWash.addColorStop(0.5, 'rgba(35, 6, 14, 0.14)');
      burgundyWash.addColorStop(1, 'rgba(10, 10, 10, 0)');
      ctx.fillStyle = burgundyWash;
      ctx.fillRect(0, 0, w, h);

      // Deep Obsidian radial vignette
      const grad = ctx.createRadialGradient(
        w * 0.42,
        h * 0.5,
        Math.min(w, h) * 0.3,
        w * 0.48,
        h * 0.5,
        Math.max(w, h) * 0.85
      );
      grad.addColorStop(0, 'rgba(10, 10, 10, 0.04)');
      grad.addColorStop(0.55, 'rgba(10, 10, 10, 0.45)');
      grad.addColorStop(1, 'rgba(10, 10, 10, 0.94)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }

    const LERP = 0.1;
    let rafId;

    function tick(timestamp) {
      const lerp = lerpRef.current;
      const target = canvasState;

      lerp.frameA += (target.frameA - lerp.frameA) * LERP;
      lerp.frameB += (target.frameB - lerp.frameB) * LERP;
      lerp.blend += (target.blend - lerp.blend) * LERP;

      const idxA = Math.min(Math.max(Math.round(lerp.frameA), 0), TOTAL_A - 1);
      const idxB = Math.min(Math.max(Math.round(lerp.frameB), 0), TOTAL_B - 1);
      const bl = Math.min(Math.max(lerp.blend, 0), 1);

      const ctx = canvas.getContext('2d');
      const w = canvas.width;
      const h = canvas.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      ctx.clearRect(0, 0, w, h);

      if (bl < 0.02) {
        drawCover(ctx, imagesA[idxA], 1, w, h);
      } else if (bl > 0.98) {
        drawCover(ctx, imagesB[idxB], 1, w, h);
      } else {
        drawCover(ctx, imagesA[idxA], 1 - bl, w, h);
        drawCover(ctx, imagesB[idxB], bl, w, h);
      }

      drawRoyalAtmosphere(ctx, w, h);

      if (networkRef.current) {
        networkRef.current.draw(ctx, w, h, timestamp || performance.now(), dpr);
      }

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      if (networkRef.current) {
        networkRef.current.destroy();
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: -20,
        display: 'block',
        pointerEvents: 'none',
        backgroundColor: '#0A0A0A',
      }}
    />
  );
});

CinematicCanvas.displayName = 'CinematicCanvas';
export default CinematicCanvas;
