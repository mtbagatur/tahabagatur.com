(function() {
  'use strict';

  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const valleyMapCanvas = document.getElementById('valleyMapCanvas');
  const mapCtx = valleyMapCanvas.getContext('2d');

  const quiverDotsEl = document.getElementById('quiverDots');
  const arrowCountTextEl = document.getElementById('arrowCountText');
  const targetStoneTextEl = document.getElementById('targetStoneText');
  const targetTierTagEl = document.getElementById('targetTierTag');
  const conqueredBadgeEl = document.getElementById('conqueredBadge');
  const streakBadgeEl = document.getElementById('streakBadge');
  const windTextEl = document.getElementById('windText');
  const windSvgEl = document.getElementById('windSvg');
  const soundToggleBtn = document.getElementById('soundToggleBtn');
  const soundSvgPathEl = document.getElementById('soundSvgPath');
  const soundLabelEl = document.getElementById('soundLabel');
  const guideCardEl = document.getElementById('guideCard');
  const guideMainEl = document.getElementById('guideMain');
  const guideSubEl = document.getElementById('guideSub');
  const endModalEl = document.getElementById('endModal');
  const endRankBadgeEl = document.getElementById('endRankBadge');
  const statMaxDistEl = document.getElementById('statMaxDist');
  const statBreathSyncEl = document.getElementById('statBreathSync');
  const statStonesEl = document.getElementById('statStones');
  const statCalmRhythmEl = document.getElementById('statCalmRhythm');
  const endReflectionEl = document.getElementById('endReflection');
  const restartBtn = document.getElementById('restartBtn');

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const TOTAL_ARROWS = 10;
  const IDEAL_INHALE = 4.0;
  const IDEAL_EXHALE = 4.0;
  const DEFAULT_AIM_DEG = 36;
  const MUHUR_TOLERANCE_GEZ = 7; // ±7 gez tam merkez -> Mühr-ü Kemankeş!

  // 5 Kademeli Osmanlı Nişan Taşı — İlerledikçe hedef çemberi (tolerance) ve nefes penceresi (breathWin) daralır, rüzgâr etkisi (windMult) artar
  const STONES = [
    {
      gez: 360,
      name: 'Siftah Taşı',
      tier: '1. Kademe • Isınma',
      height: 42,
      cap: 'sikke',
      freq: 293.66,
      hintDeg: 26,
      tolerance: 38,
      breathWin: 0.55,
      windMult: 0.75,
      blindWind: false, // Terazi tam menzili gösterir
      conquered: false,
      muhur: false
    },
    {
      gez: 500,
      name: 'Sabır Taşı',
      tier: '2. Kademe • Denge',
      height: 48,
      cap: 'kavuk',
      freq: 329.63,
      hintDeg: 31,
      tolerance: 30,
      breathWin: 0.45,
      windMult: 1.0,
      blindWind: false,
      conquered: false,
      muhur: false
    },
    {
      gez: 620,
      name: 'Sekine Taşı',
      tier: '3. Kademe • Gökdere Rüzgârı',
      height: 55,
      cap: 'lale',
      freq: 392.00,
      hintDeg: 36,
      tolerance: 24,
      breathWin: 0.36,
      windMult: 1.35,
      blindWind: true, // Terazi rüzgârsız saf menzili gösterir, rüzgârı oyuncu okur!
      conquered: false,
      muhur: false
    },
    {
      gez: 740,
      name: 'İhlas Taşı',
      tier: '4. Kademe • Dar Menzil',
      height: 60,
      cap: 'kubbe',
      freq: 440.00,
      hintDeg: 40,
      tolerance: 19,
      breathWin: 0.30,
      windMult: 1.65,
      blindWind: true,
      conquered: false,
      muhur: false
    },
    {
      gez: 850,
      name: 'Uludağ Menzili',
      tier: '5. Kademe • Baş Kemankeş',
      height: 68,
      cap: 'alem',
      freq: 523.25,
      hintDeg: 44,
      tolerance: 15,
      breathWin: 0.24,
      windMult: 1.95,
      blindWind: true,
      conquered: false,
      muhur: false
    }
  ];

  const state = {
    width: window.innerWidth,
    height: window.innerHeight,
    arrowIndex: 0,
    phase: 'IDLE', // IDLE | INHALE | FLIGHT | SETTLE | DONE
    inhaleStart: 0,
    inhaleDuration: 0,
    settleElapsed: 0,
    wind: 0.14,
    baseWind: 0.16,
    targetWind: 0.18,
    dawnProgress: 0,
    targetDawn: 0,
    cameraX: 0,
    cameraVel: 0,
    targetCameraX: 0,
    // Menzil Mücadelesi & Ustalık
    activeTargetIdx: 0,
    conqueredCount: 0,
    muhurCount: 0,
    harmonyStreak: 0,
    maxStreak: 1,
    estimatedGez: 360,
    pureGez: 360,
    liveWindDriftGez: 0,
    // Yay, Kepaze Açısı ve Yorgunluk Titremesi (Tremor)
    drawAmount: 0,
    drawVel: 0,
    aimAngleDeg: 26,
    targetAimDeg: 26,
    aimVel: 0,
    tremorDeg: 0,
    strainAmount: 0,
    grabStartY: null,
    grabStartAim: 26,
    activePointerId: null,
    stringVibTime: 99,
    peakChimePlayed: false,
    // Sahne Koleksiyonları
    shots: [],
    landedArrows: [],
    landingEffects: [],
    floatingBanners: [],
    activeArrow: null,
    grassMid: [],
    grassFore: [],
    stars: [],
    bursaLights: [],
    cypressTrees: [],
    birdFlocks: [],
    windStreaks: [],
    pollen: [],
    time: 0,
    nextBirdSoundTime: 3.0
  };

  // --- YARDIMCI MATEMATİK VE FİZİK ---
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function lerpColor(hex1, hex2, t) {
    const c1 = parseInt(hex1.slice(1), 16);
    const c2 = parseInt(hex2.slice(1), 16);
    const r = Math.round(lerp((c1 >> 16) & 255, (c2 >> 16) & 255, t));
    const g = Math.round(lerp((c1 >> 8) & 255, (c2 >> 8) & 255, t));
    const b = Math.round(lerp(c1 & 255, c2 & 255, t));
    return `rgb(${r},${g},${b})`;
  }

  function stepSpring(cur, vel, target, stiffness, damping, dt) {
    const acc = (target - cur) * stiffness - vel * damping;
    vel += acc * dt;
    cur += vel * dt;
    return [cur, vel];
  }

  function rubberband(val, min, max, range = 8, coeff = 0.52) {
    if (val < min) {
      const over = min - val;
      return min - (over * range * coeff) / (range + coeff * over);
    }
    if (val > max) {
      const over = val - max;
      return max + (over * range * coeff) / (range + coeff * over);
    }
    return val;
  }

  function getActiveTargetStone() {
    return STONES[Math.min(state.activeTargetIdx, STONES.length - 1)];
  }

  // Kepaze açısı (22°..48°), 4.0 sn sakin nefes, kol yorgunluğu (>4.35 sn) ve kademeli vadi rüzgârına göre menzil hesabı
  function computeShotMetrics(pullSec, effectiveAimDeg, harmony, includeJitter = false) {
    const targetStone = getActiveTargetStone();
    const normAngle = clamp((effectiveAimDeg - 26) / (44 - 26), -0.25, 1.25);
    const angleFactor = normAngle <= 1.0
      ? normAngle
      : 1.0 - (normAngle - 1.0) * 0.55;

    const targetForAngle = 360 + angleFactor * 490;
    const pullRatio = clamp(pullSec / IDEAL_INHALE, 0.12, 1.35);

    // 4.0 sn'de tam güç (1.0); 4.35 sn sonrasında kol yoruldukça güç hızla düşer ve titreme sapması biner
    let pullPower;
    if (pullRatio <= 1.0) {
      pullPower = 0.32 + 0.68 * Math.sin(pullRatio * (Math.PI / 2));
    } else if (pullSec <= 4.35) {
      pullPower = 1.0 - (pullSec - 4.0) * 0.08;
    } else {
      pullPower = Math.max(0.72, 0.97 - (pullSec - 4.35) * 0.22);
    }

    const pureGez = Math.round(targetForAngle * pullPower);

    // Rüzgâr sapması: İleri taşlarda (windMult) ve yüksek açıda rüzgâr etkisi büyür
    const streakProtection = state.harmonyStreak >= 2 ? 0.38 : 0.22;
    const windMult = targetStone.windMult || 1.0;
    const rawWindDrift = state.wind * windMult * (1 - harmony * streakProtection) * (24 + Math.max(0, angleFactor) * 22);
    const windDriftGez = Math.round(rawWindDrift);

    const overdrawPenalty = pullSec > 4.35 ? (pullSec - 4.35) * 18 : 0;
    const jitter = includeJitter
      ? ((1 - harmony) * (Math.random() * 14 - 7)) + (overdrawPenalty * (Math.random() - 0.5))
      : 0;

    const finalGez = clamp(Math.round(pureGez + windDriftGez + jitter), 160, 920);
    return { pureGez, windDriftGez, finalGez };
  }

  // --- WEB AUDIO API SOUNDSCAPE ---
  const sound = {
    ctx: null,
    enabled: true,
    initialized: false,
    masterGain: null,
    pinkBuffer: null,
    whiteBuffer: null,
    windBodyFilter: null,
    windBodyGain: null,
    windAirFilter: null,
    windAirGain: null,
    leafFilter: null,
    leafGain: null,
    birdBus: null,
    drawNodes: null,

    init() {
      if (this.initialized) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.initialized = true;

      const sr = this.ctx.sampleRate;
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.enabled ? 1.0 : 0.0;

      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -18;
      comp.knee.value = 22;
      comp.ratio.value = 3.5;
      comp.attack.value = 0.01;
      comp.release.value = 0.25;

      this.masterGain.connect(comp);
      comp.connect(this.ctx.destination);

      const len = sr * 4;
      this.pinkBuffer = this.ctx.createBuffer(1, len, sr);
      this.whiteBuffer = this.ctx.createBuffer(1, len, sr);
      const pinkOut = this.pinkBuffer.getChannelData(0);
      const whiteOut = this.whiteBuffer.getChannelData(0);

      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        whiteOut[i] = w;
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.96900 * b2 + w * 0.1538520;
        b3 = 0.86650 * b3 + w * 0.3104856;
        b4 = 0.55000 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.0168980;
        pinkOut[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.045;
        b6 = w * 0.115926;
      }

      const windBodySrc = this.ctx.createBufferSource();
      windBodySrc.buffer = this.pinkBuffer;
      windBodySrc.loop = true;
      this.windBodyFilter = this.ctx.createBiquadFilter();
      this.windBodyFilter.type = 'lowpass';
      this.windBodyFilter.frequency.value = 210;
      this.windBodyGain = this.ctx.createGain();
      this.windBodyGain.gain.value = 0.025;
      windBodySrc.connect(this.windBodyFilter);
      this.windBodyFilter.connect(this.windBodyGain);
      this.windBodyGain.connect(this.masterGain);
      windBodySrc.start(0);

      const windAirSrc = this.ctx.createBufferSource();
      windAirSrc.buffer = this.pinkBuffer;
      windAirSrc.loop = true;
      this.windAirFilter = this.ctx.createBiquadFilter();
      this.windAirFilter.type = 'bandpass';
      this.windAirFilter.frequency.value = 390;
      this.windAirFilter.Q.value = 1.9;
      this.windAirGain = this.ctx.createGain();
      this.windAirGain.gain.value = 0.015;
      windAirSrc.connect(this.windAirFilter);
      this.windAirFilter.connect(this.windAirGain);
      this.windAirGain.connect(this.masterGain);
      windAirSrc.start(0.7);

      const leafSrc = this.ctx.createBufferSource();
      leafSrc.buffer = this.whiteBuffer;
      leafSrc.loop = true;
      const leafHp = this.ctx.createBiquadFilter();
      leafHp.type = 'highpass';
      leafHp.frequency.value = 1650;
      this.leafFilter = this.ctx.createBiquadFilter();
      this.leafFilter.type = 'bandpass';
      this.leafFilter.frequency.value = 2800;
      this.leafFilter.Q.value = 1.4;
      this.leafGain = this.ctx.createGain();
      this.leafGain.gain.value = 0.004;
      leafSrc.connect(leafHp);
      leafHp.connect(this.leafFilter);
      this.leafFilter.connect(this.leafGain);
      this.leafGain.connect(this.masterGain);
      leafSrc.start(1.3);

      this.birdBus = this.ctx.createGain();
      this.birdBus.gain.value = 1.0;
      this.birdBus.connect(this.masterGain);

      const delay = this.ctx.createDelay(0.5);
      delay.delayTime.value = 0.22;
      const echoFilter = this.ctx.createBiquadFilter();
      echoFilter.type = 'lowpass';
      echoFilter.frequency.value = 1600;
      const echoGain = this.ctx.createGain();
      echoGain.gain.value = 0.24;

      this.birdBus.connect(delay);
      delay.connect(echoFilter);
      echoFilter.connect(echoGain);
      echoGain.connect(this.masterGain);
    },

    resume() {
      if (!this.initialized) this.init();
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    },

    toggle() {
      this.enabled = !this.enabled;
      soundLabelEl.textContent = this.enabled ? 'Ses Açık' : 'Sessiz';
      soundSvgPathEl.setAttribute(
        'd',
        this.enabled
          ? 'M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14'
          : 'M11 5L6 9H2v6h4l5 4V5zM22 9l-6 6M16 9l6 6'
      );
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(this.enabled ? 1.0 : 0.0, this.ctx.currentTime, 0.12);
      }
    },

    updateAmbience(wind, dawn, time) {
      if (!this.initialized || !this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;
      const absW = Math.min(1.2, Math.abs(wind));
      const gust = 0.5 + 0.3 * Math.sin(time * 0.33) + 0.2 * Math.sin(time * 0.77);

      this.windBodyFilter.frequency.setTargetAtTime(155 + absW * 330 + gust * 65, now, 0.12);
      this.windBodyGain.gain.setTargetAtTime(0.018 + absW * 0.032, now, 0.15);

      this.windAirFilter.frequency.setTargetAtTime(290 + absW * 510 + gust * 130, now, 0.12);
      this.windAirGain.gain.setTargetAtTime(0.006 + absW * 0.036 * gust, now, 0.15);

      this.leafFilter.frequency.setTargetAtTime(2600 + absW * 1250, now, 0.15);
      this.leafGain.gain.setTargetAtTime((0.002 + absW * 0.012) * gust, now, 0.15);
    },

    startBowDraw() {
      if (!this.enabled) return;
      this.resume();
      if (!this.ctx) return;

      this.stopBowDraw();
      const now = this.ctx.currentTime;

      const stringOsc = this.ctx.createOscillator();
      const stringFilter = this.ctx.createBiquadFilter();
      const stringGain = this.ctx.createGain();

      stringOsc.type = 'triangle';
      stringOsc.frequency.setValueAtTime(98, now);
      stringOsc.frequency.linearRampToValueAtTime(146.83, now + IDEAL_INHALE);

      stringFilter.type = 'lowpass';
      stringFilter.frequency.value = 380;

      stringGain.gain.setValueAtTime(0.001, now);
      stringGain.gain.linearRampToValueAtTime(0.016, now + 0.8);
      stringGain.gain.linearRampToValueAtTime(0.008, now + 4.5);

      stringOsc.connect(stringFilter);
      stringFilter.connect(stringGain);
      stringGain.connect(this.masterGain);
      stringOsc.start(now);

      const harmGain = this.ctx.createGain();
      harmGain.gain.setValueAtTime(0.0001, now);
      harmGain.connect(this.masterGain);

      const freqs = [293.66, 440.00, 587.33];
      const weights = [1.0, 0.6, 0.35];
      const harmOscs = freqs.map((f, idx) => {
        const o = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.type = 'sine';
        o.frequency.value = f;
        g.gain.value = weights[idx];
        o.connect(g);
        g.connect(harmGain);
        o.start(now);
        return o;
      });

      this.drawNodes = { stringOsc, stringFilter, stringGain, harmOscs, harmGain };
    },

    updateBowDraw(inhaleSec, breathWin) {
      if (!this.drawNodes || !this.ctx || !this.enabled) return;
      const now = this.ctx.currentTime;
      const closeness = Math.exp(-Math.pow((inhaleSec - IDEAL_INHALE) / (breathWin * 1.15), 2));
      this.drawNodes.harmGain.gain.setTargetAtTime(0.0002 + closeness * 0.028, now, 0.06);

      // 4.35 sn sonrasında kol yorulup titrerken kiriş gerilim sesi uyarır
      if (inhaleSec > 4.35) {
        const strainWobble = 152 + Math.sin(inhaleSec * 28) * 14;
        this.drawNodes.stringOsc.frequency.setTargetAtTime(strainWobble, now, 0.03);
        this.drawNodes.stringGain.gain.setTargetAtTime(0.022, now, 0.05);
      }
    },

    playPeakChime() {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.02, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 1.15);
    },

    stopBowDraw() {
      if (!this.drawNodes || !this.ctx) return;
      try {
        const now = this.ctx.currentTime;
        this.drawNodes.stringGain.gain.setTargetAtTime(0.0001, now, 0.04);
        this.drawNodes.harmGain.gain.setTargetAtTime(0.0001, now, 0.05);
        this.drawNodes.stringOsc.stop(now + 0.12);
        this.drawNodes.harmOscs.forEach(o => o.stop(now + 0.15));
      } catch (e) {}
      this.drawNodes = null;
    },

    playRelease(harmony, aimDeg) {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(135 + harmony * 45, now);
      osc.frequency.exponentialRampToValueAtTime(64, now + 0.42);
      gain.gain.setValueAtTime(0.095, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.46);

      const bodyOsc = this.ctx.createOscillator();
      const bodyGain = this.ctx.createGain();
      bodyOsc.type = 'sine';
      bodyOsc.frequency.setValueAtTime(92, now);
      bodyOsc.frequency.exponentialRampToValueAtTime(44, now + 0.08);
      bodyGain.gain.setValueAtTime(0.075, now);
      bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
      bodyOsc.connect(bodyGain);
      bodyGain.connect(this.masterGain);
      bodyOsc.start(now);
      bodyOsc.stop(now + 0.12);

      if (this.whiteBuffer) {
        const whooshSrc = this.ctx.createBufferSource();
        whooshSrc.buffer = this.whiteBuffer;
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        const startFreq = clamp(2100 + (DEFAULT_AIM_DEG - aimDeg) * 35, 1400, 2800);
        bp.frequency.setValueAtTime(startFreq, now);
        bp.frequency.exponentialRampToValueAtTime(480, now + 0.32);
        bp.Q.setValueAtTime(2.2, now);

        const wGain = this.ctx.createGain();
        wGain.gain.setValueAtTime(0.001, now);
        wGain.gain.linearRampToValueAtTime(0.065, now + 0.025);
        wGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

        whooshSrc.connect(bp);
        bp.connect(wGain);
        wGain.connect(this.masterGain);
        whooshSrc.start(now);
        whooshSrc.stop(now + 0.37);
      }

      if (harmony > 0.72) {
        [440, 659.25].forEach((freq, idx) => {
          const chime = this.ctx.createOscillator();
          const cGain = this.ctx.createGain();
          chime.type = 'sine';
          chime.frequency.setValueAtTime(freq, now + 0.04 + idx * 0.03);
          cGain.gain.setValueAtTime(0.019 * harmony, now + 0.04 + idx * 0.03);
          cGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);
          chime.connect(cGain);
          cGain.connect(this.masterGain);
          chime.start(now + 0.04 + idx * 0.03);
          chime.stop(now + 1.5);
        });
      }
    },

    playLand(conquered, isMuhur, nearStone, stoneFreq = 392.0) {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;

      const thud = this.ctx.createOscillator();
      const thudGain = this.ctx.createGain();
      thud.type = 'sine';
      thud.frequency.setValueAtTime(90, now);
      thud.frequency.exponentialRampToValueAtTime(38, now + 0.11);
      thudGain.gain.setValueAtTime(0.09, now);
      thudGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      thud.connect(thudGain);
      thudGain.connect(this.masterGain);
      thud.start(now);
      thud.stop(now + 0.17);

      if (conquered || nearStone) {
        const kudum = this.ctx.createOscillator();
        const kGain = this.ctx.createGain();
        kudum.type = 'sine';
        kudum.frequency.setValueAtTime(isMuhur ? 196.0 : 164.81, now);
        kudum.frequency.exponentialRampToValueAtTime(146.83, now + 0.07);
        kGain.gain.setValueAtTime(conquered ? 0.08 : 0.05, now);
        kGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
        kudum.connect(kGain);
        kGain.connect(this.masterGain);
        kudum.start(now);
        kudum.stop(now + 0.62);

        const notes = isMuhur
          ? [stoneFreq, stoneFreq * 1.25, stoneFreq * 1.5, stoneFreq * 2.0]
          : (conquered ? [stoneFreq, stoneFreq * 1.25, stoneFreq * 1.5] : [stoneFreq]);

        notes.forEach((f, idx) => {
          const ney = this.ctx.createOscillator();
          const nGain = this.ctx.createGain();
          ney.type = 'sine';
          const tStart = now + 0.03 + idx * 0.10;
          ney.frequency.setValueAtTime(f, tStart);
          nGain.gain.setValueAtTime(0.0001, tStart);
          nGain.gain.linearRampToValueAtTime(0.026 / (1 + idx * 0.3), tStart + 0.12);
          nGain.gain.exponentialRampToValueAtTime(0.0001, tStart + 2.0);
          ney.connect(nGain);
          nGain.connect(this.birdBus || this.masterGain);
          ney.start(tStart);
          ney.stop(tStart + 2.05);
        });
      }
    },

    playDawnBird() {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;
      const targetBus = this.birdBus || this.masterGain;

      if (Math.random() < 0.36) {
        const pattern = [
          { t: 0.0, d: 0.18, f1: 430, f2: 445 },
          { t: 0.24, d: 0.28, f1: 455, f2: 425 },
          { t: 0.58, d: 0.20, f1: 420, f2: 400 }
        ];
        pattern.forEach(note => {
          const osc = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(note.f1, now + note.t);
          osc.frequency.linearRampToValueAtTime(note.f2, now + note.t + note.d);
          g.gain.setValueAtTime(0.0001, now + note.t);
          g.gain.linearRampToValueAtTime(0.012, now + note.t + 0.04);
          g.gain.exponentialRampToValueAtTime(0.0001, now + note.t + note.d);
          osc.connect(g);
          g.connect(targetBus);
          osc.start(now + note.t);
          osc.stop(now + note.t + note.d + 0.02);
        });
      } else {
        const count = 2 + Math.floor(Math.random() * 2);
        let offset = 0;
        for (let i = 0; i < count; i++) {
          const f1 = 1850 + Math.random() * 750;
          const f2 = f1 + (Math.random() > 0.4 ? 380 : -260);
          const dur = 0.11 + Math.random() * 0.07;

          const osc1 = this.ctx.createOscillator();
          const osc2 = this.ctx.createOscillator();
          const g = this.ctx.createGain();

          osc1.type = 'sine';
          osc2.type = 'triangle';
          osc1.frequency.setValueAtTime(f1, now + offset);
          osc1.frequency.exponentialRampToValueAtTime(f2, now + offset + dur);
          osc2.frequency.setValueAtTime(f1 * 1.5, now + offset);
          osc2.frequency.exponentialRampToValueAtTime(f2 * 1.5, now + offset + dur);

          const g2 = this.ctx.createGain();
          g2.gain.value = 0.18;

          g.gain.setValueAtTime(0.0001, now + offset);
          g.gain.linearRampToValueAtTime(0.013, now + offset + 0.025);
          g.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);

          osc1.connect(g);
          osc2.connect(g2);
          g2.connect(g);
          g.connect(targetBus);

          osc1.start(now + offset);
          osc2.start(now + offset);
          osc1.stop(now + offset + dur + 0.02);
          osc2.stop(now + offset + dur + 0.02);

          offset += dur + 0.04;
        }
      }
    }
  };

  soundToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    sound.toggle();
  });

  // --- SAHNE ELEMANLARINI BAŞLAT ---
  function initSceneElements() {
    state.stars = [];
    for (let i = 0; i < 62; i++) {
      state.stars.push({
        x: Math.random(),
        y: Math.random() * 0.48,
        r: 0.6 + Math.random() * 1.35,
        twinkle: Math.random() * Math.PI * 2
      });
    }

    state.bursaLights = [];
    for (let i = 0; i < 46; i++) {
      state.bursaLights.push({
        x: 0.16 + Math.random() * 0.68,
        yOffset: (Math.random() - 0.5) * 18,
        r: 0.9 + Math.random() * 1.3,
        flicker: Math.random() * Math.PI * 2
      });
    }

    state.grassMid = [];
    for (let i = 0; i < 170; i++) {
      state.grassMid.push({
        worldX: 25 + i * 15.5 + (Math.random() * 10 - 5),
        h: 11 + Math.random() * 19,
        phase: Math.random() * Math.PI * 2,
        hasSeed: Math.random() < 0.36
      });
    }

    state.grassFore = [];
    for (let i = 0; i < 72; i++) {
      state.grassFore.push({
        xRatio: i / 72 + (Math.random() * 0.012),
        h: 22 + Math.random() * 28,
        phase: Math.random() * Math.PI * 2
      });
    }

    state.cypressTrees = [
      { x: 0.12, scale: 0.96, layer: 2 },
      { x: 0.145, scale: 0.74, layer: 2 },
      { x: 0.29, scale: 0.84, layer: 2 },
      { x: 0.42, scale: 0.92, layer: 3 },
      { x: 0.44, scale: 0.72, layer: 3 },
      { x: 0.63, scale: 1.08, layer: 3 },
      { x: 0.655, scale: 0.86, layer: 3 },
      { x: 0.82, scale: 0.80, layer: 2 },
      { x: 0.85, scale: 0.94, layer: 3 }
    ];

    state.birdFlocks = [
      {
        baseX: 0.20,
        baseY: 0.31,
        speed: 0.011,
        birds: [
          { dx: 0, dy: 0, span: 7, phase: 0 },
          { dx: -14, dy: -6, span: 6, phase: 0.8 },
          { dx: -27, dy: -12, span: 5.5, phase: 1.6 },
          { dx: -12, dy: 7, span: 6, phase: 2.3 },
          { dx: -25, dy: 14, span: 5, phase: 3.1 }
        ]
      },
      {
        baseX: 0.66,
        baseY: 0.25,
        speed: 0.0085,
        birds: [
          { dx: 0, dy: 0, span: 6, phase: 1.2 },
          { dx: -11, dy: -5, span: 5, phase: 2.0 },
          { dx: -10, dy: 6, span: 5, phase: 2.9 }
        ]
      }
    ];

    // Vadi Rüzgâr Akım Çizgileri (Oyuncunun rüzgâr şiddetini ve yönünü görsel olarak okumasını sağlar)
    state.windStreaks = [];
    for (let i = 0; i < 12; i++) {
      state.windStreaks.push({
        x: Math.random(),
        y: 0.36 + Math.random() * 0.36,
        len: 45 + Math.random() * 65,
        speed: 0.08 + Math.random() * 0.10,
        phase: Math.random() * Math.PI * 2
      });
    }

    state.pollen = [];
    for (let i = 0; i < 30; i++) {
      state.pollen.push({
        x: Math.random(),
        y: 0.40 + Math.random() * 0.46,
        r: 0.8 + Math.random() * 1.4,
        speedX: 0.004 + Math.random() * 0.008,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    state.width = window.innerWidth;
    state.height = window.innerHeight;
    canvas.width = state.width * dpr;
    canvas.height = state.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener('resize', resize);

  // --- UI VE KADEMELİ HEDEF GÜNCELLEMELERİ ---
  function renderQuiverUI() {
    quiverDotsEl.innerHTML = '';
    for (let i = 0; i < TOTAL_ARROWS; i++) {
      const dot = document.createElement('span');
      dot.className = 'q-dot';
      if (i < state.arrowIndex) {
        dot.classList.add('active');
      } else if (i === state.arrowIndex && state.phase !== 'DONE') {
        dot.classList.add('current');
      }
      quiverDotsEl.appendChild(dot);
    }
    const shownIdx = Math.min(state.arrowIndex + 1, TOTAL_ARROWS);
    arrowCountTextEl.textContent = `${shownIdx} / ${TOTAL_ARROWS}`;

    const targetStone = getActiveTargetStone();
    if (state.conqueredCount >= STONES.length) {
      targetStoneTextEl.textContent = '5/5 Baş Kemankeş Menzili Tamam!';
      targetTierTagEl.textContent = 'Mühür İçin At';
    } else {
      targetStoneTextEl.textContent = `Hedef: ${targetStone.name} (${targetStone.gez} gez)`;
      targetTierTagEl.textContent = `±${targetStone.tolerance} gez${targetStone.blindWind ? ' • Saf Terazi' : ''}`;
    }
    conqueredBadgeEl.textContent = `${state.conqueredCount} / ${STONES.length} Taş`;

    if (state.harmonyStreak >= 2) {
      streakBadgeEl.textContent = `Ahenk x${state.harmonyStreak}`;
      streakBadgeEl.classList.add('visible');
    } else {
      streakBadgeEl.classList.remove('visible');
    }
  }

  function updateWindUI() {
    const absW = Math.abs(state.wind);
    const isEast = state.wind >= 0;
    windSvgEl.style.transform = isEast ? 'rotate(0deg)' : 'rotate(180deg)';

    const tStone = getActiveTargetStone();
    const estDrift = Math.round(state.wind * (tStone.windMult || 1.0) * 28);
    const driftStr = Math.abs(estDrift) >= 4 ? ` (${estDrift > 0 ? '+' : ''}${estDrift}g)` : '';

    let label = 'Sakin';
    if (absW > 0.52) label = (isEast ? 'Sert Poyraz' : 'Sert Lodos') + driftStr;
    else if (absW > 0.24) label = (isEast ? 'Poyraz' : 'Lodos') + driftStr;
    else if (absW > 0.10) label = (isEast ? 'Doğu Hafif' : 'Batı Hafif') + driftStr;
    windTextEl.textContent = label;
  }

  function pickNextWind() {
    // İlerleyen taşlarda rüzgâr şiddeti ve değişkenliği kademeli olarak artar
    const tierScale = 0.55 + state.activeTargetIdx * 0.22;
    const raw = (Math.random() * 1.4 - 0.65) * tierScale;
    state.baseWind = clamp(raw, -0.95, 0.95);
    state.targetWind = state.baseWind;
  }

  // --- KOORDİNAT VE ARAZİ ---
  function getArcherWorldX() {
    return clamp(state.width * 0.125, 70, 134);
  }

  function gezToWorldX(gez) {
    return getArcherWorldX() + gez * 2.45;
  }

  function worldXToGez(wx) {
    return Math.max(0, Math.round((wx - getArcherWorldX()) / 2.45));
  }

  function getGroundY(worldX) {
    const baseH = state.height * 0.795;
    const archerX = getArcherWorldX();
    const hillOffset = Math.max(0, 1 - Math.max(0, worldX - archerX) / 365) * 40;
    const wave = Math.sin(worldX * 0.0042) * 8 + Math.cos(worldX * 0.0105) * 4;
    return baseH - hillOffset + wave;
  }

  // --- NEFES, NİŞAN VE OK ATIŞ MEKANİĞİ ---
  function startInhale(clientY = null) {
    if (state.phase === 'DONE' || state.phase === 'FLIGHT') return;
    state.phase = 'INHALE';
    state.inhaleStart = performance.now();
    state.inhaleDuration = 0;
    state.settleElapsed = 0;
    state.targetCameraX = 0;
    state.peakChimePlayed = false;
    state.tremorDeg = 0;
    state.strainAmount = 0;

    if (clientY !== null) {
      state.grabStartY = clientY;
      state.grabStartAim = state.targetAimDeg;
    } else {
      state.grabStartY = null;
    }

    const tStone = getActiveTargetStone();
    sound.startBowDraw();
    guideMainEl.textContent = `Nefes alınıyor... (0.0 / 4.0 sn) • ${Math.round(state.aimAngleDeg)}° açı`;
    guideSubEl.textContent = tStone.blindWind
      ? `${tStone.tier} (±${tStone.tolerance} gez) • Terazi saf menzili verir, rüzgâr payını ekle!`
      : `${tStone.tier} (±${tStone.tolerance} gez) • Hedef: ${tStone.name} (${tStone.gez} gez)`;
  }

  function cancelInhale() {
    if (state.phase !== 'INHALE') return;
    sound.stopBowDraw();
    guideCardEl.classList.remove('golden', 'strain');
    state.phase = 'IDLE';
    state.inhaleDuration = 0;
    state.tremorDeg = 0;
    state.strainAmount = 0;
    state.activePointerId = null;
    state.grabStartY = null;
    const tStone = getActiveTargetStone();
    guideMainEl.textContent = `Yay indirildi • Hedef: ${tStone.name} (${tStone.gez} gez • ±${tStone.tolerance} gez)`;
    guideSubEl.textContent = 'Hazır olduğunda basılı tut ve 4.0 sn sakin nefesle ger';
  }

  function releaseArrow() {
    if (state.phase !== 'INHALE') return;
    if (state.inhaleDuration < 0.18) {
      cancelInhale();
      return;
    }
    sound.stopBowDraw();
    guideCardEl.classList.remove('golden', 'strain');

    const tStone = getActiveTargetStone();
    const pullSec = Math.max(0.25, state.inhaleDuration);
    const diff = Math.abs(pullSec - IDEAL_INHALE);
    // İleri taşlarda nefes uyumu eğrisi daha hassastır (breathWin)
    const sigma = (tStone.breathWin || 0.45) * 2.2;
    const harmony = Math.max(0.15, Math.exp(-(diff * diff) / (sigma * sigma)));

    if (harmony >= 0.74 && pullSec <= 4.38) {
      state.harmonyStreak++;
      state.maxStreak = Math.max(state.maxStreak, state.harmonyStreak);
    } else {
      state.harmonyStreak = 0;
    }

    const effectiveAimDeg = clamp(state.aimAngleDeg + state.tremorDeg, 22, 50);
    const angleRad = (effectiveAimDeg * Math.PI) / 180;
    const idealRad = (DEFAULT_AIM_DEG * Math.PI) / 180;

    sound.playRelease(harmony, effectiveAimDeg);
    state.stringVibTime = 0;

    const metrics = computeShotMetrics(pullSec, effectiveAimDeg, harmony, true);
    const finalGez = metrics.finalGez;

    const startX = getArcherWorldX() + 20;
    const startY = getGroundY(startX) - 52;
    const endX = gezToWorldX(finalGez);
    const endY = getGroundY(endX);

    const baseFlight = prefersReducedMotion ? 1.8 : IDEAL_EXHALE;
    const flightDuration = baseFlight * clamp(Math.sin(angleRad) / Math.sin(idealRad), 0.85, 1.15);

    state.activeArrow = {
      startX,
      startY,
      endX,
      endY,
      x: startX,
      y: startY,
      angle: -angleRad,
      aimDeg: effectiveAimDeg,
      angleRad,
      flightDuration,
      elapsed: 0,
      gez: finalGez,
      windDriftGez: metrics.windDriftGez,
      harmony,
      pullSec,
      overdrawn: pullSec > 4.35,
      isAhenk: state.harmonyStreak >= 2,
      trail: []
    };

    state.tremorDeg = 0;
    state.strainAmount = 0;
    state.phase = 'FLIGHT';
    renderQuiverUI();
    guideMainEl.textContent = 'Nefes veriliyor... (4.0 sn)';
    guideSubEl.textContent = `Ok ${Math.round(effectiveAimDeg)}° kepaze açısıyla Uludağ vadisinde süzülüyor`;
  }

  function completeShot(arrow) {
    const targetStone = getActiveTargetStone();
    let nearestStone = null;
    let minStoneDiff = Infinity;
    for (const st of STONES) {
      const d = Math.abs(st.gez - arrow.gez);
      if (d < minStoneDiff) {
        minStoneDiff = d;
        nearestStone = st;
      }
    }

    let newlyConqueredStone = null;
    let isMuhurHit = false;
    const targetDiff = Math.abs(targetStone.gez - arrow.gez);

    // Kademeye özgü daralan tolerans kontrolü!
    if (!targetStone.conquered && targetDiff <= targetStone.tolerance) {
      targetStone.conquered = true;
      newlyConqueredStone = targetStone;
      if (targetDiff <= MUHUR_TOLERANCE_GEZ) {
        targetStone.muhur = true;
        isMuhurHit = true;
        state.muhurCount++;
      }
    } else if (nearestStone && !nearestStone.conquered && minStoneDiff <= nearestStone.tolerance * 0.85) {
      nearestStone.conquered = true;
      newlyConqueredStone = nearestStone;
      if (minStoneDiff <= MUHUR_TOLERANCE_GEZ) {
        nearestStone.muhur = true;
        isMuhurHit = true;
        state.muhurCount++;
      }
    } else if (nearestStone && nearestStone.conquered && minStoneDiff <= MUHUR_TOLERANCE_GEZ && !nearestStone.muhur) {
      nearestStone.muhur = true;
      isMuhurHit = true;
      state.muhurCount++;
    }

    if (newlyConqueredStone) {
      state.conqueredCount = STONES.filter(s => s.conquered).length;
      const nextIdx = STONES.findIndex(s => !s.conquered);
      if (nextIdx !== -1) {
        state.activeTargetIdx = nextIdx;
        // İlk 2 taşta açıyı otomatik yaklaştır, 3. taştan itibaren açıyı kemankeşin kendisi bulsun (daha zorlayıcı!)
        if (nextIdx <= 1) {
          state.targetAimDeg = STONES[nextIdx].hintDeg;
        }
      }

      state.floatingBanners.push({
        x: gezToWorldX(newlyConqueredStone.gez),
        y: getGroundY(gezToWorldX(newlyConqueredStone.gez)) - newlyConqueredStone.height - 26,
        text: isMuhurHit ? `★ MÜHR-Ü KEMANKEŞ • ${newlyConqueredStone.name}!` : `${newlyConqueredStone.name} Fethedildi!`,
        sub: `${arrow.gez} gez (±${Math.abs(newlyConqueredStone.gez - arrow.gez)} gez fark)${state.harmonyStreak >= 2 ? ` • Ahenk x${state.harmonyStreak}` : ''}`,
        isMuhur: isMuhurHit,
        elapsed: 0,
        duration: 2.5
      });
    }

    const nearHit = nearestStone ? minStoneDiff <= nearestStone.tolerance : false;
    sound.playLand(Boolean(newlyConqueredStone), isMuhurHit, nearHit, nearestStone ? nearestStone.freq : 392.0);

    const landAngle = clamp(0.42 + (arrow.aimDeg - 32) * 0.012, 0.36, 0.74);
    state.landedArrows.push({
      x: arrow.endX,
      y: arrow.endY,
      angle: landAngle,
      gez: arrow.gez,
      harmony: arrow.harmony,
      nearHit: nearHit || Boolean(newlyConqueredStone),
      isMuhur: isMuhurHit
    });

    const dustParticles = [];
    if (!prefersReducedMotion) {
      const pCount = isMuhurHit ? 20 : (newlyConqueredStone ? 14 : 8);
      for (let i = 0; i < pCount; i++) {
        dustParticles.push({
          vx: (Math.random() - 0.45 + state.wind * 0.5) * (newlyConqueredStone ? 46 : 26),
          vy: -(16 + Math.random() * (newlyConqueredStone ? 40 : 22)),
          r: 1.3 + Math.random() * 1.9
        });
      }
    }
    state.landingEffects.push({
      x: arrow.endX,
      y: arrow.endY,
      elapsed: 0,
      duration: newlyConqueredStone ? 1.8 : 1.3,
      maxR: isMuhurHit ? 88 : (newlyConqueredStone ? 68 : (nearHit ? 48 : 28)),
      gold: nearHit || Boolean(newlyConqueredStone),
      conquered: Boolean(newlyConqueredStone),
      isMuhur: isMuhurHit,
      dust: dustParticles
    });

    state.shots.push({
      gez: arrow.gez,
      harmony: arrow.harmony,
      pullSec: arrow.pullSec,
      aimDeg: arrow.aimDeg,
      nearStone: nearHit ? nearestStone.name : null,
      conquered: newlyConqueredStone ? newlyConqueredStone.name : null,
      muhur: isMuhurHit
    });

    const harmonyPct = Math.round(arrow.harmony * 100);
    if (newlyConqueredStone) {
      const nextStone = getActiveTargetStone();
      const prefix = isMuhurHit ? '★ Mühr-ü Kemankeş! ' : '';
      guideMainEl.textContent = `${prefix}${newlyConqueredStone.name} Fethedildi (${arrow.gez} gez • %${harmonyPct} uyum)`;
      guideSubEl.textContent = state.conqueredCount < STONES.length
        ? `Yeni Hedef: ${nextStone.name} (${nextStone.gez} gez • ±${nextStone.tolerance} gez)${nextStone.blindWind ? ' • Rüzgâr telafisine dikkat!' : ''}`
        : 'Beş menzil taşının tamamı fethedildi! Baş Kemankeş mertebesi.';
    } else {
      const delta = arrow.gez - targetStone.gez;
      const absDelta = Math.abs(delta);
      let advice = '';
      if (arrow.overdrawn) {
        advice = 'Yayı 4.3 sn\'den fazla tutunca kol titredi; tam 4.0 sn\'de bırak';
      } else if (arrow.pullSec < 3.3) {
        advice = 'Erken bıraktın; 4.0 sn tam nefes menzili dengeler';
      } else if (targetStone.blindWind && Math.abs(arrow.windDriftGez) >= 12) {
        const wDir = arrow.windDriftGez > 0 ? `+${arrow.windDriftGez} gez ileri itti` : `${arrow.windDriftGez} gez kısalttı`;
        advice = `Rüzgâr oku ${wDir}; açıyı buna göre ${delta < 0 ? 'yükselt' : 'düşür'}`;
      } else if (delta < -12) {
        advice = `${targetStone.name} (±${targetStone.tolerance} gez) için kepaze açısını yükselt`;
      } else if (delta > 12) {
        advice = `${targetStone.name} (±${targetStone.tolerance} gez) için kepaze açısını düşür`;
      } else {
        advice = `Taş sınırına çok yaklaştın (±${targetStone.tolerance} gez gerekiyor)`;
      }
      guideMainEl.textContent = `${arrow.gez} gez • Hedefe ${absDelta} gez ${delta < 0 ? 'kısa' : 'uzun'} (Kabul: ±${targetStone.tolerance} gez)`;
      guideSubEl.textContent = `${advice}`;
    }

    state.arrowIndex++;
    state.targetDawn = state.arrowIndex / TOTAL_ARROWS;
    renderQuiverUI();
    pickNextWind();

    if (state.arrowIndex >= TOTAL_ARROWS) {
      state.phase = 'DONE';
      setTimeout(showEndOfDayModal, 1200);
    } else {
      state.phase = 'SETTLE';
      state.settleElapsed = 0;
    }
  }

  // --- "GÜN TAMAM" BİTİŞ EKRANI VE VADİ HARİTASI ---
  function drawValleySummaryMap() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = valleyMapCanvas.getBoundingClientRect();
    const w = Math.max(260, rect.width || 400);
    const h = 94;
    valleyMapCanvas.width = w * dpr;
    valleyMapCanvas.height = h * dpr;
    mapCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    mapCtx.clearRect(0, 0, w, h);

    const padL = 22;
    const padR = 20;
    const minG = 160;
    const maxG = 920;
    const gToX = (g) => padL + ((g - minG) / (maxG - minG)) * (w - padL - padR);
    const groundY = (g) => {
      const t = (g - minG) / (maxG - minG);
      return h * 0.73 - Math.max(0, 1 - t * 3.2) * 15 + Math.sin(t * Math.PI * 2.5) * 3;
    };

    mapCtx.fillStyle = 'rgba(20, 35, 70, 0.58)';
    mapCtx.beginPath();
    mapCtx.moveTo(padL, h);
    for (let g = minG; g <= maxG; g += 20) {
      mapCtx.lineTo(gToX(g), groundY(g));
    }
    mapCtx.lineTo(w - padR, h);
    mapCtx.closePath();
    mapCtx.fill();

    mapCtx.strokeStyle = 'rgba(92, 135, 255, 0.45)';
    mapCtx.lineWidth = 1.4;
    mapCtx.beginPath();
    for (let g = minG; g <= maxG; g += 20) {
      const x = gToX(g);
      const y = groundY(g);
      if (g === minG) mapCtx.moveTo(x, y);
      else mapCtx.lineTo(x, y);
    }
    mapCtx.stroke();

    STONES.forEach(st => {
      const sx = gToX(st.gez);
      const sy = groundY(st.gez);
      mapCtx.strokeStyle = st.muhur ? '#7ef0e6' : (st.conquered ? '#ffbe6b' : 'rgba(182, 196, 228, 0.35)');
      mapCtx.lineWidth = st.conquered ? 2.2 : 1.4;
      mapCtx.beginPath();
      mapCtx.moveTo(sx, sy);
      mapCtx.lineTo(sx, sy - 16);
      mapCtx.stroke();

      if (st.conquered) {
        mapCtx.fillStyle = st.muhur ? '#7ef0e6' : '#ffbe6b';
        mapCtx.beginPath();
        mapCtx.arc(sx, sy - 18, st.muhur ? 2.8 : 2.2, 0, Math.PI * 2);
        mapCtx.fill();
      }

      mapCtx.fillStyle = st.conquered ? '#ffd49e' : 'rgba(182, 196, 228, 0.55)';
      mapCtx.font = '600 9px -apple-system, BlinkMacSystemFont, sans-serif';
      mapCtx.textAlign = 'center';
      mapCtx.fillText(st.gez, sx, h - 5);
    });

    const maxShotGez = state.shots.reduce((m, s) => Math.max(m, s.gez), 0);
    const startX = padL - 6;
    const startY = groundY(minG) - 6;

    state.shots.forEach((s) => {
      const tx = gToX(s.gez);
      const ty = groundY(s.gez);
      const isBest = s.gez === maxShotGez;

      mapCtx.strokeStyle = s.muhur
        ? 'rgba(126, 240, 230, 0.65)'
        : (s.conquered ? 'rgba(255, 190, 107, 0.52)' : 'rgba(92, 135, 255, 0.24)');
      mapCtx.lineWidth = (s.conquered || isBest) ? 1.5 : 1.0;
      mapCtx.beginPath();
      mapCtx.moveTo(startX, startY);
      mapCtx.quadraticCurveTo((startX + tx) * 0.5, Math.min(startY, ty) - 26, tx, ty);
      mapCtx.stroke();

      mapCtx.fillStyle = s.muhur ? '#7ef0e6' : (s.conquered ? '#ffbe6b' : (s.harmony >= 0.72 ? '#2aa198' : '#5c87ff'));
      mapCtx.beginPath();
      mapCtx.arc(tx, ty, isBest ? 3.8 : 2.6, 0, Math.PI * 2);
      mapCtx.fill();
    });
  }

  function showEndOfDayModal() {
    const maxGez = state.shots.reduce((m, s) => Math.max(m, s.gez), 0);
    const avgHarmony = Math.round(
      (state.shots.reduce((acc, s) => acc + s.harmony, 0) / Math.max(1, state.shots.length)) * 100
    );
    const avgPull = (
      state.shots.reduce((acc, s) => acc + s.pullSec, 0) / Math.max(1, state.shots.length)
    ).toFixed(1);

    let rank = 'Talip';
    if (state.conqueredCount >= 5 && state.muhurCount >= 1) rank = 'Sertîr Baş Kemankeş';
    else if (state.conqueredCount >= 5) rank = 'Baş Kemankeş';
    else if (state.conqueredCount >= 4 || (state.conqueredCount >= 3 && avgHarmony >= 78)) rank = 'Menzil Üstadı';
    else if (state.conqueredCount >= 2 || avgHarmony >= 68) rank = 'Kemankeş';
    else if (state.conqueredCount >= 1) rank = 'Kabza Ehli';

    endRankBadgeEl.textContent = rank;
    const muhurStr = state.muhurCount > 0 ? ` • ★${state.muhurCount} Mühür` : '';
    statStonesEl.textContent = `${state.conqueredCount} / ${STONES.length} taş${muhurStr}`;
    statMaxDistEl.textContent = `${maxGez} gez`;
    statBreathSyncEl.textContent = `%${avgHarmony}`;
    statCalmRhythmEl.textContent = `${avgPull} sn • Ahenk x${state.maxStreak}`;

    if (state.conqueredCount >= 4) {
      endReflectionEl.textContent = '“Nefesin yayla bir oldu; Uludağ vadisindeki nişan taşları şafakla selam durdu.”';
    } else if (avgHarmony >= 70) {
      endReflectionEl.textContent = '“Her ok bir nefes, her nefes Bursa şafağında zihni berraklaştıran bir menzil.”';
    } else {
      endReflectionEl.textContent = '“Kemankeşin menzili taştan önce kendi nefesinin sükûnetidir.”';
    }

    endModalEl.classList.add('visible');
    requestAnimationFrame(() => {
      drawValleySummaryMap();
      restartBtn.focus({ preventScroll: true });
    });
  }

  function resetSession() {
    endModalEl.classList.remove('visible');
    STONES.forEach(s => {
      s.conquered = false;
      s.muhur = false;
    });
    state.arrowIndex = 0;
    state.phase = 'IDLE';
    state.dawnProgress = 0;
    state.targetDawn = 0;
    state.cameraX = 0;
    state.cameraVel = 0;
    state.targetCameraX = 0;
    state.activeTargetIdx = 0;
    state.conqueredCount = 0;
    state.muhurCount = 0;
    state.harmonyStreak = 0;
    state.maxStreak = 1;
    state.targetAimDeg = STONES[0].hintDeg;
    state.tremorDeg = 0;
    state.strainAmount = 0;
    state.shots = [];
    state.landedArrows = [];
    state.landingEffects = [];
    state.floatingBanners = [];
    state.activeArrow = null;
    pickNextWind();
    renderQuiverUI();
    guideMainEl.textContent = 'Basılı tut: Nefes al ve Siftah Taşı\'na (360 gez • ±38 gez) nişan al';
    guideSubEl.textContent = 'Dikey sürükle veya ↑/↓: kepaze açısı • 4.0 sn\'de bırak (fazla tutarsan kol titrer)';
  }

  restartBtn.addEventListener('click', resetSession);

  // --- GİRİŞ KONTROLLERİ ---
  function onPointerDown(e) {
    if (e.target.closest('button') || e.target.closest('.modal-card')) return;
    if (state.phase === 'DONE' || state.phase === 'FLIGHT') return;
    state.activePointerId = e.pointerId;
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch (err) {}
    startInhale(e.clientY);
  }

  function onPointerMove(e) {
    if (state.phase !== 'INHALE' || state.grabStartY === null) return;
    if (state.activePointerId !== null && e.pointerId !== state.activePointerId) return;
    const deltaY = state.grabStartY - e.clientY;
    const rawAim = state.grabStartAim + deltaY * 0.095;
    state.targetAimDeg = rubberband(rawAim, 22, 48);
  }

  function onPointerUp(e) {
    if (state.activePointerId !== null && e.pointerId !== undefined && e.pointerId !== state.activePointerId) return;
    state.activePointerId = null;
    state.grabStartY = null;
    if (state.phase === 'INHALE') {
      releaseArrow();
    }
  }

  window.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', cancelInhale);
  window.addEventListener('contextmenu', (e) => {
    if (state.phase === 'INHALE') {
      e.preventDefault();
      cancelInhale();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape' && state.phase === 'INHALE') {
      e.preventDefault();
      cancelInhale();
      return;
    }
    if (e.code === 'KeyM') {
      e.preventDefault();
      sound.toggle();
      return;
    }
    if (e.code === 'KeyR' && state.phase === 'DONE') {
      e.preventDefault();
      resetSession();
      return;
    }
    if (e.code === 'Space' && !e.repeat) {
      e.preventDefault();
      if (state.phase === 'IDLE' || state.phase === 'SETTLE') {
        startInhale(null);
      }
    } else if (e.code === 'ArrowUp' && state.phase === 'INHALE') {
      e.preventDefault();
      state.targetAimDeg = clamp(state.targetAimDeg + 1.2, 22, 48);
    } else if (e.code === 'ArrowDown' && state.phase === 'INHALE') {
      e.preventDefault();
      state.targetAimDeg = clamp(state.targetAimDeg - 1.2, 22, 48);
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.code === 'Space') {
      e.preventDefault();
      if (state.phase === 'INHALE') releaseArrow();
    }
  });

  // --- DRAMATİK ULUDAĞ VE BURSA SAHNE ÇİZİMİ ---

  function drawSky(w, h, dawn) {
    const c0 = lerpColor('#050812', '#0f2048', dawn);
    const c1 = lerpColor('#0b152c', '#1c3b82', dawn);
    const c2 = lerpColor('#15274e', '#2d5ec7', dawn);
    const c3 = lerpColor('#442848', '#e26a38', dawn);
    const c4 = lerpColor('#b34222', '#ffca7a', dawn);

    const grad = ctx.createLinearGradient(0, 0, 0, h * 0.78);
    grad.addColorStop(0.0, c0);
    grad.addColorStop(0.30, c1);
    grad.addColorStop(0.55, c2);
    grad.addColorStop(0.80, c3);
    grad.addColorStop(1.0, c4);

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const starAlpha = Math.max(0, 1 - dawn * 1.25);
    if (starAlpha > 0.015) {
      ctx.fillStyle = '#ffffff';
      for (const st of state.stars) {
        const horizonFade = clamp(1 - st.y / 0.50, 0.15, 1);
        const tw = prefersReducedMotion ? 0.75 : (0.45 + 0.55 * Math.sin(state.time * 1.7 + st.twinkle));
        ctx.globalAlpha = starAlpha * horizonFade * tw;
        ctx.beginPath();
        ctx.arc(st.x * w, st.y * h, st.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const venusAlpha = Math.max(0, 1 - dawn * 1.4);
    if (venusAlpha > 0.02) {
      const vx = w * 0.76 - state.cameraX * 0.02;
      const vy = h * 0.21;
      ctx.globalAlpha = venusAlpha;
      const vGlow = ctx.createRadialGradient(vx, vy, 0.5, vx, vy, 13);
      vGlow.addColorStop(0, 'rgba(255, 248, 228, 0.98)');
      vGlow.addColorStop(0.4, 'rgba(160, 205, 255, 0.38)');
      vGlow.addColorStop(1, 'rgba(160, 205, 255, 0)');
      ctx.fillStyle = vGlow;
      ctx.beginPath();
      ctx.arc(vx, vy, 13, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(vx, vy, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    const sunX = w * 0.71 - state.cameraX * 0.035;
    const sunY = lerp(h * 0.61, h * 0.36, dawn);
    const sunRadius = Math.min(w, h) * (0.12 + dawn * 0.06);

    const sunGlow = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, sunRadius * 3.1);
    sunGlow.addColorStop(0, 'rgba(255, 232, 185, 0.94)');
    sunGlow.addColorStop(0.28, 'rgba(244, 123, 62, 0.50)');
    sunGlow.addColorStop(0.62, 'rgba(232, 93, 42, 0.16)');
    sunGlow.addColorStop(1, 'rgba(232, 93, 42, 0)');

    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunRadius * 3.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = `rgba(255, 240, 205, ${0.32 + dawn * 0.52})`;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunRadius * 0.36, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawGodRays(w, h, dawn) {
    const sunX = w * 0.71 - state.cameraX * 0.035;
    const sunY = lerp(h * 0.61, h * 0.36, dawn);
    const rayAlpha = 0.055 + dawn * 0.085;

    ctx.save();
    for (let i = 0; i < 6; i++) {
      const sway = prefersReducedMotion ? 0 : Math.sin(state.time * 0.18 + i * 1.05) * 0.025;
      const angle = -2.55 + i * 0.31 + sway;
      const spread = 0.085 + (i % 2) * 0.03;
      const length = Math.max(w, h) * 1.05;

      const grad = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, length * 0.78);
      grad.addColorStop(0, `rgba(255, 206, 138, ${rayAlpha})`);
      grad.addColorStop(0.55, `rgba(244, 123, 62, ${rayAlpha * 0.38})`);
      grad.addColorStop(1, 'rgba(244, 123, 62, 0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(sunX, sunY);
      ctx.lineTo(sunX + Math.cos(angle - spread) * length, sunY + Math.sin(angle - spread) * length);
      ctx.lineTo(sunX + Math.cos(angle + spread) * length, sunY + Math.sin(angle + spread) * length);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawMistLayer(w, baseY, height, alpha, speedFactor, dawn) {
    const mistGrad = ctx.createLinearGradient(0, baseY - height * 0.45, 0, baseY + height * 0.65);
    const r = Math.round(lerp(140, 255, dawn));
    const g = Math.round(lerp(182, 208, dawn));
    const b = Math.round(lerp(235, 168, dawn));

    mistGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`);
    mistGrad.addColorStop(0.48, `rgba(${r}, ${g}, ${b}, ${alpha})`);
    mistGrad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

    const drift = prefersReducedMotion ? 0 : state.time * 13 * speedFactor;
    ctx.fillStyle = mistGrad;
    ctx.beginPath();
    ctx.moveTo(0, baseY + height);
    for (let x = 0; x <= w + 40; x += 36) {
      const wave = Math.sin((x + drift - state.cameraX * speedFactor) * 0.007) * 9;
      ctx.lineTo(x, baseY - height * 0.35 + wave);
    }
    ctx.lineTo(w, baseY + height);
    ctx.closePath();
    ctx.fill();
  }

  function drawBirdFlocks(w, h, dawn) {
    ctx.strokeStyle = lerpColor('#1d3058', '#3c2938', dawn);
    ctx.lineWidth = 1.45;
    ctx.lineCap = 'round';

    for (const flock of state.birdFlocks) {
      const travel = prefersReducedMotion ? 0 : (state.time * flock.speed) % 1.25;
      const fx = ((flock.baseX + travel) % 1.25 - 0.1) * w - state.cameraX * 0.07;
      const fy = flock.baseY * h - dawn * 18;

      for (const b of flock.birds) {
        const bx = fx + b.dx;
        const by = fy + b.dy;
        const flap = prefersReducedMotion ? 2.0 : Math.sin(state.time * 5.4 + b.phase) * 3.8;

        ctx.beginPath();
        ctx.moveTo(bx - b.span, by - flap);
        ctx.quadraticCurveTo(bx - b.span * 0.45, by - flap * 0.3 - 2, bx, by);
        ctx.quadraticCurveTo(bx + b.span * 0.45, by - flap * 0.3 - 2, bx + b.span, by - flap);
        ctx.stroke();
      }
    }
  }

  function drawCypress(tx, ty, scale, sway, fillColor, rimAlpha) {
    const th = 56 * scale;
    const tw = 9.5 * scale;
    ctx.fillStyle = fillColor;
    ctx.beginPath();
    ctx.moveTo(tx - 1.5 * scale, ty);
    ctx.lineTo(tx - 1.5 * scale, ty - 6 * scale);
    ctx.bezierCurveTo(
      tx - tw * 1.15, ty - th * 0.25,
      tx - tw * 0.75, ty - th * 0.68,
      tx + sway * scale, ty - th
    );
    ctx.bezierCurveTo(
      tx + tw * 0.75, ty - th * 0.68,
      tx + tw * 1.15, ty - th * 0.25,
      tx + 1.5 * scale, ty - 6 * scale
    );
    ctx.lineTo(tx + 1.5 * scale, ty);
    ctx.closePath();
    ctx.fill();

    if (rimAlpha > 0.02) {
      ctx.strokeStyle = `rgba(255, 190, 118, ${rimAlpha})`;
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(tx + sway * scale, ty - th);
      ctx.bezierCurveTo(
        tx + tw * 0.75, ty - th * 0.68,
        tx + tw * 1.15, ty - th * 0.25,
        tx + 1.5 * scale, ty - 6 * scale
      );
      ctx.stroke();
    }
  }

  function drawUludagAndBursa(w, h, dawn) {
    drawGodRays(w, h, dawn);

    // 1. Katman: Uludağ Büyük Zirve, Kuşaklıkaya ve Bakacak Sırtları
    const p1 = -state.cameraX * 0.045;
    const mtn1Grad = ctx.createLinearGradient(0, h * 0.26, 0, h * 0.60);
    mtn1Grad.addColorStop(0, lerpColor('#17264a', '#2b4d94', dawn));
    mtn1Grad.addColorStop(1, lerpColor('#0d162b', '#192d59', dawn));
    ctx.fillStyle = mtn1Grad;

    const ridgePts = [
      [0.00, 0.52],
      [0.11, 0.45],
      [0.21, 0.39],
      [0.29, 0.41],
      [0.42, 0.33],
      [0.54, 0.29],
      [0.64, 0.255],
      [0.72, 0.28],
      [0.83, 0.36],
      [0.93, 0.43],
      [1.05, 0.48]
    ];

    ctx.beginPath();
    ctx.moveTo(0, h);
    ridgePts.forEach((pt, idx) => {
      const rx = pt[0] * w + (idx === 0 || idx === ridgePts.length - 1 ? 0 : p1);
      const ry = pt[1] * h;
      ctx.lineTo(rx, ry);
    });
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Doğal Sırt Karı
    const snowAlpha = 0.22 + dawn * 0.26;
    const snowGrad = ctx.createLinearGradient(0, h * 0.25, 0, h * 0.42);
    snowGrad.addColorStop(0, `rgba(255, 238, 218, ${snowAlpha})`);
    snowGrad.addColorStop(0.55, `rgba(210, 225, 250, ${snowAlpha * 0.45})`);
    snowGrad.addColorStop(1, 'rgba(180, 205, 245, 0)');
    ctx.fillStyle = snowGrad;

    ctx.beginPath();
    ctx.moveTo(0.36 * w + p1, 0.365 * h);
    ctx.lineTo(0.42 * w + p1, 0.33 * h);
    ctx.lineTo(0.54 * w + p1, 0.29 * h);
    ctx.lineTo(0.64 * w + p1, 0.255 * h);
    ctx.lineTo(0.72 * w + p1, 0.28 * h);
    ctx.lineTo(0.81 * w + p1, 0.345 * h);
    ctx.bezierCurveTo(
      0.76 * w + p1, 0.365 * h,
      0.73 * w + p1, 0.315 * h,
      0.68 * w + p1, 0.345 * h
    );
    ctx.bezierCurveTo(
      0.64 * w + p1, 0.385 * h,
      0.61 * w + p1, 0.305 * h,
      0.56 * w + p1, 0.345 * h
    );
    ctx.bezierCurveTo(
      0.51 * w + p1, 0.375 * h,
      0.46 * w + p1, 0.34 * h,
      0.41 * w + p1, 0.375 * h
    );
    ctx.closePath();
    ctx.fill();

    // Uludağ Sırtı Rim-Light
    ctx.strokeStyle = `rgba(255, 192, 118, ${0.22 + dawn * 0.36})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ridgePts.forEach((pt, idx) => {
      const rx = pt[0] * w + (idx === 0 || idx === ridgePts.length - 1 ? 0 : p1);
      const ry = pt[1] * h;
      if (idx === 0) ctx.moveTo(rx, ry);
      else ctx.lineTo(rx, ry);
    });
    ctx.stroke();

    drawBirdFlocks(w, h, dawn);
    drawMistLayer(w, h * 0.53, 44, 0.14 + dawn * 0.07, 0.08, dawn);

    // 2. Katman: Bursa Tarihi Şehir Sırtı
    const p2 = -state.cameraX * 0.11;
    const mtn2 = lerpColor('#0c1528', '#162952', dawn);
    const getBursaRidgeY = (screenX) => {
      const nx = (screenX - p2) / Math.max(1, w);
      return h * (0.558 - Math.sin(nx * Math.PI * 1.15) * 0.018 + Math.cos(nx * Math.PI * 3.2) * 0.008);
    };

    ctx.fillStyle = mtn2;
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let sx = 0; sx <= w + 24; sx += 24) {
      ctx.lineTo(sx, getBursaRidgeY(sx));
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // A) Tophane Saat Kulesi
    const tophaneX = w * 0.25 + p2;
    const tophaneY = getBursaRidgeY(tophaneX) + 3;
    ctx.fillStyle = mtn2;
    ctx.fillRect(tophaneX - 24, tophaneY - 7, 44, 12);
    ctx.fillRect(tophaneX - 3.2, tophaneY - 34, 6.4, 34);
    ctx.fillRect(tophaneX - 4.0, tophaneY - 26, 8.0, 2);
    ctx.fillRect(tophaneX - 3.8, tophaneY - 35, 7.6, 2);
    ctx.fillStyle = `rgba(255, 200, 120, ${0.75 - dawn * 0.45})`;
    ctx.beginPath();
    ctx.arc(tophaneX, tophaneY - 30, 1.4, 0, Math.PI * 2);
    ctx.fill();

    // B) Bursa Ulu Cami
    const camiX = w * 0.52 + p2;
    const camiY = getBursaRidgeY(camiX) + 4;
    ctx.fillStyle = mtn2;
    ctx.fillRect(camiX - 42, camiY - 11, 84, 16);
    [-30, -15, 0, 15, 30].forEach((dx, idx) => {
      const r = idx === 2 ? 9.5 : 8.0;
      ctx.beginPath();
      ctx.arc(camiX + dx, camiY - 11, r, Math.PI, 0);
      ctx.fill();
      ctx.fillRect(camiX + dx - 0.4, camiY - 11 - r - 3, 0.8, 3);
    });

    [-47, 45].forEach(mxOffset => {
      const mx = camiX + mxOffset;
      const mh = 54;
      ctx.fillStyle = mtn2;
      ctx.fillRect(mx - 2.5, camiY - 14, 5.0, 16);
      ctx.fillRect(mx - 1.7, camiY - mh, 3.4, mh);
      ctx.fillRect(mx - 3.5, camiY - mh + 13, 7.0, 2.3);
      ctx.fillRect(mx - 3.1, camiY - mh + 26, 6.2, 2.1);
      ctx.beginPath();
      ctx.moveTo(mx - 1.8, camiY - mh);
      ctx.lineTo(mx, camiY - mh - 14);
      ctx.lineTo(mx + 1.8, camiY - mh);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(mx - 0.4, camiY - mh - 18, 0.8, 4);

      // Minare şerefe kandilleri (seher vakti parlar)
      const kandilAlpha = Math.max(0, 0.75 - dawn * 0.85);
      if (kandilAlpha > 0.05) {
        ctx.fillStyle = `rgba(255, 200, 118, ${kandilAlpha})`;
        ctx.beginPath();
        ctx.arc(mx, camiY - mh + 13, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // C) Gökdere Kemerli Irgandı Köprüsü Silüeti (Ulu Cami ile Yeşil Türbe arasındaki vadide)
    const irgandiX = w * 0.645 + p2;
    const irgandiY = getBursaRidgeY(irgandiX) + 7;
    ctx.fillStyle = mtn2;
    ctx.fillRect(irgandiX - 18, irgandiY - 5, 36, 5);
    // Köprü üstü geleneksel arasta çatısı
    ctx.beginPath();
    ctx.moveTo(irgandiX - 15, irgandiY - 5);
    ctx.lineTo(irgandiX - 11, irgandiY - 9);
    ctx.lineTo(irgandiX + 11, irgandiY - 9);
    ctx.lineTo(irgandiX + 15, irgandiY - 5);
    ctx.closePath();
    ctx.fill();

    // D) Yeşil Türbe
    const turbeX = w * 0.75 + p2;
    const turbeY = getBursaRidgeY(turbeX) + 3;
    ctx.fillStyle = mtn2;
    ctx.fillRect(turbeX - 18, turbeY - 5, 36, 12);
    ctx.fillStyle = lerpColor('#0e2b36', '#1a5c5c', 0.35 + dawn * 0.5);
    ctx.fillRect(turbeX - 10, turbeY - 17, 10, 13);
    ctx.fillStyle = lerpColor('#154550', '#278a84', 0.4 + dawn * 0.55);
    ctx.fillRect(turbeX, turbeY - 17, 10, 13);
    ctx.beginPath();
    ctx.moveTo(turbeX - 10, turbeY - 17);
    ctx.quadraticCurveTo(turbeX - 9, turbeY - 30, turbeX, turbeY - 35);
    ctx.quadraticCurveTo(turbeX + 9, turbeY - 30, turbeX + 10, turbeY - 17);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = `rgba(126, 240, 230, ${0.26 + dawn * 0.32})`;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(turbeX, turbeY - 35);
    ctx.quadraticCurveTo(turbeX + 9, turbeY - 30, turbeX + 10, turbeY - 17);
    ctx.lineTo(turbeX + 10, turbeY - 4);
    ctx.stroke();

    // Bursa etekleri seher ışıkları
    const cityLightAlpha = Math.max(0, 0.78 - dawn * 0.85);
    if (cityLightAlpha > 0.03) {
      for (const lt of state.bursaLights) {
        const lx = lt.x * w + p2;
        const ly = getBursaRidgeY(lx) + 14 + lt.yOffset;
        const flick = prefersReducedMotion ? 0.8 : (0.6 + 0.4 * Math.sin(state.time * 2.3 + lt.flicker));
        ctx.fillStyle = `rgba(255, 196, 112, ${cityLightAlpha * flick})`;
        ctx.beginPath();
        ctx.arc(lx, ly, lt.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const sway = prefersReducedMotion ? 0 : Math.sin(state.time * 1.45) * state.wind * 4.5;
    for (const tree of state.cypressTrees) {
      if (tree.layer === 2) {
        const tx = tree.x * w + p2;
        drawCypress(tx, getBursaRidgeY(tx) + 16, tree.scale * 0.86, sway, mtn2, 0.14 + dawn * 0.2);
      }
    }

    drawMistLayer(w, h * 0.625, 48, 0.17 + dawn * 0.08, 0.15, dawn);

    // 3. Katman: Yakın Çam/Servi Sırtı
    const p3 = -state.cameraX * 0.19;
    const mtn3 = lerpColor('#08101f', '#10243d', dawn);
    ctx.fillStyle = mtn3;
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, h * 0.655);
    ctx.bezierCurveTo(w * 0.28 + p3, h * 0.605, w * 0.55 + p3, h * 0.665, w * 0.84 + p3, h * 0.615);
    ctx.lineTo(w, h * 0.645);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    for (const tree of state.cypressTrees) {
      if (tree.layer === 3) {
        drawCypress(tree.x * w + p3, h * 0.65, tree.scale, sway * 1.15, mtn3, 0.18 + dawn * 0.24);
      }
    }
  }

  // Canlı Vadi Rüzgâr Akım Çizgileri (İrtifa rüzgârını gözle okumak için)
  function drawWindCurrents(w, h) {
    const absW = Math.abs(state.wind);
    if (absW < 0.08 || prefersReducedMotion) return;

    const dir = state.wind >= 0 ? 1 : -1;
    const alphaBase = clamp(absW * 0.26, 0.04, 0.22);
    ctx.strokeStyle = `rgba(255, 212, 160, ${alphaBase})`;
    ctx.lineWidth = 1.15;
    ctx.lineCap = 'round';

    for (const ws of state.windStreaks) {
      const travel = state.time * ws.speed * (0.6 + absW * 1.6) * dir;
      const sx = (((ws.x + travel) % 1.2 + 1.2) % 1.2 - 0.1) * w;
      const sy = ws.y * h + Math.sin(state.time * 2.2 + ws.phase) * 7;
      const len = ws.len * (0.7 + absW * 0.9) * dir;

      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(sx + len * 0.5, sy - 4, sx + len, sy);
      ctx.stroke();
    }
  }

  // 7. Osmanlı Menzil Taşları (Daralan Kabul Çemberi + Taş Tepesi Rüzgâr Kurdelesi)
  function drawMenzilStone(st, idx, dawn) {
    const sx = gezToWorldX(st.gez);
    const sy = getGroundY(sx);
    const sh = st.height;
    const isTarget = idx === state.activeTargetIdx && !st.conquered;

    if (isTarget) {
      const pulse = prefersReducedMotion ? 0.7 : (0.55 + 0.45 * Math.sin(state.time * 3.2));
      const beaconGrad = ctx.createLinearGradient(sx, sy - sh - 170, sx, sy);
      beaconGrad.addColorStop(0, 'rgba(255, 190, 107, 0)');
      beaconGrad.addColorStop(0.55, `rgba(244, 123, 62, ${0.18 * pulse})`);
      beaconGrad.addColorStop(1, `rgba(255, 190, 107, ${0.44 * pulse})`);

      ctx.fillStyle = beaconGrad;
      ctx.fillRect(sx - 11, sy - sh - 170, 22, 170 + sh);

      // Kademeye göre daralan hedef kabul çemberi (Zeminde)
      ctx.save();
      ctx.translate(sx, sy);
      ctx.scale(1, 0.28);
      ctx.strokeStyle = `rgba(255, 190, 107, ${0.42 + 0.25 * pulse})`;
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.arc(0, 0, st.tolerance * 2.45, 0, Math.PI * 2);
      ctx.stroke();

      // İç Mühr-ü Kemankeş (±7 gez) merkez halkası
      ctx.strokeStyle = `rgba(126, 240, 230, ${0.45 + 0.25 * pulse})`;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(0, 0, MUHUR_TOLERANCE_GEZ * 2.45, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    } else {
      const haloGrad = ctx.createLinearGradient(sx, sy - sh - 34, sx, sy);
      haloGrad.addColorStop(0, 'rgba(92, 135, 255, 0)');
      haloGrad.addColorStop(1, st.conquered ? 'rgba(42, 161, 152, 0.45)' : 'rgba(92, 135, 255, 0.28)');
      ctx.strokeStyle = haloGrad;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(sx, sy - sh - 32);
      ctx.lineTo(sx, sy);
      ctx.stroke();
    }

    // Taş Tepesinde Rüzgârla Dalgalanan İnce İpek Kurdele (Uzak menzilde rüzgârı okumak için)
    const ribbonY = sy - sh - 4;
    const ribbonLen = 11 + Math.abs(state.wind) * (st.windMult || 1) * 10;
    const ribbonDir = state.wind >= 0 ? 1 : -1;
    const rWave = prefersReducedMotion ? 0 : Math.sin(state.time * 6 + idx) * 2.4;
    ctx.strokeStyle = st.conquered ? '#7ef0e6' : '#f47b3e';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(sx, ribbonY);
    ctx.quadraticCurveTo(
      sx + ribbonDir * ribbonLen * 0.5,
      ribbonY - 2 + rWave,
      sx + ribbonDir * ribbonLen,
      ribbonY + 2 - rWave
    );
    ctx.stroke();

    // Basamaklı Kaide
    ctx.fillStyle = st.conquered ? '#1a4a52' : lerpColor('#17264a', '#243d78', dawn);
    ctx.fillRect(sx - 9, sy - 4, 18, 4);
    ctx.fillRect(sx - 7.2, sy - 8, 14.4, 4);

    // Mermer/Taş Sütun Gövdesi
    const bodyColor = st.conquered
      ? lerpColor('#1f6e6a', '#2aa198', 0.5 + dawn * 0.4)
      : (isTarget ? lerpColor('#2d498a', '#4872d9', 0.5 + dawn * 0.4) : lerpColor('#1e3260', '#2e5099', 0.35 + dawn * 0.4));
    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.moveTo(sx - 5.8, sy - 8);
    ctx.lineTo(sx - 4.6, sy - sh + 11);
    ctx.lineTo(sx + 4.6, sy - sh + 11);
    ctx.lineTo(sx + 5.8, sy - 8);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#132244';
    ctx.fillRect(sx - 3.8, sy - sh + 8.5, 7.6, 2.5);

    ctx.fillStyle = bodyColor;
    const capY = sy - sh + 8.5;
    ctx.beginPath();
    if (st.cap === 'kavuk') {
      ctx.arc(sx, capY - 4.8, 5.4, 0, Math.PI * 2);
    } else if (st.cap === 'lale') {
      ctx.moveTo(sx - 5, capY);
      ctx.quadraticCurveTo(sx - 6.2, capY - 6, sx, capY - 10.5);
      ctx.quadraticCurveTo(sx + 6.2, capY - 6, sx + 5, capY);
      ctx.closePath();
    } else {
      ctx.moveTo(sx - 5, capY);
      ctx.lineTo(sx - 4, capY - 6);
      ctx.lineTo(sx, capY - 10.5);
      ctx.lineTo(sx + 4, capY - 6);
      ctx.lineTo(sx + 5, capY);
      ctx.closePath();
    }
    ctx.fill();

    ctx.strokeStyle = st.conquered ? '#ffbe6b' : `rgba(255, 192, 118, ${0.48 + dawn * 0.35})`;
    ctx.lineWidth = st.conquered ? 1.8 : 1.3;
    ctx.beginPath();
    ctx.moveTo(sx + 4.6, sy - sh + 11);
    ctx.lineTo(sx + 5.8, sy - 8);
    ctx.stroke();

    ctx.fillStyle = st.muhur ? '#ffbe6b' : (st.conquered ? '#7ef0e6' : '#ffbe6b');
    ctx.beginPath();
    ctx.arc(sx, sy - sh - 5, st.conquered ? 3.2 : 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = isTarget ? '#ffbe6b' : (st.conquered ? '#7ef0e6' : 'rgba(243, 245, 251, 0.80)');
    ctx.font = `${isTarget || st.conquered ? '700' : '600'} 11px -apple-system, BlinkMacSystemFont, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(`${st.gez} gez`, sx, sy + 18);

    ctx.fillStyle = isTarget ? '#ffd49e' : (st.conquered ? '#7ef0e6' : 'rgba(255, 190, 107, 0.72)');
    ctx.font = '10px -apple-system, BlinkMacSystemFont, sans-serif';
    const statusPrefix = st.muhur ? '★ ' : (st.conquered ? '✓ ' : (isTarget ? '◎ ' : ''));
    ctx.fillText(`${statusPrefix}${st.name}`, sx, sy + 31);
  }

  // 8. Kemankeş, C-Refleks Türk Yayı, Kol Titremesi ve Canlı Menzil Terazisi
  function drawKemankes() {
    const ax = getArcherWorldX();
    const ay = getGroundY(ax);
    const d = clamp(state.drawAmount, 0, 1.18);
    const effectiveAim = state.aimAngleDeg + state.tremorDeg;
    const aimRad = (effectiveAim * Math.PI) / 180;
    const targetStone = getActiveTargetStone();

    if (state.phase === 'INHALE' || state.phase === 'FLIGHT') {
      const cx = ax + 10;
      const cy = ay - 47;
      const idealR = 60;

      const bWin = targetStone.breathWin || 0.45;
      const diff = Math.abs(state.inhaleDuration - IDEAL_INHALE);
      const isGolden = state.phase === 'INHALE' && diff <= bWin;
      const isStrained = state.phase === 'INHALE' && state.inhaleDuration > 4.35;

      // İdeal 4.0 sn referans çemberi
      ctx.strokeStyle = isStrained
        ? 'rgba(232, 93, 42, 0.78)'
        : (isGolden ? 'rgba(255, 190, 107, 0.78)' : 'rgba(92, 135, 255, 0.38)');
      ctx.lineWidth = (isGolden || isStrained) ? 2.3 : 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, idealR, 0, Math.PI * 2);
      ctx.stroke();

      if (state.phase === 'INHALE') {
        const arcProg = clamp(state.inhaleDuration / IDEAL_INHALE, 0, 1);
        ctx.strokeStyle = isStrained ? '#e85d2a' : (isGolden ? '#ffbe6b' : '#5c87ff');
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(cx, cy, idealR, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * arcProg);
        ctx.stroke();
      }

      let rMain = 14;
      if (state.phase === 'INHALE') {
        const ratio = Math.min(1.25, state.inhaleDuration / IDEAL_INHALE);
        rMain = 12 + ratio * (idealR - 12);
      } else if (state.phase === 'FLIGHT' && state.activeArrow) {
        const exhaleRatio = Math.max(0, 1 - state.activeArrow.elapsed / state.activeArrow.flightDuration);
        rMain = 12 + exhaleRatio * (idealR - 12);
      }

      const breathGlow = ctx.createRadialGradient(cx, cy, 2, cx, cy, Math.max(8, rMain));
      breathGlow.addColorStop(0, 'rgba(92, 135, 255, 0)');
      breathGlow.addColorStop(0.7, isStrained ? 'rgba(232, 93, 42, 0.14)' : (isGolden ? 'rgba(255, 190, 107, 0.11)' : 'rgba(92, 135, 255, 0.08)'));
      breathGlow.addColorStop(1, isStrained ? 'rgba(232, 93, 42, 0.32)' : (isGolden ? 'rgba(255, 190, 107, 0.28)' : 'rgba(92, 135, 255, 0.22)'));
      ctx.fillStyle = breathGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(8, rMain), 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = isStrained ? 'rgba(232, 93, 42, 0.95)' : (isGolden ? 'rgba(255, 200, 128, 0.95)' : 'rgba(110, 155, 255, 0.82)');
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(6, rMain), 0, Math.PI * 2);
      ctx.stroke();

      if (!prefersReducedMotion) {
        const rippleR = Math.max(6, rMain * 0.76);
        ctx.strokeStyle = isGolden ? 'rgba(255, 190, 107, 0.34)' : 'rgba(92, 135, 255, 0.26)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(cx, cy, rippleR, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Kemankeş Menzil Terazisi (3. taştan itibaren rüzgârsız "Saf" menzili verir, oyuncu rüzgârı kendisi ekler!)
      if (state.phase === 'INHALE') {
        const shownGez = targetStone.blindWind ? state.pureGez : state.estimatedGez;
        const estDiff = Math.abs(state.estimatedGez - targetStone.gez);
        const onTarget = !targetStone.blindWind && estDiff <= targetStone.tolerance;

        ctx.font = '600 12px -apple-system, BlinkMacSystemFont, sans-serif';
        const prefix = targetStone.blindWind ? 'Saf ~' : '~';
        const labelStr = `${Math.round(effectiveAim)}° • ${prefix}${shownGez} / ${targetStone.gez} gez${onTarget ? ' ◎' : ''}`;
        const pillW = Math.max(156, Math.ceil(ctx.measureText(labelStr).width) + 26);
        const pillX = Math.max(state.cameraX + pillW / 2 + 12, cx + 28);
        const pillY = cy - idealR - 20;

        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
        ctx.shadowBlur = 12;
        ctx.shadowOffsetY = 4;

        ctx.fillStyle = isStrained
          ? 'rgba(58, 20, 18, 0.94)'
          : (onTarget ? 'rgba(14, 52, 56, 0.94)' : 'rgba(7, 12, 25, 0.92)');
        ctx.strokeStyle = isStrained
          ? '#e85d2a'
          : (onTarget ? '#2aa198' : (isGolden ? '#ffbe6b' : 'rgba(110, 152, 255, 0.55)'));
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        if (ctx.roundRect) {
          ctx.roundRect(pillX - pillW / 2, pillY - 13, pillW, 25, 12.5);
        } else {
          ctx.rect(pillX - pillW / 2, pillY - 13, pillW, 25);
        }
        ctx.fill();
        ctx.restore();
        ctx.stroke();

        ctx.fillStyle = isStrained ? '#ffb09c' : (onTarget ? '#7ef0e6' : (isGolden ? '#ffd49e' : '#f3f5fb'));
        ctx.textAlign = 'center';
        ctx.fillText(labelStr, pillX, pillY + 3.5);
      }
    }

    // B) Kemankeş Silüeti
    const coatSway = prefersReducedMotion ? 0 : Math.sin(state.time * 2.2) * state.wind * 3.5;
    ctx.fillStyle = '#050913';
    ctx.strokeStyle = '#050913';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.moveTo(ax - 5, ay - 22);
    ctx.lineTo(ax - 7, ay);
    ctx.moveTo(ax + 4, ay - 22);
    ctx.lineTo(ax + 7, ay);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(ax - 6, ay - 50);
    ctx.lineTo(ax + 6, ay - 50);
    ctx.lineTo(ax + 8, ay - 24);
    ctx.quadraticCurveTo(ax + 9 + coatSway * 0.4, ay - 14, ax + 10 + coatSway, ay - 8);
    ctx.lineTo(ax - 9 + coatSway * 0.7, ay - 8);
    ctx.quadraticCurveTo(ax - 8, ay - 20, ax - 6, ay - 50);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#243d78';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(ax - 3, ay - 30);
    ctx.lineTo(ax - 12, ay - 19);
    ctx.stroke();

    ctx.fillStyle = '#050913';
    ctx.beginPath();
    ctx.arc(ax, ay - 58, 6.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(ax - 6.2, ay - 59);
    ctx.quadraticCurveTo(ax - 5, ay - 67, ax - 1, ay - 68);
    ctx.quadraticCurveTo(ax + 5, ay - 66, ax + 6, ay - 59);
    ctx.closePath();
    ctx.fill();

    // C) Kurulu Keman (C-Refleks Türk Yayı)
    const shoulderX = ax + 3;
    const shoulderY = ay - 46;

    ctx.save();
    ctx.translate(shoulderX, shoulderY);
    ctx.rotate(-aimRad * 0.85);

    const bowX = 18;
    const drawPx = d * 18;

    ctx.strokeStyle = '#091124';
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(bowX, 0);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-2, 1);
    ctx.lineTo(-4 - drawPx * 0.65, 5);
    ctx.lineTo(bowX - 5 - drawPx, 0);
    ctx.stroke();

    ctx.save();
    ctx.translate(bowX, 0);

    const tipX = -4 - d * 10.5;
    const tipY = 26 - d * 3.2;
    const kasanX = 10 - d * 4.5;
    const kasanY = 15 - d * 1.2;

    ctx.strokeStyle = state.strainAmount > 0.1 ? '#e85d2a' : '#f47b3e';
    ctx.lineWidth = 2.9;
    ctx.beginPath();
    ctx.moveTo(5, 0);
    ctx.bezierCurveTo(8, -6, kasanX, -kasanY, tipX + 3, -tipY + 3.5);
    ctx.quadraticCurveTo(tipX, -tipY + 1, tipX - 1.5, -tipY);
    ctx.moveTo(5, 0);
    ctx.bezierCurveTo(8, 6, kasanX, kasanY, tipX + 3, tipY - 3.5);
    ctx.quadraticCurveTo(tipX, tipY - 1, tipX - 1.5, tipY);
    ctx.stroke();

    ctx.strokeStyle = '#ffbe6b';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(4.6, -2.5);
    ctx.lineTo(4.6, 2.5);
    ctx.stroke();

    let vibOffset = 0;
    if (state.stringVibTime < 0.55 && !prefersReducedMotion) {
      vibOffset = Math.sin(state.stringVibTime * 68) * Math.exp(-state.stringVibTime * 9) * 7.5;
    }
    const nockX = -4 - drawPx + vibOffset;

    ctx.strokeStyle = 'rgba(243, 245, 251, 0.85)';
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(tipX - 1.5, -tipY);
    ctx.lineTo(nockX, 0);
    ctx.lineTo(tipX - 1.5, tipY);
    ctx.stroke();

    if (state.phase === 'INHALE') {
      ctx.fillStyle = '#ffbe6b';
      ctx.beginPath();
      ctx.arc(nockX, 0, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }

    if (state.phase === 'IDLE' || state.phase === 'INHALE' || state.phase === 'SETTLE') {
      const arrowTipX = 25 - drawPx * 0.15;
      ctx.strokeStyle = '#ffbe6b';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(nockX, 0);
      ctx.lineTo(arrowTipX, 0);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(arrowTipX + 4, 0);
      ctx.lineTo(arrowTipX - 1, -2.2);
      ctx.lineTo(arrowTipX - 1, 2.2);
      ctx.closePath();
      ctx.fill();

      if (state.phase === 'INHALE') {
        const onTarget = !targetStone.blindWind && Math.abs(state.estimatedGez - targetStone.gez) <= targetStone.tolerance;
        for (let i = 1; i <= 5; i++) {
          ctx.fillStyle = onTarget
            ? `rgba(126, 240, 230, ${0.65 - i * 0.10})`
            : `rgba(255, 190, 107, ${0.52 - i * 0.08})`;
          ctx.beginPath();
          ctx.arc(arrowTipX + 8 + i * 10, i * i * 0.38, onTarget ? 1.8 : 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    ctx.restore();
    ctx.restore();
  }

  function drawActiveArrow(arrow) {
    if (arrow.trail.length > 1) {
      for (let i = 1; i < arrow.trail.length; i++) {
        const p0 = arrow.trail[i - 1];
        const p1 = arrow.trail[i];
        const ratio = i / arrow.trail.length;
        const alpha = ratio * (arrow.isAhenk ? 0.78 : 0.55);
        ctx.strokeStyle = arrow.isAhenk
          ? `rgba(126, 240, 230, ${alpha})`
          : `rgba(255, 190, 107, ${alpha})`;
        ctx.lineWidth = 1.3 + ratio * 1.4;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.stroke();
      }
    }

    ctx.save();
    ctx.translate(arrow.x, arrow.y);
    ctx.rotate(arrow.angle);

    ctx.strokeStyle = '#ffbe6b';
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.moveTo(-22, 0);
    ctx.lineTo(8, 0);
    ctx.stroke();

    ctx.fillStyle = arrow.isAhenk ? '#2aa198' : '#5c87ff';
    ctx.beginPath();
    ctx.moveTo(-22, 0);
    ctx.lineTo(-27, -3.5);
    ctx.lineTo(-17, 0);
    ctx.lineTo(-27, 3.5);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(12, 0);
    ctx.lineTo(6, -2.6);
    ctx.lineTo(6, 2.6);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  function drawValleyAndForeground(w, h, dawn) {
    drawWindCurrents(w, h);

    ctx.save();
    ctx.translate(-state.cameraX, 0);

    for (let i = 0; i < STONES.length; i++) {
      drawMenzilStone(STONES[i], i, dawn);
    }

    const startWorldX = state.cameraX - 60;
    const endWorldX = state.cameraX + w + 60;

    const groundGrad = ctx.createLinearGradient(0, h * 0.72, 0, h);
    groundGrad.addColorStop(0, lerpColor('#081020', '#112242', dawn));
    groundGrad.addColorStop(1, '#04070f');
    ctx.fillStyle = groundGrad;

    ctx.beginPath();
    ctx.moveTo(startWorldX, h);
    for (let wx = startWorldX; wx <= endWorldX; wx += 22) {
      ctx.lineTo(wx, getGroundY(wx));
    }
    ctx.lineTo(endWorldX, h);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = `rgba(74, 122, 250, ${0.34 + dawn * 0.24})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let wx = startWorldX; wx <= endWorldX; wx += 22) {
      const gy = getGroundY(wx);
      if (wx === startWorldX) ctx.moveTo(wx, gy);
      else ctx.lineTo(wx, gy);
    }
    ctx.stroke();

    const grassColor = lerpColor('#1b305c', '#365eb2', dawn);
    ctx.strokeStyle = grassColor;
    ctx.fillStyle = `rgba(255, 190, 115, ${0.3 + dawn * 0.35})`;
    ctx.lineWidth = 1.25;
    for (const blade of state.grassMid) {
      if (blade.worldX < startWorldX || blade.worldX > endWorldX) continue;
      const by = getGroundY(blade.worldX);
      const windBend = state.wind * 12 + (prefersReducedMotion ? 0 : Math.sin(state.time * 2.4 + blade.phase) * 3.8);
      const tipX = blade.worldX + windBend;
      const tipY = by - blade.h;
      ctx.beginPath();
      ctx.moveTo(blade.worldX, by);
      ctx.quadraticCurveTo(blade.worldX + windBend * 0.45, by - blade.h * 0.6, tipX, tipY);
      ctx.stroke();

      if (blade.hasSeed) {
        ctx.beginPath();
        ctx.arc(tipX, tipY, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Rüzgâr Sancağı
    const flagX = getArcherWorldX() + 72;
    const flagY = getGroundY(flagX);
    ctx.strokeStyle = 'rgba(243, 245, 251, 0.55)';
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(flagX, flagY);
    ctx.lineTo(flagX, flagY - 48);
    ctx.stroke();

    ctx.fillStyle = '#ffbe6b';
    ctx.beginPath();
    ctx.arc(flagX, flagY - 49.5, 2.1, 0, Math.PI * 2);
    ctx.fill();

    const flagLen = 24 + Math.abs(state.wind) * 18;
    const flagDir = state.wind >= 0 ? 1 : -1;
    const wave1 = prefersReducedMotion ? 0 : Math.sin(state.time * 5.2) * 3.2;
    const wave2 = prefersReducedMotion ? 0 : Math.cos(state.time * 4.4) * 2.5;

    ctx.fillStyle = '#f47b3e';
    ctx.beginPath();
    ctx.moveTo(flagX, flagY - 47);
    ctx.bezierCurveTo(
      flagX + flagDir * flagLen * 0.4, flagY - 46 + wave1,
      flagX + flagDir * flagLen * 0.75, flagY - 43 - wave2,
      flagX + flagDir * flagLen, flagY - 41 + wave1 * 0.6
    );
    ctx.bezierCurveTo(
      flagX + flagDir * flagLen * 0.7, flagY - 39 - wave2,
      flagX + flagDir * flagLen * 0.35, flagY - 38 + wave1,
      flagX, flagY - 37
    );
    ctx.closePath();
    ctx.fill();

    // Saplanma Işık Halkaları
    for (const ef of state.landingEffects) {
      const p = clamp(ef.elapsed / ef.duration, 0, 1);
      const r = 4 + (ef.maxR - 4) * (1 - Math.pow(1 - p, 3));
      const alpha = (1 - p) * 0.88;

      ctx.save();
      ctx.translate(ef.x, ef.y);
      ctx.scale(1, 0.34);
      ctx.strokeStyle = ef.isMuhur
        ? `rgba(255, 190, 107, ${alpha})`
        : (ef.conquered ? `rgba(126, 240, 230, ${alpha})` : `rgba(92, 135, 255, ${alpha})`);
      ctx.lineWidth = ef.isMuhur ? 3.2 : (ef.conquered ? 2.6 : 1.9);
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();

      if (ef.isMuhur) {
        ctx.strokeStyle = `rgba(126, 240, 230, ${alpha * 0.85})`;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.62, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      for (const d of ef.dust) {
        const dx = ef.x + d.vx * ef.elapsed;
        const dy = ef.y + d.vy * ef.elapsed + 14 * ef.elapsed * ef.elapsed;
        ctx.fillStyle = ef.conquered
          ? `rgba(126, 240, 230, ${alpha * 0.85})`
          : `rgba(255, 200, 140, ${alpha * 0.8})`;
        ctx.beginPath();
        ctx.arc(dx, dy, d.r * (1 - p * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Fetih ve Mühür Duyuru Yazıları
    for (const fb of state.floatingBanners) {
      const p = clamp(fb.elapsed / fb.duration, 0, 1);
      const yLift = p * 28;
      const alpha = p < 0.15 ? p / 0.15 : (1 - Math.pow(p, 2));

      ctx.save();
      ctx.globalAlpha = clamp(alpha, 0, 1);
      ctx.fillStyle = fb.isMuhur ? '#ffbe6b' : '#ffd49e';
      ctx.font = '700 13px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(fb.text, fb.x, fb.y - yLift);

      ctx.fillStyle = '#7ef0e6';
      ctx.font = '600 11px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText(fb.sub, fb.x, fb.y - yLift + 15);
      ctx.restore();
    }

    // Saplanmış Oklar
    for (const arr of state.landedArrows) {
      ctx.save();
      ctx.translate(arr.x, arr.y);
      ctx.rotate(arr.angle);
      ctx.strokeStyle = arr.isMuhur ? '#7ef0e6' : (arr.nearHit ? '#ffbe6b' : 'rgba(255, 190, 107, 0.72)');
      ctx.lineWidth = arr.isMuhur ? 2.2 : 1.8;
      ctx.beginPath();
      ctx.moveTo(-23, 0);
      ctx.lineTo(3, 0);
      ctx.stroke();

      ctx.fillStyle = arr.isMuhur ? '#ffbe6b' : (arr.nearHit ? '#2aa198' : '#2e5ce6');
      ctx.beginPath();
      ctx.moveTo(-23, 0);
      ctx.lineTo(-28, -3.5);
      ctx.lineTo(-19, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    drawKemankes();

    if (state.activeArrow) {
      drawActiveArrow(state.activeArrow);
    }

    ctx.restore();

    if (!prefersReducedMotion) {
      ctx.fillStyle = `rgba(255, 212, 155, ${0.18 + dawn * 0.24})`;
      for (const pl of state.pollen) {
        const px = ((pl.x + state.time * pl.speedX * (0.5 + state.wind)) % 1.0 + 1.0) % 1.0 * w;
        const py = pl.y * h + Math.sin(state.time * 1.4 + pl.phase) * 9;
        ctx.beginPath();
        ctx.arc(px, py, pl.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.strokeStyle = '#03060c';
    ctx.lineWidth = 2.2;
    for (const fg of state.grassFore) {
      const fx = ((fg.xRatio * w - state.cameraX * 1.22) % (w + 40) + (w + 40)) % (w + 40) - 20;
      const bend = state.wind * 16 + (prefersReducedMotion ? 0 : Math.sin(state.time * 2.1 + fg.phase) * 4.5);
      ctx.beginPath();
      ctx.moveTo(fx, h);
      ctx.quadraticCurveTo(fx + bend * 0.4, h - fg.h * 0.55, fx + bend, h - fg.h);
      ctx.stroke();
    }
  }

  // --- ANA DÖNGÜ (60 FPS) ---
  let lastFrameTime = performance.now();

  function tick(now) {
    const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
    lastFrameTime = now;
    state.time += dt;
    state.stringVibTime += dt;

    // 3. taştan itibaren rüzgârda canlı Gökdere sağnak salınımı
    const gustAmp = state.activeTargetIdx >= 2 ? (0.06 + state.activeTargetIdx * 0.035) : 0.02;
    const liveGust = prefersReducedMotion ? 0 : Math.sin(state.time * 1.15) * gustAmp;
    state.targetWind = clamp(state.baseWind + liveGust, -1.05, 1.05);

    state.wind = lerp(state.wind, state.targetWind, dt * 1.1);
    state.dawnProgress = lerp(state.dawnProgress, state.targetDawn, dt * 1.15);
    updateWindUI();

    sound.updateAmbience(state.wind, state.dawnProgress, state.time);
    if (state.time >= state.nextBirdSoundTime) {
      sound.playDawnBird();
      state.nextBirdSoundTime = state.time + lerp(10.5, 4.2, state.dawnProgress) + Math.random() * 4.5;
    }

    for (let i = state.landingEffects.length - 1; i >= 0; i--) {
      state.landingEffects[i].elapsed += dt;
      if (state.landingEffects[i].elapsed >= state.landingEffects[i].duration) {
        state.landingEffects.splice(i, 1);
      }
    }

    for (let i = state.floatingBanners.length - 1; i >= 0; i--) {
      state.floatingBanners[i].elapsed += dt;
      if (state.floatingBanners[i].elapsed >= state.floatingBanners[i].duration) {
        state.floatingBanners.splice(i, 1);
      }
    }

    const targetDraw = state.phase === 'INHALE'
      ? Math.min(1.18, state.inhaleDuration / IDEAL_INHALE)
      : 0;
    [state.drawAmount, state.drawVel] = stepSpring(state.drawAmount, state.drawVel, targetDraw, 38, 11, dt);
    [state.aimAngleDeg, state.aimVel] = stepSpring(state.aimAngleDeg, state.aimVel, state.targetAimDeg, 65, 15, dt);

    if (state.phase === 'INHALE') {
      const tStone = getActiveTargetStone();
      const bWin = tStone.breathWin || 0.45;
      state.inhaleDuration = (now - state.inhaleStart) / 1000;
      sound.updateBowDraw(state.inhaleDuration, bWin);

      // 4.35 sn sonrasında kol yorulması ve kepaze titremesi (Tremor)
      if (state.inhaleDuration > 4.35) {
        state.strainAmount = clamp((state.inhaleDuration - 4.35) / 1.5, 0, 1);
        const tremorAmp = prefersReducedMotion ? 0.4 : (0.6 + state.strainAmount * 2.2);
        state.tremorDeg = (Math.sin(state.time * 26) * 0.65 + Math.cos(state.time * 41) * 0.35) * tremorAmp;
      } else {
        state.strainAmount = 0;
        state.tremorDeg = 0;
      }

      const diff = Math.abs(state.inhaleDuration - IDEAL_INHALE);
      const sigma = bWin * 2.2;
      const liveHarmony = Math.max(0.15, Math.exp(-(diff * diff) / (sigma * sigma)));
      const effectiveAim = clamp(state.aimAngleDeg + state.tremorDeg, 22, 50);

      const liveMetrics = computeShotMetrics(state.inhaleDuration, effectiveAim, liveHarmony, false);
      state.pureGez = liveMetrics.pureGez;
      state.liveWindDriftGez = liveMetrics.windDriftGez;
      state.estimatedGez = liveMetrics.finalGez;

      if (state.inhaleDuration > 4.35) {
        guideCardEl.classList.remove('golden');
        guideCardEl.classList.add('strain');
      } else if (diff <= bWin) {
        guideCardEl.classList.remove('strain');
        guideCardEl.classList.add('golden');
      } else {
        guideCardEl.classList.remove('golden', 'strain');
      }

      if (!state.peakChimePlayed && state.inhaleDuration >= 3.92 && state.inhaleDuration <= 4.25) {
        state.peakChimePlayed = true;
        sound.playPeakChime();
      }

      const s = state.inhaleDuration.toFixed(1);
      if (state.inhaleDuration > 4.35) {
        guideMainEl.textContent = `Kol yoruluyor, yay titriyor! (${s} sn) • Hemen bırak`;
        guideSubEl.textContent = `4.0 sn'lik altın pencere aşıldı • Sapma artıyor`;
      } else if (diff <= bWin) {
        guideMainEl.textContent = `★ Tam Kıvamı! (${s} / 4.0 sn) • ${Math.round(effectiveAim)}° açı`;
        guideSubEl.textContent = tStone.blindWind
          ? `Saf Menzil ~${state.pureGez} gez • Rüzgâr etkisini (${state.liveWindDriftGez >= 0 ? '+' : ''}${state.liveWindDriftGez}g) hesaba kattıysan bırak!`
          : `◎ ${tStone.name} (${tStone.gez} gez • ±${tStone.tolerance} gez) menzilde! Şimdi bırak`;
      } else {
        guideMainEl.textContent = `Nefes alınıyor... (${s} / 4.0 sn) • ${Math.round(effectiveAim)}° açı`;
        guideSubEl.textContent = tStone.blindWind
          ? `${tStone.tier} (±${tStone.tolerance} gez) • Saf ~${state.pureGez} gez (Rüzgârı sağ üstten oku)`
          : `Hedef: ${tStone.name} (${tStone.gez} gez • ±${tStone.tolerance} gez) • Dikey sürükle veya ↑/↓ ile açı ver`;
      }
    } else if (state.phase === 'FLIGHT' && state.activeArrow) {
      const arr = state.activeArrow;
      arr.elapsed += dt;
      const t = Math.min(1, arr.elapsed / arr.flightDuration);
      const easeT = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const prevX = arr.x;
      const prevY = arr.y;

      arr.x = lerp(arr.startX, arr.endX, easeT);
      const arcFactor = 0.244 * Math.tan(arr.angleRad);
      const arcHeight = Math.min(315, (arr.endX - arr.startX) * arcFactor);
      const parabola = 4 * t * (1 - t) * arcHeight;
      arr.y = lerp(arr.startY, arr.endY, t) - parabola;
      arr.angle = Math.atan2(arr.y - prevY, Math.max(0.1, arr.x - prevX));

      arr.trail.push({ x: arr.x, y: arr.y });
      if (arr.trail.length > 28) arr.trail.shift();

      state.targetCameraX = Math.max(0, arr.x - state.width * 0.38);

      const rem = Math.max(0, arr.flightDuration - arr.elapsed).toFixed(1);
      guideMainEl.textContent = `Nefes veriliyor... (${rem} sn) • ${worldXToGez(arr.x)} gez`;

      if (t >= 1) {
        const finishedArrow = state.activeArrow;
        state.activeArrow = null;
        completeShot(finishedArrow);
      }
    } else if (state.phase === 'SETTLE') {
      state.settleElapsed += dt;
      if (state.settleElapsed >= 1.35) {
        state.phase = 'IDLE';
        state.targetCameraX = 0;
      }
    }

    const isReturning = state.targetCameraX === 0 && state.phase !== 'FLIGHT';
    const camStiff = isReturning ? 15.0 : 25.0;
    const camDamp = isReturning ? 7.6 : 9.8;
    [state.cameraX, state.cameraVel] = stepSpring(state.cameraX, state.cameraVel, state.targetCameraX, camStiff, camDamp, dt);

    drawSky(state.width, state.height, state.dawnProgress);
    drawUludagAndBursa(state.width, state.height, state.dawnProgress);
    drawValleyAndForeground(state.width, state.height, state.dawnProgress);

    requestAnimationFrame(tick);
  }

  resize();
  initSceneElements();
  renderQuiverUI();
  updateWindUI();
  requestAnimationFrame(tick);
})();
