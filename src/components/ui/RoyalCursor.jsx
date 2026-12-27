import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';

export default function RoyalCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState('default'); // 'default' | 'pointer' | 'lens' | 'label' | 'text'
  const [label, setLabel] = useState('');
  const [pressed, setPressed] = useState(false);

  const canvasRef = useRef(null);
  const pointerRef = useRef({
    x: -300,
    y: -300,
    active: false,
    visible: false,
    pressed: false,
    clickTrigger: false,
    movingAt: 0,
  });
  const modeRef = useRef('default');

  const rawX = useMotionValue(-200);
  const rawY = useMotionValue(-200);

  const pillX = useSpring(rawX, { damping: 30, stiffness: 520, mass: 0.14 });
  const pillY = useSpring(rawY, { damping: 30, stiffness: 520, mass: 0.14 });

  const lensX = useSpring(rawX, { damping: 24, stiffness: 260, mass: 0.25 });
  const lensY = useSpring(rawY, { damping: 24, stiffness: 260, mass: 0.25 });

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const fineMq = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 768px)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      const ok = fineMq.matches && !motionMq.matches;
      setEnabled(ok);
      document.documentElement.classList.toggle('custom-cursor-active', ok);
    };

    sync();
    fineMq.addEventListener('change', sync);
    motionMq.addEventListener('change', sync);

    return () => {
      fineMq.removeEventListener('change', sync);
      motionMq.removeEventListener('change', sync);
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, []);

  // Mouse tracking & semantic hover target detection
  useEffect(() => {
    if (!enabled) return;

    const onMove = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      pointerRef.current.x = e.clientX;
      pointerRef.current.y = e.clientY;
      pointerRef.current.active = true;
      pointerRef.current.visible = true;
      pointerRef.current.movingAt = performance.now();
      setVisible(true);
    };

    const onLeave = () => {
      pointerRef.current.visible = false;
      setVisible(false);
    };

    const onEnter = () => {
      pointerRef.current.visible = true;
      setVisible(true);
    };

    const onDown = () => {
      pointerRef.current.pressed = true;
      pointerRef.current.clickTrigger = true;
      setPressed(true);
    };

    const onUp = () => {
      pointerRef.current.pressed = false;
      setPressed(false);
    };

    const onOver = (e) => {
      const target = e.target;
      if (!target || typeof target.closest !== 'function') return;

      const labeled = target.closest('[data-cursor]');
      if (labeled) {
        setLabel(labeled.getAttribute('data-cursor') || '');
        setMode('label');
        return;
      }

      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        setLabel('');
        setMode('text');
        return;
      }

      const interactive = target.closest('a, button, [role="button"], select, label[for]');
      if (interactive) {
        setLabel('');
        setMode('pointer');
        return;
      }

      const headline = target.closest('h1, h2');
      if (headline) {
        setLabel('');
        setMode('lens');
        return;
      }

      setLabel('');
      setMode('default');
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('mouseover', onOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('mouseover', onOver);
    };
  }, [enabled, rawX, rawY]);

  // 120fps Real-Time 3D Studio-Lit Gilded Leaf / Feather Cursor + Molten Wake
  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let w = 0;
    let h = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const trailPoints = [];
    const miniFeathers = [];
    const ripples = [];
    const pollenSparks = [];

    let smoothX = -300;
    let smoothY = -300;
    let lastPosX = -300;
    let lastSpawnX = -300;
    let lastSpawnY = -300;
    let bankAngle = 0;
    let scaleCurrent = 1;
    let lastTime = performance.now();
    let rafId;

    const drawPollenOrb = (x, y, r) => {
      if (r <= 0.35) return;
      const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 0, x, y, r);
      g.addColorStop(0, '#FFFDF7');
      g.addColorStop(0.45, '#E8B854');
      g.addColorStop(1, 'rgba(122, 82, 16, 0.2)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawMiniFeather = (f, now) => {
      const age = now - f.born;
      const ratio = age / f.life;
      if (ratio >= 1) return;

      const alpha = Math.sin(Math.min(1, ratio * 3.5) * (Math.PI / 2)) * (1 - ratio);
      const px = f.x + f.vx * (age / 1000);
      const py = f.y + f.vy * (age / 1000) + 12 * (age / 1000) * (age / 1000);
      const rot = f.rot + f.vRot * (age / 1000) + Math.sin(age * 0.006) * 0.28;

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(rot);
      ctx.globalAlpha = alpha * 0.88;

      const s = f.size;
      const vane = ctx.createLinearGradient(-s * 0.4, -s * 0.5, s * 0.4, s * 0.5);
      vane.addColorStop(0, 'rgba(255, 248, 224, 0.95)');
      vane.addColorStop(0.55, 'rgba(222, 178, 68, 0.88)');
      vane.addColorStop(1, 'rgba(110, 75, 21, 0.65)');
      ctx.fillStyle = vane;

      ctx.beginPath();
      ctx.moveTo(0, -s * 0.6);
      ctx.quadraticCurveTo(s * 0.42, -s * 0.1, s * 0.06, s * 0.52);
      ctx.lineTo(0, s * 0.42);
      ctx.quadraticCurveTo(-s * 0.36, -s * 0.05, 0, -s * 0.6);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#FFF8E7';
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.62);
      ctx.lineTo(0, s * 0.64);
      ctx.stroke();
      ctx.restore();
    };

    /**
     * Renders a studio-lit, tactile 3D sculpted Gilded Leaf/Feather cursor whose luminous tip
     * aligns precisely with (x, y) while its curved blade extends down-right.
     */
    const drawRealisticGoldLeafCursor = (x, y, scale, tiltRad, isPointer, now) => {
      if (scale <= 0.05) return;

      ctx.save();
      ctx.translate(x, y);
      // Base ergonomic pointer tilt (-34 deg) + live velocity air-banking
      ctx.rotate(-0.59 + tiltRad);
      ctx.scale(scale, scale);

      const len = 30;
      const halfW = 8.4;

      // 1. Soft elevated contact drop shadow underneath blade
      ctx.save();
      ctx.translate(3.5, 5.5);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
      ctx.filter = 'blur(3.5px)';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(halfW * 1.05, len * 0.25, halfW * 0.85, len * 0.7, 0.4, len * 0.92);
      ctx.bezierCurveTo(-halfW * 0.75, len * 0.68, -halfW * 0.95, len * 0.24, 0, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // 2. Interactive pointer halo ring softly orbiting the focal tip
      if (isPointer) {
        const pulseR = 12.5 + Math.sin(now * 0.007) * 1.4;
        const halo = ctx.createRadialGradient(0, 0, pulseR - 5, 0, 0, pulseR + 3);
        halo.addColorStop(0, 'rgba(212, 175, 55, 0)');
        halo.addColorStop(0.55, 'rgba(255, 243, 209, 0.52)');
        halo.addColorStop(1, 'rgba(212, 175, 55, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(0, 0, pulseR + 3, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Left Illuminated Blade Vane (warm upper-left key-light)
      const leftGrad = ctx.createLinearGradient(-halfW, 0, 2, len);
      leftGrad.addColorStop(0, '#FFFDF7');
      leftGrad.addColorStop(0.22, '#FAE29C');
      leftGrad.addColorStop(0.62, '#D4AF37');
      leftGrad.addColorStop(1, '#7A5416');
      ctx.fillStyle = leftGrad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-halfW * 1.05, len * 0.22, -halfW * 0.9, len * 0.62, 0.2, len * 0.88);
      ctx.quadraticCurveTo(0.8, len * 0.44, 0, 0);
      ctx.closePath();
      ctx.fill();

      // 4. Right Burnished Shadow Blade Vane (sculpted bronze-amber depth & Fresnel gold edge)
      const rightGrad = ctx.createLinearGradient(0, 0, halfW, len);
      rightGrad.addColorStop(0, '#FCEAB5');
      rightGrad.addColorStop(0.35, '#B88424');
      rightGrad.addColorStop(0.78, '#5A3A0E');
      rightGrad.addColorStop(1, '#2D1B05');
      ctx.fillStyle = rightGrad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(halfW * 1.12, len * 0.24, halfW * 0.88, len * 0.68, 0.2, len * 0.88);
      ctx.quadraticCurveTo(0.8, len * 0.44, 0, 0);
      ctx.closePath();
      ctx.fill();

      // 5. Delicate micro leaf veins / feather barb striations along blade
      ctx.save();
      ctx.lineCap = 'round';
      for (let i = 1; i <= 6; i++) {
        const t = i / 7.2;
        const sy = t * len * 0.82;
        const sx = Math.sin(t * Math.PI) * 0.65;
        const span = Math.sin(Math.pow(t, 0.72) * Math.PI) * halfW * 0.78;

        // Bright vein on illuminated left half
        ctx.strokeStyle = `rgba(255, 250, 232, ${0.42 - t * 0.2})`;
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.quadraticCurveTo(sx - span * 0.55, sy + 0.6, sx - span * 0.9, sy + 2.6);
        ctx.stroke();

        // Warm gold vein on shadow right half
        ctx.strokeStyle = `rgba(232, 184, 84, ${0.34 - t * 0.14})`;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.quadraticCurveTo(sx + span * 0.5, sy + 0.8, sx + span * 0.86, sy + 2.8);
        ctx.stroke();
      }
      ctx.restore();

      // 6. Sculpted Gold Midrib Quill & Petiole Stem
      const quillGrad = ctx.createLinearGradient(0, 0, 0, len * 1.06);
      quillGrad.addColorStop(0, '#FFFFFF');
      quillGrad.addColorStop(0.35, '#FFF3D1');
      quillGrad.addColorStop(0.75, '#D4AF37');
      quillGrad.addColorStop(1, '#7A5416');
      ctx.strokeStyle = quillGrad;
      ctx.lineWidth = 1.35;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(0.8, len * 0.44, 0.2, len * 1.04);
      ctx.stroke();

      // 7. Outer Specular Bevel Rim Light
      ctx.strokeStyle = isPointer ? 'rgba(255, 248, 224, 0.9)' : 'rgba(246, 231, 193, 0.58)';
      ctx.lineWidth = isPointer ? 1.15 : 0.85;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-halfW * 1.05, len * 0.22, -halfW * 0.9, len * 0.62, 0.2, len * 0.88);
      ctx.bezierCurveTo(halfW * 0.88, len * 0.68, halfW * 1.12, len * 0.24, 0, 0);
      ctx.stroke();

      // 8. Traveling animated gold shimmer wave along blade
      const sweep = ((now * 0.00055) % 1.6) - 0.3;
      if (sweep > 0 && sweep < 1) {
        const py = sweep * len * 0.85;
        const shGrad = ctx.createRadialGradient(0, py, 0, 0, py, 5.5);
        shGrad.addColorStop(0, 'rgba(255, 255, 255, 0.65)');
        shGrad.addColorStop(1, 'rgba(255, 243, 209, 0)');
        ctx.fillStyle = shGrad;
        ctx.beginPath();
        ctx.arc(0, py, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // 9. Razor-sharp illuminated click tip spark at (0, 0)
      const tipGlow = ctx.createRadialGradient(0, 0, 0, 0, 0, isPointer ? 5.5 : 3.6);
      tipGlow.addColorStop(0, '#FFFFFF');
      tipGlow.addColorStop(0.45, 'rgba(255, 243, 209, 0.85)');
      tipGlow.addColorStop(1, 'rgba(212, 175, 55, 0)');
      ctx.fillStyle = tipGlow;
      ctx.beginPath();
      ctx.arc(0, 0, isPointer ? 5.5 : 3.6, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      ctx.clearRect(0, 0, w, h);

      const ptr = pointerRef.current;
      const curMode = modeRef.current;

      if (!ptr.visible) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      if (smoothX < -100 && ptr.x > -100) {
        smoothX = ptr.x;
        smoothY = ptr.y;
        lastPosX = ptr.x;
      }

      const posLerp = 1 - Math.exp(-42 * dt);
      smoothX += (ptr.x - smoothX) * posLerp;
      smoothY += (ptr.y - smoothY) * posLerp;

      const vx = (ptr.x - lastPosX) / Math.max(dt, 0.008);
      lastPosX = ptr.x;

      // Dynamic wind-flex banking on leaf tilt when sweeping left/right
      const targetBank = Math.max(-0.34, Math.min(0.34, vx * 0.00038));
      bankAngle += (targetBank - bankAngle) * (1 - Math.exp(-12 * dt));

      const targetScale = ptr.pressed
        ? 0.86
        : curMode === 'pointer'
          ? 1.15
          : curMode === 'label' || curMode === 'lens' || curMode === 'text'
            ? 0
            : 1;
      scaleCurrent += (targetScale - scaleCurrent) * (1 - Math.exp(-20 * dt));

      // Click shockwave + golden pollen droplets
      if (ptr.clickTrigger) {
        ptr.clickTrigger = false;
        ripples.push({ x: ptr.x, y: ptr.y, born: now, life: 520 });
        for (let i = 0; i < 6; i++) {
          const ang = (Math.PI * 2 * i) / 6 + Math.random() * 0.4;
          const spd = 28 + Math.random() * 34;
          pollenSparks.push({
            x: ptr.x,
            y: ptr.y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            size: 1.7 + Math.random() * 1.4,
            born: now,
            life: 400 + Math.random() * 180,
          });
        }
      }

      // Liquid-gold silk wake + shedding mini feathers on sweep
      if (ptr.active && now - ptr.movingAt < 85 && curMode !== 'text') {
        trailPoints.push({ x: smoothX, y: smoothY, born: now });
        if (trailPoints.length > 18) trailPoints.shift();

        const dist = Math.hypot(ptr.x - lastSpawnX, ptr.y - lastSpawnY);
        if (dist > 34) {
          lastSpawnX = ptr.x;
          lastSpawnY = ptr.y;
          miniFeathers.push({
            x: ptr.x + (Math.random() - 0.5) * 8,
            y: ptr.y + (Math.random() - 0.5) * 8,
            vx: (Math.random() - 0.5) * 26,
            vy: -14 - Math.random() * 20,
            rot: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 3.2,
            size: 7.5 + Math.random() * 5,
            born: now,
            life: 620 + Math.random() * 280,
          });
          if (miniFeathers.length > 14) miniFeathers.shift();
        }
      }

      while (trailPoints.length > 0 && now - trailPoints[0].born > 220) {
        trailPoints.shift();
      }

      // Draw gossamer gold ribbon wake
      if (trailPoints.length > 2 && curMode !== 'text' && scaleCurrent > 0.1) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let i = 1; i < trailPoints.length; i++) {
          const p0 = trailPoints[i - 1];
          const p1 = trailPoints[i];
          const ageNorm = 1 - (now - p1.born) / 220;
          const progress = i / trailPoints.length;
          const alpha = Math.max(0, Math.min(0.42, ageNorm * progress * 0.42));
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle =
            progress > 0.72
              ? `rgba(255, 243, 209, ${alpha})`
              : `rgba(212, 175, 55, ${alpha * 0.85})`;
          ctx.lineWidth = Math.max(0.45, progress * 1.9);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Draw click ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        const age = now - rp.born;
        if (age >= rp.life) {
          ripples.splice(i, 1);
          continue;
        }
        const t = age / rp.life;
        ctx.save();
        ctx.strokeStyle = `rgba(232, 184, 84, ${(1 - t) * 0.72})`;
        ctx.lineWidth = Math.max(0.6, (1 - t) * 2);
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, 6 + t * 28, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Draw click golden pollen sparks
      for (let i = pollenSparks.length - 1; i >= 0; i--) {
        const s = pollenSparks[i];
        const age = now - s.born;
        if (age >= s.life) {
          pollenSparks.splice(i, 1);
          continue;
        }
        const t = 1 - age / s.life;
        drawPollenOrb(
          s.x + s.vx * (age / 1000),
          s.y + s.vy * (age / 1000),
          s.size * t
        );
      }

      // Draw tumbling mini feathers
      for (let i = miniFeathers.length - 1; i >= 0; i--) {
        const f = miniFeathers[i];
        if (now - f.born >= f.life) {
          miniFeathers.splice(i, 1);
          continue;
        }
        drawMiniFeather(f, now);
      }

      // Draw primary sculpted 3D Gilded Leaf Cursor
      drawRealisticGoldLeafCursor(
        smoothX,
        smoothY,
        scaleCurrent,
        bankAngle,
        curMode === 'pointer',
        now
      );

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isLens = mode === 'lens';
  const isLabel = mode === 'label' && label;
  const isText = mode === 'text';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden"
    >
      {/* 1. 120fps 3D Sculpted Gilded Leaf Cursor & Silk Trail Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none"
      />

      {/* 2. Subtle Gilded Optical Halo over Display Headlines */}
      <motion.div
        style={{
          x: lensX,
          y: lensY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible && isLens ? 0.9 : 0,
          scale: isLens ? 1 : 0.45,
        }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 w-14 h-14 rounded-full border border-[var(--color-gold)]/45 bg-[radial-gradient(circle,rgba(212,175,55,0.14),transparent_70%)] pointer-events-none will-change-transform"
      />

      {/* 3. Gilded Leaf Smoked-Obsidian Action Placard for Project Accordion Slices */}
      <motion.div
        style={{ x: pillX, y: pillY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.92 : 1,
        }}
        transition={{
          opacity: { duration: 0.14 },
          scale: { type: 'spring', stiffness: 480, damping: 28 },
        }}
        className="fixed top-0 left-0 will-change-transform"
      >
        {isText ? (
          <span className="-translate-x-1/2 -translate-y-1/2 block w-[2px] h-5 bg-[var(--color-gold)] shadow-[0_0_12px_#D4AF37]" />
        ) : isLabel ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.78 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.78 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="-translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full bg-gradient-to-b from-[#241015]/95 to-[#0D090A]/95 border border-[var(--color-gold)]/70 shadow-[0_12px_28px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,248,231,0.28)] backdrop-blur-xl flex items-center gap-1.5"
            >
              {/* Miniature Gilded Leaf Crest */}
              <svg width="11" height="12" viewBox="0 0 12 14" fill="none" aria-hidden="true">
                <path
                  d="M6 1C8.8 2.8 10 5.6 9.4 8.6C8.8 10.6 7.4 11.8 6 12.2C4.6 11.8 3.2 10.6 2.6 8.6C2 5.6 3.2 2.8 6 1Z"
                  fill="url(#miniLeafPlacard)"
                />
                <path d="M6 1.5V13.5" stroke="#FFF8E7" strokeWidth="0.9" strokeLinecap="round" />
                <defs>
                  <linearGradient id="miniLeafPlacard" x1="2" y1="1" x2="10" y2="12" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFF8E7" />
                    <stop offset="55%" stopColor="#E8B854" />
                    <stop offset="100%" stopColor="#7A5416" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="font-mono text-[10px] font-medium tracking-[0.2em] uppercase text-[var(--color-parchment-light)] whitespace-nowrap">
                {label}
              </span>
            </motion.div>
          </AnimatePresence>
        ) : null}
      </motion.div>
    </div>
  );
}
