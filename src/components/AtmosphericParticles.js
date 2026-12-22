/**
 * 60-120fps Interactive Golden Feathers, Volumetric Cursor Light & Mist Engine
 * Pre-renders detailed antique-gold & champagne feather sprites onto offscreen
 * canvases once at startup and reacts physically to cursor movement & wind wake.
 */
import { soundEngine } from '../utils/soundEngine';

export function createFeatherSprite(size, primaryHex, tipHex, glowRgba, blurPx = 0) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  if (blurPx > 0 && 'filter' in ctx) {
    ctx.filter = `blur(${blurPx}px)`;
  }

  const cx = size * 0.5;
  const pad = size * 0.14;
  const topY = pad;
  const botY = size - pad;
  const len = botY - topY;

  ctx.save();

  // Subtle ambient golden aura around the feather
  const aura = ctx.createRadialGradient(cx, cx, 0, cx, cx, size * 0.46);
  aura.addColorStop(0, glowRgba);
  aura.addColorStop(1, 'rgba(212, 175, 55, 0)');
  ctx.fillStyle = aura;
  ctx.fillRect(0, 0, size, size);

  // Curved quill shaft (rachis)
  const shaftGrad = ctx.createLinearGradient(cx, botY, cx, topY);
  shaftGrad.addColorStop(0, 'rgba(212, 175, 55, 0.25)');
  shaftGrad.addColorStop(0.35, primaryHex);
  shaftGrad.addColorStop(1, tipHex);

  ctx.beginPath();
  ctx.moveTo(cx - size * 0.04, botY);
  ctx.quadraticCurveTo(cx + size * 0.03, cx, cx + size * 0.015, topY);
  ctx.strokeStyle = shaftGrad;
  ctx.lineWidth = Math.max(1.2, size * 0.02);
  ctx.lineCap = 'round';
  ctx.stroke();

  // Delicate feather barbs (left & right vanes with organic notches)
  const barbCount = 26;
  for (let i = 3; i < barbCount; i++) {
    const t = i / barbCount;
    const y = botY - t * len * 0.88;
    const curveX = cx - size * 0.04 * (1 - t) + size * 0.018 * Math.sin(t * Math.PI);

    const widthEnv = Math.sin(Math.pow(t, 0.72) * Math.PI) * size * 0.23;
    const notch = i === 11 || i === 19 ? 0.62 : 1;
    const span = widthEnv * notch;

    ctx.beginPath();
    ctx.moveTo(curveX, y);
    ctx.quadraticCurveTo(
      curveX - span * 0.55,
      y - size * 0.035,
      curveX - span,
      y - size * 0.075
    );
    ctx.strokeStyle = t > 0.68 ? tipHex : primaryHex;
    ctx.globalAlpha = 0.55 + 0.35 * Math.sin(t * Math.PI);
    ctx.lineWidth = Math.max(0.8, size * 0.012);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(curveX, y);
    ctx.quadraticCurveTo(
      curveX + span * 0.52,
      y - size * 0.03,
      curveX + span * 0.92,
      y - size * 0.068
    );
    ctx.strokeStyle = t > 0.68 ? tipHex : primaryHex;
    ctx.globalAlpha = 0.5 + 0.35 * Math.sin(t * Math.PI);
    ctx.stroke();
  }

  ctx.restore();
  return c;
}

function createGoldMoteSprite(size) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, 'rgba(255, 246, 214, 0.95)');
  grad.addColorStop(0.35, 'rgba(212, 175, 55, 0.32)');
  grad.addColorStop(1, 'rgba(212, 175, 55, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return c;
}

export class AtmosphericParticleEngine {
  constructor(options = {}) {
    this.count = options.count ?? 38;
    this.includeMist = options.includeMist ?? true;
    this.respectPortraitZone = options.respectPortraitZone ?? true;
    this.spawnFromCanopy = options.spawnFromCanopy ?? false;
    this.particles = [];
    this.width = 0;
    this.height = 0;
    this.dpr = 1;

    // Normalized parallax coordinates (-1..1)
    this.mouseX = 0;
    this.mouseY = 0;
    this.targetMouseX = 0;
    this.targetMouseY = 0;

    // Pixel-space interactive cursor state (CSS px, scaled by dpr in draw)
    this.ptrX = -9999;
    this.ptrY = -9999;
    this.smoothPtrX = -9999;
    this.smoothPtrY = -9999;
    this.prevPtrX = -9999;
    this.prevPtrY = -9999;
    this.ptrVx = 0;
    this.ptrVy = 0;
    this.ptrActive = false;
    this.ptrEnergy = 0; // peaks on mouse sweep, decays smoothly

    if (typeof document !== 'undefined') {
      this.sprites = {
        sharpFeather: createFeatherSprite(
          112,
          '#D4AF37',
          '#FFF3D1',
          'rgba(212, 175, 55, 0.16)',
          0
        ),
        softFeather: createFeatherSprite(
          128,
          '#E8B854',
          '#FFF8E7',
          'rgba(246, 231, 193, 0.2)',
          1.6
        ),
        goldMote: createGoldMoteSprite(48),
      };
    } else {
      this.sprites = {};
    }

    this.onMouseMove = (e) => {
      this.targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      this.targetMouseY = (e.clientY / window.innerHeight) * 2 - 1;
      this.ptrX = e.clientX;
      this.ptrY = e.clientY;
      this.ptrActive = true;
    };

    this.onMouseLeave = () => {
      this.ptrActive = false;
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('mousemove', this.onMouseMove, { passive: true });
      document.addEventListener('mouseleave', this.onMouseLeave);
    }
  }

  init(width, height, dpr = 1) {
    this.width = width;
    this.height = height;
    this.dpr = dpr;

    const isMobile = width / dpr < 640;
    const total = isMobile ? Math.round(this.count * 0.55) : this.count;
    this.particles = [];

    for (let i = 0; i < total; i++) {
      const roll = Math.random();
      const kind =
        roll > 0.80 ? 'softFeather' : roll > 0.35 ? 'sharpFeather' : 'goldMote';

      const baseSize =
        kind === 'softFeather'
          ? 52 + Math.random() * 34
          : kind === 'sharpFeather'
          ? 26 + Math.random() * 20
          : 6 + Math.random() * 7;

      const depth = kind === 'softFeather' ? 2 : kind === 'sharpFeather' ? 1 : 0;

      // If spawnFromCanopy, release leaves gently from top branch or left boughs
      const fromLeftBough = this.spawnFromCanopy && Math.random() < 0.35;
      const startX = this.spawnFromCanopy
        ? fromLeftBough
          ? width * (0.04 + Math.random() * 0.13)
          : width * (0.05 + Math.random() * 0.9)
        : Math.random() * width;
      const startY = this.spawnFromCanopy
        ? fromLeftBough
          ? height * (0.12 + Math.random() * 0.65)
          : height * (0.05 + Math.random() * 0.85) // initial staggered curtain distribution
        : Math.random() * height;

      this.particles.push({
        x: startX,
        y: startY,
        vx: (this.spawnFromCanopy && fromLeftBough ? 10 + Math.random() * 14 : (6 + Math.random() * 14) * (Math.random() > 0.35 ? 1 : -1)) * dpr,
        vy: (kind === 'goldMote' ? -(8 + Math.random() * 12) : 10 + Math.random() * 18) * dpr,
        ivx: 0,
        ivy: 0,
        spinImpulse: 0,
        excited: 0,
        releaseFade: 1,
        size: baseSize * dpr,
        kind,
        depth,
        alpha:
          kind === 'softFeather'
            ? 0.35 + Math.random() * 0.25
            : kind === 'sharpFeather'
            ? 0.55 + Math.random() * 0.35
            : 0.35 + Math.random() * 0.35,
        phase: Math.random() * Math.PI * 2,
        swaySpeed: 0.7 + Math.random() * 1.1,
        swayAmp: (18 + Math.random() * 26) * dpr,
        baseAngle: (Math.random() - 0.5) * 1.1,
        flutterSpeed: 0.9 + Math.random() * 1.2,
        flutterAmp: 0.28 + Math.random() * 0.22,
      });
    }
  }

  computePortraitMask(x, y, w, h) {
    if (!this.respectPortraitZone) return 1;
    const isPortrait = w < h;
    const cx = w * (isPortrait ? 0.5 : 0.25);
    const cy = h * (isPortrait ? 0.28 : 0.50);
    const rx = w * (isPortrait ? 0.34 : 0.25);
    const ry = h * (isPortrait ? 0.22 : 0.48);
    const dx = (x - cx) / rx;
    const dy = (y - cy) / ry;
    const dSq = dx * dx + dy * dy;
    if (dSq >= 1.0) return 1;
    if (dSq < 0.72) return 0;
    return (dSq - 0.72) / 0.28;
  }

  draw(ctx, w, h, dt, timeSec, breezeBoost = 0) {
    if (!this.particles.length || w === 0 || h === 0) return;

    this.mouseX += (this.targetMouseX - this.mouseX) * 0.05;
    this.mouseY += (this.targetMouseY - this.mouseY) * 0.05;

    // Smooth cursor position & velocity tracking in canvas pixels
    if (this.ptrActive && this.ptrX > -1000) {
      const targetCx = this.ptrX * this.dpr;
      const targetCy = this.ptrY * this.dpr;
      if (this.smoothPtrX < -1000) {
        this.smoothPtrX = targetCx;
        this.smoothPtrY = targetCy;
        this.prevPtrX = targetCx;
        this.prevPtrY = targetCy;
      }
      const lerp = 1 - Math.exp(-16 * dt);
      this.smoothPtrX += (targetCx - this.smoothPtrX) * lerp;
      this.smoothPtrY += (targetCy - this.smoothPtrY) * lerp;

      const dvx = (targetCx - this.prevPtrX) / Math.max(dt, 0.008);
      const dvy = (targetCy - this.prevPtrY) / Math.max(dt, 0.008);
      this.ptrVx = this.ptrVx * 0.7 + dvx * 0.3;
      this.ptrVy = this.ptrVy * 0.7 + dvy * 0.3;
      this.prevPtrX = targetCx;
      this.prevPtrY = targetCy;

      const speed = Math.hypot(this.ptrVx, this.ptrVy) / this.dpr;
      const boost = Math.min(1, speed / 950);
      this.ptrEnergy = Math.max(this.ptrEnergy * Math.exp(-2.8 * dt), 0.25 + boost * 0.75);
    } else {
      this.ptrVx *= Math.exp(-6 * dt);
      this.ptrVy *= Math.exp(-6 * dt);
      this.ptrEnergy *= Math.exp(-2.2 * dt);
    }

    ctx.save();

    if (this.includeMist) {
      const mistH = h * 0.22;
      const mistGrad = ctx.createLinearGradient(0, h - mistH, 0, h);
      mistGrad.addColorStop(0, 'rgba(10, 10, 10, 0)');
      mistGrad.addColorStop(0.6, 'rgba(22, 16, 12, 0.2)');
      mistGrad.addColorStop(1, 'rgba(10, 10, 10, 0.58)');
      ctx.fillStyle = mistGrad;
      ctx.fillRect(0, h - mistH, w, mistH);
    }

    ctx.globalCompositeOperation = 'screen';

    // Interactive volumetric Royal Burgundy & Antique Gold nebula bloom around cursor
    if (this.ptrEnergy > 0.02 && this.smoothPtrX > -1000) {
      const bgMask = this.computePortraitMask(this.smoothPtrX, this.smoothPtrY, w, h);
      if (bgMask > 0.02) {
        const radius = (230 + this.ptrEnergy * 110) * this.dpr;
        const glow = ctx.createRadialGradient(
          this.smoothPtrX,
          this.smoothPtrY,
          0,
          this.smoothPtrX,
          this.smoothPtrY,
          radius
        );
        const alphaBoost = this.ptrEnergy * bgMask;
        glow.addColorStop(0, `rgba(232, 184, 84, ${0.14 * alphaBoost})`);
        glow.addColorStop(0.28, `rgba(125, 21, 44, ${0.18 * alphaBoost})`);
        glow.addColorStop(0.62, `rgba(90, 14, 30, ${0.08 * alphaBoost})`);
        glow.addColorStop(1, 'rgba(10, 10, 10, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(this.smoothPtrX, this.smoothPtrY, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const gustRadius = 210 * this.dpr;
    const gustRadiusSq = gustRadius * gustRadius;
    const linkRadius = 155 * this.dpr;
    const linkRadiusSq = linkRadius * linkRadius;
    const nearbyNodes = [];

    const impulseDecay = Math.exp(-3.2 * dt);
    const exciteDecay = Math.exp(-2.4 * dt);
    let peakFeatherExcite = 0;

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];

      // Interactive air-wake & gentle swirl when cursor passes near a feather or mote
      if (this.ptrActive && this.smoothPtrX > -1000) {
        const dx = p.x - this.smoothPtrX;
        const dy = p.y - this.smoothPtrY;
        const dSq = dx * dx + dy * dy;

        if (dSq > 1 && dSq < gustRadiusSq) {
          const dist = Math.sqrt(dSq);
          const falloff = Math.pow(1 - dist / gustRadius, 1.5);
          const nx = dx / dist;
          const ny = dy / dist;

          // Radial air-parting + tangential swirl + cursor drag directional wake
          const pushStrength = (p.kind === 'goldMote' ? 320 : 210) * this.dpr * falloff;
          const swirlStrength = 140 * this.dpr * falloff;
          const wakeFactor = 0.16 * falloff;

          p.ivx += (nx * pushStrength - ny * swirlStrength + this.ptrVx * wakeFactor) * dt;
          p.ivy += (ny * pushStrength + nx * swirlStrength + this.ptrVy * wakeFactor) * dt;
          p.spinImpulse += ((nx * this.ptrVy - ny * this.ptrVx) * 0.00045) * falloff;
          p.excited = Math.max(p.excited, falloff);
        }
      }

      if (p.excited > peakFeatherExcite) {
        peakFeatherExcite = p.excited;
      }

      p.ivx *= impulseDecay;
      p.ivy *= impulseDecay;
      p.spinImpulse *= impulseDecay;
      p.excited *= exciteDecay;

      const sway = Math.sin(timeSec * p.swaySpeed + p.phase);
      const boostVx = p.kind === 'goldMote' ? 0 : breezeBoost * 36 * this.dpr;
      const boostVy = p.kind === 'goldMote' ? 0 : breezeBoost * 34 * this.dpr;
      p.x += (p.vx + boostVx + p.ivx + sway * p.swayAmp * (0.65 + breezeBoost * 0.3)) * dt;
      p.y += (p.vy + boostVy + p.ivy) * dt;

      p.releaseFade = Math.min(1, (p.releaseFade ?? 1) + dt * 1.4);

      const pad = p.size * 1.4;
      if (p.vy > 0 && p.y > h + pad) {
        if (this.spawnFromCanopy) {
          // Detach fresh leaf from either top canopy twigs or left trunk boughs
          if (Math.random() < 0.32) {
            p.x = w * (0.04 + Math.random() * 0.12);
            p.y = h * (0.1 + Math.random() * 0.42);
          } else {
            p.x = w * (0.04 + Math.random() * 0.92);
            p.y = h * (0.04 + Math.random() * 0.14);
          }
          p.releaseFade = 0;
        } else {
          p.y = -pad;
          p.x = Math.random() * w;
        }
      } else if (p.vy < 0 && p.y < -pad) {
        p.y = h + pad;
        p.x = Math.random() * w;
      }
      if (p.x < -pad) p.x = w + pad;
      if (p.x > w + pad) p.x = -pad;

      const parallaxMult = p.depth === 2 ? 30 : p.depth === 1 ? 16 : 6;
      const drawX = p.x - this.mouseX * parallaxMult * this.dpr;
      const drawY = p.y - this.mouseY * parallaxMult * 0.6 * this.dpr;

      const maskAlpha = this.computePortraitMask(drawX, drawY, w, h);
      if (maskAlpha <= 0.02) continue;

      if (this.ptrEnergy > 0.08 && this.smoothPtrX > -1000) {
        const pdx = drawX - this.smoothPtrX;
        const pdy = drawY - this.smoothPtrY;
        if (pdx * pdx + pdy * pdy < linkRadiusSq) {
          nearbyNodes.push({ x: drawX, y: drawY, mask: maskAlpha, excited: p.excited });
        }
      }

      const shimmer = 0.8 + 0.2 * Math.sin(timeSec * 1.8 + p.phase);
      const finalAlpha = Math.min(1, (p.alpha * shimmer + p.excited * 0.36) * maskAlpha * p.releaseFade);
      if (finalAlpha <= 0.02) continue;

      const sprite = this.sprites[p.kind];
      if (!sprite) continue;

      const tilt = p.baseAngle + sway * p.flutterAmp + p.spinImpulse;
      const rollX =
        p.kind === 'goldMote'
          ? 1 + p.excited * 0.35
          : 0.72 + 0.28 * Math.cos(timeSec * (p.flutterSpeed + p.excited * 2.2) + p.phase);

      ctx.save();
      ctx.globalAlpha = finalAlpha;
      ctx.translate(drawX, drawY);
      ctx.rotate(tilt);
      ctx.scale(rollX, 1);
      ctx.drawImage(sprite, -p.size / 2, -p.size / 2, p.size, p.size);
      ctx.restore();
    }

    // Modulate continuous soft wind-breeze & leaf flutter when sweeping feathers on main site
    const speedNorm = this.ptrActive
      ? Math.min(1, Math.hypot(this.ptrVx, this.ptrVy) / (950 * this.dpr))
      : 0;
    soundEngine.setLeafBreezeIntensity(Math.max(0.06, peakFeatherExcite * 0.6 + speedNorm * 0.35));
    if (peakFeatherExcite > 0.42 && speedNorm > 0.22) {
      soundEngine.playLeafRustle(Math.min(0.85, peakFeatherExcite * 0.65));
    }

    // Whisper-thin reactive gold filaments linking excited feathers/motes around cursor
    if (nearbyNodes.length > 1 && this.ptrEnergy > 0.1) {
      ctx.lineWidth = Math.max(0.75, 0.9 * this.dpr);
      for (let i = 0; i < nearbyNodes.length; i++) {
        const a = nearbyNodes[i];
        // Faint tether to cursor itself
        const dCursor = Math.hypot(a.x - this.smoothPtrX, a.y - this.smoothPtrY);
        if (dCursor < linkRadius) {
          const tAlpha = (1 - dCursor / linkRadius) * 0.22 * this.ptrEnergy * a.mask;
          if (tAlpha > 0.015) {
            ctx.strokeStyle = `rgba(232, 184, 84, ${tAlpha})`;
            ctx.beginPath();
            ctx.moveTo(this.smoothPtrX, this.smoothPtrY);
            ctx.lineTo(a.x, a.y);
            ctx.stroke();
          }
        }
        // Subtle link between nearby excited nodes
        for (let j = i + 1; j < nearbyNodes.length; j++) {
          const b = nearbyNodes[j];
          const dPair = Math.hypot(a.x - b.x, a.y - b.y);
          if (dPair < linkRadius * 0.85) {
            const pAlpha = (1 - dPair / (linkRadius * 0.85)) * 0.16 * this.ptrEnergy * Math.min(a.mask, b.mask);
            if (pAlpha > 0.015) {
              ctx.strokeStyle = `rgba(255, 243, 209, ${pAlpha})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }
    }

    ctx.restore();
  }

  destroy() {
    if (typeof window !== 'undefined') {
      window.removeEventListener('mousemove', this.onMouseMove);
      document.removeEventListener('mouseleave', this.onMouseLeave);
    }
  }
}
