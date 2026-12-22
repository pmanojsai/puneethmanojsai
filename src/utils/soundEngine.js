/**
 * Bespoke Web Audio API Acoustic Engine for Luxury Obsidian & Gold Portfolio
 * - Zero external audio assets; 0ms synthesized tactile cues
 * - Safe browser autoplay unlock on first gesture + persistent mute preference
 * - Warm low-resonance mechanical clicks, velvet curtain swoosh, golden harmonic chimes,
 *   and an optional ultra-subtle nocturnal room drone
 */

const STORAGE_KEY = 'pms-sound-enabled';

class PortfolioSoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.noiseBuffer = null;
    this.ambientNodes = null;
    this.ambientPlaying = false;
    this.listeners = new Set();

    this.lastHoverAt = 0;
    this.lastHoveredEl = null;
    this.lastLeafAt = 0;
    this.lastBreezeUpdateAt = 0;
    this.globalBound = false;

    let initialEnabled = true;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'false') initialEnabled = false;
    } catch {
      initialEnabled = true;
    }
    this.enabled = initialEnabled;
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify() {
    this.listeners.forEach((fn) => fn(this.enabled));
  }

  isEnabled() {
    return this.enabled;
  }

  setEnabled(next) {
    this.enabled = Boolean(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, String(this.enabled));
    } catch {
      // ignore storage errors
    }

    if (!this.enabled) {
      this.stopAmbient();
    } else {
      this.unlock();
      this.playClick();
      this.startAmbient();
    }
    this.notify();
  }

  toggle() {
    this.setEnabled(!this.enabled);
    return this.enabled;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();

      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.ratio.value = 3;

      this.master = this.ctx.createGain();
      this.master.gain.value = 0.85;
      this.master.connect(comp);
      comp.connect(this.ctx.destination);

      // Shared 1.5s soft brown/pink noise buffer for silky air transitions
      const len = Math.floor(this.ctx.sampleRate * 1.5);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.04 * white) / 1.04;
        lastOut = data[i];
        data[i] *= 2.4;
      }
      this.noiseBuffer = buf;
    }
    return this.ctx;
  }

  unlock() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }

  canPlay() {
    if (!this.enabled) return false;
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx.state === 'running';
  }

  /**
   * Soft optical/clockwork micro-tick when hovering buttons, links, or tech stack pills.
   */
  playHoverTick() {
    const nowMs = performance.now();
    if (nowMs - this.lastHoverAt < 65) return;
    if (!this.canPlay()) return;
    this.lastHoverAt = nowMs;

    const ctx = this.ctx;
    const t = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1180, t);
    osc.frequency.exponentialRampToValueAtTime(640, t + 0.022);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.032, t + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.026);

    osc.connect(gain);
    gain.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.03);
  }

  /**
   * Tactile obsidian-and-brass mechanical click on button/tab press.
   */
  playClick() {
    if (!this.canPlay()) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;

    // Warm low body tap
    const low = ctx.createOscillator();
    const lowGain = ctx.createGain();
    low.type = 'triangle';
    low.frequency.setValueAtTime(145, t);
    low.frequency.exponentialRampToValueAtTime(58, t + 0.045);

    lowGain.gain.setValueAtTime(0.0001, t);
    lowGain.gain.linearRampToValueAtTime(0.09, t + 0.004);
    lowGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);

    low.connect(lowGain);
    lowGain.connect(this.master);
    low.start(t);
    low.stop(t + 0.06);

    // Delicate brass transient
    const hi = ctx.createOscillator();
    const hiGain = ctx.createGain();
    hi.type = 'sine';
    hi.frequency.setValueAtTime(1920, t);
    hi.frequency.exponentialRampToValueAtTime(980, t + 0.018);

    hiGain.gain.setValueAtTime(0.0001, t);
    hiGain.gain.linearRampToValueAtTime(0.028, t + 0.002);
    hiGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.022);

    hi.connect(hiGain);
    hiGain.connect(this.master);
    hi.start(t);
    hi.stop(t + 0.026);
  }

  /**
   * Silky brushed-air whisper when gliding between Project accordion slices.
   */
  playAccordionSlide() {
    if (!this.canPlay() || !this.noiseBuffer) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(420, t);
    filter.frequency.exponentialRampToValueAtTime(920, t + 0.09);
    filter.Q.value = 1.6;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.04, t + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    src.start(t);
    src.stop(t + 0.16);
  }

  /**
   * Cinematic Preloader curtain reveal: velvet air sweep + warm antique-gold harmonic chime.
   */
  playTransitionReveal() {
    this.unlock();
    if (!this.canPlay()) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;

    // 1. Velvet air parting sweep
    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(160, t);
      filter.frequency.exponentialRampToValueAtTime(860, t + 0.36);
      filter.frequency.exponentialRampToValueAtTime(220, t + 0.9);
      filter.Q.value = 0.9;

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.0001, t);
      nGain.gain.linearRampToValueAtTime(0.11, t + 0.22);
      nGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.95);

      src.connect(filter);
      filter.connect(nGain);
      nGain.connect(this.master);
      src.start(t);
      src.stop(t + 1.0);
    }

    // 2. Warm golden fifth harmonic bell chord (D4 - A4 - E5)
    const freqs = [293.66, 440.0, 659.25];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const startAt = t + idx * 0.075;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, startAt);

      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.linearRampToValueAtTime(0.048 - idx * 0.01, startAt + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 1.65);

      osc.connect(gain);
      gain.connect(this.master);
      osc.start(startAt);
      osc.stop(startAt + 1.75);
    });

    this.startAmbient();
  }

  /**
   * Warm two-tone ascending chime when opening a Case Study or Command Menu.
   */
  playModalOpen() {
    if (!this.canPlay()) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;

    [440, 659.25].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const startAt = t + idx * 0.055;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, startAt);

      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.linearRampToValueAtTime(0.036, startAt + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.35);

      osc.connect(gain);
      gain.connect(this.master);
      osc.start(startAt);
      osc.stop(startAt + 0.38);
    });
  }

  /**
   * Soft descending resonance when closing a modal.
   */
  playModalClose() {
    if (!this.canPlay()) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, t);
    osc.frequency.exponentialRampToValueAtTime(310, t + 0.14);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.032, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);

    osc.connect(gain);
    gain.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.2);
  }

  /**
   * Crisp celebratory chime when copying email or completing an action.
   */
  playSuccess() {
    if (!this.canPlay()) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;

    [659.25, 987.77].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const startAt = t + idx * 0.06;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, startAt);

      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.linearRampToValueAtTime(0.04, startAt + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.42);

      osc.connect(gain);
      gain.connect(this.master);
      osc.start(startAt);
      osc.stop(startAt + 0.46);
    });
  }

  /**
   * Subtle papery golden-leaf flutter burst when brushing through tree foliage or feathers.
   */
  playLeafRustle(strength = 0.5) {
    const nowMs = performance.now();
    if (nowMs - this.lastLeafAt < 140) return;
    if (!this.canPlay() || !this.noiseBuffer) return;
    this.lastLeafAt = nowMs;

    const ctx = this.ctx;
    const t = ctx.currentTime;
    const clamped = Math.max(0.15, Math.min(1, strength));

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    // Crisp dry foliage rustle frequency band
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1650 + Math.random() * 650, t);
    bp.frequency.exponentialRampToValueAtTime(2750, t + 0.08);
    bp.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.022 * clamped, t + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);

    src.connect(bp);
    bp.connect(gain);
    gain.connect(this.master);
    src.start(t, Math.random() * 0.4, 0.16);
  }

  /**
   * Continuously modulates live canopy wind & foliage rustle intensity (0..1).
   */
  setLeafBreezeIntensity(intensity = 0) {
    if (!this.enabled || !this.ambientPlaying || !this.ambientNodes || !this.ctx) return;
    const nowMs = performance.now();
    if (nowMs - this.lastBreezeUpdateAt < 50) return;
    this.lastBreezeUpdateAt = nowMs;

    const clamped = Math.max(0, Math.min(1, intensity));
    const { leafGain, leafFilter } = this.ambientNodes;
    if (!leafGain || !leafFilter) return;

    const t = this.ctx.currentTime;
    const targetGain = 0.007 + clamped * 0.028;
    const targetFreq = 820 + clamped * 1280;

    leafGain.gain.setTargetAtTime(targetGain, t, 0.18);
    leafFilter.frequency.setTargetAtTime(targetFreq, t, 0.2);
  }

  /**
   * Ultra-subtle deep nocturnal obsidian ambient pad (D2 + A2) + continuous leaf breeze layer.
   */
  startAmbient() {
    if (!this.enabled || this.ambientPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') return;

    const t = ctx.currentTime;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(220, t);

    const padGain = ctx.createGain();
    padGain.gain.setValueAtTime(0.0001, t);
    padGain.gain.linearRampToValueAtTime(0.015, t + 2.4);

    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(73.42, t); // D2

    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(110.0, t); // A2

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(padGain);
    padGain.connect(this.master);

    osc1.start(t);
    osc2.start(t);

    // Continuous looping canopy wind / leaf rustle bed
    let leafSource = null;
    let leafFilter = null;
    let leafGain = null;
    if (this.noiseBuffer) {
      leafSource = ctx.createBufferSource();
      leafSource.buffer = this.noiseBuffer;
      leafSource.loop = true;

      leafFilter = ctx.createBiquadFilter();
      leafFilter.type = 'bandpass';
      leafFilter.frequency.setValueAtTime(840, t);
      leafFilter.Q.value = 0.85;

      leafGain = ctx.createGain();
      leafGain.gain.setValueAtTime(0.0001, t);
      leafGain.gain.linearRampToValueAtTime(0.008, t + 1.8);

      leafSource.connect(leafFilter);
      leafFilter.connect(leafGain);
      leafGain.connect(this.master);
      leafSource.start(t);
    }

    this.ambientNodes = { osc1, osc2, padGain, filter, leafSource, leafFilter, leafGain };
    this.ambientPlaying = true;
  }

  stopAmbient() {
    if (!this.ambientPlaying || !this.ambientNodes || !this.ctx) return;
    const { osc1, osc2, padGain, leafSource, leafGain } = this.ambientNodes;
    const t = this.ctx.currentTime;
    try {
      padGain.gain.cancelScheduledValues(t);
      padGain.gain.setValueAtTime(padGain.gain.value, t);
      padGain.gain.linearRampToValueAtTime(0.0001, t + 0.45);
      osc1.stop(t + 0.5);
      osc2.stop(t + 0.5);
      if (leafGain && leafSource) {
        leafGain.gain.cancelScheduledValues(t);
        leafGain.gain.setValueAtTime(leafGain.gain.value, t);
        leafGain.gain.linearRampToValueAtTime(0.0001, t + 0.4);
        leafSource.stop(t + 0.45);
      }
    } catch {
      // ignore already stopped
    }
    this.ambientNodes = null;
    this.ambientPlaying = false;
  }

  /**
   * Binds global delegated hover, click & visibility listeners once across the app.
   */
  initGlobalListeners() {
    if (this.globalBound || typeof window === 'undefined') return () => {};
    this.globalBound = true;

    const onPointerDown = (e) => {
      this.unlock();
      if (this.enabled && !this.ambientPlaying) {
        this.startAmbient();
      }
      const target = e.target?.closest?.('a, button, [role="button"]');
      if (target) {
        this.playClick();
      }
    };

    const onMouseOver = (e) => {
      const target = e.target?.closest?.('a, button, [role="button"], .group\\/tech');
      if (!target || target === this.lastHoveredEl) return;
      this.lastHoveredEl = target;
      this.playHoverTick();
    };

    const onVisibility = () => {
      if (document.hidden) {
        this.stopAmbient();
      } else if (this.enabled && this.ctx?.state === 'running') {
        this.startAmbient();
      }
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('mouseover', onMouseOver, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('visibilitychange', onVisibility);
      this.stopAmbient();
      this.globalBound = false;
    };
  }
}

export const soundEngine = new PortfolioSoundEngine();
