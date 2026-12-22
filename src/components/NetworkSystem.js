/**
 * 3D Connected Gold Network System (Refined High-Fidelity Edition)
 * 
 * Refinements:
 * - 1.5–2x increased visibility on primary connecting lines for clear desktop readability
 * - Secondary and distant connections remain subtle and atmospheric
 * - Nodes near character pushed further into far-left negative space
 * - Hard exclusion shield around character's face, hair, and body
 * - Strengthened architectural constellations in upper-right and far-right negative spaces
 * - Strict typography protection shielding headings, role text, and CTAs
 * - Preserved node brightness and gentle organic 3D drift
 */

// ─── WARM GOLD COLOR PALETTE ──────────────────────────────────────────────────
const GOLD_PRIMARY   = '225, 185, 75';   // #e1b94b - Rich warm gold
const GOLD_LUMINOUS  = '248, 218, 120';  // #f8da78 - Medium bright warm gold
const GOLD_HIGHLIGHT = '255, 235, 160';  // #ffeba0 - Luminous highlight core
const GOLD_AMBER     = '210, 150, 45';   // #d2962d - Warm amber halo
const GOLD_DEEP      = '185, 130, 30';   // #b9821e - Deep gold edge

export class Network3DSystem {
  constructor() {
    this.nodes = [];
    this.connections = [];
    this.width = 0;
    this.height = 0;
    this.dpr = 1;

    // Camera & Parallax State
    this.camTargetX = 0;
    this.camTargetY = 0;
    this.camCurrentX = 0;
    this.camCurrentY = 0;
    this.fov = 460;

    this.handleMouseMove = this.onMouseMove.bind(this);
    if (typeof window !== 'undefined') {
      window.addEventListener('mousemove', this.handleMouseMove, { passive: true });
    }
  }

  onMouseMove(e) {
    if (!this.width || !this.height) return;
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    this.camTargetX = nx * 45;
    this.camTargetY = ny * 30;
  }

  /**
   * Initializes structured clusters with distinct node hierarchies
   */
  init(width, height, dpr = 1) {
    this.width = width;
    this.height = height;
    this.dpr = dpr;

    this.nodes = [];
    this.connections = [];

    const isMobile = width / dpr < 640;
    const isTablet = width / dpr >= 640 && width / dpr < 1024;

    // Refined Cluster Configs:
    // Cluster A: Upper-Right (Strengthened constellation above hero title)
    // Cluster B: Far-Right Edge (Strengthened vertical backbone down the right margin)
    // Cluster C: Left-Edge (Pushed firmly outward to x ~ -0.91 to guarantee zero overlap with character)
    // Cluster D: Lower-Right (Floor constellation below CTA buttons)
    const clusterConfigs = [
      {
        id: 'A',
        name: 'Upper-Right',
        count: isMobile ? 5 : isTablet ? 8 : 13,
        cx: 0.68, cy: -0.74, cz: 140,
        rx: 0.25, ry: 0.15, rz: 110,
      },
      {
        id: 'B',
        name: 'Far-Right Edge',
        count: isMobile ? 5 : isTablet ? 8 : 14,
        cx: 0.88, cy: 0.05, cz: 170,
        rx: 0.10, ry: 0.45, rz: 140,
      },
      {
        id: 'C',
        name: 'Left Edge',
        count: isMobile ? 3 : isTablet ? 5 : 8,
        cx: -0.91, cy: -0.20, cz: 210,
        rx: 0.07, ry: 0.38, rz: 130,
      },
      {
        id: 'D',
        name: 'Lower-Right',
        count: isMobile ? 3 : isTablet ? 5 : 8,
        cx: 0.64, cy: 0.80, cz: 220,
        rx: 0.24, ry: 0.14, rz: 120,
      }
    ];

    let globalNodeIndex = 0;

    clusterConfigs.forEach((cluster) => {
      for (let i = 0; i < cluster.count; i++) {
        const theta = (i / cluster.count) * Math.PI * 2 + (Math.random() * 0.4 - 0.2);
        const rad = Math.sqrt((i + 0.5) / cluster.count);
        
        const nx = cluster.cx + Math.cos(theta) * rad * cluster.rx;
        const ny = cluster.cy + Math.sin(theta) * rad * cluster.ry;
        const nz = cluster.cz + ((i % 3) - 1) * (cluster.rz * 0.5) + (Math.random() * 30 - 15);

        // Maintained Node Brightness & Sizing Hierarchy (No global brightening)
        let tier;
        let baseRadius;
        let baseAlpha;

        if (globalNodeIndex % 14 === 0) {
          tier = 1; // 5% Highlight
          baseRadius = 4.8;
          baseAlpha = 1.0;
        } else if (globalNodeIndex % 4 === 0) {
          tier = 2; // 25% Medium Bright
          baseRadius = 3.6;
          baseAlpha = 0.90;
        } else {
          tier = 3; // 70% Standard Warm Gold
          baseRadius = 2.4;
          baseAlpha = 0.78;
        }

        this.nodes.push({
          id: globalNodeIndex,
          clusterId: cluster.id,
          tier,
          baseX: nx,
          baseY: ny,
          baseZ: Math.max(50, Math.min(480, nz)),

          x: 0,
          y: 0,
          z: 0,
          projX: 0,
          projY: 0,
          projScale: 1,
          depthAlpha: 1,
          exclAlpha: 1,

          baseRadius,
          baseAlpha,
          pulseSpeed: Math.random() * 0.0012 + 0.0007,
          pulseOffset: Math.random() * Math.PI * 2,

          // Organic gentle harmonic drift
          driftW1: Math.random() * 0.00035 + 0.00018,
          driftW2: Math.random() * 0.00045 + 0.00022,
          driftW3: Math.random() * 0.00040 + 0.00020,
          driftPhi1: Math.random() * Math.PI * 2,
          driftPhi2: Math.random() * Math.PI * 2,
          driftPhi3: Math.random() * Math.PI * 2,
          driftAmpX: Math.random() * 0.030 + 0.015,
          driftAmpY: Math.random() * 0.030 + 0.015,
          driftAmpZ: Math.random() * 18 + 8,
        });

        globalNodeIndex++;
      }
    });

    this.buildClusterConnections();
  }

  /**
   * Connects nodes within clusters and builds subtle inter-cluster bridge connections
   */
  buildClusterConnections() {
    this.connections = [];
    const n = this.nodes.length;
    if (n < 2) return;

    const maxConnectionsPerNode = 3;
    const connectionCounts = new Array(n).fill(0);

    // 1. Intra-Cluster Connections
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const nodeA = this.nodes[i];
        const nodeB = this.nodes[j];

        if (nodeA.clusterId === nodeB.clusterId) {
          const dx = nodeA.baseX - nodeB.baseX;
          const dy = nodeA.baseY - nodeB.baseY;
          const dz = (nodeA.baseZ - nodeB.baseZ) / 300;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          // Within-cluster threshold
          if (dist < 0.48) {
            if (
              connectionCounts[i] < maxConnectionsPerNode &&
              connectionCounts[j] < maxConnectionsPerNode
            ) {
              const isPrimary = (nodeA.tier <= 2 || nodeB.tier <= 2);
              this.connections.push({
                i,
                j,
                maxDist: 0.50,
                type: isPrimary ? 'primary' : 'secondary',
              });
              connectionCounts[i]++;
              connectionCounts[j]++;
            }
          }
        }
      }
    }

    // 2. Inter-Cluster Bridges (Upper-Right <-> Far-Right <-> Lower-Right)
    const bridges = [
      { from: 'A', to: 'B' },
      { from: 'B', to: 'D' },
      { from: 'A', to: 'D' }
    ];

    bridges.forEach(({ from, to }) => {
      let bestPair = null;
      let minDist = Infinity;

      for (let i = 0; i < n; i++) {
        if (this.nodes[i].clusterId !== from) continue;
        for (let j = 0; j < n; j++) {
          if (this.nodes[j].clusterId !== to) continue;

          const dx = this.nodes[i].baseX - this.nodes[j].baseX;
          const dy = this.nodes[i].baseY - this.nodes[j].baseY;
          const dz = (this.nodes[i].baseZ - this.nodes[j].baseZ) / 300;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < minDist) {
            minDist = dist;
            bestPair = { i, j, dist };
          }
        }
      }

      if (bestPair && minDist < 0.85) {
        this.connections.push({
          i: bestPair.i,
          j: bestPair.j,
          maxDist: 0.88,
          type: 'distant',
        });
      }
    });
  }

  /**
   * Refined Exclusion Zone Calculation:
   * Provides complete protection for Character (face, hair, body) and Typography (headings, roles, CTAs)
   */
  getExclusionFactor(screenX, screenY, w, h) {
    // 1. Character Exclusion Shield (Guarding face, hair, and body on left side)
    const charCenterX = w * 0.30;
    const charCenterY = h * 0.52;
    const charRadiusX = w * 0.26; // Expanded envelope
    const charRadiusY = h * 0.48;

    const dxChar = (screenX - charCenterX) / charRadiusX;
    const dyChar = (screenY - charCenterY) / charRadiusY;
    const distCharSq = dxChar * dxChar + dyChar * dyChar;

    if (distCharSq < 1.0) {
      if (distCharSq < 0.72) return 0; // Total absolute exclusion
      return (distCharSq - 0.72) / 0.28;
    }

    // 2. Hero Typography & CTA Exclusion (PUNEETH MANOJ SAI, role, descriptions, CTAs)
    const textLeft = w * 0.44;
    const textRight = w * 0.96;
    const textTop = h * 0.22;
    const textBottom = h * 0.86;

    if (
      screenX >= textLeft &&
      screenX <= textRight &&
      screenY >= textTop &&
      screenY <= textBottom
    ) {
      // Near text core: zero lines/nodes. Near edges: soft falloff
      const padX = Math.min(screenX - textLeft, textRight - screenX) / (w * 0.08);
      const padY = Math.min(screenY - textTop, textBottom - screenY) / (h * 0.08);
      const edgeFactor = Math.min(1, Math.min(padX, padY));
      return Math.max(0, 1 - edgeFactor);
    }

    // 3. Navigation Bar Protection (Top 85px)
    if (screenY < 85 * this.dpr) {
      return Math.max(0.1, screenY / (85 * this.dpr));
    }

    return 1.0;
  }

  /**
   * High-contrast 3D rendering pipeline
   */
  draw(ctx, w, h, time, dpr = 1) {
    if (this.nodes.length === 0 || w === 0 || h === 0) return;

    this.dpr = dpr;

    // Camera parallax smoothing
    this.camCurrentX += (this.camTargetX - this.camCurrentX) * 0.05;
    this.camCurrentY += (this.camTargetY - this.camCurrentY) * 0.05;

    const halfW = w / 2;
    const halfH = h / 2;

    // ── 1. COMPUTE 3D COORDINATES & PROJECTIONS ────────────────────────────────
    for (let i = 0; i < this.nodes.length; i++) {
      const node = this.nodes[i];

      const t = time;
      const driftX =
        Math.sin(t * node.driftW1 + node.driftPhi1) * node.driftAmpX +
        Math.cos(t * node.driftW2 + node.driftPhi2) * (node.driftAmpX * 0.5);
      const driftY =
        Math.cos(t * node.driftW3 + node.driftPhi3) * node.driftAmpY +
        Math.sin(t * node.driftW1 + node.driftPhi2) * (node.driftAmpY * 0.5);
      const driftZ =
        Math.sin(t * node.driftW2 + node.driftPhi1) * node.driftAmpZ;

      node.x = node.baseX + driftX;
      node.y = node.baseY + driftY;
      node.z = node.baseZ + driftZ;

      // Parallax relative to 3D camera
      const camRelX = node.x * halfW - this.camCurrentX * (1 + (500 - node.z) / 350);
      const camRelY = node.y * halfH - this.camCurrentY * (1 + (500 - node.z) / 350);
      const camRelZ = node.z;

      // Perspective Scale
      const scale = this.fov / (this.fov + camRelZ);
      node.projScale = scale;
      node.projX = halfW + camRelX * scale;
      node.projY = halfH + camRelY * scale;

      // Depth attenuation (near = 1.0, deep = 0.40)
      const depthFactor = Math.max(0.40, Math.min(1.0, 1.0 - (node.z - 60) / 460));
      node.depthAlpha = depthFactor;

      // Exclusion Zone factor
      node.exclAlpha = this.getExclusionFactor(node.projX, node.projY, w, h);
    }

    ctx.save();

    // ── 2. DRAW 3D CONNECTION LINES (WITH 1.5–2X VISIBILITY ON PRIMARY) ────────
    ctx.lineCap = 'round';
    for (let c = 0; c < this.connections.length; c++) {
      const conn = this.connections[c];
      const nodeA = this.nodes[conn.i];
      const nodeB = this.nodes[conn.j];

      const minExcl = Math.min(nodeA.exclAlpha, nodeB.exclAlpha);
      if (minExcl <= 0.03) continue;

      const dx3d = (nodeA.x - nodeB.x);
      const dy3d = (nodeA.y - nodeB.y);
      const dz3d = (nodeA.z - nodeB.z) / 300;
      const curDist = Math.sqrt(dx3d * dx3d + dy3d * dy3d + dz3d * dz3d);

      if (curDist >= conn.maxDist) continue;

      const distFade = Math.max(0, 1.0 - curDist / conn.maxDist);
      const smoothDist = distFade * (2.0 - distFade);

      const avgDepth = (nodeA.depthAlpha + nodeB.depthAlpha) * 0.5;
      const avgScale = (nodeA.projScale + nodeB.projScale) * 0.5;

      // Primary lines increased by ~1.75x for clear desktop readability
      // Secondary and distant connections remain subtle and atmospheric
      let baseOpacity;
      let strokeW;

      if (conn.type === 'primary') {
        baseOpacity = 0.68;
        strokeW = 1.65;
      } else if (conn.type === 'secondary') {
        baseOpacity = 0.22;
        strokeW = 0.95;
      } else {
        baseOpacity = 0.10;
        strokeW = 0.65;
      }

      const finalLineAlpha = baseOpacity * smoothDist * avgDepth * minExcl;
      if (finalLineAlpha < 0.015) continue;

      const lineWidth = Math.max(0.6 * dpr, strokeW * avgScale * dpr);

      // Gradient stroke between nodes for luminous gold warmth
      const grad = ctx.createLinearGradient(
        nodeA.projX, nodeA.projY,
        nodeB.projX, nodeB.projY
      );

      const colA = nodeA.tier === 1 ? GOLD_HIGHLIGHT : nodeA.tier === 2 ? GOLD_LUMINOUS : GOLD_PRIMARY;
      const colB = nodeB.tier === 1 ? GOLD_HIGHLIGHT : nodeB.tier === 2 ? GOLD_LUMINOUS : GOLD_PRIMARY;

      grad.addColorStop(0, `rgba(${colA}, ${finalLineAlpha * 1.15})`);
      grad.addColorStop(0.5, `rgba(${GOLD_PRIMARY}, ${finalLineAlpha * 0.92})`);
      grad.addColorStop(1, `rgba(${colB}, ${finalLineAlpha * 1.15})`);

      ctx.beginPath();
      ctx.moveTo(nodeA.projX, nodeA.projY);
      ctx.lineTo(nodeB.projX, nodeB.projY);
      ctx.strokeStyle = grad;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }

    // ── 3. DRAW 3D NODES (MAINTAINED BRIGHTNESS HIERARCHY) ────────────────────
    const indices = Array.from({ length: this.nodes.length }, (_, i) => i);
    indices.sort((a, b) => this.nodes[b].z - this.nodes[a].z);

    for (let k = 0; k < indices.length; k++) {
      const node = this.nodes[indices[k]];
      if (node.exclAlpha <= 0.03) continue;

      const pulse = Math.sin(time * node.pulseSpeed + node.pulseOffset) * 0.12 + 0.88;
      const finalAlpha = Math.min(1.0, node.baseAlpha * node.depthAlpha * node.exclAlpha * pulse);

      if (finalAlpha <= 0.02) continue;

      const radius = Math.max(1.2 * dpr, node.baseRadius * node.projScale * dpr);

      if (node.tier === 1) {
        // ── 5% TIER 1: Radiant Highlight Node ───────────────────────────────
        const haloRadius = radius * 4.6;
        const haloGrad = ctx.createRadialGradient(
          node.projX, node.projY, 0,
          node.projX, node.projY, haloRadius
        );
        haloGrad.addColorStop(0, `rgba(${GOLD_HIGHLIGHT}, ${finalAlpha * 0.65})`);
        haloGrad.addColorStop(0.35, `rgba(${GOLD_LUMINOUS}, ${finalAlpha * 0.32})`);
        haloGrad.addColorStop(0.7, `rgba(${GOLD_AMBER}, ${finalAlpha * 0.10})`);
        haloGrad.addColorStop(1, `rgba(${GOLD_DEEP}, 0)`);

        ctx.fillStyle = haloGrad;
        ctx.beginPath();
        ctx.arc(node.projX, node.projY, haloRadius, 0, Math.PI * 2);
        ctx.fill();

        // Luminous Warm Core
        ctx.beginPath();
        ctx.arc(node.projX, node.projY, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${GOLD_HIGHLIGHT}, ${Math.min(1, finalAlpha * 1.4)})`;
        ctx.fill();

      } else if (node.tier === 2) {
        // ── 25% TIER 2: Medium Bright Node ───────────────────────────────────
        const haloRadius = radius * 3.4;
        const haloGrad = ctx.createRadialGradient(
          node.projX, node.projY, 0,
          node.projX, node.projY, haloRadius
        );
        haloGrad.addColorStop(0, `rgba(${GOLD_LUMINOUS}, ${finalAlpha * 0.50})`);
        haloGrad.addColorStop(0.5, `rgba(${GOLD_PRIMARY}, ${finalAlpha * 0.20})`);
        haloGrad.addColorStop(1, `rgba(${GOLD_AMBER}, 0)`);

        ctx.fillStyle = haloGrad;
        ctx.beginPath();
        ctx.arc(node.projX, node.projY, haloRadius, 0, Math.PI * 2);
        ctx.fill();

        // Crisp Bright Core
        ctx.beginPath();
        ctx.arc(node.projX, node.projY, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${GOLD_LUMINOUS}, ${finalAlpha * 1.15})`;
        ctx.fill();

      } else {
        // ── 70% TIER 3: Visible Standard Warm-Gold Node ──────────────────────
        const haloRadius = radius * 2.5;
        const haloGrad = ctx.createRadialGradient(
          node.projX, node.projY, 0,
          node.projX, node.projY, haloRadius
        );
        haloGrad.addColorStop(0, `rgba(${GOLD_PRIMARY}, ${finalAlpha * 0.40})`);
        haloGrad.addColorStop(0.6, `rgba(${GOLD_AMBER}, ${finalAlpha * 0.12})`);
        haloGrad.addColorStop(1, `rgba(${GOLD_DEEP}, 0)`);

        ctx.fillStyle = haloGrad;
        ctx.beginPath();
        ctx.arc(node.projX, node.projY, haloRadius, 0, Math.PI * 2);
        ctx.fill();

        // Solid Warm-Gold Core
        ctx.beginPath();
        ctx.arc(node.projX, node.projY, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${GOLD_PRIMARY}, ${finalAlpha * 1.05})`;
        ctx.fill();
      }
    }

    ctx.restore();
  }

  destroy() {
    if (typeof window !== 'undefined') {
      window.removeEventListener('mousemove', this.handleMouseMove);
    }
  }
}
