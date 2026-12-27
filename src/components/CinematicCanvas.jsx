import { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';
import { AtmosphericParticleEngine } from './AtmosphericParticles';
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
  const particlesRef = useRef(null);
  const lerpRef = useRef({ frameA: 0, frameB: 0, blend: 0, zoom: 1.07 });

  useImperativeHandle(ref, () => ({ state: canvasState }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (!particlesRef.current) {
      particlesRef.current = new AtmosphericParticleEngine({
        count: 46,
        includeMist: true,
        respectPortraitZone: true,
      });
    }

    let lastInitW = 0;
    let lastInitH = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = window.innerWidth * dpr;
      const nextH = window.innerHeight * dpr;
      const widthChanged = Math.abs(nextW - lastInitW) > 2;
      const majorHeightChange = Math.abs(nextH - lastInitH) > 160 * dpr;

      canvas.width = nextW;
      canvas.height = nextH;

      // Ignore minor mobile URL-bar height changes so floating particles stay seamless mid-scroll
      if (particlesRef.current && (lastInitW === 0 || widthChanged || majorHeightChange)) {
        particlesRef.current.init(canvas.width, canvas.height, dpr);
        lastInitW = nextW;
        lastInitH = nextH;
      }
    }
    resize();
    window.addEventListener('resize', resize);

    function getReadyImage(list, idx) {
      const target = list[idx];
      if (target && target.complete && target.naturalWidth > 0) return target;
      for (let offset = 1; offset < list.length; offset++) {
        const prev = list[idx - offset];
        if (prev && prev.complete && prev.naturalWidth > 0) return prev;
        const next = list[idx + offset];
        if (next && next.complete && next.naturalWidth > 0) return next;
      }
      return null;
    }

    function drawCover(ctx, img, alpha, w, h, focalX = 0.5) {
      if (!img || !img.complete || img.naturalWidth === 0 || alpha <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = alpha;

      const ir = img.naturalWidth / img.naturalHeight;
      const cr = w / h;
      const isPortrait = cr < 1.0;
      let dw, dh, dx, dy;

      if (cr > ir) {
        dw = w;
        dh = w / ir;
        dx = 0;
        dy = (h - dh) / 2;
      } else {
        // On portrait mobile viewports, stage full figure neatly in upper frame
        // so shoulders/arms/body stay clear above mobile copy and feather smoothly into #0A0A0A
        const portraitScale = cr < 0.85 ? 0.60 + 0.40 * (cr / 0.85) : 1;
        dh = h * portraitScale;
        dw = dh * ir;
        dy = isPortrait && dh < h ? Math.round(h * 0.03) : 0;
        const rawDx = w * 0.5 - dw * focalX;
        dx = Math.max(w - dw, Math.min(0, rawDx));
      }

      ctx.drawImage(img, 0, 0, img.naturalWidth, img.naturalHeight, dx, dy, dw, dh);

      if (isPortrait && dh < h) {
        const featherStart = Math.max(0, dy + dh * 0.64);
        const featherEnd = Math.min(h, dy + dh + 6);
        const feather = ctx.createLinearGradient(0, featherStart, 0, featherEnd);
        feather.addColorStop(0, 'rgba(10, 10, 10, 0)');
        feather.addColorStop(0.62, 'rgba(10, 10, 10, 0.78)');
        feather.addColorStop(1, 'rgba(10, 10, 10, 1)');
        ctx.fillStyle = feather;
        ctx.fillRect(0, featherStart, w, h - featherStart);
      }

      ctx.restore();
    }

    function drawRoyalAtmosphere(ctx, w, h) {
      const isPortrait = w / h < 1.0;
      const burgundyWash = ctx.createRadialGradient(
        w * (isPortrait ? 0.5 : 0.82),
        h * (isPortrait ? 0.22 : 0.25),
        0,
        w * (isPortrait ? 0.5 : 0.82),
        h * (isPortrait ? 0.22 : 0.25),
        Math.max(w, h) * 0.72
      );
      burgundyWash.addColorStop(0, 'rgba(90, 14, 30, 0.20)');
      burgundyWash.addColorStop(0.5, 'rgba(35, 6, 14, 0.14)');
      burgundyWash.addColorStop(1, 'rgba(10, 10, 10, 0)');
      ctx.fillStyle = burgundyWash;
      ctx.fillRect(0, 0, w, h);

      const grad = ctx.createRadialGradient(
        w * (isPortrait ? 0.5 : 0.42),
        h * (isPortrait ? 0.34 : 0.5),
        Math.min(w, h) * (isPortrait ? 0.24 : 0.3),
        w * (isPortrait ? 0.5 : 0.48),
        h * (isPortrait ? 0.42 : 0.5),
        Math.max(w, h) * 0.85
      );
      grad.addColorStop(0, 'rgba(10, 10, 10, 0.04)');
      grad.addColorStop(0.55, isPortrait ? 'rgba(10, 10, 10, 0.32)' : 'rgba(10, 10, 10, 0.45)');
      grad.addColorStop(1, isPortrait ? 'rgba(10, 10, 10, 0.82)' : 'rgba(10, 10, 10, 0.94)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }

    // Exact original pace (LERP = 0.1 per 60Hz tick, frame-rate normalized)
    const LERP = 0.1;
    let rafId;
    let lastTime = performance.now();

    function tick(timestamp) {
      const now = timestamp || performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const smooth = 1 - Math.pow(1 - LERP, dt * 60);
      const lerp = lerpRef.current;
      const target = canvasState;

      lerp.frameA += (target.frameA - lerp.frameA) * smooth;
      lerp.frameB += (target.frameB - lerp.frameB) * smooth;
      lerp.blend = target.blend;
      const targetZoom = target.revealed ? 1 : 1.07;
      lerp.zoom += (targetZoom - lerp.zoom) * (1 - Math.exp(-3.2 * dt));
      if (target.breezeBoost > 0.001) {
        target.breezeBoost *= Math.exp(-1.55 * dt);
      } else {
        target.breezeBoost = 0;
      }

      const idxA = Math.min(Math.max(Math.round(lerp.frameA), 0), TOTAL_A - 1);
      const idxB = Math.min(Math.max(Math.round(lerp.frameB), 0), TOTAL_B - 1);
      const bl = Math.min(Math.max(lerp.blend, 0), 1);

      const ctx = canvas.getContext('2d');
      const w = canvas.width;
      const h = canvas.height;
      const cr = w / h;

      // Track the 3D character's actual X center across A (0.30 -> 0.21) & B (0.21 -> 0.39)
      // on portrait/mobile screens while keeping desktop (>= 1.15 ratio) centered identically at 0.50.
      const portraitWeight = Math.max(0, Math.min(1, (1.15 - cr) / 0.3));
      const tA = lerp.frameA / (TOTAL_A - 1);
      const tB = lerp.frameB / (TOTAL_B - 1);
      const charFocalA = 0.30 - 0.09 * tA;
      const charFocalB = 0.21 + 0.18 * Math.min(1, tB * 1.15);
      const focalA = 0.5 + (charFocalA - 0.5) * portraitWeight;
      const focalB = 0.5 + (charFocalB - 0.5) * portraitWeight;

      ctx.clearRect(0, 0, w, h);

      ctx.save();
      if (lerp.zoom > 1.0005) {
        const px = w * (cr < 1 ? 0.5 : 0.25);
        const py = h * (cr < 1 ? 0.32 : 0.45);
        ctx.translate(px, py);
        ctx.scale(lerp.zoom, lerp.zoom);
        ctx.translate(-px, -py);
      }

      const imgA = getReadyImage(imagesA, idxA);
      const imgB = getReadyImage(imagesB, idxB);

      if (bl < 0.02) {
        drawCover(ctx, imgA, 1, w, h, focalA);
      } else if (bl > 0.98) {
        drawCover(ctx, imgB, 1, w, h, focalB);
      } else {
        drawCover(ctx, imgA, 1 - bl, w, h, focalA);
        drawCover(ctx, imgB, bl, w, h, focalB);
      }
      ctx.restore();

      drawRoyalAtmosphere(ctx, w, h);

      if (particlesRef.current) {
        particlesRef.current.draw(ctx, w, h, dt, now / 1000, target.breezeBoost);
      }

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      if (particlesRef.current) {
        particlesRef.current.destroy();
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
