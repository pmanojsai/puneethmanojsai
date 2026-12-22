import { createFeatherSprite } from './AtmosphericParticles';
import { soundEngine } from '../utils/soundEngine';

/**
 * 100% Procedural Generative Animated Golden Tree & Website Golden Feathers Engine
 * (Zero static images):
 * - Procedural mottled organic bark canvas texture + 3D cylindrical volume shading
 * - Continuous C1 Catmull-Rom S-curved trunk -> seamless overarching canopy + recursive twigs
 * - Lush matte-to-gilded 3-pass botanical canopy leaves (zero wireframe starburst pileup)
 * - Exact website Golden Feathers detaching from live swaying twigs into cursor wind physics
 */

function seededRng(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Generates an organic speckled & knotted wood-bark pattern offscreen (no vector stripe lines).
 */
function createOrganicBarkPattern(ctxTarget) {
  const c = document.createElement('canvas');
  c.width = 160;
  c.height = 160;
  const ctx = c.getContext('2d');
  const rng = seededRng(7711);

  ctx.fillStyle = '#1B1209';
  ctx.fillRect(0, 0, 160, 160);

  // Layered rough bark patches & wood grain flecks
  for (let i = 0; i < 420; i++) {
    const x = rng() * 160;
    const y = rng() * 160;
    const w = 1.5 + rng() * 4.5;
    const h = 8 + rng() * 28;
    const tone = rng();
    ctx.fillStyle =
      tone > 0.72
        ? 'rgba(84, 56, 22, 0.34)'
        : tone > 0.36
          ? 'rgba(42, 27, 12, 0.55)'
          : 'rgba(8, 5, 2, 0.65)';
    ctx.beginPath();
    ctx.ellipse(x, y, w * 0.5, h * 0.5, (rng() - 0.5) * 0.18, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle weathered bark fissures & lichen warmth
  for (let i = 0; i < 65; i++) {
    const x = rng() * 160;
    const y = rng() * 160;
    ctx.strokeStyle = rng() > 0.5 ? 'rgba(135, 96, 36, 0.22)' : 'rgba(5, 3, 1, 0.75)';
    ctx.lineWidth = 0.7 + rng() * 1.1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (rng() - 0.5) * 6, y + 10, x + (rng() - 0.5) * 4, y + 22);
    ctx.stroke();
  }

  return ctxTarget.createPattern(c, 'repeat');
}

/**
 * Generates shaded 3D botanical leaf sprites (zero spiky wireframe overlap).
 */
function createShadedLeafSprite(size, cHighlight, cMid, cShadow, veinRgba, blurPx = 0, aspect = 0.44) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  if (blurPx > 0 && 'filter' in ctx) {
    ctx.filter = `blur(${blurPx}px)`;
  }

  const cx = size * 0.5;
  const topY = size * 0.1;
  const botY = size * 0.88;
  const len = botY - topY;
  const w = size * aspect;

  ctx.save();

  // Left lit half + right deeper shaded half via asymmetrical radial/linear sheen
  const grad = ctx.createLinearGradient(cx - w, topY, cx + w * 0.9, botY);
  grad.addColorStop(0, cHighlight);
  grad.addColorStop(0.42, cMid);
  grad.addColorStop(1, cShadow);

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(cx + size * 0.02, topY);
  ctx.bezierCurveTo(
    cx + w * 1.12,
    topY + len * 0.25,
    cx + w * 0.9,
    botY - len * 0.25,
    cx,
    botY - len * 0.04
  );
  ctx.bezierCurveTo(
    cx - w * 0.86,
    botY - len * 0.24,
    cx - w * 1.05,
    topY + len * 0.26,
    cx + size * 0.02,
    topY
  );
  ctx.closePath();
  ctx.fill();

  // Subtle folded midrib crease (dark on shadow side, faint warm light on lit side)
  ctx.strokeStyle = veinRgba;
  ctx.lineWidth = Math.max(0.85, size * 0.015);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx, botY + size * 0.04);
  ctx.quadraticCurveTo(cx - size * 0.015, cx, cx + size * 0.018, topY + len * 0.05);
  ctx.stroke();

  ctx.lineWidth = Math.max(0.55, size * 0.009);
  for (let i = 2; i <= 6; i++) {
    const t = i / 7.8;
    const y = botY - len * 0.09 - t * len * 0.7;
    const span = Math.sin(Math.pow(t, 0.74) * Math.PI) * w * 0.68;
    ctx.beginPath();
    ctx.moveTo(cx, y);
    ctx.quadraticCurveTo(cx - span * 0.5, y - size * 0.016, cx - span, y - size * 0.042);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, y + size * 0.01);
    ctx.quadraticCurveTo(cx + span * 0.5, y - size * 0.012, cx + span * 0.9, y - size * 0.038);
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
  grad.addColorStop(0.35, 'rgba(212, 175, 55, 0.28)');
  grad.addColorStop(1, 'rgba(212, 175, 55, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return c;
}

function sampleCatmullRom(controls, radii, stepsPerSpan) {
  const pts = [];
  const n = controls.length;
  for (let i = 0; i < n - 1; i++) {
    const p0 = controls[Math.max(0, i - 1)];
    const p1 = controls[i];
    const p2 = controls[i + 1];
    const p3 = controls[Math.min(n - 1, i + 2)];
    const r1 = radii[i];
    const r2 = radii[i + 1];

    const startStep = i === 0 ? 0 : 1;
    for (let s = startStep; s <= stepsPerSpan; s++) {
      const t = s / stepsPerSpan;
      const t2 = t * t;
      const t3 = t2 * t;

      const x =
        0.5 *
        (2 * p1.x +
          (-p0.x + p2.x) * t +
          (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
          (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3);
      const y =
        0.5 *
        (2 * p1.y +
          (-p0.y + p2.y) * t +
          (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
          (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3);
      const r = r1 + (r2 - r1) * Math.pow(t, 0.9);
      pts.push({ x, y, r });
    }
  }
  return pts;
}

export class AnimatedTreeEngine {
  constructor() {
    this.width = 0;
    this.height = 0;
    this.dpr = 1;
    this.growth = 0;

    this.barkPattern = null;
    this.branches = [];
    this.backLeaves = [];
    this.midLeaves = [];
    this.frontLeaves = [];
    this.fallingFeathers = [];
    this.motes = [];

    this.showerActive = false;
    this.showerElapsed = 0;
    this.treeOpacity = 1;

    this.ptrX = -9999;
    this.ptrY = -9999;
    this.smoothPtrX = -9999;
    this.smoothPtrY = -9999;
    this.prevPtrX = -9999;
    this.prevPtrY = -9999;
    this.ptrVx = 0;
    this.ptrVy = 0;
    this.ptrActive = false;
    this.ptrEnergy = 0;
    this.gustWave = 0;

    if (typeof document !== 'undefined') {
      this.sprites = {
        deepShadow: createShadedLeafSprite(88, '#3B260C', '#241606', '#0D0802', 'rgba(85, 58, 22, 0.35)', 1.6, 0.34),
        warmUmber: createShadedLeafSprite(88, '#6B4817', '#422B0C', '#1C1104', 'rgba(138, 96, 36, 0.38)', 0.6, 0.32),
        antiqueGold: createShadedLeafSprite(90, '#D4AF37', '#8F621B', '#3E2709', 'rgba(246, 231, 193, 0.42)', 0, 0.31),
        burnishedGold: createShadedLeafSprite(90, '#E8B854', '#9E6E20', '#462B0A', 'rgba(255, 243, 209, 0.45)', 0, 0.28),
        sunlitRim: createShadedLeafSprite(90, '#FCE8B2', '#C9962D', '#5E3D10', 'rgba(255, 255, 255, 0.5)', 0, 0.3),
        sharpFeather: createFeatherSprite(112, '#D4AF37', '#FFF3D1', 'rgba(212, 175, 55, 0.16)', 0),
        softFeather: createFeatherSprite(128, '#E8B854', '#FFF8E7', 'rgba(246, 231, 193, 0.2)', 1.6),
        mote: createGoldMoteSprite(40),
      };
    } else {
      this.sprites = {};
    }

    this.onMouseMove = (e) => {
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

  growOrganicLimb(origin, startAngle, length, rStart, rEnd, segments, curveBias, rng) {
    const pts = [{ x: origin.x, y: origin.y, r: rStart }];
    let cx = origin.x;
    let cy = origin.y;
    let ang = startAngle;
    const stepLen = length / segments;

    for (let i = 1; i <= segments; i++) {
      const t = i / segments;
      ang += curveBias / segments + (rng() - 0.5) * 0.2;
      cx += Math.cos(ang) * stepLen;
      cy += Math.sin(ang) * stepLen;
      const knot = 1 + 0.11 * Math.sin(i * 2.1 + rng() * 0.8);
      const r = Math.max(0.75 * this.dpr, (rStart + (rEnd - rStart) * Math.pow(t, 0.84)) * knot);
      pts.push({ x: cx, y: cy, r, ang });
    }
    return pts;
  }

  init(width, height, dpr = 1) {
    this.width = width;
    this.height = height;
    this.dpr = dpr;

    const rng = seededRng(2026);
    const isMobile = width / dpr < 640;
    const scaleBase = Math.min(width, height);

    this.branches = [];
    this.backLeaves = [];
    this.midLeaves = [];
    this.frontLeaves = [];

    const rTrunkBase = Math.max(24 * dpr, scaleBase * 0.052);

    // 1. Gnarled Winding Roots anchored cleanly at left-bottom corner
    const rootHub = {
      x: width * (isMobile ? 0.012 : 0.018),
      y: height * 0.82,
    };
    const rootDefs = [
      { ang: 1.95, len: scaleBase * 0.16, r0: rTrunkBase * 0.5, curve: -0.35 },
      { ang: 1.48, len: scaleBase * 0.22, r0: rTrunkBase * 0.45, curve: 0.18 },
      { ang: 1.08, len: scaleBase * 0.24, r0: rTrunkBase * 0.42, curve: 0.42 },
      { ang: 0.78, len: scaleBase * 0.26, r0: rTrunkBase * 0.32, curve: 0.55 },
    ];
    rootDefs.forEach((rd, idx) => {
      const rPts = this.growOrganicLimb(rootHub, rd.ang, rd.len, rd.r0, 1.5 * dpr, 9, rd.curve, rng);
      this.branches.push({
        pts: rPts,
        depth: 0,
        swayAmp: 0.25 * dpr,
        swayPhase: idx,
        seed: rng(),
        revealStart: 0,
        revealEnd: 0.28,
      });
    });

    // 2. Massive Trunk Flush on Far-Left Edge -> Continuous Catmull-Rom Overarching Canopy
    const spineControls = [
      { x: width * (isMobile ? 0.0 : 0.008), y: height * 1.05 },
      { x: width * (isMobile ? 0.014 : 0.022), y: height * 0.78 },
      { x: width * (isMobile ? 0.012 : 0.02), y: height * 0.52 },
      { x: width * (isMobile ? 0.032 : 0.044), y: height * 0.28 },
      { x: width * (isMobile ? 0.085 : 0.115), y: height * 0.135 },
      { x: width * 0.26, y: height * 0.082 },
      { x: width * 0.51, y: height * 0.105 },
      { x: width * 0.76, y: height * 0.078 },
      { x: width * 1.01, y: height * 0.098 },
    ];
    const spineRadii = [
      rTrunkBase,
      rTrunkBase * 0.72,
      rTrunkBase * 0.54,
      rTrunkBase * 0.42,
      rTrunkBase * 0.33,
      rTrunkBase * 0.24,
      rTrunkBase * 0.15,
      rTrunkBase * 0.08,
      2 * dpr,
    ];
    const spinePts = sampleCatmullRom(spineControls, spineRadii, 8);
    const spineIdx = this.branches.length;
    this.branches.push({
      pts: spinePts,
      depth: 0,
      swayAmp: 5 * dpr,
      swayPhase: 0.2,
      seed: 0.42,
      revealStart: 0,
      revealEnd: 0.62,
    });

    const addSpray = (branchIdx, ptIdx, qty, spreadX, spreadY) => {
      for (let k = 0; k < qty; k++) {
        const depthRoll = rng();
        const isBack = depthRoll < 0.42;
        const isMid = !isBack && depthRoll < 0.78;
        const target = isBack ? this.backLeaves : isMid ? this.midLeaves : this.frontLeaves;
        const spriteKey = isBack
          ? rng() > 0.45
            ? 'deepShadow'
            : 'warmUmber'
          : isMid
            ? rng() > 0.5
              ? 'antiqueGold'
              : 'warmUmber'
            : rng() > 0.45
              ? 'sunlitRim'
              : 'burnishedGold';

        target.push({
          branchIdx,
          ptIdx,
          offX: (rng() - 0.5) * spreadX * dpr,
          offY: (rng() - 0.5) * spreadY * dpr,
          size: (isBack ? 18 + rng() * 16 : isMid ? 15 + rng() * 14 : 13 + rng() * 12) * dpr,
          baseAngle: (rng() - 0.5) * Math.PI * 1.5,
          flutterAmp: 0.12 + rng() * 0.16,
          flutterSpeed: 1.1 + rng() * 1.5,
          phase: rng() * Math.PI * 2,
          spriteKey,
          alpha: isBack ? 0.72 : isMid ? 0.8 : 0.9,
          growDelay: 0.34 + rng() * 0.42,
        });
      }
    };

    const spawnLimbAndTwigs = (originPt, baseAngle, len, rScale, curve, revealDelay, subCount) => {
      const limbPts = this.growOrganicLimb(
        originPt,
        baseAngle,
        len,
        originPt.r * rScale,
        1.1 * dpr,
        9,
        curve,
        rng
      );
      const limbIdx = this.branches.length;
      this.branches.push({
        pts: limbPts,
        depth: 1,
        swayAmp: (6.5 + rng() * 4) * dpr,
        swayPhase: rng() * Math.PI * 2,
        seed: rng(),
        revealStart: revealDelay,
        revealEnd: Math.min(0.95, revealDelay + 0.45),
      });

      for (let step = 4; step < limbPts.length; step += 2) {
        addSpray(limbIdx, step, isMobile ? 1 : 2, 24, 18);
      }

      for (let s = 0; s < subCount; s++) {
        const anchorIdx = Math.min(
          limbPts.length - 2,
          Math.max(2, Math.floor(((s + 1) / (subCount + 1)) * limbPts.length))
        );
        const anchor = limbPts[anchorIdx];
        const side = s % 2 === 0 ? -1 : 1;
        const twigAng = (anchor.ang ?? baseAngle) + side * (0.36 + rng() * 0.34);
        const twigLen = len * (0.35 + rng() * 0.22);

        const twigPts = this.growOrganicLimb(
          anchor,
          twigAng,
          twigLen,
          Math.max(1.1 * dpr, anchor.r * 0.56),
          0.7 * dpr,
          6,
          side * 0.35,
          rng
        );
        const twigIdx = this.branches.length;
        this.branches.push({
          pts: twigPts,
          depth: 2,
          swayAmp: (9 + rng() * 5) * dpr,
          swayPhase: rng() * Math.PI * 2,
          seed: rng(),
          revealStart: Math.min(0.75, revealDelay + 0.14),
          revealEnd: 0.96,
        });

        for (let t = 2; t < twigPts.length; t++) {
          const qty = t === twigPts.length - 1 ? (isMobile ? 2 : 3) : 1;
          addSpray(twigIdx, t, qty, 22, 18);
        }
      }
    };

    // Full left & upper-left corner crown limbs filling every inch outside the trunk curve
    const crownSpecs = [
      { frac: 0.24, ang: -2.75, len: scaleBase * 0.2, rScale: 0.55, curve: 0.24, subs: 3 },
      { frac: 0.31, ang: -2.42, len: scaleBase * 0.25, rScale: 0.65, curve: -0.22, subs: 3 },
      { frac: 0.37, ang: -2.02, len: scaleBase * 0.27, rScale: 0.72, curve: -0.28, subs: 3 },
      { frac: 0.43, ang: -1.66, len: scaleBase * 0.25, rScale: 0.74, curve: -0.3, subs: 3 },
      { frac: 0.38, ang: -0.85, len: scaleBase * 0.19, rScale: 0.5, curve: -0.4, subs: 3 },
      { frac: 0.46, ang: -1.14, len: scaleBase * 0.24, rScale: 0.68, curve: 0.42, subs: 3 },
      { frac: 0.51, ang: -0.56, len: scaleBase * 0.21, rScale: 0.62, curve: -0.32, subs: 3 },
    ];
    crownSpecs.forEach((cs) => {
      const idx = Math.floor(cs.frac * (spinePts.length - 1));
      spawnLimbAndTwigs(spinePts[idx], cs.ang, cs.len, cs.rScale, cs.curve, 0.18, cs.subs);
    });

    // Lower & mid-left outer twigs + subtle inward left twig
    const leftSideSpecs = [
      { frac: 0.10, ang: -2.85, len: scaleBase * 0.14, rScale: 0.36, curve: 0.2, subs: 2 },
      { frac: 0.16, ang: -2.6, len: scaleBase * 0.18, rScale: 0.44, curve: 0.2, subs: 3 },
      { frac: 0.22, ang: -0.48, len: scaleBase * 0.13, rScale: 0.3, curve: 0.26, subs: 2 },
    ];
    leftSideSpecs.forEach((ls) => {
      const origin = spinePts[Math.floor(ls.frac * (spinePts.length - 1))];
      spawnLimbAndTwigs(origin, ls.ang, ls.len, ls.rScale, ls.curve, 0.16, ls.subs);
    });

    // Continuous dense top-canopy boughs spanning across the entire top edge
    const canopyFracs = [0.54, 0.60, 0.66, 0.72, 0.78, 0.84, 0.90, 0.96];
    canopyFracs.forEach((frac, i) => {
      const idx = Math.min(spinePts.length - 2, Math.floor(frac * (spinePts.length - 1)));
      const anchor = spinePts[idx];
      const centerClear = frac > 0.62 && frac < 0.84;
      const upDir = centerClear || i % 2 === 0 ? -1 : 1;
      const baseAng = upDir < 0 ? -0.44 - rng() * 0.38 : 0.22 + rng() * 0.24;
      const len = scaleBase * (centerClear ? 0.16 : 0.21) * (0.85 + rng() * 0.3);
      spawnLimbAndTwigs(anchor, baseAng, len, 0.68, upDir * -0.25, 0.26 + frac * 0.2, isMobile ? 2 : 3);
    });

    // Graceful airy leaf spacing hugging top-left corner and main canopy spine
    for (let i = Math.floor(spinePts.length * 0.22); i < spinePts.length; i += 2) {
      addSpray(spineIdx, i, isMobile ? 2 : 3, 38, 28);
    }

    // 4. Falling Website Golden Feathers detaching from the tree canopy
    const fallTotal = isMobile ? 20 : 36;
    this.fallingFeathers = [];
    for (let i = 0; i < fallTotal; i++) {
      this.fallingFeathers.push(this.spawnFeatherFromCanopy(rng, true));
    }

    // 5. Rising Gold Dust Motes
    const moteCount = isMobile ? 14 : 24;
    this.motes = Array.from({ length: moteCount }, () => ({
      x: rng() * width,
      y: rng() * height,
      vx: (rng() - 0.5) * 10 * dpr,
      vy: -(6 + rng() * 12) * dpr,
      ivx: 0,
      ivy: 0,
      excited: 0,
      size: (5 + rng() * 6) * dpr,
      alpha: 0.25 + rng() * 0.35,
      phase: rng() * Math.PI * 2,
    }));
  }

  /**
   * Releases a harmonious breeze cascade of Golden Feathers & gilded leaves from the canopy,
   * settling smoothly via air drag into the exact motion cadence of Home's Golden Feathers.
   */
  triggerLeafShower() {
    if (this.showerActive) return;
    this.showerActive = true;
    this.showerElapsed = 0;
    this.gustWave = 4.2;

    const isMobile = this.width / this.dpr < 640;
    const allSources = [...this.frontLeaves, ...this.midLeaves, ...this.backLeaves];
    const targetCount = isMobile ? 52 : 96;
    const step = Math.max(1, Math.floor(allSources.length / targetCount));

    for (let i = 0; i < allSources.length && this.fallingFeathers.length < targetCount + 30; i += step) {
      const src = allSources[i];
      const br = this.branches[src.branchIdx];
      const anchor = br ? br.pts[src.ptIdx] : { x: Math.random() * this.width, y: this.height * 0.12 };
      const lx = anchor.x + src.offX;
      const ly = anchor.y + src.offY;

      // Match Home website's exact Golden Feathers sprites for seamless visual continuity
      const isSoft = Math.random() > 0.68;
      const kind = isSoft ? 'softFeather' : 'sharpFeather';
      const baseSize = isSoft ? 42 + Math.random() * 26 : 24 + Math.random() * 20;

      const targetVx = (6 + Math.random() * 14) * (Math.random() > 0.3 ? 1 : -1) * this.dpr;
      const targetVy = (14 + Math.random() * 16) * this.dpr;

      this.fallingFeathers.push({
        x: lx,
        y: ly,
        // Initial gentle puff from canopy that settles smoothly to targetVx/targetVy
        vx: targetVx + (28 + Math.random() * 44) * this.dpr,
        vy: targetVy + (52 + Math.random() * 68) * this.dpr,
        targetVx,
        targetVy,
        ivx: (Math.random() - 0.3) * 28 * this.dpr,
        ivy: 0,
        spinImpulse: (Math.random() - 0.5) * 0.8,
        excited: 0.45,
        releaseFade: 1,
        delay: Math.random() * 0.28,
        fromShower: true,
        size: (isMobile ? baseSize * 0.82 : baseSize) * this.dpr,
        kind,
        alpha: isSoft ? 0.36 + Math.random() * 0.24 : 0.58 + Math.random() * 0.32,
        phase: Math.random() * Math.PI * 2,
        swaySpeed: 0.75 + Math.random() * 1.05,
        swayAmp: (18 + Math.random() * 26) * this.dpr,
        baseAngle: (Math.random() - 0.5) * 1.1,
        flutterSpeed: 0.9 + Math.random() * 1.2,
        flutterAmp: 0.28 + Math.random() * 0.22,
      });
    }

    for (let i = 0; i < this.fallingFeathers.length; i++) {
      const f = this.fallingFeathers[i];
      if (!f.fromShower) {
        f.targetVx = f.vx;
        f.targetVy = f.vy;
        f.vx += 24 * this.dpr;
        f.vy += 45 * this.dpr;
      }
    }

    soundEngine.playLeafRustle(1.0);
  }

  /**
   * Protects the 3D character face/upper-chest zone on Hero once the backdrop clears.
   */
  computePortraitClearance(x, y, w, h) {
    if (!this.showerActive || this.showerElapsed < 0.2) return 1;
    const blend = Math.min(1, (this.showerElapsed - 0.2) / 0.3);
    const cx = w * 0.25;
    const cy = h * 0.48;
    const rx = w * 0.23;
    const ry = h * 0.45;
    const dx = (x - cx) / rx;
    const dy = (y - cy) / ry;
    const dSq = dx * dx + dy * dy;
    if (dSq >= 1.0) return 1;
    const zoneAlpha = dSq < 0.68 ? 0 : (dSq - 0.68) / 0.32;
    return 1 - blend * (1 - zoneAlpha);
  }

  getAnimatedBranchPoint(branch, ptIdx, timeSec) {
    const p = branch.pts[ptIdx];
    const t = ptIdx / Math.max(1, branch.pts.length - 1);
    const wind =
      Math.sin(timeSec * 0.78 + branch.swayPhase + t * 1.5) +
      0.42 * Math.sin(timeSec * 1.75 + branch.seed * 6 + t * 2.4);
    const gust = this.gustWave * (branch.depth === 0 ? 0.22 : branch.depth === 1 ? 0.7 : 1.15);
    const amp = (wind * branch.swayAmp + gust * this.dpr * 12) * Math.pow(t, 1.12);
    return {
      x: p.x + amp * 0.52,
      y: p.y + amp * 0.85,
      r: p.r,
    };
  }

  spawnFeatherFromCanopy(rngFn = Math.random, stagger = false) {
    const pool = this.frontLeaves.length ? this.frontLeaves : this.midLeaves;
    const source = pool[Math.floor(rngFn() * Math.max(1, pool.length))];
    const br = source ? this.branches[source.branchIdx] : null;
    const basePt = br ? br.pts[source.ptIdx] : { x: this.width * 0.5, y: this.height * 0.14 };

    const fallProgress = stagger ? rngFn() * 0.92 : 0;
    const ySpan = this.height * 0.95;
    const kind = rngFn() > 0.72 ? 'softFeather' : 'sharpFeather';
    const baseSize = kind === 'softFeather' ? 46 + rngFn() * 28 : 26 + rngFn() * 20;

    return {
      x: basePt.x + (source?.offX || 0) + fallProgress * (rngFn() - 0.35) * 140 * this.dpr,
      y: basePt.y + (source?.offY || 0) + fallProgress * ySpan,
      vx: (6 + rngFn() * 14) * (rngFn() > 0.35 ? 1 : -1) * this.dpr,
      vy: (13 + rngFn() * 18) * this.dpr,
      ivx: 0,
      ivy: 0,
      spinImpulse: 0,
      excited: 0,
      releaseFade: stagger ? 1 : 0,
      size: baseSize * this.dpr,
      kind,
      alpha: kind === 'softFeather' ? 0.36 + rngFn() * 0.24 : 0.56 + rngFn() * 0.32,
      phase: rngFn() * Math.PI * 2,
      swaySpeed: 0.75 + rngFn() * 1.1,
      swayAmp: (18 + rngFn() * 24) * this.dpr,
      baseAngle: (rngFn() - 0.5) * 1.1,
      flutterSpeed: 0.9 + rngFn() * 1.2,
      flutterAmp: 0.28 + rngFn() * 0.22,
    };
  }

  drawBranch(ctx, branch, timeSec) {
    const progress = Math.max(
      0,
      Math.min(1, (this.growth - branch.revealStart) / (branch.revealEnd - branch.revealStart))
    );
    if (progress <= 0.02) return;

    const maxIdx = Math.max(1, Math.floor(progress * (branch.pts.length - 1)));
    const animPts = [];
    for (let i = 0; i <= maxIdx; i++) {
      animPts.push(this.getAnimatedBranchPoint(branch, i, timeSec));
    }
    if (animPts.length < 2) return;

    const leftSide = [];
    const rightSide = [];
    for (let i = 0; i < animPts.length; i++) {
      const p0 = animPts[Math.max(0, i - 1)];
      const p1 = animPts[Math.min(animPts.length - 1, i + 1)];
      const ang = Math.atan2(p1.y - p0.y, p1.x - p0.x);
      const nx = -Math.sin(ang);
      const ny = Math.cos(ang);
      leftSide.push({ x: animPts[i].x + nx * animPts[i].r, y: animPts[i].y + ny * animPts[i].r });
      rightSide.push({ x: animPts[i].x - nx * animPts[i].r, y: animPts[i].y - ny * animPts[i].r });
    }

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(leftSide[0].x, leftSide[0].y);
    for (let i = 1; i < leftSide.length; i++) ctx.lineTo(leftSide[i].x, leftSide[i].y);
    for (let i = rightSide.length - 1; i >= 0; i--) ctx.lineTo(rightSide[i].x, rightSide[i].y);
    ctx.closePath();

    // 1. Procedural speckled wood bark texture pattern (zero straight cartoon lines!)
    if (!this.barkPattern) {
      this.barkPattern = createOrganicBarkPattern(ctx);
    }
    ctx.fillStyle = this.barkPattern || '#1B1209';
    ctx.fill();

    // 2. Cylindrical 3D ambient light & shadow overlay across branch thickness (zero hard yellow border!)
    const mid = animPts[Math.floor(animPts.length * 0.45)];
    const midP1 = animPts[Math.min(animPts.length - 1, Math.floor(animPts.length * 0.45) + 1)];
    const mAng = Math.atan2(midP1.y - mid.y, midP1.x - mid.x);
    const mNx = -Math.sin(mAng);
    const mNy = Math.cos(mAng);
    const span = Math.max(4, mid.r * 1.15);

    const cylShade = ctx.createLinearGradient(
      mid.x + mNx * span,
      mid.y + mNy * span,
      mid.x - mNx * span,
      mid.y - mNy * span
    );
    cylShade.addColorStop(0, 'rgba(182, 134, 52, 0.34)'); // soft warm upper rim bounce
    cylShade.addColorStop(0.28, 'rgba(30, 20, 10, 0.15)');
    cylShade.addColorStop(0.68, 'rgba(10, 6, 3, 0.62)');
    cylShade.addColorStop(1, 'rgba(4, 3, 2, 0.92)'); // underside fades softly into #070707
    ctx.fillStyle = cylShade;
    ctx.fill();

    ctx.restore();
  }

  drawLeafLayer(ctx, leaves, timeSec) {
    let peakExcite = 0;
    for (let i = 0; i < leaves.length; i++) {
      const cl = leaves[i];
      const sprout = Math.max(0, Math.min(1, (this.growth - cl.growDelay) / 0.28));
      if (sprout <= 0.02) continue;

      const br = this.branches[cl.branchIdx];
      if (!br) continue;
      const anchor = this.getAnimatedBranchPoint(br, cl.ptIdx, timeSec);
      const lx = anchor.x + cl.offX;
      const ly = anchor.y + cl.offY;

      let cursorExcite = 0;
      if (this.ptrActive && this.smoothPtrX > -1000) {
        const d = Math.hypot(lx - this.smoothPtrX, ly - this.smoothPtrY);
        if (d < 190 * this.dpr) {
          cursorExcite = Math.pow(1 - d / (190 * this.dpr), 1.5);
          if (cursorExcite > peakExcite) peakExcite = cursorExcite;
        }
      }

      const flutter = Math.sin(timeSec * (cl.flutterSpeed + cursorExcite * 3.2) + cl.phase);
      const sprite = this.sprites[cl.spriteKey];
      if (!sprite) continue;

      const drawSize = cl.size * (0.35 + 0.65 * sprout);
      ctx.save();
      ctx.globalAlpha = Math.min(1, (cl.alpha + cursorExcite * 0.18) * sprout);
      ctx.translate(lx, ly);
      ctx.rotate(cl.baseAngle + flutter * (cl.flutterAmp + cursorExcite * 0.32));
      ctx.drawImage(sprite, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
      ctx.restore();
    }
    return peakExcite;
  }

  draw(ctx, w, h, dt, timeSec) {
    if (w === 0 || h === 0) return;

    this.growth = Math.min(1, this.growth + dt * 0.9);
    let camT = 0;
    if (this.showerActive) {
      this.showerElapsed += dt;
      const rawT = Math.min(1, this.showerElapsed / 0.72);
      // Smooth cubic easeInOut camera push past the tree archway BEFORE veil lifts onto Hero portrait
      camT = rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;
      this.treeOpacity = camT < 0.45 ? 1 - camT * 0.35 : Math.max(0, 0.84 * (1 - (camT - 0.45) / 0.55));
    }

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
      this.ptrVx = this.ptrVx * 0.72 + dvx * 0.28;
      this.ptrVy = this.ptrVy * 0.72 + dvy * 0.28;
      this.prevPtrX = targetCx;
      this.prevPtrY = targetCy;

      const speed = Math.hypot(this.ptrVx, this.ptrVy) / this.dpr;
      const boost = Math.min(1, speed / 900);
      this.ptrEnergy = Math.max(this.ptrEnergy * Math.exp(-2.8 * dt), 0.25 + boost * 0.75);
      this.gustWave += ((this.ptrVx / this.dpr) * 0.003 - this.gustWave) * (1 - Math.exp(-6 * dt));
    } else {
      this.ptrVx *= Math.exp(-6 * dt);
      this.ptrVy *= Math.exp(-6 * dt);
      this.ptrEnergy *= Math.exp(-2.2 * dt);
      this.gustWave *= Math.exp(-3.5 * dt);
    }

    ctx.save();

    // Horizon Mist
    if (this.treeOpacity > 0.01) {
      ctx.save();
      ctx.globalAlpha = this.treeOpacity;
      const mistH = h * 0.2;
      const mistGrad = ctx.createLinearGradient(0, h - mistH, 0, h);
      mistGrad.addColorStop(0, 'rgba(7, 7, 7, 0)');
      mistGrad.addColorStop(1, 'rgba(18, 12, 7, 0.55)');
      ctx.fillStyle = mistGrad;
      ctx.fillRect(0, h - mistH, w, mistH);
      ctx.restore();
    }

    // Interactive Cursor Nebula Glow
    if (this.ptrEnergy > 0.02 && this.smoothPtrX > -1000 && this.treeOpacity > 0.05) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = this.treeOpacity;
      const radius = (220 + this.ptrEnergy * 100) * this.dpr;
      const glow = ctx.createRadialGradient(
        this.smoothPtrX,
        this.smoothPtrY,
        0,
        this.smoothPtrX,
        this.smoothPtrY,
        radius
      );
      glow.addColorStop(0, `rgba(232, 184, 84, ${0.14 * this.ptrEnergy})`);
      glow.addColorStop(0.28, `rgba(125, 21, 44, ${0.16 * this.ptrEnergy})`);
      glow.addColorStop(0.65, `rgba(90, 14, 30, ${0.07 * this.ptrEnergy})`);
      glow.addColorStop(1, 'rgba(7, 7, 7, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(this.smoothPtrX, this.smoothPtrY, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // PASS 1..3: Living Tree Canopy (smooth forward camera walk-through past left trunk & top bough)
    let backExcite = 0;
    let midExcite = 0;
    let frontExcite = 0;
    if (this.treeOpacity > 0.01) {
      ctx.save();
      if (this.showerActive && camT > 0) {
        const cx = w * 0.48;
        const cy = h * 0.48;
        const camScale = 1 + camT * 0.38;
        ctx.translate(cx - camT * w * 0.05, cy - camT * h * 0.07);
        ctx.scale(camScale, camScale);
        ctx.translate(-cx, -cy);
      }
      ctx.globalAlpha = this.treeOpacity;
      backExcite = this.drawLeafLayer(ctx, this.backLeaves, timeSec);

      for (let i = 0; i < this.branches.length; i++) {
        this.drawBranch(ctx, this.branches[i], timeSec);
      }

      midExcite = this.drawLeafLayer(ctx, this.midLeaves, timeSec);
      frontExcite = this.drawLeafLayer(ctx, this.frontLeaves, timeSec);
      ctx.restore();
    }

    // Acoustic canopy breeze & subtle leaf rustle feedback synced to motion
    const speedNorm = this.ptrActive
      ? Math.min(1, Math.hypot(this.ptrVx, this.ptrVy) / (900 * this.dpr))
      : 0;
    const canopyExcite = Math.max(backExcite, midExcite, frontExcite);
    const naturalSwayLevel = 0.08 + 0.07 * (0.5 + 0.5 * Math.sin(timeSec * 0.8));
    soundEngine.setLeafBreezeIntensity(Math.max(naturalSwayLevel, canopyExcite * 0.72 + speedNorm * 0.45));
    if (canopyExcite > 0.38 && speedNorm > 0.18) {
      soundEngine.playLeafRustle(Math.min(1, canopyExcite * 0.75 + speedNorm * 0.35));
    }

    // PASS 4: Exact Website Falling Golden Feathers + Motes in Screen Glow
    ctx.globalCompositeOperation = 'screen';
    const gustR = 200 * this.dpr;
    const gustRSq = gustR * gustR;
    const linkR = 145 * this.dpr;
    const linkRSq = linkR * linkR;
    const nearbyNodes = [];
    const impulseDecay = Math.exp(-3.2 * dt);
    const exciteDecay = Math.exp(-2.4 * dt);

    for (let i = this.fallingFeathers.length - 1; i >= 0; i--) {
      const p = this.fallingFeathers[i];
      if (p.delay && p.delay > 0) {
        p.delay -= dt;
        continue;
      }
      if (this.ptrActive && this.smoothPtrX > -1000) {
        const dx = p.x - this.smoothPtrX;
        const dy = p.y - this.smoothPtrY;
        const dSq = dx * dx + dy * dy;
        if (dSq > 1 && dSq < gustRSq) {
          const dist = Math.sqrt(dSq);
          const falloff = Math.pow(1 - dist / gustR, 1.5);
          const nx = dx / dist;
          const ny = dy / dist;
          p.ivx += (nx * 210 * this.dpr - ny * 130 * this.dpr + this.ptrVx * 0.16) * falloff * dt;
          p.ivy += (ny * 210 * this.dpr + nx * 130 * this.dpr + this.ptrVy * 0.16) * falloff * dt;
          p.spinImpulse += ((nx * this.ptrVy - ny * this.ptrVx) * 0.00045) * falloff;
          p.excited = Math.max(p.excited, falloff);
        }
      }

      p.ivx *= impulseDecay;
      p.ivy *= impulseDecay;
      p.spinImpulse *= impulseDecay;
      p.excited *= exciteDecay;
      p.releaseFade = Math.min(1, p.releaseFade + dt * 1.4);

      // Air-drag settles shower feathers smoothly to Home page feather velocity
      if (this.showerActive && p.targetVx !== undefined && p.targetVy !== undefined) {
        const settle = 1 - Math.exp(-1.7 * dt);
        p.vx += (p.targetVx - p.vx) * settle;
        p.vy += (p.targetVy - p.vy) * settle;
      }

      const sway = Math.sin(timeSec * p.swaySpeed + p.phase);
      p.x += (p.vx + p.ivx + sway * p.swayAmp * 0.65) * dt;
      p.y += (p.vy + p.ivy) * dt;

      if (p.y > h + p.size * 1.5 || p.x < -p.size * 2.5 || p.x > w + p.size * 2.5) {
        if (this.showerActive) {
          this.fallingFeathers.splice(i, 1);
          continue;
        }
        Object.assign(p, this.spawnFeatherFromCanopy(Math.random, false));
      }

      if (this.ptrEnergy > 0.08 && this.smoothPtrX > -1000) {
        const pdx = p.x - this.smoothPtrX;
        const pdy = p.y - this.smoothPtrY;
        if (pdx * pdx + pdy * pdy < linkRSq) {
          nearbyNodes.push(p);
        }
      }

      const sprite = this.sprites[p.kind];
      if (!sprite) continue;

      const shimmer = 0.8 + 0.2 * Math.sin(timeSec * 1.8 + p.phase);
      const portraitMask = this.computePortraitClearance(p.x, p.y, w, h);
      // Smoothly cross-dissolve remaining shower feathers into Home's layer over the final 0.7s
      const showerFade = this.showerActive
        ? Math.max(0, 1 - Math.max(0, this.showerElapsed - 1.6) / 0.75)
        : 1;
      const alpha = Math.min(
        1,
        (p.alpha * shimmer + p.excited * 0.36) *
          p.releaseFade *
          portraitMask *
          showerFade *
          Math.min(1, this.growth * 1.5)
      );
      if (alpha <= 0.02) continue;

      const rollX = 0.72 + 0.28 * Math.cos(timeSec * (p.flutterSpeed + p.excited * 2.2) + p.phase);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.baseAngle + sway * p.flutterAmp + p.spinImpulse);
      ctx.scale(rollX, 1);
      ctx.drawImage(sprite, -p.size / 2, -p.size / 2, p.size, p.size);
      ctx.restore();
    }

    for (let i = 0; i < this.motes.length; i++) {
      const m = this.motes[i];
      if (this.ptrActive && this.smoothPtrX > -1000) {
        const dx = m.x - this.smoothPtrX;
        const dy = m.y - this.smoothPtrY;
        const dSq = dx * dx + dy * dy;
        if (dSq > 1 && dSq < gustRSq) {
          const dist = Math.sqrt(dSq);
          const falloff = Math.pow(1 - dist / gustR, 1.5);
          m.ivx += ((dx / dist) * 280 * this.dpr + this.ptrVx * 0.14) * falloff * dt;
          m.ivy += ((dy / dist) * 280 * this.dpr + this.ptrVy * 0.14) * falloff * dt;
          m.excited = Math.max(m.excited, falloff);
        }
      }

      m.ivx *= impulseDecay;
      m.ivy *= impulseDecay;
      m.excited *= exciteDecay;

      m.x += (m.vx + m.ivx + Math.sin(timeSec + m.phase) * 8 * this.dpr) * dt;
      m.y += (m.vy + m.ivy) * dt;

      if (m.y < -20) {
        m.y = h + 20;
        m.x = Math.random() * w;
      }
      if (m.x < -20) m.x = w + 20;
      if (m.x > w + 20) m.x = -20;

      if (this.ptrEnergy > 0.08 && this.smoothPtrX > -1000) {
        const pdx = m.x - this.smoothPtrX;
        const pdy = m.y - this.smoothPtrY;
        if (pdx * pdx + pdy * pdy < linkRSq) {
          nearbyNodes.push(m);
        }
      }

      ctx.save();
      ctx.globalAlpha = Math.min(1, m.alpha + m.excited * 0.45) * (this.showerActive ? this.treeOpacity : 1);
      ctx.drawImage(this.sprites.mote, m.x - m.size / 2, m.y - m.size / 2, m.size, m.size);
      ctx.restore();
    }

    if (nearbyNodes.length > 1 && this.ptrEnergy > 0.12) {
      ctx.lineWidth = Math.max(0.75, 0.9 * this.dpr);
      for (let i = 0; i < nearbyNodes.length; i++) {
        const a = nearbyNodes[i];
        const dc = Math.hypot(a.x - this.smoothPtrX, a.y - this.smoothPtrY);
        const ta = (1 - dc / linkR) * 0.22 * this.ptrEnergy;
        if (ta > 0.015) {
          ctx.strokeStyle = `rgba(232, 184, 84, ${ta})`;
          ctx.beginPath();
          ctx.moveTo(this.smoothPtrX, this.smoothPtrY);
          ctx.lineTo(a.x, a.y);
          ctx.stroke();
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
