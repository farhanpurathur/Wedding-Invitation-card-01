/**
 * ============================================================================
 * DIGITAL WEDDING INVITATION — INTERACTIVE CONTROLLER
 * Hydrates content from window.INVITATION_CONFIG and powers cover reveal,
 * scratch-to-reveal date, flower/petal pop FX, countdown, audio, & gallery.
 * ============================================================================
 */

(function () {
  "use strict";

  const cfg = window.INVITATION_CONFIG || {};
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --------------------------------------------------------------------------
  // 1. HYDRATE CONTENT FROM EDITABLE CONFIG
  // --------------------------------------------------------------------------
  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && typeof value === "string") {
      el.textContent = value;
    }
  }

  function hydrateContent() {
    const couple = cfg.couple || {};
    const event = cfg.event || {};
    const venue = cfg.venue || {};
    const cover = cfg.cover || {};
    const message = cfg.message || {};
    const scratch = cfg.scratchSection || {};
    const countdown = cfg.countdown || {};
    const photos = cfg.photos || {};
    const sharing = cfg.sharing || {};
    const footer = cfg.footer || {};

    // Document title
    if (couple.brideName && couple.groomName) {
      document.title = `${couple.brideName} & ${couple.groomName} — Wedding Invitation`;
    }

    // Cover
    setText("cover-bismillah", couple.bismillahArabic);
    setText("cover-pretitle", cover.preTitle);
    setText("cover-bride", couple.brideName);
    setText("cover-groom", couple.groomName);
    setText("cover-date-preview", event.dateShort);
    setText("cover-monogram", couple.monogram);
    setText("cover-tap-label", cover.tapPrompt);
    setText("cover-hint", cover.coverHint);

    // Hero
    setText("hero-bismillah", couple.bismillahArabic);
    setText("hero-subtitle", couple.subtitle);
    setText("hero-nikah-title", couple.nikahTitle);
    setText("hero-bride", couple.brideName);
    setText("hero-groom", couple.groomName);
    setText("hero-tagline", couple.tagline);

    const heroPhoto = document.getElementById("hero-photo");
    if (heroPhoto && photos.heroIllustration) {
      heroPhoto.src = photos.heroIllustration;
      if (photos.heroAlt) heroPhoto.alt = photos.heroAlt;
    }

    // Message & Quranic Verse
    setText("msg-quran-arabic", message.quranArabic);
    setText("msg-quran-translation", message.quranTranslation);
    setText("msg-quran-ref", message.quranReference);
    setText("msg-greeting", message.greeting);
    setText("msg-dua-quote", message.duaQuote);
    setText("msg-dua-translation", message.duaTranslation);

    const paragraphsEl = document.getElementById("msg-paragraphs");
    if (paragraphsEl && Array.isArray(message.paragraphs)) {
      paragraphsEl.innerHTML = "";
      message.paragraphs.forEach((text) => {
        const p = document.createElement("p");
        p.textContent = text;
        paragraphsEl.appendChild(p);
      });
    }

    // Scratch Section
    setText("scratch-eyebrow", scratch.eyebrow);
    setText("scratch-title", scratch.title);
    setText("scratch-instruction", scratch.instruction);
    setText("reveal-fallback-text", scratch.fallbackButtonText);
    setText("scratch-revealed-badge", scratch.revealedBadge);
    setText("scratch-day", event.day);
    setText("scratch-month", event.month);
    setText("scratch-year", event.year);
    setText("scratch-revealed-subtext", scratch.revealedSubtext || `${event.dateFull} • ${event.time}`);
    setText("scratch-hijri-note", event.hijriNote);

    // Countdown
    setText("countdown-eyebrow", countdown.eyebrow);
    setText("countdown-title", countdown.title);
    setText("countdown-completed", countdown.completedMessage);
    setText("cd-date-pill", `${event.day} ${event.monthName} ${event.year}`);
    setText("cd-time-pill", event.time);

    // Couple Story Photo Section
    setText("story-subtitle", photos.storySubtitle);
    setText("story-title", photos.storyTitle);
    setText("story-caption", photos.storyCaption);
    const storyPhoto = document.getElementById("story-photo");
    if (storyPhoto && photos.storyIllustration) {
      storyPhoto.src = photos.storyIllustration;
      if (photos.storyAlt) storyPhoto.alt = photos.storyAlt;
    }

    // Gallery
    setText("gallery-eyebrow", photos.galleryEyebrow);
    setText("gallery-title", photos.galleryTitle);
    renderGallery(photos.gallery || []);

    // Venue
    setText("venue-section-title", venue.sectionTitle);
    setText("venue-name", venue.name);
    setText("venue-date-full", event.dateFull);
    setText("venue-timing-note", venue.timingNote);
    setText("venue-address", venue.addressLine);
    setText("venue-map-btn-text", venue.mapButtonText);
    const mapBtn = document.getElementById("venue-map-btn");
    if (mapBtn && venue.mapUrl) {
      mapBtn.href = venue.mapUrl;
    }

    // Sharing & Footer
    setText("calendar-btn-text", sharing.calendarButtonText);
    setText("whatsapp-btn-text", sharing.whatsappButtonText);
    setText("footer-note", footer.note);
    setText("footer-signature", footer.signature);
  }

  // --------------------------------------------------------------------------
  // 2. FX CANVAS (AMBIENT GOLD SPARKLES + FLOWER/PETAL POP BURST)
  // --------------------------------------------------------------------------
  const fxCanvas = document.getElementById("fx-canvas");
  const fxCtx = fxCanvas ? fxCanvas.getContext("2d") : null;
  let particles = [];
  let ambientMotes = [];
  let fxAnimating = false;
  let fxRafId = null;

  function resizeFxCanvas() {
    if (!fxCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    fxCanvas.width = Math.floor(window.innerWidth * dpr);
    fxCanvas.height = Math.floor(window.innerHeight * dpr);
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initAmbientMotes() {
    if (prefersReducedMotion) return;
    ambientMotes = [];
    const count = 16;
    for (let i = 0; i < count; i++) {
      ambientMotes.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 1 + Math.random() * 1.8,
        vy: -0.18 - Math.random() * 0.25,
        vx: (Math.random() - 0.5) * 0.16,
        alpha: 0.2 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  function launchPetalPop(originRect) {
    if (!fxCanvas || !fxCtx) return;

    const cx = originRect
      ? originRect.left + originRect.width / 2
      : window.innerWidth / 2;
    const cy = originRect
      ? originRect.top + originRect.height / 2
      : window.innerHeight * 0.45;

    const petalPalette = [
      "#FAF0E6", // ivory jasmine
      "#F6D5D9", // soft blush rose
      "#EED2D7", // dusty rose
      "#F9E6B3", // champagne petal
      "#FFFFFF", // pure white blossom
    ];
    const goldPalette = ["#E7C97B", "#F9E8B2", "#C59B43"];

    const petalCount = prefersReducedMotion ? 16 : 58;
    const sparkCount = prefersReducedMotion ? 10 : 34;

    for (let i = 0; i < petalCount; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.65;
      const speed = 3.5 + Math.random() * 7.5;
      particles.push({
        kind: "petal",
        x: cx + (Math.random() - 0.5) * 120,
        y: cy + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        gravity: 0.11 + Math.random() * 0.06,
        drag: 0.985,
        size: 7 + Math.random() * 7,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.12,
        wobble: Math.random() * Math.PI * 2,
        color: petalPalette[i % petalPalette.length],
        life: 1,
        decay: 0.0055 + Math.random() * 0.004,
      });
    }

    for (let i = 0; i < sparkCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.2 + Math.random() * 6.5;
      particles.push({
        kind: "gold",
        x: cx + (Math.random() - 0.5) * 90,
        y: cy + (Math.random() - 0.5) * 35,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.2,
        gravity: 0.12,
        drag: 0.975,
        size: 2.5 + Math.random() * 3.5,
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.18,
        color: goldPalette[i % goldPalette.length],
        life: 1,
        decay: 0.011 + Math.random() * 0.008,
      });
    }

    startFxLoop();
  }

  function drawPetal(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
    ctx.fillStyle = p.color;

    const s = p.size;
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.7);
    ctx.bezierCurveTo(s * 0.75, -s * 0.4, s * 0.65, s * 0.65, 0, s * 0.85);
    ctx.bezierCurveTo(-s * 0.65, s * 0.65, -s * 0.75, -s * 0.4, 0, -s * 0.7);
    ctx.fill();

    // Subtle petal vein highlight
    ctx.strokeStyle = "rgba(197, 155, 67, 0.28)";
    ctx.lineWidth = 0.6;
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.4);
    ctx.lineTo(0, s * 0.65);
    ctx.stroke();

    ctx.restore();
  }

  function drawGoldSpark(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
    ctx.fillStyle = p.color;
    const s = p.size;
    ctx.fillRect(-s * 0.5, -s * 0.35, s, s * 0.7);
    ctx.restore();
  }

  function fxTick() {
    if (!fxCtx || !fxCanvas) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    fxCtx.clearRect(0, 0, w, h);

    // Draw ambient gold motes
    for (let i = 0; i < ambientMotes.length; i++) {
      const m = ambientMotes[i];
      m.phase += 0.025;
      m.x += m.vx + Math.sin(m.phase) * 0.12;
      m.y += m.vy;
      if (m.y < -10) m.y = h + 10;
      if (m.x < -10) m.x = w + 10;
      if (m.x > w + 10) m.x = -10;

      fxCtx.save();
      fxCtx.globalAlpha = m.alpha * (0.65 + 0.35 * Math.sin(m.phase * 1.4));
      fxCtx.fillStyle = "#F5DDA0";
      fxCtx.beginPath();
      fxCtx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      fxCtx.fill();
      fxCtx.restore();
    }

    // Draw burst petals & gold particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      if (p.kind === "petal") {
        p.wobble += 0.08;
        p.x += p.vx + Math.sin(p.wobble) * 0.65;
      } else {
        p.x += p.vx;
      }
      p.y += p.vy;
      p.rot += p.vRot;
      p.life -= p.decay;

      if (p.life <= 0 || p.y > h + 40) {
        particles.splice(i, 1);
        continue;
      }

      if (p.kind === "petal") {
        drawPetal(fxCtx, p);
      } else {
        drawGoldSpark(fxCtx, p);
      }
    }

    if (particles.length > 0 || ambientMotes.length > 0) {
      fxRafId = requestAnimationFrame(fxTick);
    } else {
      fxAnimating = false;
      fxRafId = null;
    }
  }

  function startFxLoop() {
    if (fxAnimating) return;
    fxAnimating = true;
    fxRafId = requestAnimationFrame(fxTick);
  }

  // --------------------------------------------------------------------------
  // 3. BACKGROUND MUSIC (CUSTOM MP3 OR BUILT-IN AMBIENT INSTRUMENTAL SYNTH)
  // --------------------------------------------------------------------------
  const musicBtn = document.getElementById("music-toggle");
  const musicLabel = document.getElementById("music-status-label");
  const audioEl = document.getElementById("bg-audio");

  const MusicController = {
    isPlaying: false,
    useSynth: false,
    audioCtx: null,
    masterGain: null,
    loopTimer: null,
    noteIndex: 0,

    // Serene D Hijaz / warm pentatonic celestial harp notes (Hz)
    melody: [
      293.66, 369.99, 440.0, 587.33, 523.25, 440.0, 392.0, 369.99,
      293.66, 329.63, 392.0, 440.0, 587.33, 659.25, 587.33, 440.0,
    ],

    init() {
      const musicCfg = cfg.music || {};
      if (musicCfg.src && audioEl) {
        audioEl.src = musicCfg.src;
        audioEl.volume = typeof musicCfg.volume === "number" ? musicCfg.volume : 0.45;
        audioEl.addEventListener("error", () => {
          this.useSynth = true;
        });
      } else {
        this.useSynth = true;
      }
    },

    ensureCtx() {
      if (!this.audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        this.audioCtx = new Ctx();
        this.masterGain = this.audioCtx.createGain();
        this.masterGain.gain.value = 0.0001;
        this.masterGain.connect(this.audioCtx.destination);
      }
      if (this.audioCtx.state === "suspended") {
        this.audioCtx.resume();
      }
      return this.audioCtx;
    },

    playChimeNote(freq, duration = 2.6, gainLevel = 0.11) {
      const ctx = this.ensureCtx();
      if (!ctx || !this.masterGain) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const oscHarm = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const noteGain = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);

      oscHarm.type = "sine";
      oscHarm.frequency.setValueAtTime(freq * 2, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1400, now);
      filter.frequency.exponentialRampToValueAtTime(420, now + duration);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.linearRampToValueAtTime(gainLevel, now + 0.04);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      const harmGain = ctx.createGain();
      harmGain.gain.value = 0.25;

      osc.connect(filter);
      oscHarm.connect(harmGain);
      harmGain.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(this.masterGain);

      osc.start(now);
      oscHarm.start(now);
      osc.stop(now + duration + 0.05);
      oscHarm.stop(now + duration + 0.05);
    },

    startSynthLoop() {
      const ctx = this.ensureCtx();
      if (!ctx) return;

      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.001, this.masterGain.gain.value), now);
      this.masterGain.gain.linearRampToValueAtTime(0.65, now + 0.8);

      const step = () => {
        if (!this.isPlaying) return;
        const freq = this.melody[this.noteIndex % this.melody.length];
        this.playChimeNote(freq, 2.8, 0.1);
        // Gentle warm bass root every 4 notes
        if (this.noteIndex % 4 === 0) {
          this.playChimeNote(146.83, 3.8, 0.07);
        }
        this.noteIndex += 1;
      };

      step();
      clearInterval(this.loopTimer);
      this.loopTimer = setInterval(step, 1050);
    },

    stopSynthLoop() {
      clearInterval(this.loopTimer);
      this.loopTimer = null;
      if (this.audioCtx && this.masterGain) {
        const now = this.audioCtx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
        this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.4);
      }
    },

    async play() {
      if (this.isPlaying) return;
      this.isPlaying = true;
      this.updateUI();

      if (!this.useSynth && audioEl && audioEl.src) {
        try {
          await audioEl.play();
          return;
        } catch (_err) {
          this.useSynth = true;
        }
      }
      this.startSynthLoop();
    },

    pause() {
      this.isPlaying = false;
      this.updateUI();
      if (audioEl && !audioEl.paused) {
        audioEl.pause();
      }
      this.stopSynthLoop();
    },

    toggle() {
      if (this.isPlaying) {
        this.pause();
      } else {
        this.play();
      }
    },

    updateUI() {
      const musicCfg = cfg.music || {};
      if (!musicBtn) return;
      musicBtn.classList.toggle("is-playing", this.isPlaying);
      musicBtn.setAttribute("aria-pressed", String(this.isPlaying));
      if (musicLabel) {
        musicLabel.textContent = this.isPlaying
          ? musicCfg.labelPlaying || "Playing"
          : musicCfg.labelPaused || "Paused";
      }
    },
  };

  // --------------------------------------------------------------------------
  // 4. OPENING COVER REVEAL
  // --------------------------------------------------------------------------
  function setupCover() {
    const coverOverlay = document.getElementById("cover-overlay");
    const openBtn = document.getElementById("open-invitation-btn");
    const mainEl = document.getElementById("invitation-main");
    if (!coverOverlay || !openBtn || !mainEl) return;

    function openInvitation() {
      if (coverOverlay.classList.contains("is-opening")) return;
      coverOverlay.classList.add("is-opening");
      document.body.classList.remove("is-locked");
      mainEl.removeAttribute("aria-hidden");

      if (musicBtn) {
        musicBtn.classList.remove("is-hidden");
      }

      if ((cfg.music || {}).autoPlayOnOpen !== false) {
        MusicController.play();
      }

      // Gentle celebration sparkles when opening the card
      const rect = openBtn.getBoundingClientRect();
      launchPetalPop(rect);

      // Trigger scroll observer check after layout unlocks
      setTimeout(() => {
        coverOverlay.style.display = "none";
        observeReveals();
      }, 950);
    }

    openBtn.addEventListener("click", openInvitation);
  }

  // --------------------------------------------------------------------------
  // 5. SCRATCH-TO-REVEAL GOLDEN FOIL CANVAS
  // --------------------------------------------------------------------------
  function setupScratchCard() {
    const wrapper = document.getElementById("scratch-wrapper");
    const canvas = document.getElementById("scratch-canvas");
    const fallbackBtn = document.getElementById("reveal-fallback-btn");
    if (!wrapper || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    let isDrawing = false;
    let isRevealed = false;
    let lastPoint = null;
    let moveCounter = 0;

    function paintGoldFoil() {
      const rect = wrapper.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const w = rect.width;
      const h = rect.height;

      // Brushed metallic champagne gold gradient
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#B78B32");
      grad.addColorStop(0.28, "#F4DF9E");
      grad.addColorStop(0.52, "#C99F45");
      grad.addColorStop(0.76, "#FAEBBF");
      grad.addColorStop(1, "#9B7121");

      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Subtle metallic brushed lines
      ctx.strokeStyle = "rgba(255, 250, 232, 0.16)";
      ctx.lineWidth = 1;
      for (let i = -h; i < w + h; i += 8) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + h * 0.55, h);
        ctx.stroke();
      }

      // Inner ornamental border
      ctx.strokeStyle = "rgba(84, 58, 12, 0.45)";
      ctx.lineWidth = 1.4;
      ctx.strokeRect(10, 10, w - 20, h - 20);

      // Embossed prompt text
      ctx.fillStyle = "#32240B";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = '600 13px "Cinzel", Georgia, serif';
      ctx.fillText("✦  SCRATCH GOLD SEAL  ✦", w / 2, h / 2 - 12);

      ctx.fillStyle = "rgba(50, 36, 11, 0.78)";
      ctx.font = 'italic 15px "Cormorant Garamond", Georgia, serif';
      ctx.fillText("Reveal the Wedding Date", w / 2, h / 2 + 14);
    }

    function getPointerPos(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    }

    function scratchAt(pos) {
      if (isRevealed) return;
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 44;

      if (lastPoint) {
        ctx.beginPath();
        ctx.moveTo(lastPoint.x, lastPoint.y);
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 22, 0, Math.PI * 2);
        ctx.fill();
      }
      lastPoint = pos;
    }

    function checkRevealProgress() {
      if (isRevealed) return;
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let cleared = 0;
      let sampled = 0;
      // Sample every 16th pixel for fast mobile performance
      for (let i = 3; i < imgData.length; i += 64) {
        sampled += 1;
        if (imgData[i] < 40) cleared += 1;
      }
      if (sampled > 0 && cleared / sampled >= 0.38) {
        completeReveal();
      }
    }

    function completeReveal() {
      if (isRevealed) return;
      isRevealed = true;
      canvas.classList.add("is-cleared");
      if (fallbackBtn) fallbackBtn.classList.add("is-done");
      launchPetalPop(wrapper.getBoundingClientRect());
    }

    canvas.addEventListener("pointerdown", (e) => {
      if (isRevealed) return;
      isDrawing = true;
      canvas.setPointerCapture(e.pointerId);
      lastPoint = null;
      scratchAt(getPointerPos(e));
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!isDrawing || isRevealed) return;
      scratchAt(getPointerPos(e));
      moveCounter += 1;
      if (moveCounter % 6 === 0) {
        checkRevealProgress();
      }
    });

    const endScratch = () => {
      if (!isDrawing) return;
      isDrawing = false;
      lastPoint = null;
      checkRevealProgress();
    };

    canvas.addEventListener("pointerup", endScratch);
    canvas.addEventListener("pointercancel", endScratch);

    if (fallbackBtn) {
      fallbackBtn.addEventListener("click", completeReveal);
    }

    // Wait for fonts/layout before initial paint
    requestAnimationFrame(() => {
      paintGoldFoil();
    });

    window.addEventListener("resize", () => {
      if (!isRevealed) {
        paintGoldFoil();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 6. COUNTDOWN TIMER
  // --------------------------------------------------------------------------
  function setupCountdown() {
    const targetStr = (cfg.event && cfg.event.isoDateTime) || "2027-01-15T12:30:00+05:30";
    const targetMs = new Date(targetStr).getTime();
    if (Number.isNaN(targetMs)) return;

    const daysEl = document.getElementById("cd-days");
    const hoursEl = document.getElementById("cd-hours");
    const minsEl = document.getElementById("cd-minutes");
    const secsEl = document.getElementById("cd-seconds");
    const gridEl = document.getElementById("countdown-grid");
    const doneEl = document.getElementById("countdown-completed");

    function pad(n) {
      return String(Math.max(0, n)).padStart(2, "0");
    }

    function update() {
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        if (gridEl) gridEl.classList.add("is-hidden");
        if (doneEl) doneEl.classList.remove("is-hidden");
        return false;
      }

      const totalSecs = Math.floor(diff / 1000);
      const days = Math.floor(totalSecs / 86400);
      const hours = Math.floor((totalSecs % 86400) / 3600);
      const mins = Math.floor((totalSecs % 3600) / 60);
      const secs = totalSecs % 60;

      if (daysEl) daysEl.textContent = String(days).padStart(2, "0");
      if (hoursEl) hoursEl.textContent = pad(hours);
      if (minsEl) minsEl.textContent = pad(mins);
      if (secsEl) secsEl.textContent = pad(secs);
      return true;
    }

    if (update()) {
      setInterval(update, 1000);
    }
  }

  // --------------------------------------------------------------------------
  // 7. GALLERY & LIGHTBOX
  // --------------------------------------------------------------------------
  let galleryItems = [];
  let activeLightboxIdx = 0;

  function renderGallery(items) {
    galleryItems = items;
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;
    grid.innerHTML = "";

    items.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-item reveal-on-scroll";
      btn.setAttribute("aria-label", `Open illustration: ${item.caption || "Wedding moment"}`);

      const img = document.createElement("img");
      img.className = "gallery-thumb";
      img.src = item.src;
      img.alt = item.caption || "Illustrated Muslim wedding moment";
      img.loading = "lazy";
      img.decoding = "async";

      const bar = document.createElement("div");
      bar.className = "gallery-caption-bar";

      const title = document.createElement("span");
      title.className = "gallery-cap-title";
      title.textContent = item.caption || "";

      const sub = document.createElement("span");
      sub.className = "gallery-cap-sub";
      sub.textContent = item.subtitle || "";

      bar.appendChild(title);
      if (item.subtitle) bar.appendChild(sub);

      btn.appendChild(img);
      btn.appendChild(bar);
      btn.addEventListener("click", () => openLightbox(idx));
      grid.appendChild(btn);
    });
  }

  function openLightbox(idx) {
    const lb = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    const cap = document.getElementById("lightbox-caption");
    if (!lb || !img || !galleryItems.length) return;

    activeLightboxIdx = (idx + galleryItems.length) % galleryItems.length;
    const current = galleryItems[activeLightboxIdx];
    img.src = current.src;
    img.alt = current.caption || "";
    if (cap) {
      cap.textContent = current.subtitle
        ? `${current.caption} — ${current.subtitle}`
        : current.caption || "";
    }
    lb.hidden = false;
  }

  function setupLightbox() {
    const lb = document.getElementById("lightbox");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    if (!lb) return;

    const close = () => {
      lb.hidden = true;
    };

    if (closeBtn) closeBtn.addEventListener("click", close);
    if (prevBtn) prevBtn.addEventListener("click", () => openLightbox(activeLightboxIdx - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => openLightbox(activeLightboxIdx + 1));

    lb.addEventListener("click", (e) => {
      if (e.target === lb) close();
    });

    document.addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") openLightbox(activeLightboxIdx - 1);
      if (e.key === "ArrowRight") openLightbox(activeLightboxIdx + 1);
    });
  }

  // --------------------------------------------------------------------------
  // 8. CALENDAR (.ICS) & WHATSAPP SHARING
  // --------------------------------------------------------------------------
  function setupActions() {
    const calBtn = document.getElementById("add-calendar-btn");
    const waBtn = document.getElementById("whatsapp-share-btn");

    if (calBtn) {
      calBtn.addEventListener("click", () => {
        const couple = cfg.couple || {};
        const event = cfg.event || {};
        const venue = cfg.venue || {};

        const startDate = new Date(event.isoDateTime || "2027-01-15T12:30:00+05:30");
        const endDate = new Date(startDate.getTime() + 3 * 60 * 60 * 1000);

        const toICS = (d) =>
          d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");

        const icsContent = [
          "BEGIN:VCALENDAR",
          "VERSION:2.0",
          "PRODID:-//Wedding Invitation//EN",
          "BEGIN:VEVENT",
          `UID:wedding-${Date.now()}@invitation`,
          `DTSTAMP:${toICS(new Date())}`,
          `DTSTART:${toICS(startDate)}`,
          `DTEND:${toICS(endDate)}`,
          `SUMMARY:Wedding of ${couple.brideName || "Hadiya"} & ${couple.groomName || "Jaseem Jaleel"}`,
          `LOCATION:${venue.name || "Hayath Auditorium"}`,
          `DESCRIPTION:You are warmly invited to the Nikah & Wedding celebration. Map: ${venue.mapUrl || ""}`,
          "END:VEVENT",
          "END:VCALENDAR",
        ].join("\r\n");

        const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "Hadiya-Jaseem-Wedding.ics";
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      });
    }

    if (waBtn) {
      waBtn.addEventListener("click", async () => {
        const shareCfg = cfg.sharing || {};
        const pageUrl = window.location.href;
        const text = `${shareCfg.whatsappMessage || "You are invited!"} ${pageUrl}`;

        if (navigator.share) {
          try {
            await navigator.share({
              title: document.title,
              text: shareCfg.whatsappMessage || "",
              url: pageUrl,
            });
            return;
          } catch (_err) {
            // Fall through to WhatsApp URL if user cancelled or unsupported
          }
        }

        const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
        window.open(waUrl, "_blank", "noopener,noreferrer");
      });
    }
  }

  // --------------------------------------------------------------------------
  // 9. SMOOTH SCROLL REVEAL OBSERVER
  // --------------------------------------------------------------------------
  let revealObserver = null;

  function observeReveals() {
    const targets = document.querySelectorAll(".reveal-on-scroll");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14, rootMargin: "0px 0px -24px 0px" }
      );
    }

    targets.forEach((el) => {
      if (!el.classList.contains("is-visible")) {
        revealObserver.observe(el);
      }
    });
  }

  // --------------------------------------------------------------------------
  // 10. BOOTSTRAP
  // --------------------------------------------------------------------------
  document.addEventListener("DOMContentLoaded", () => {
    hydrateContent();
    resizeFxCanvas();
    initAmbientMotes();
    startFxLoop();

    MusicController.init();
    if (musicBtn) {
      musicBtn.addEventListener("click", () => MusicController.toggle());
    }

    setupCover();
    setupScratchCard();
    setupCountdown();
    setupLightbox();
    setupActions();
    observeReveals();

    window.addEventListener("resize", resizeFxCanvas);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && fxRafId) {
        cancelAnimationFrame(fxRafId);
        fxRafId = null;
        fxAnimating = false;
      } else if (!document.hidden && (ambientMotes.length || particles.length)) {
        startFxLoop();
      }
    });
  });
})();
