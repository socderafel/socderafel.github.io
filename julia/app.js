/* =========================================================
   MOTOR INTERACTIU DEFINITIU · APP DE JÚLIA (2N DE PRIMÀRIA)
   Mapa d'Aventura tipo Mario · Pissarra vertical portant-ne · Grups de multiplicació
   Memory 3D · Piano · Rellotge mòbil · Construeix Paraules · Blitz 60s
   ========================================================= */
(() => {
  "use strict";

  const STORAGE_KEY = "julia_app_progress_v1";
  const ROUND_LENGTH = 8;
  const DAILY_GOAL = 10;

  const CHEERS = [
    "Fantàstic, Júlia!",
    "Molt bé, campiona!",
    "Eres una crac!",
    "Genial! Quina velocitat!",
    "Brutal! Ho has clavat!",
    "Superbé, continua així!"
  ];

  const ENCOURAGE = [
    "Quasi! No passa res, així aprenem!",
    "Ànim Júlia, la pròxima la claves!",
    "Bona prova! Mira la resposta correcta:",
    "Un poquet més i la tens!"
  ];

  const todayStr = () => new Date().toISOString().slice(0, 10);

  // ---------------- ESTAT PERSISTENT ----------------
  const defaultState = {
    stars: 0,
    streak: 0,
    bestStreak: 0,
    blitzBest: 0,
    sound: true,
    level: "medium",
    mathSize: "mix",
    selectedTable: "all",
    mascot: "🐞",
    dailyDate: todayStr(),
    dailyHits: 0,
    dailyClaimed: false,
    dailyMissionsDone: 0,
    adventureStars: {}, // { levelId: 1..3 }
    perSubject: { math: 0, clock: 0, valencia: 0, castella: 0, english: 0, medi: 0, music: 0, logic: 0 },
    unlockedBadges: []
  };

  let state = loadState();

  function loadState() {
    const loaded = window.JULIA_MEGA.loadActiveState(defaultState);
    if (loaded.dailyDate !== todayStr()) {
      loaded.dailyDate = todayStr();
      loaded.dailyHits = 0;
      loaded.dailyClaimed = false;
    }
    return loaded;
  }

  function saveState() {
    window.JULIA_MEGA.saveActiveState(state);
  }

  // ---------------- WEB AUDIO (SONS I PIANO REAL) ----------------
  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function playTone(freqs, duration = 0.14, type = "sine", gap = 0.09) {
    if (!state.sound) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = f;
      gain.gain.setValueAtTime(0.001, now + idx * gap);
      gain.gain.exponentialRampToValueAtTime(0.16, now + idx * gap + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * gap + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * gap);
      osc.stop(now + idx * gap + duration + 0.03);
    });
  }

  const sfxCorrect = () => playTone([523.25, 659.25, 783.99], 0.16, "triangle");
  const sfxWrong = () => playTone([310, 260], 0.18, "sine");
  const sfxFanfare = () => playTone([523.25, 659.25, 783.99, 1046.5], 0.22, "triangle");
  const sfxNote = (freq) => playTone([freq], 0.36, "triangle", 0);
  const sfxPop = (step = 0) => playTone([340 + step * 45], 0.12, "triangle", 0);

  function speakText(text, lang = "en-GB", rate = 0.85) {
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      u.rate = rate;
      window.speechSynthesis.speak(u);
    } catch { /* ignore */ }
  }

  // ---------------- CONFETI ----------------
  function launchConfetti(count = 65) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = document.getElementById("confetti-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#ff6b6b", "#fbbf24", "#10b981", "#3b82f6", "#a855f7", "#f472b6"];
    const customEmojis = window.JULIA_MEGA ? window.JULIA_MEGA.getConfettiEmojis(state) : null;
    const pieces = Array.from({ length: customEmojis ? Math.min(count, 42) : count }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      r: 5 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 4,
      vy: 2.8 + Math.random() * 3.8,
      rot: Math.random() * 360,
      vr: (Math.random() - 0.5) * 10,
      color: colors[Math.floor(Math.random() * colors.length)],
      emoji: customEmojis ? customEmojis[Math.floor(Math.random() * customEmojis.length)] : null
    }));
    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of pieces) {
        p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        if (p.y < canvas.height + 30) alive = true;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate((p.rot * Math.PI) / 180);
        if (p.emoji) {
          ctx.font = `${Math.round(p.r * 3)}px sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(p.emoji, 0, 0);
        } else {
          ctx.fillStyle = p.color; ctx.fillRect(-p.r, -p.r * 0.55, p.r * 2, p.r * 1.1);
        }
        ctx.restore();
      }
      frame++;
      if (alive && frame < 150) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(tick);
  }

  // ---------------- UTILITATS ----------------
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function normalizeText(str) {
    return String(str).trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  // ---------------- SVG VISUALS ----------------
  function buildShapeSVG(shape) {
    const map = {
      triangle: `<polygon points="100,20 180,168 20,168" fill="#fecdd3" stroke="#e11d48" stroke-width="8" stroke-linejoin="round"/>`,
      square: `<rect x="36" y="36" width="128" height="128" rx="6" fill="#bfdbfe" stroke="#2563eb" stroke-width="8"/>`,
      rect: `<rect x="18" y="54" width="164" height="92" rx="6" fill="#bbf7d0" stroke="#16a34a" stroke-width="8"/>`,
      circle: `<circle cx="100" cy="100" r="72" fill="#fef08a" stroke="#ca8a04" stroke-width="8"/>`,
      pentagon: `<polygon points="100,18 178,75 148,168 52,168 22,75" fill="#e9d5ff" stroke="#7c3aed" stroke-width="8" stroke-linejoin="round"/>`,
      hexagon: `<polygon points="60,28 140,28 180,100 140,172 60,172 20,100" fill="#fed7aa" stroke="#ea580c" stroke-width="8" stroke-linejoin="round"/>`,
      cube: `
        <polygon points="45,65 125,65 125,145 45,145" fill="#bae6fd" stroke="#0284c7" stroke-width="6" stroke-linejoin="round"/>
        <polygon points="45,65 85,35 165,35 125,65" fill="#e0f2fe" stroke="#0284c7" stroke-width="6" stroke-linejoin="round"/>
        <polygon points="125,65 165,35 165,115 125,145" fill="#7dd3fc" stroke="#0284c7" stroke-width="6" stroke-linejoin="round"/>`
    };
    return `<svg width="165" height="165" viewBox="0 0 200 200" role="img" aria-label="Figura geomètrica">${map[shape] || ""}</svg>`;
  }

  function buildClockSVG(hours, minutes) {
    const minAngle = minutes * 6;
    const hourAngle = ((hours % 12) + minutes / 60) * 30;
    let marks = "";
    for (let i = 1; i <= 12; i++) {
      const rad = ((i * 30 - 90) * Math.PI) / 180;
      marks += `<text x="${(100 + Math.cos(rad) * 72).toFixed(1)}" y="${(100 + Math.sin(rad) * 72 + 6).toFixed(1)}" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="16" font-weight="700" fill="#1e293b">${i}</text>`;
    }
    for (let m = 0; m < 60; m += 5) {
      const rad = ((m * 6 - 90) * Math.PI) / 180;
      marks += `<line x1="${(100 + Math.cos(rad) * 86).toFixed(1)}" y1="${(100 + Math.sin(rad) * 86).toFixed(1)}" x2="${(100 + Math.cos(rad) * 92).toFixed(1)}" y2="${(100 + Math.sin(rad) * 92).toFixed(1)}" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/>`;
    }
    return `
      <svg class="clock-svg" viewBox="0 0 200 200" role="img" aria-label="Rellotge analògic">
        <circle cx="100" cy="100" r="95" fill="#ffffff" stroke="#f59e0b" stroke-width="8"/>
        ${marks}
        <g transform="rotate(${minAngle} 100 100)"><line x1="100" y1="100" x2="100" y2="30" stroke="#2563eb" stroke-width="6" stroke-linecap="round"/></g>
        <g transform="rotate(${hourAngle} 100 100)"><line x1="100" y1="100" x2="100" y2="50" stroke="#e11d48" stroke-width="8" stroke-linecap="round"/></g>
        <circle cx="100" cy="100" r="7" fill="#1e293b"/>
      </svg>`;
  }

  function formatTimeText(h, m) {
    const pad = (x) => String(x).padStart(2, "0");
    if (m === 0) return `${h}:00 (${h === 1 ? "La 1" : "Les " + h} en punt)`;
    if (m === 15) return `${h}:15 (${h === 1 ? "La 1" : "Les " + h} i quart)`;
    if (m === 30) return `${h}:30 (${h === 1 ? "La 1" : "Les " + h} i mitja)`;
    if (m === 45) { const next = h === 12 ? 1 : h + 1; return `${h}:45 (${next === 1 ? "La 1" : "Les " + next} menys quart)`; }
    return `${h}:${pad(m)}`;
  }

  function renderMoneyVisual(items) {
    const html = items.map((it) => it.type === "bill"
      ? `<div class="bill bill-${it.val}">${it.val} €</div>`
      : `<div class="coin ${it.cls}">${it.label}</div>`).join("");
    return `<div class="money-tray">${html}</div>`;
  }

  function formatEuros(cents) {
    const e = Math.floor(cents / 100), c = cents % 100;
    if (c === 0) return `${e} €`;
    if (e === 0) return `${c} cèntims`;
    return `${e},${String(c).padStart(2, "0")} €`;
  }

  // ---------------- GENERADORS MATEMÀTICS (AMB TAMANY SELECCIONABLE O ALEATORI!) ----------------
  function pickMathPairSize() {
    const pref = state.mathSize || "mix";
    if (pref !== "mix") return pref;
    if (state.level === "easy") return pick(["1x1", "2x1", "2x1", "2x2"]);
    if (state.level === "hard") return pick(["2x1", "2x2", "3x2", "3x2", "3x3"]);
    return pick(["1x1", "2x1", "2x1", "2x2", "2x2", "3x2", "3x3"]);
  }

  function genMathSums() {
    const sz = pickMathPairSize();
    const withCarry = state.level !== "easy";
    let a, b, hint;
    if (sz === "1x1") {
      a = withCarry ? randInt(4, 9) : randInt(1, 5);
      b = withCarry ? randInt(Math.max(2, 10 - a), 9) : randInt(1, 9 - a);
      hint = `Suma ${a} + ${b}! Pots ajudar-te amb el comptador de boletes!`;
    } else if (sz === "2x1") {
      const d1 = randInt(1, 8);
      const u1 = withCarry ? randInt(4, 9) : randInt(1, 5);
      const u2 = withCarry ? randInt(10 - u1, 9) : randInt(1, 9 - u1);
      a = d1 * 10 + u1; b = u2;
      hint = `Primer suma les unitats (${u1} + ${u2} = ${u1 + u2})${u1 + u2 >= 10 ? " i marca «+1» damunt de les D!" : "!"}`;
    } else if (sz === "2x2") {
      if (withCarry) {
        const u1 = randInt(4, 9), u2 = randInt(10 - u1, 9);
        const d1 = randInt(1, 6), d2 = randInt(1, 9 - d1);
        a = d1 * 10 + u1; b = d2 * 10 + u2;
        hint = `Unitats: ${u1} + ${u2} = ${u1 + u2}. Escriu ${(u1 + u2) % 10} a les U i prem «+1» damunt de les D!`;
      } else {
        const d1 = randInt(1, 5), u1 = randInt(1, 5), d2 = randInt(1, 9 - d1), u2 = randInt(1, 9 - u1);
        a = d1 * 10 + u1; b = d2 * 10 + u2;
        hint = `Suma les unitats (${u1} + ${u2}) i després les desenes (${d1} + ${d2}).`;
      }
    } else if (sz === "3x2") {
      a = randInt(115, 789);
      b = randInt(14, 89);
      hint = "Comença per la columna blava (U), marca «+1» quan passe de 9, i ves cap a l'esquerra!";
    } else {
      // 3x3
      a = randInt(125, 649);
      b = randInt(118, 999 - a);
      hint = "Suma U → D → C i prem «+1» sempre que una columna passe de 9!";
    }
    const szLabel = sz.replace("x", "+");
    return {
      kicker: `Pissarra de Sumes (${szLabel} xifres)`,
      prompt: "Fes la suma en vertical! Toca «+1» si te n'emportes:",
      inputMode: "vertical",
      op: "+",
      a, b,
      ans: String(a + b),
      hint,
      exp: `${a} + ${b} = ${a + b}`
    };
  }

  function genMathSubs() {
    const sz = pickMathPairSize();
    const withCarry = state.level !== "easy";
    let a, b, hint;
    if (sz === "1x1") {
      a = randInt(5, 9);
      b = randInt(1, a - 1);
      hint = `Compta quant falta de ${b} fins a ${a}!`;
    } else if (sz === "2x1") {
      const d1 = randInt(2, 9);
      const u1 = withCarry ? randInt(0, 6) : randInt(4, 9);
      const u2 = withCarry ? randInt(u1 + 1, 9) : randInt(1, u1);
      a = d1 * 10 + u1; b = u2;
      hint = withCarry
        ? `Com que ${u1} < ${u2}, compta de ${u2} fins a ${10 + u1} i marca «+1» a les D!`
        : `Resta les unitats (${u1} − ${u2}) i baixa les desenes (${d1})!`;
    } else if (sz === "2x2") {
      if (withCarry) {
        const u1 = randInt(0, 6), u2 = randInt(u1 + 1, 9);
        const d1 = randInt(3, 9), d2 = randInt(1, d1 - 2);
        a = d1 * 10 + u1; b = d2 * 10 + u2;
        hint = `Com que ${u1} és menor que ${u2}, compta de ${u2} fins a ${10 + u1} (= ${10 + u1 - u2}) i marca «+1» a les Desenes!`;
      } else {
        const d1 = randInt(3, 9), u1 = randInt(3, 9), d2 = randInt(1, d1 - 1), u2 = randInt(1, u1);
        a = d1 * 10 + u1; b = d2 * 10 + u2;
        hint = `Resta unitats (${u1} − ${u2}) i desenes (${d1} − ${d2}).`;
      }
    } else if (sz === "3x2") {
      a = randInt(145, 790);
      b = randInt(18, 95);
      hint = "Ves columna per columna (U → D → C) i marca «+1» quan el de dalt siga menor que el de baix!";
    } else {
      // 3x3
      a = randInt(320, 895);
      b = randInt(115, a - 45);
      hint = "Ves columna per columna (U → D → C) i marca «+1» quan te n'emportes!";
    }
    const szLabel = sz.replace("x", "−");
    return {
      kicker: `Pissarra de Restes (${szLabel} xifres)`,
      prompt: "Fes la resta en vertical! Pots marcar «+1» si en portes:",
      inputMode: "vertical",
      op: "−",
      a, b,
      ans: String(a - b),
      hint,
      exp: `${a} − ${b} = ${a - b}`
    };
  }

  function genMathTables() {
    const pool = state.selectedTable === "all"
      ? (state.level === "easy" ? [2, 3, 5, 10] : state.level === "medium" ? [2, 3, 4, 5, 6, 10] : [2, 3, 4, 5, 6, 7, 8, 9, 10])
      : [Number(state.selectedTable)];
    const t = pick(pool), m = randInt(2, 9), res = t * m;
    const set = new Set([res]);
    while (set.size < 4) { const cand = res + pick([-t, t, -2, 2, -1, 1, t * 2]); if (cand > 0) set.add(cand); }
    return {
      kicker: `Taula del ${t} · Grups Interactius`,
      prompt: `Quant és ${t} × ${m}? (Toca les caixes per a comptar de ${t} en ${t}!)`,
      inputMode: "mult_visual",
      factorA: t,
      factorB: m,
      opts: shuffle([...set]).map(String),
      ans: String(res),
      hint: `Hi ha ${m} caixes amb ${t} boletes cadascuna: toca-les totes una a una!`,
      exp: `${t} × ${m} = ${res}`
    };
  }

  function genMathFriends() {
    const target = state.level === "easy" ? 10 : state.level === "medium" ? pick([10, 20, 100]) : 100;
    const a = target === 10 ? randInt(1, 9) : target === 20 ? randInt(2, 18) : (state.level === "medium" ? randInt(1, 9) * 10 : randInt(12, 88));
    const ans = target - a;
    const set = new Set([ans]);
    while (set.size < 4) {
      const cand = ans + pick(target === 100 && a % 10 === 0 ? [-20, -10, 10, 20] : [-3, -2, -1, 1, 2, 3, 10]);
      if (cand > 0 && cand < target) set.add(cand);
    }
    return { kicker: `Amics del ${target} 🤝`, visualHtml: `<div class="math-equation">${a} + ? = ${target}</div>`, prompt: `Quant li falta a ${a} per a arribar a ${target}?`, inputMode: "options", opts: shuffle([...set]).map(String), ans: String(ans), hint: `Pensa: ${a} + ${ans} = ${target}!`, exp: `${a} + ${ans} = ${target}!` };
  }

  function genMathCDU() {
    const c = state.level === "easy" ? randInt(1, 3) : randInt(1, 9), d = randInt(0, 9), u = randInt(0, 9), num = c * 100 + d * 10 + u;
    const kind = randInt(0, 2);
    if (kind === 0) {
      const set = new Set([num, d * 100 + c * 10 + u, c * 100 + u * 10 + d]);
      while (set.size < 4) set.add(randInt(100, 999));
      return { kicker: "Centenes · Desenes · Unitats", visualHtml: `<div class="math-equation" style="font-size:2.1rem">${c} C + ${d} D + ${u} U</div>`, prompt: "Quin nombre es forma?", inputMode: "options", opts: shuffle([...set]).map(String), ans: String(num), hint: `${c}C=${c * 100}, ${d}D=${d * 10}, ${u}U=${u}.`, exp: `${c}C + ${d}D + ${u}U = ${num}.` };
    } else if (kind === 1) {
      const pos = pick(["centenes", "desenes", "unitats"]);
      const ans = pos === "centenes" ? c : pos === "desenes" ? d : u;
      const set = new Set([ans, c, d, u]); while (set.size < 4) set.add(randInt(0, 9));
      return { kicker: "Valor posicional (C · D · U)", visualHtml: `<div class="math-equation">${num}</div>`, prompt: `Quina xifra ocupa el lloc de les ${pos.toUpperCase()}?`, inputMode: "options", opts: shuffle([...set]).map(String), ans: String(ans), hint: "D'esquerra a dreta: C · D · U!", exp: `En el ${num}: ${c}C, ${d}D i ${u}U.` };
    }
    const correct = `${c * 100} + ${d * 10} + ${u}`;
    const set = new Set([correct, `${c * 10} + ${d * 100} + ${u}`, `${c * 100} + ${u * 10} + ${d}`, `${c} + ${d} + ${u}`]);
    while (set.size < 4) set.add(`${randInt(1, 9) * 100} + ${randInt(0, 9) * 10} + ${randInt(0, 9)}`);
    return { kicker: "Descomposició numèrica", visualHtml: `<div class="math-equation">${num}</div>`, prompt: `Com es descompon el nombre ${num}?`, inputMode: "options", opts: shuffle([...set]), ans: correct, hint: "Centenes ×100, Desenes ×10, Unitats ×1!", exp: `${num} = ${correct}.` };
  }

  function genMathDoubles() {
    const kind = randInt(0, 2);
    if (kind === 0) {
      const n = randInt(2, state.level === "easy" ? 10 : state.level === "medium" ? 20 : 50), ans = n * 2;
      const set = new Set([ans]); while (set.size < 4) { const cand = ans + pick([-4, -2, -1, 1, 2, 4, n]); if (cand > 0) set.add(cand); }
      return { kicker: "El Doble (× 2)", visualHtml: `<div class="math-equation">Doble de ${n}</div>`, prompt: `Quin és el DOBLE de ${n}?`, inputMode: "options", opts: shuffle([...set]).map(String), ans: String(ans), hint: `Suma ${n} + ${n}!`, exp: `El doble de ${n} és ${ans}.` };
    } else if (kind === 1) {
      const half = randInt(2, state.level === "easy" ? 10 : state.level === "medium" ? 20 : 40), n = half * 2;
      const set = new Set([half]); while (set.size < 4) { const cand = half + pick([-3, -2, -1, 1, 2, 3, 5]); if (cand > 0) set.add(cand); }
      return { kicker: "La Meitat (÷ 2)", visualHtml: `<div class="math-equation">Meitat de ${n}</div>`, prompt: `Quina és la MEITAT de ${n}?`, inputMode: "options", opts: shuffle([...set]).map(String), ans: String(half), hint: `Quin nombre sumat amb si mateix dona ${n}?`, exp: `La meitat de ${n} és ${half}.` };
    }
    const n = randInt(2, state.level === "easy" ? 50 : state.level === "medium" ? 200 : 999), isEven = n % 2 === 0;
    return { kicker: "Parell o Imparell", visualHtml: `<div class="math-equation">${n}</div>`, prompt: `El nombre ${n} és PARELL o IMPARELL?`, inputMode: "options", opts: ["Parell", "Imparell"], ans: isEven ? "Parell" : "Imparell", hint: "Els parells acaben en 0, 2, 4, 6 o 8!", exp: `El ${n} és ${isEven ? "PARELL" : "IMPARELL"}!` };
  }

  function genMathCompare() {
    const maxN = state.level === "easy" ? 99 : state.level === "medium" ? 399 : 999;
    const kind = randInt(0, 2);
    if (kind === 0) {
      const n = randInt(10, maxN - 1), askNext = Math.random() < 0.5, ans = askNext ? n + 1 : n - 1;
      const opts = shuffle([ans, askNext ? n - 1 : n + 1, ans + 10, Math.max(1, ans - 10)]).map(String);
      return { kicker: "Nombres fins al 999", visualHtml: `<div class="math-equation">${askNext ? `${n} → ?` : `? → ${n}`}</div>`, prompt: askNext ? `Quin nombre va DESPRÉS del ${n}?` : `Quin nombre va ABANS del ${n}?`, inputMode: "options", opts, ans: String(ans), hint: askNext ? "Suma 1!" : "Resta 1!", exp: askNext ? `Després del ${n} va el ${ans}.` : `Abans del ${n} va el ${ans}.` };
    } else if (kind === 1) {
      const a = randInt(12, maxN), b = Math.random() < 0.15 ? a : randInt(12, maxN), sym = a > b ? ">" : a < b ? "<" : "=";
      return { kicker: "Compara nombres", visualHtml: `<div class="math-equation">${a}  ?  ${b}</div>`, prompt: "Quin signe hem de posar entre els dos nombres?", inputMode: "options", opts: ["> (més gran)", "< (més menut)", "= (iguals)"], ans: sym === ">" ? "> (més gran)" : sym === "<" ? "< (més menut)" : "= (iguals)", hint: "La boca del cocodril es menja el més gran!", exp: `${a} ${sym} ${b}` };
    }
    const step = pick(state.level === "easy" ? [2, 5, 10] : [2, 3, 4, 5, 10]), start = randInt(2, 40);
    const seq = [start, start + step, start + step * 2, start + step * 3], ans = start + step * 4;
    return { kicker: "Sèries numèriques", visualHtml: `<div class="math-equation" style="font-size:2rem">${seq.join(" · ")} · ?</div>`, prompt: "Quin nombre continua la sèrie?", inputMode: "options", opts: shuffle([ans, ans + step, Math.max(1, ans - step), ans + 1]).map(String), ans: String(ans), hint: `Cada vegada suma +${step}!`, exp: `${seq[3]} + ${step} = ${ans}.` };
  }

  function genMathProblem() {
    const templates = [
      () => { const a = randInt(6, 25), b = randInt(4, 18); return { emoji: "🍓", story: `Júlia té ${a} maduixes en un plat i sa mare li'n posa ${b} més.`, q: "Quantes maduixes té ara en total?", ans: a + b, hint: "SUMEM!", exp: `${a} + ${b} = ${a + b} maduixes.` }; },
      () => { const a = randInt(18, 45), b = randInt(5, a - 4); return { emoji: "🖍️", story: `En una caixa hi havia ${a} colors. Júlia n'ha deixat ${b} als seus amics.`, q: "Quants colors queden dins de la caixa?", ans: a - b, hint: "RESTEM!", exp: `${a} − ${b} = ${a - b} colors.` }; },
      () => { const bags = randInt(2, 5), each = pick([2, 3, 4, 5]); return { emoji: "🎈", story: `Per a l'aniversari han comprat ${bags} bosses i en cada bossa hi ha ${each} globus.`, q: "Quants globus hi ha en total?", ans: bags * each, hint: `Multiplica ${bags} × ${each}!`, exp: `${bags} × ${each} = ${bags * each} globus.` }; },
      () => { const a = randInt(12, 32), b = randInt(5, 19); return { emoji: "📚", story: `A la biblioteca hi ha ${a} contes d'animals i ${b} contes de màgia.`, q: "Quants contes hi ha en total?", ans: a + b, hint: "SUMEM!", exp: `${a} + ${b} = ${a + b} contes.` }; },
      () => { const a = randInt(20, 50), b = randInt(6, 15); return { emoji: "🚌", story: `A l'autobús pugen ${a} xiquets. A la primera parada en baixen ${b}.`, q: "Quants xiquets queden a l'autobús?", ans: a - b, hint: "RESTEM!", exp: `${a} − ${b} = ${a - b} xiquets.` }; },
      () => { const n = randInt(4, 12); return { emoji: "🍪", story: `Marc té ${n} galetes i Júlia en té el DOBLE que Marc.`, q: "Quantes galetes té Júlia?", ans: n * 2, hint: `${n} + ${n}!`, exp: `El doble de ${n} és ${n * 2} galetes.` }; },
      () => { const half = randInt(4, 12), total = half * 2; return { emoji: "🍬", story: `Hi ha ${total} caramels i els repartim a parts iguals entre 2 amics.`, q: "Quants caramels toquen a cadascú?", ans: half, hint: `Meitat de ${total}!`, exp: `La meitat de ${total} és ${half} caramels.` }; },
      () => { const rows = randInt(3, 6), cols = pick([2, 3, 4, 5]); return { emoji: "🌻", story: `A l'hort hem plantat ${rows} files amb ${cols} girasols en cada fila.`, q: "Quants girasols hem plantat en total?", ans: rows * cols, hint: `${rows} × ${cols}!`, exp: `${rows} × ${cols} = ${rows * cols} girasols.` }; }
    ];
    const p = pick(templates)();
    const set = new Set([p.ans]);
    while (set.size < 4) { const cand = p.ans + pick([-4, -2, -1, 1, 2, 3, 5, 10]); if (cand > 0) set.add(cand); }
    return { kicker: "Problema de Matemàtiques", visualHtml: `<div class="big-emoji">${p.emoji}</div><div class="story-box">${p.story}</div>`, prompt: p.q, inputMode: "options", opts: shuffle([...set]).map(String), ans: String(p.ans), hint: p.hint, exp: p.exp };
  }

  function genClockQuestion() {
    const minsPool = state.level === "easy" ? [0, 30] : state.level === "medium" ? [0, 15, 30, 45] : [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];
    const h = randInt(1, 12), m = pick(minsPool), ans = formatTimeText(h, m);
    const set = new Set([ans]);
    while (set.size < 4) set.add(formatTimeText(pick([h, (h % 12) + 1, h === 1 ? 12 : h - 1]), pick(minsPool)));
    return { kicker: "El Rellotge", visualHtml: buildClockSVG(h, m), prompt: "Quina hora marca aquest rellotge?", inputMode: "options", opts: shuffle([...set]), ans, hint: "La curta (roja) marca les hores i la llarga (blava) els minuts!", exp: `Són les ${ans}.` };
  }

  function genEurosQuestion() {
    const easyPool = [{ type: "bill", val: 5, cents: 500 }, { type: "coin", cls: "coin-2e", label: "2 €", cents: 200 }, { type: "coin", cls: "coin-1e", label: "1 €", cents: 100 }];
    const medPool = [...easyPool, { type: "bill", val: 10, cents: 1000 }, { type: "coin", cls: "coin-50c", label: "50 c", cents: 50 }];
    const hardPool = [...medPool, { type: "bill", val: 20, cents: 2000 }, { type: "coin", cls: "coin-20c", label: "20 c", cents: 20 }, { type: "coin", cls: "coin-10c", label: "10 c", cents: 10 }];
    const pool = state.level === "easy" ? easyPool : state.level === "medium" ? medPool : hardPool;
    const items = Array.from({ length: randInt(3, state.level === "easy" ? 4 : 5) }, () => pick(pool)).sort((a, b) => b.cents - a.cents);
    const total = items.reduce((acc, x) => acc + x.cents, 0), ans = formatEuros(total);
    const set = new Set([ans]), step = state.level === "easy" ? 100 : state.level === "medium" ? 50 : 20;
    while (set.size < 4) { const cand = total + pick([-2, -1, 1, 2, 3]) * step; if (cand > 0) set.add(formatEuros(cand)); }
    return { kicker: "Monedes i Bitllets", visualHtml: renderMoneyVisual(items), prompt: "Quants diners hi ha en total?", inputMode: "options", opts: shuffle([...set]), ans, hint: "Suma primer els bitllets i euros grans!", exp: `En total hi ha ${ans}.` };
  }

  function genShopQuestion() {
    const products = [
      { emoji: "🍦", name: "un gelat", price: 2 }, { emoji: "📘", name: "un conte", price: 6 },
      { emoji: "🖍️", name: "una caixa de colors", price: 4 }, { emoji: "⚽", name: "una pilota", price: 8 },
      { emoji: "🧃", name: "un suc", price: 1 }, { emoji: "🧸", name: "un peluix", price: 9 },
      { emoji: "🎒", name: "un estoig", price: 5 }, { emoji: "🍩", name: "una rosquilla", price: 3 }
    ];
    const [p1, p2] = shuffle(products).slice(0, 2), total = p1.price + p2.price;
    const set = new Set([total]);
    while (set.size < 4) { const cand = total + pick([-3, -2, -1, 1, 2, 3]); if (cand > 0) set.add(cand); }
    return { kicker: "La botigueta de Júlia", visualHtml: `<div class="big-emoji">${p1.emoji} + ${p2.emoji}</div><div class="story-box">Júlia compra <strong>${p1.name} (${p1.price} €)</strong> i <strong>${p2.name} (${p2.price} €)</strong>.</div>`, prompt: "Quants euros ha de pagar en total?", inputMode: "options", opts: shuffle([...set]).map((v) => `${v} €`), ans: `${total} €`, hint: `Suma ${p1.price} € + ${p2.price} €!`, exp: `${p1.price} € + ${p2.price} € = ${total} €.` };
  }

  function genChangeQuestion() {
    const paid = pick(state.level === "easy" ? [5, 10] : [10, 20]);
    const it = pick([{ emoji: "📘", name: "un conte" }, { emoji: "🧸", name: "un peluix" }, { emoji: "⚽", name: "una pilota" }, { emoji: "🍦", name: "un gelat" }, { emoji: "🎒", name: "un estoig" }]);
    const price = randInt(2, paid - 1), change = paid - price;
    const set = new Set([change]);
    while (set.size < 4) { const cand = change + pick([-3, -2, -1, 1, 2, 3]); if (cand >= 0 && cand < paid) set.add(cand); }
    return { kicker: "Torna el canvi!", visualHtml: `${renderMoneyVisual([{ type: "bill", val: paid, cents: paid * 100 }])}<div class="story-box">Júlia compra <strong>${it.emoji} ${it.name}</strong> de <strong>${price} €</strong> i paga amb <strong>${paid} €</strong>.</div>`, prompt: "Quants euros li tornen de canvi?", inputMode: "options", opts: shuffle([...set]).map((v) => `${v} €`), ans: `${change} €`, hint: `Resta ${paid} € − ${price} €!`, exp: `${paid} € − ${price} € = ${change} € de canvi.` };
  }

  // ---------------- CONSTRUCCIÓ DE RONDA ----------------
  function buildBankRound(modeId, count = ROUND_LENGTH) {
    const D = window.JULIA_DATA;
    if (modeId === "geometry") {
      return shuffle(D.geometry_bank).slice(0, count).map((item) => ({
        kicker: "Geometria i Mesures",
        visualHtml: item.shape ? buildShapeSVG(item.shape) : `<div class="big-emoji">${item.emoji}</div>`,
        prompt: item.q, inputMode: "options", opts: shuffle(item.opts), ans: item.ans,
        hint: "Fixa't bé en la forma o en els costats!", exp: item.exp
      }));
    }
    if (modeId === "calendar") {
      return shuffle(D.calendar_bank).slice(0, count).map((item) => ({
        kicker: "Calendari i Temps", visualHtml: `<div class="big-emoji">${item.emoji}</div>`,
        prompt: item.q, inputMode: "options", opts: shuffle(item.opts), ans: item.ans,
        hint: "Pensa en l'ordre dels dies o dels 12 mesos!", exp: item.exp
      }));
    }
    if (modeId === "music_art") {
      return shuffle(D.music_art).slice(0, count).map((item) => ({
        kicker: "Colors i Art 🎨",
        visualHtml: item.mix
          ? `<div class="paint-mix"><div class="paint-blob" style="background:${item.mix[0]}"></div><span>+</span><div class="paint-blob" style="background:${item.mix[1]}"></div><span>=</span><span>❓</span></div>`
          : `<div class="big-emoji">${item.emoji}</div>`,
        prompt: item.q, inputMode: "options", opts: shuffle(item.opts), ans: item.ans,
        hint: "Imagina les dues pintures barrejant-se!", exp: item.exp
      }));
    }
    if (modeId === "val_dictation") {
      return shuffle(D.val_dictation).slice(0, count).map((item) => ({
        kicker: "Dictat en Valencià 🎧", visualHtml: `<div class="big-emoji">${item.emoji}</div>`,
        prompt: "Escolta o mira el dibuix i escriu la paraula:",
        speakText: item.word, speakLang: "ca-ES", speakLabel: "Escolta la paraula 🔊",
        inputMode: "text", ans: item.word, hint: item.hint, exp: `S'escriu «${item.word}»!`
      }));
    }
    const bankModes = [
      "val_orto", "val_words", "val_grammar",
      "cas_orto", "cas_words", "cas_grammar", "cas_syllables",
      "medi_animals", "medi_plants", "medi_body", "medi_recycle", "medi_space", "medi_town",
      "music_instruments", "logic_riddles", "logic_patterns"
    ];
    if (bankModes.includes(modeId)) {
      return shuffle(D[modeId]).slice(0, count).map((item) => ({
        kicker: currentMode.title,
        visualHtml: modeId === "logic_patterns"
          ? `<div class="math-equation" style="font-size:2.3rem">${item.emoji}</div>`
          : (item.emoji ? `<div class="big-emoji">${item.emoji}</div>` : ""),
        prompt: item.q, inputMode: "options", opts: shuffle(item.opts), ans: item.ans,
        hint: item.hint || "", exp: item.exp
      }));
    }
    if (modeId === "val_syllables") {
      return shuffle(D.val_syllables).slice(0, count).map((item) => ({
        kicker: "Comptem síl·labes",
        visualHtml: `<div class="big-emoji">${item.emoji}</div><div class="math-equation">${item.word}</div>`,
        prompt: "Quantes síl·labes té aquesta paraula?",
        inputMode: "options", opts: ["1 síl·laba", "2 síl·labes", "3 síl·labes", "4 síl·labes"],
        ans: item.count === 1 ? "1 síl·laba" : `${item.count} síl·labes`,
        hint: "Fes una palma per cada colp de veu!",
        exp: `${item.split} té ${item.count === 1 ? "1 síl·laba" : item.count + " síl·labes"}!`
      }));
    }
    if (modeId === "val_reading" || modeId === "cas_reading") {
      const items = shuffle(D[modeId]);
      return items.slice(0, Math.min(count, items.length)).map((item) => ({
        kicker: currentMode.title,
        visualHtml: `<div class="big-emoji">${item.emoji}</div><div class="story-box">${item.story}</div>`,
        prompt: item.q, inputMode: "options", opts: shuffle(item.opts), ans: item.ans,
        hint: "Torna a llegir la frase amb calma!", exp: item.exp
      }));
    }
    if (["eng_animals", "eng_food", "eng_school", "eng_clothes", "eng_days"].includes(modeId)) {
      const all = D[modeId];
      return shuffle(all).slice(0, count).map((item) => {
        const others = shuffle(all.filter((x) => x.word !== item.word)).slice(0, 3);
        return {
          kicker: "English Vocabulary", visualHtml: `<div class="big-emoji">${item.emoji}</div>`,
          prompt: `Com es diu «${item.ca}» en anglés?`,
          speakText: item.word, speakLang: "en-GB", speakLabel: "Escolta en anglés 🔊",
          inputMode: "options", opts: shuffle([item.word, ...others.map((o) => o.word)]),
          ans: item.word, hint: `Comença per la lletra «${item.word[0]}»!`, exp: `${item.emoji} ${item.ca} = «${item.word}»!`
        };
      });
    }
    if (modeId === "eng_sentences") {
      return shuffle(D.eng_sentences).slice(0, count).map((item) => ({
        kicker: "English Sentences", visualHtml: `<div class="big-emoji">${item.emoji}</div>`,
        prompt: item.q, speakText: item.speak, speakLang: "en-GB", speakLabel: "Escolta la frase sencera 🇬🇧",
        inputMode: "options", opts: shuffle(item.opts), ans: item.ans,
        hint: "Prem el botó blau per a escoltar com sona!", exp: item.exp
      }));
    }
    if (modeId === "pizza_fractions") return window.JULIA_MEGA.buildPizzaQuestions(count, shuffle);
    if (modeId === "dictation_speech") return window.JULIA_MEGA.buildDictationQuestions(count, shuffle);
    if (modeId === "mini_stories") return window.JULIA_MEGA.buildMiniStoriesQuestions(count, shuffle);
    if (modeId.startsWith("sort_")) return window.JULIA_SORT.buildSortQuestions(modeId, count, shuffle);
    const genMap = {
      sums: genMathSums, subs: genMathSubs, tables: genMathTables, friends: genMathFriends,
      cdu: genMathCDU, doubles: genMathDoubles, compare: genMathCompare, problems: genMathProblem,
      analog: genClockQuestion, euros: genEurosQuestion, shop: genShopQuestion, change: genChangeQuestion
    };
    const fn = genMap[modeId];
    return Array.from({ length: count }, () => fn());
  }

  // ---------------- NAVEGACIÓ I ESTAT ----------------
  let currentSubject = null;
  let currentMode = null;
  let activeAdventureLevel = null; // null quan és pràctica lliure, objecte nivell quan ve del Mapa!
  let roundQuestions = [];
  let qIndex = 0;
  let roundCorrect = 0;
  let roundStars = 0;
  let answeredCurrent = false;
  let newlyUnlockedInRound = [];
  let blitzInterval = null;
  let blitzSeconds = 60;

  // Estat de la pissarra vertical (per a teclat físic + numpad)
  let activeVMath = null; // { boxes: [], focusIdx: 0, ansStr: "", submit: fn }

  const views = {
    adventure: document.getElementById("view-adventure"),
    home: document.getElementById("view-home"),
    album: document.getElementById("view-album"),
    shop: document.getElementById("view-shop"),
    modes: document.getElementById("view-modes"),
    play: document.getElementById("view-play"),
    summary: document.getElementById("view-summary")
  };

  function stopBlitzTimer() {
    if (blitzInterval) { clearInterval(blitzInterval); blitzInterval = null; }
    document.getElementById("blitz-bar").classList.add("hidden");
  }

  function showView(name) {
    if (name !== "play") { stopBlitzTimer(); activeVMath = null; window.JULIA_MEGA.hideBoss(); }
    Object.entries(views).forEach(([k, el]) => el.classList.toggle("active", k === name));

    const showTabs = ["adventure", "home", "album", "shop"].includes(name);
    document.getElementById("main-tabs").classList.toggle("hidden", !showTabs);
    if (showTabs) {
      ["adventure", "home", "album", "shop"].forEach((t) => {
        const el = document.getElementById(`tab-${t}`);
        if (el) el.classList.toggle("active", name === t);
      });
    }
    if (name === "adventure") renderAdventureMap();
    if (name === "album") window.JULIA_MEGA.renderAlbumView(state);
    if (name === "shop") window.JULIA_MEGA.renderShopView(state);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // =========================================================
  // MAPA D'AVENTURA TIPO SUPER MARIO (5 REGNES · 15 NIVELLS)
  // =========================================================
  function getHighestUnlockedLevel() {
    const allLevels = window.JULIA_DATA.adventureKingdoms.flatMap((k) => k.levels);
    for (const lv of allLevels) {
      if (!state.adventureStars[lv.id]) return lv.id;
    }
    return allLevels[allLevels.length - 1].id;
  }

  function isAdventureRewardEnabled() {
    return Boolean(activeAdventureLevel || (currentMode && currentMode.id === "super_mix"));
  }

  function renderAdventureMap() {
    const container = document.getElementById("adventure-map-container");
    container.innerHTML = "";
    const currentUnlocked = getHighestUnlockedLevel();

    let totalDone = 0;
    let totalMapStars = 0;
    const allLevels = window.JULIA_DATA.adventureKingdoms.flatMap((k) => k.levels);
    allLevels.forEach((lv) => {
      const st = state.adventureStars[lv.id] || 0;
      if (st > 0) totalDone++;
      totalMapStars += st;
    });

    document.getElementById("adv-levels-done").textContent = `🏁 ${totalDone} / ${allLevels.length} nivells`;
    document.getElementById("adv-map-stars").textContent = `⭐ ${totalMapStars} / ${allLevels.length * 3} estreles del mapa`;

    // UN SOL MAPA CONTINU AMB CAMINET TIPO SERP!
    const world = document.createElement("div");
    world.className = "snake-world";
    world.id = "snake-world";

    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "snake-road-svg");
    svg.id = "snake-road-svg";
    world.appendChild(svg);

    const avatarHtml = window.JULIA_MEGA.renderJuliaAvatarSVG(state, "julia-svg-avatar julia-svg-map");

    window.JULIA_DATA.adventureKingdoms.forEach((kingdom, kIdx) => {
      const kStars = kingdom.levels.reduce((acc, lv) => acc + (state.adventureStars[lv.id] || 0), 0);
      const isReversed = kIdx % 2 === 1;
      const band = document.createElement("div");
      band.className = "snake-biome" + (isReversed ? " is-reversed" : "");
      band.style.setProperty("--k-bg", kingdom.bg);
      band.style.setProperty("--k-border", kingdom.border);

      band.innerHTML = `
        <div class="snake-biome-head">
          <div class="snake-biome-banner">
            <span aria-hidden="true">${kingdom.icon}</span>
            <span>${kingdom.title}</span>
            <span style="color:#b45309;font-size:0.86rem">· ⭐ ${kStars}/${kingdom.levels.length * 3}</span>
          </div>
        </div>
        <div class="snake-row"></div>
      `;

      const row = band.querySelector(".snake-row");
      kingdom.levels.forEach((lv) => {
        const earned = state.adventureStars[lv.id] || 0;
        const isCompleted = earned > 0;
        const isCurrent = lv.id === currentUnlocked;
        const isUnlocked = lv.id <= currentUnlocked;

        const wrap = document.createElement("div");
        wrap.className = "snake-node-wrap";

        if (isCurrent) {
          const pin = document.createElement("div");
          pin.className = "map-avatar-pin";
          pin.innerHTML = avatarHtml;
          pin.setAttribute("aria-hidden", "true");
          wrap.appendChild(pin);
        }

        const btn = document.createElement("button");
        btn.type = "button";
        btn.dataset.lvlId = String(lv.id);
        btn.className = "map-node"
          + (lv.castle ? " castle" : "")
          + (isCompleted ? " completed" : isCurrent ? " current" : isUnlocked ? " unlocked" : "");
        btn.disabled = !isUnlocked;
        btn.innerHTML = `${isUnlocked ? lv.icon : "🔒"}<span class="snake-node-num">${lv.id}</span>`;
        btn.setAttribute("aria-label", `Nivell ${lv.id}: ${lv.title} ${isUnlocked ? "" : "(bloquejat)"}`);
        if (isUnlocked) {
          btn.addEventListener("click", () => launchAdventureLevel(lv));
        }
        wrap.appendChild(btn);

        const starsDiv = document.createElement("div");
        starsDiv.className = "map-node-stars";
        starsDiv.textContent = isCompleted
          ? "⭐".repeat(earned) + "☆".repeat(3 - earned)
          : (isCurrent ? "▶️ JUGA!" : "☆☆☆");
        wrap.appendChild(starsDiv);

        const lbl = document.createElement("div");
        lbl.className = "map-node-label";
        lbl.textContent = lv.title;
        wrap.appendChild(lbl);

        if (lv.reward) {
          const rw = document.createElement("div");
          rw.className = "map-node-reward";
          rw.textContent = lv.reward;
          wrap.appendChild(rw);
        }

        row.appendChild(wrap);
      });

      world.appendChild(band);
    });

    container.appendChild(world);
    requestAnimationFrame(() => drawSnakeRoad(currentUnlocked));
  }

  function drawSnakeRoad(currentUnlocked = getHighestUnlockedLevel()) {
    const world = document.getElementById("snake-world");
    const svg = document.getElementById("snake-road-svg");
    if (!world || !svg || !views.adventure.classList.contains("active")) return;

    const wRect = world.getBoundingClientRect();
    if (wRect.width === 0 || wRect.height === 0) return;

    const nodes = [...world.querySelectorAll(".map-node[data-lvl-id]")]
      .sort((a, b) => Number(a.dataset.lvlId) - Number(b.dataset.lvlId));
    if (nodes.length < 2) return;

    const pts = nodes.map((el) => {
      const r = el.getBoundingClientRect();
      return {
        id: Number(el.dataset.lvlId),
        x: r.left - wRect.left + r.width / 2,
        y: r.top - wRect.top + r.height / 2
      };
    });

    function buildCurvePath(points) {
      if (points.length < 2) return "";
      let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
      for (let i = 0; i < points.length - 1; i++) {
        const p1 = points[i], p2 = points[i + 1];
        const sameRow = Math.abs(p1.y - p2.y) < 40;
        if (sameRow) {
          const mx = (p1.x + p2.x) / 2;
          const wave = (i % 2 === 0 ? -18 : 18);
          d += ` Q ${mx.toFixed(1)} ${(p1.y + wave).toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
        } else {
          // Corba en U suau per a girar de fila com una serp!
          const isRightEdge = p1.x > wRect.width / 2;
          const swing = isRightEdge ? Math.min(78, wRect.width - p1.x + 14) : -Math.min(78, p1.x + 14);
          d += ` C ${(p1.x + swing).toFixed(1)} ${(p1.y + 18).toFixed(1)}, ${(p2.x + swing).toFixed(1)} ${(p2.y - 18).toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
        }
      }
      return d;
    }

    const fullD = buildCurvePath(pts);
    const unlockedPts = pts.filter((p) => p.id <= currentUnlocked);
    const progD = buildCurvePath(unlockedPts);

    svg.setAttribute("viewBox", `0 0 ${Math.round(wRect.width)} ${Math.round(wRect.height)}`);
    svg.innerHTML = `
      <path d="${fullD}" fill="none" stroke="rgba(148,163,184,0.45)" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${fullD}" fill="none" stroke="#fff7ed" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${fullD}" fill="none" stroke="#cbd5e1" stroke-width="4" stroke-dasharray="10 10" stroke-linecap="round"/>
      ${progD ? `<path d="${progD}" fill="none" stroke="#f59e0b" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" opacity="0.88"/>
      <path d="${progD}" fill="none" stroke="#fef08a" stroke-width="5" stroke-dasharray="10 10" stroke-linecap="round"/>` : ""}
    `;
  }

  window.addEventListener("resize", () => drawSnakeRoad());

  function launchAdventureLevel(lv) {
    activeAdventureLevel = lv;
    currentSubject = window.JULIA_DATA.subjects[lv.subject];
    document.documentElement.style.setProperty("--active-accent", currentSubject.accent);
    document.documentElement.style.setProperty("--active-soft", currentSubject.soft);
    const modeObj = currentSubject.modes.find((m) => m.id === lv.mode) || { id: lv.mode, title: lv.title, emoji: lv.icon };
    startRound(modeObj, lv.qCount, lv.title);
  }

  // ---------------- PROGRÉS I MISSIÓ DEL DIA (NOMÉS EN MODE AVENTURA!) ----------------
  function recordHit(starsEarned = 1) {
    if (currentSubject) {
      state.perSubject[currentSubject.id] = (state.perSubject[currentSubject.id] || 0) + 1;
    }
    if (!isAdventureRewardEnabled()) {
      saveState();
      updateHeaderUI();
      return;
    }
    state.stars += starsEarned;
    state.streak++;
    if (state.streak > state.bestStreak) state.bestStreak = state.streak;
    if (state.dailyDate !== todayStr()) {
      state.dailyDate = todayStr(); state.dailyHits = 0; state.dailyClaimed = false;
    }
    state.dailyHits++;
    if (state.dailyHits >= DAILY_GOAL && !state.dailyClaimed) {
      state.dailyClaimed = true;
      state.dailyMissionsDone = (state.dailyMissionsDone || 0) + 1;
      state.stars += 5;
      state.packs = (state.packs || 0) + 1;
      state.spins = (state.spins || 0) + 1;
      roundStars += 5;
      launchConfetti(100);
      sfxFanfare();
    }
    const unlocked = checkBadges();
    newlyUnlockedInRound.push(...unlocked);
    saveState();
    updateHeaderUI();
  }

  function updateHeaderUI() {
    document.getElementById("stat-stars").textContent = state.stars;
    document.getElementById("stat-streak").textContent = state.streak;
    document.getElementById("stat-badges-count").textContent = state.unlockedBadges.length;
    document.getElementById("sound-icon").textContent = state.sound ? "🔊" : "🔇";
    document.getElementById("btn-sound").setAttribute("aria-pressed", String(state.sound));

    // Actualitzar les dues barres de Missió del Dia (Aventura + Pràctica Lliure)
    const hits = Math.min(state.dailyHits, DAILY_GOAL);
    const labelTxt = state.dailyClaimed
      ? `✅ Missió de hui completada! (${DAILY_GOAL} / ${DAILY_GOAL} encerts)`
      : `🎯 Missió de hui: ${hits} / ${DAILY_GOAL} encerts`;
    const rewardTxt = state.dailyClaimed ? "🎉 +5 ⭐ aconseguides!" : "🎁 Cofre +5 ⭐";
    const pctStr = `${Math.round((hits / DAILY_GOAL) * 100)}%`;

    [["daily-mission-label", "daily-mission-reward", "daily-mission-fill"],
     ["daily-mission-label-adv", "daily-mission-reward-adv", "daily-mission-fill-adv"]].forEach(([l, r, f]) => {
      const lEl = document.getElementById(l);
      const rEl = document.getElementById(r);
      const fEl = document.getElementById(f);
      if (!lEl || !rEl || !fEl) return;
      lEl.textContent = labelTxt;
      rEl.textContent = rewardTxt;
      rEl.classList.toggle("done", state.dailyClaimed);
      fEl.style.width = pctStr;
    });

    for (const id of Object.keys(window.JULIA_DATA.subjects)) {
      const el = document.getElementById(`prog-${id}`);
      if (el) {
        const n = state.perSubject[id] || 0;
        el.textContent = n === 1 ? "1 encert" : `${n} encerts`;
      }
    }

    document.querySelectorAll(".diff-pill[data-level]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.level === state.level);
    });
    document.querySelectorAll(".math-size-pill[data-mathsize]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mathsize === (state.mathSize || "mix"));
    });
    window.JULIA_MEGA.applyVisualPersonalization(state);
  }

  function checkBadges() {
    const fresh = [];
    for (const b of window.JULIA_DATA.badges) {
      if (!state.unlockedBadges.includes(b.id) && b.check(state)) {
        state.unlockedBadges.push(b.id);
        fresh.push(b);
      }
    }
    if (fresh.length) saveState();
    return fresh;
  }

  function openSubject(subjectId) {
    activeAdventureLevel = null;
    currentSubject = window.JULIA_DATA.subjects[subjectId];
    document.documentElement.style.setProperty("--active-accent", currentSubject.accent);
    document.documentElement.style.setProperty("--active-soft", currentSubject.soft);

    document.getElementById("modes-icon").textContent = currentSubject.icon;
    document.getElementById("modes-title").textContent = currentSubject.name;
    document.getElementById("modes-desc").textContent = currentSubject.desc;

    const picker = document.getElementById("tables-picker");
    if (subjectId === "math") { picker.classList.remove("hidden"); renderMathSizePicker(); renderTablesPicker(); }
    else { picker.classList.add("hidden"); }

    const grid = document.getElementById("modes-grid");
    grid.innerHTML = "";
    currentSubject.modes.forEach((m) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mode-card";
      btn.innerHTML = `<span class="mode-card-emoji" aria-hidden="true">${m.emoji}</span><h3>${m.title}</h3><p>${m.desc}</p>`;
      btn.addEventListener("click", () => { activeAdventureLevel = null; startRound(m); });
      grid.appendChild(btn);
    });
    showView("modes");
  }

  function renderMathSizePicker() {
    const chips = document.getElementById("math-size-chips");
    if (!chips) return;
    chips.innerHTML = "";
    const items = [
      { id: "mix", label: "🎲 Aleatori (tots!)" },
      { id: "1x1", label: "1 + 1 xifra" },
      { id: "2x1", label: "2 + 1 xifra" },
      { id: "2x2", label: "2 + 2 xifres" },
      { id: "3x2", label: "3 + 2 xifres" },
      { id: "3x3", label: "3 + 3 xifres" }
    ];
    items.forEach((it) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "table-chip" + ((state.mathSize || "mix") === it.id ? " active" : "");
      b.textContent = it.label;
      b.addEventListener("click", () => { state.mathSize = it.id; saveState(); updateHeaderUI(); renderMathSizePicker(); });
      chips.appendChild(b);
    });
  }

  function renderTablesPicker() {
    const chips = document.getElementById("tables-chips");
    chips.innerHTML = "";
    const items = [{ id: "all", label: "Totes barrejades" }];
    for (let t = 2; t <= 10; t++) items.push({ id: String(t), label: `Taula del ${t}` });
    items.forEach((it) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "table-chip" + (String(state.selectedTable) === it.id ? " active" : "");
      b.textContent = it.label;
      b.addEventListener("click", () => { state.selectedTable = it.id; saveState(); renderTablesPicker(); });
      chips.appendChild(b);
    });
  }

  function resetPlayStage() {
    stopBlitzTimer();
    activeVMath = null;
    document.getElementById("interactive-stage").classList.add("hidden");
    document.getElementById("interactive-stage").innerHTML = "";
    document.getElementById("options-grid").classList.add("hidden");
    document.getElementById("options-grid").innerHTML = "";
    document.getElementById("input-form").classList.add("hidden");
    document.getElementById("numpad").classList.add("hidden");
    document.getElementById("audio-row").classList.add("hidden");
    document.getElementById("btn-hint").classList.add("hidden");
    document.getElementById("hint-text").classList.add("hidden");
    document.getElementById("feedback-box").classList.add("hidden");
    document.getElementById("question-visual").innerHTML = "";
  }

  function startRound(mode, customCount = ROUND_LENGTH, customBadge = null) {
    currentMode = mode;
    qIndex = 0;
    roundCorrect = 0;
    roundStars = 0;
    newlyUnlockedInRound = [];
    document.getElementById("play-mode-badge").textContent = customBadge
      ? `🗺️ ${customBadge}`
      : `🏋️ Entrenament · ${currentSubject.icon} ${mode.title}`;
    document.getElementById("btn-play-back").textContent = activeAdventureLevel ? "← Tornar al Mapa" : "← Canviar joc";
    showView("play");
    window.JULIA_MEGA.initBoss(activeAdventureLevel);

    if (mode.id.startsWith("memory_")) { startMemoryGame(mode.id); return; }
    if (mode.id === "word_scramble") { startScrambleRound(customCount); return; }
    if (mode.id === "music_piano") { startPianoGame(); return; }
    if (mode.id === "setclock") { startSetClockRound(customCount); return; }
    if (mode.id === "blitz") { startBlitzGame(); return; }
    if (mode.id === "pixel_art") {
      window.JULIA_MEGA.startPixelArtGame({
        resetPlayStage,
        onPixelHit: () => { roundCorrect++; recordHit(0); sfxCorrect(); },
        finishPixelArt: (artTitle) => {
          setTimeout(() => {
            roundQuestions = Array(Math.max(roundCorrect, 6)).fill(null);
            showSummary(`🎨 Has descobert tot el dibuix secret: ${artTitle}!`, `${roundCorrect} càlculs`);
          }, 1100);
        }
      });
      return;
    }

    if (activeAdventureLevel && Array.isArray(activeAdventureLevel.mix) && activeAdventureLevel.mix.length > 0) {
      roundQuestions = buildMixedRound(activeAdventureLevel.mix);
      renderQuestion();
      return;
    }

    roundQuestions = buildBankRound(mode.id, customCount);
    renderQuestion();
  }

  function findModeMeta(modeId) {
    for (const s of Object.values(window.JULIA_DATA.subjects)) {
      const m = s.modes.find((x) => x.id === modeId);
      if (m) return { subject: s, mode: m };
    }
    return null;
  }

  function buildMixedRound(modeIds) {
    const savedMode = currentMode;
    const list = [];
    modeIds.forEach((mid) => {
      const meta = findModeMeta(mid);
      if (meta) currentMode = meta.mode;
      const arr = buildBankRound(mid, 1);
      if (arr && arr.length > 0) {
        const q = arr[0];
        if (meta && !q.kicker.includes(meta.subject.icon)) {
          q.kicker = `${meta.subject.icon} ${q.kicker}`;
        }
        list.push(q);
      }
    });
    currentMode = savedMode;
    return list;
  }

  function startSuperMixRound() {
    activeAdventureLevel = null;
    currentSubject = window.JULIA_DATA.subjects.math;
    document.documentElement.style.setProperty("--active-accent", "#7c3aed");
    document.documentElement.style.setProperty("--active-soft", "#f5f3ff");
    const mixPool = shuffle([
      "sums", "subs", "tables", "pizza_fractions", "analog", "euros",
      "val_orto", "val_syllables", "val_words", "mini_stories",
      "cas_orto", "cas_words", "eng_animals", "eng_food", "eng_sentences",
      "medi_animals", "medi_space", "medi_body", "music_instruments", "music_art",
      "logic_riddles", "logic_patterns",
      "sort_medi", "sort_math", "sort_valencia", "sort_castella", "sort_english", "sort_clock", "sort_music", "sort_logic"
    ]).slice(0, 6);
    currentMode = { id: "super_mix", title: "🎲 Super Mix Aleatori (Totes les matèries!)", emoji: "🎲" };
    qIndex = 0; roundCorrect = 0; roundStars = 0; newlyUnlockedInRound = [];
    document.getElementById("play-mode-badge").textContent = "🎲 Super Mix Aleatori";
    document.getElementById("btn-play-back").textContent = "← Tornar al Mapa";
    showView("play");
    roundQuestions = buildMixedRound(mixPool);
    renderQuestion();
  }

  // =========================================================
  // PISSARRA VERTICAL INTERACTIVA (SUMES I RESTES PORTANT-NE!)
  // =========================================================
  function renderVerticalMathBoard(q) {
    const ansStr = q.ans;
    const cols = Math.max(String(q.a).length, String(q.b).length, ansStr.length);
    const padNum = (n) => String(n).padStart(cols, " ");
    const dA = padNum(q.a).split("");
    const dB = padNum(q.b).split("");
    const allHdrs = [
      { t: "UM", cls: "hdr-m" },
      { t: "C", cls: "hdr-c" },
      { t: "D", cls: "hdr-d" },
      { t: "U", cls: "hdr-u" }
    ];
    const hdrLabels = allHdrs.slice(allHdrs.length - cols);

    const stage = document.getElementById("interactive-stage");
    stage.classList.remove("hidden");

    const isSub = q.op === "−";
    const colsCls = cols === 1 ? "cols-1" : cols === 2 ? "cols-2" : cols === 4 ? "cols-4" : "";
    let gridHtml = `<div class="vmath-grid ${colsCls}">`;
    // Fila 1: Capçaleres (UM · C · D · U)
    gridHtml += `<div></div>`;
    hdrLabels.forEach((h) => { gridHtml += `<span class="vmath-col-hdr ${h.cls}">${h.t}</span>`; });

    // A LES SUMES (+): "Porte" (+1) va a la part de DALT!
    if (!isSub && cols > 1) {
      gridHtml += `<div style="font-size:0.78rem;font-weight:800;color:#ea580c">Porte</div>`;
      for (let i = 0; i < cols; i++) {
        if (i < cols - 1) {
          gridHtml += `<button type="button" class="carry-btn" data-carry="${i}" title="Prem si te n'emportes 1 a aquesta columna">+1</button>`;
        } else {
          gridHtml += `<div></div>`;
        }
      }
    }

    // Primer nombre (a)
    gridHtml += `<div></div>`;
    dA.forEach((ch) => { gridHtml += `<div class="vmath-digit">${ch === " " ? "" : ch}</div>`; });

    // Signe (+ o −) + Segon nombre (b)
    gridHtml += `<div class="vmath-op">${q.op}</div>`;
    dB.forEach((ch, idx) => {
      gridHtml += `<div class="vmath-digit" data-bcol="${idx}" data-orig="${ch}">${ch === " " ? "" : ch}</div>`;
    });

    // A LES RESTES (−): "Porte" (+1) va a la part de BAIX i en clicar se suma al número de baix!
    if (isSub && cols > 1) {
      gridHtml += `<div style="font-size:0.78rem;font-weight:800;color:#ea580c">Porte</div>`;
      for (let i = 0; i < cols; i++) {
        if (i < cols - 1) {
          gridHtml += `<button type="button" class="carry-btn sub-carry" data-carry="${i}" title="Prem si te n'emportes 1: se sumarà al número de baix!">+1</button>`;
        } else {
          gridHtml += `<div></div>`;
        }
      }
    }

    // Línia d'igualtat
    gridHtml += `<div class="vmath-line"></div>`;

    // Caselles de resposta (U, D, C, UM)
    gridHtml += `<div></div>`;
    for (let i = 0; i < cols; i++) {
      gridHtml += `<button type="button" class="vmath-box" data-box="${i}" aria-label="Xifra columna ${i + 1}"></button>`;
    }
    gridHtml += `</div>`;

    const legendMsg = isSub
      ? `👆 Comença per les <strong>U</strong> (dreta)! Toca <strong>+1</strong> a baix i se sumarà sol al número!`
      : `👆 Comença per les <strong>U</strong> (dreta)! Toca <strong>+1</strong> a dalt quan te n'emportes!`;

    stage.innerHTML = `
      <div class="notebook-board">
        ${gridHtml}
        <div class="vmath-legend">${legendMsg}</div>
      </div>
      <div style="margin-bottom:10px;display:flex;justify-content:center;gap:10px;flex-wrap:wrap">
        <button type="button" class="diff-pill" id="btn-toggle-dots">🟡 Comptador de boletes (ajuda)</button>
        <button type="button" class="submit-btn" id="btn-check-vmath">Comprovar ✓</button>
      </div>
      <div id="helper-tray" class="helper-tray hidden">
        <div style="font-weight:800;font-size:0.9rem;color:#854d0e">Toca les boletes per a comptar o tatxar! (<span id="dots-marked-count">0</span> marcades)</div>
        <div class="helper-dots" id="helper-dots"></div>
      </div>
    `;

    // Toggle dels botons "+1" (a les restes suma automàticament +1 al dígit de baix!)
    stage.querySelectorAll(".carry-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (answeredCurrent) return;
        const active = btn.classList.toggle("active");
        if (isSub) {
          const colIdx = btn.dataset.carry;
          const bCell = stage.querySelector(`.vmath-digit[data-bcol="${colIdx}"]`);
          if (bCell) {
            const orig = bCell.dataset.orig;
            const baseVal = orig === " " ? 0 : Number(orig);
            if (active) {
              bCell.classList.add("borrowed-plus");
              bCell.innerHTML = `${baseVal + 1}<span class="vmath-orig-badge">${baseVal}+1</span>`;
            } else {
              bCell.classList.remove("borrowed-plus");
              bCell.textContent = orig === " " ? "" : orig;
            }
          }
          sfxPop(active ? 5 : 1);
        } else {
          sfxPop(2);
        }
      });
    });

    // Comptador visual de 20 boletes clicables
    const dotsWrap = document.getElementById("helper-dots");
    for (let i = 1; i <= 20; i++) {
      const d = document.createElement("button");
      d.type = "button";
      d.className = "count-dot";
      d.textContent = String(i);
      d.addEventListener("click", () => {
        d.classList.toggle("marked");
        const cnt = dotsWrap.querySelectorAll(".count-dot.marked").length;
        document.getElementById("dots-marked-count").textContent = String(cnt);
        sfxPop(cnt % 8);
      });
      dotsWrap.appendChild(d);
    }
    document.getElementById("btn-toggle-dots").addEventListener("click", () => {
      document.getElementById("helper-tray").classList.toggle("hidden");
    });

    // Gestió de les caselles de resposta (comença per la dreta: Unitats!)
    const boxes = [...stage.querySelectorAll(".vmath-box")];
    const values = Array(cols).fill("");
    let focusIdx = cols - 1;

    const refreshBoxes = () => {
      boxes.forEach((b, idx) => {
        b.textContent = values[idx];
        b.classList.toggle("focused", !answeredCurrent && idx === focusIdx);
      });
    };

    boxes.forEach((b, idx) => {
      b.addEventListener("click", () => {
        if (answeredCurrent) return;
        focusIdx = idx;
        refreshBoxes();
      });
    });

    const inputDigit = (digit) => {
      if (answeredCurrent) return;
      values[focusIdx] = digit;
      if (focusIdx > 0) focusIdx--; // Es mou automàticament d'Unitats → Desenes → Centenes!
      refreshBoxes();
    };

    const deleteDigit = () => {
      if (answeredCurrent) return;
      if (values[focusIdx] !== "") {
        values[focusIdx] = "";
      } else if (focusIdx < cols - 1) {
        focusIdx++;
        values[focusIdx] = "";
      }
      refreshBoxes();
    };

    const submitVMath = () => {
      if (answeredCurrent) return;
      const joined = values.join("").trim();
      if (!joined) return;
      const numericGiven = String(Number(joined));
      const isOk = numericGiven === q.ans;
      const paddedAns = q.ans.padStart(cols, " ");
      boxes.forEach((b, idx) => {
        b.classList.remove("focused");
        const expected = paddedAns[idx] === " " ? "" : paddedAns[idx];
        const cellOk = values[idx] === expected || (isOk && expected === "" && values[idx] === "0");
        b.classList.add(cellOk ? "correct" : "wrong");
      });
      const checkBtn = document.getElementById("btn-check-vmath");
      if (checkBtn) checkBtn.disabled = true;
      handleAnswer(numericGiven);
    };

    document.getElementById("btn-check-vmath").addEventListener("click", submitVMath);
    document.getElementById("numpad").classList.remove("hidden");

    activeVMath = { inputDigit, deleteDigit, submit: submitVMath };
    refreshBoxes();
  }

  // =========================================================
  // MULTIPLICACIÓ VISUAL PER GRUPS CLICABLES!
  // =========================================================
  function renderMultiplicationVisual(q) {
    const emoji = pick(["🍓", "⭐", "🐞", "🌸", "🍬", "🎈", "⚽"]);
    const stage = document.getElementById("interactive-stage");
    stage.classList.remove("hidden");
    stage.innerHTML = `
      <div class="math-equation" style="margin-bottom:14px">${q.factorA} × ${q.factorB} = ?</div>
      <div class="mult-groups" id="mult-groups"></div>
    `;
    const wrap = document.getElementById("mult-groups");
    let counted = 0;

    for (let g = 0; g < q.factorB; g++) {
      const box = document.createElement("button");
      box.type = "button";
      box.className = "mult-group-box";
      box.innerHTML = `
        <div class="mult-group-dots">${emoji.repeat(q.factorA)}</div>
        <div class="mult-group-total">+${q.factorA}</div>
      `;
      box.addEventListener("click", () => {
        if (box.classList.contains("counted")) return;
        box.classList.add("counted");
        counted++;
        box.querySelector(".mult-group-total").textContent = String(counted * q.factorA);
        sfxPop(counted);
      });
      wrap.appendChild(box);
    }

    // Mostrar també les 4 opcions grans davall
    const optGrid = document.getElementById("options-grid");
    optGrid.classList.remove("hidden");
    q.opts.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dataset.val = opt;
      btn.textContent = opt;
      btn.setAttribute("aria-label", `Opció ${idx + 1}: ${opt}`);
      btn.addEventListener("click", () => handleAnswer(opt, btn));
      optGrid.appendChild(btn);
    });
  }

  // =========================================================
  // JOCS ESPECIALS: MEMORY, SCRAMBLE, PIANO, SET-CLOCK, BLITZ
  // =========================================================
  function startMemoryGame(type) {
    resetPlayStage();
    const pairCount = state.level === "easy" ? 6 : 8;
    let pairs = [];
    if (type === "memory_emoji") {
      shuffle(["🐞", "🦋", "🦄", "🐢", "🍓", "🌈", "🚀", "🐬", "🦁", "🌻"]).slice(0, pairCount).forEach((e, i) => {
        pairs.push({ id: i, display: e, isText: false }); pairs.push({ id: i, display: e, isText: false });
      });
    } else if (type === "memory_eng") {
      shuffle([...window.JULIA_DATA.eng_animals, ...window.JULIA_DATA.eng_food]).slice(0, pairCount).forEach((item, i) => {
        pairs.push({ id: i, display: item.emoji, isText: false, speak: item.word });
        pairs.push({ id: i, display: item.word, isText: true, speak: item.word });
      });
    } else {
      const used = new Set(); let id = 0;
      while (id < pairCount) {
        const a = pick([2, 3, 4, 5, 6, 7, 8, 9, 10]), b = randInt(2, 9), res = a * b;
        if (!used.has(res)) {
          used.add(res);
          pairs.push({ id, display: `${a} × ${b}`, isText: true });
          pairs.push({ id, display: String(res), isText: true });
          id++;
        }
      }
    }
    const cards = shuffle(pairs);
    let flipped = [], matched = 0, tries = 0, locked = false;

    document.getElementById("round-counter").textContent = `0 / ${pairCount} parelles`;
    document.getElementById("round-progress-fill").style.width = "0%";
    document.getElementById("question-kicker").textContent = "Joc de Memòria 🃏";
    document.getElementById("question-prompt").textContent =
      type === "memory_eng" ? "Emparella cada dibuix amb el seu nom en anglés!"
        : type === "memory_tables" ? "Uneix cada multiplicació amb el seu resultat!" : "Troba totes les parelles iguals!";

    const stage = document.getElementById("interactive-stage");
    stage.classList.remove("hidden");
    stage.innerHTML = `<div class="mem-status" id="mem-status">Intents: 0 · Parelles: 0 de ${pairCount}</div><div class="memory-grid" id="memory-grid"></div>`;
    const grid = document.getElementById("memory-grid");
    cards.forEach((card) => {
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "mem-card"; btn.textContent = "❓";
      btn.addEventListener("click", () => {
        if (locked || btn.classList.contains("flipped") || btn.classList.contains("matched")) return;
        btn.classList.add("flipped");
        btn.innerHTML = card.isText ? `<span class="mem-card-text">${card.display}</span>` : card.display;
        if (card.speak) speakText(card.speak, "en-GB");
        flipped.push({ btn, card });
        if (flipped.length === 2) {
          tries++; locked = true;
          const [c1, c2] = flipped;
          if (c1.card.id === c2.card.id) {
            c1.btn.classList.add("matched"); c2.btn.classList.add("matched");
            matched++; roundCorrect++; recordHit(0); sfxCorrect();
            flipped = []; locked = false;
            document.getElementById("round-counter").textContent = `${matched} / ${pairCount} parelles`;
            document.getElementById("round-progress-fill").style.width = `${Math.round((matched / pairCount) * 100)}%`;
            document.getElementById("mem-status").textContent = `Intents: ${tries} · Parelles: ${matched} de ${pairCount}`;
            if (matched === pairCount) {
              setTimeout(() => { roundQuestions = Array(pairCount).fill(null); showSummary(`Has trobat les ${pairCount} parelles en ${tries} intents!`); }, 600);
            }
          } else {
            sfxWrong();
            document.getElementById("mem-status").textContent = `Intents: ${tries} · Parelles: ${matched} de ${pairCount}`;
            setTimeout(() => {
              c1.btn.classList.remove("flipped"); c1.btn.textContent = "❓";
              c2.btn.classList.remove("flipped"); c2.btn.textContent = "❓";
              flipped = []; locked = false;
            }, 850);
          }
        }
      });
      grid.appendChild(btn);
    });
  }

  function startScrambleRound(count = ROUND_LENGTH) {
    roundQuestions = shuffle(window.JULIA_DATA.scramble_words).slice(0, count);
    renderScrambleStep();
  }

  function renderScrambleStep() {
    resetPlayStage();
    answeredCurrent = false;
    const item = roundQuestions[qIndex], target = item.word.toUpperCase();
    let letters = shuffle(target.split(""));
    if (letters.join("") === target && target.length > 2) letters.reverse();
    const chosen = [];

    document.getElementById("round-counter").textContent = `Paraula ${qIndex + 1} de ${roundQuestions.length}`;
    document.getElementById("round-progress-fill").style.width = `${Math.round((qIndex / roundQuestions.length) * 100)}%`;
    document.getElementById("question-kicker").textContent = `Construeix la paraula · ${item.lang}`;
    document.getElementById("question-visual").innerHTML = `<div class="big-emoji">${item.emoji}</div>`;
    document.getElementById("question-prompt").textContent = `Prem les lletres en ordre! (${item.hint})`;

    const stage = document.getElementById("interactive-stage");
    stage.classList.remove("hidden");
    stage.innerHTML = `<div class="word-slots" id="word-slots"></div><div class="letter-bank" id="letter-bank"></div><button type="button" class="back-btn" id="btn-clear-word">🔄 Netejar lletres</button>`;

    function draw() {
      const slotsEl = document.getElementById("word-slots"), bankEl = document.getElementById("letter-bank");
      slotsEl.innerHTML = ""; bankEl.innerHTML = "";
      for (let i = 0; i < target.length; i++) {
        const s = document.createElement("button");
        s.type = "button"; s.className = "letter-slot" + (i < chosen.length ? " filled" : "");
        s.textContent = i < chosen.length ? letters[chosen[i]] : "";
        s.addEventListener("click", () => { if (!answeredCurrent && i < chosen.length) { chosen.splice(i, 1); draw(); } });
        slotsEl.appendChild(s);
      }
      letters.forEach((ch, idx) => {
        const t = document.createElement("button");
        t.type = "button"; t.className = "letter-tile"; t.textContent = ch;
        t.disabled = answeredCurrent || chosen.includes(idx);
        t.addEventListener("click", () => {
          if (answeredCurrent || chosen.includes(idx)) return;
          chosen.push(idx); sfxPop(chosen.length); draw();
          if (chosen.length === target.length) {
            const built = chosen.map((k) => letters[k]).join("");
            finishScramble(built === target, target, item);
          }
        });
        bankEl.appendChild(t);
      });
    }
    document.getElementById("btn-clear-word").addEventListener("click", () => { if (!answeredCurrent) { chosen.length = 0; draw(); } });
    draw();
  }

  function finishScramble(isCorrect, target, item) {
    answeredCurrent = true;
    const rewardable = isAdventureRewardEnabled();
    const fb = document.getElementById("feedback-box");
    fb.classList.remove("hidden", "ok", "ko");
    window.JULIA_MEGA.onBossHit(isCorrect);
    if (isCorrect) {
      roundCorrect++;
      const earned = rewardable ? (state.streak >= 3 ? 2 : 1) : 0;
      roundStars += earned; recordHit(earned); sfxCorrect();
      if (item.lang === "English") speakText(item.word, "en-GB");
      fb.classList.add("ok");
      document.getElementById("feedback-emoji").innerHTML = window.JULIA_MEGA.renderJuliaAvatarSVG(state, "julia-svg-avatar julia-svg-sm");
      document.getElementById("feedback-title").textContent = rewardable ? `${pick(CHEERS)} (+${earned} ⭐)` : `${pick(CHEERS)} (Entrenament 🏋️)`;
      document.getElementById("feedback-detail").textContent = `Has format perfectament «${target}»!`;
    } else {
      if (rewardable) { state.streak = 0; saveState(); updateHeaderUI(); }
      sfxWrong();
      fb.classList.add("ko");
      document.getElementById("feedback-emoji").textContent = "💡";
      document.getElementById("feedback-title").textContent = pick(ENCOURAGE);
      document.getElementById("feedback-detail").textContent = `La paraula correcta era: ${target}`;
    }
    const nextBtn = document.getElementById("btn-next");
    nextBtn.textContent = qIndex + 1 >= roundQuestions.length ? "Veure resultat 🏆" : "Següent →";
    nextBtn.focus();
  }

  function startPianoGame() {
    resetPlayStage();
    const NOTES = [
      { name: "DO", freq: 261.63, color: "#ef4444" }, { name: "RE", freq: 293.66, color: "#f97316" },
      { name: "MI", freq: 329.63, color: "#eab308" }, { name: "FA", freq: 349.23, color: "#22c55e" },
      { name: "SOL", freq: 392.00, color: "#3b82f6" }, { name: "LA", freq: 440.00, color: "#6366f1" },
      { name: "SI", freq: 493.88, color: "#a855f7" }, { name: "DO'", freq: 523.25, color: "#ec4899" }
    ];
    const SONGS = [
      { name: "⭐ Estreleta", seq: ["DO", "DO", "SOL", "SOL", "LA", "LA", "SOL"] },
      { name: "🔔 Campanes", seq: ["DO", "RE", "MI", "DO", "MI", "FA", "SOL"] },
      { name: "🌈 Escala", seq: ["DO", "RE", "MI", "FA", "SOL", "LA", "SI", "DO'"] }
    ];
    let targetNote = null, challengeActive = false, pianoScore = 0;

    document.getElementById("round-counter").textContent = "Toca lliurement o juga al repte!";
    document.getElementById("round-progress-fill").style.width = "100%";
    document.getElementById("question-kicker").textContent = "Piano Interactiu de Júlia 🎹";
    document.getElementById("question-prompt").textContent = "Toca les tecles del piano o prem «Repte d'Oïda» per a entrenar l'oïda!";

    const stage = document.getElementById("interactive-stage");
    stage.classList.remove("hidden");
    stage.innerHTML = `
      <div class="song-chips">
        <button type="button" class="submit-btn" id="btn-ear-challenge">🎯 Repte d'Oïda (Entrenament)</button>
        <button type="button" class="speak-btn hidden" id="btn-replay-note">🔊 Repetir nota</button>
      </div>
      <div class="piano-wrap" id="piano-wrap"></div>
      <div class="song-chips" id="demo-songs"></div>
      <p id="piano-msg" style="font-weight:800;color:#be185d;min-height:24px;"></p>
    `;
    const pianoWrap = document.getElementById("piano-wrap"), keyEls = {};
    NOTES.forEach((n) => {
      const k = document.createElement("button");
      k.type = "button"; k.className = "piano-key";
      k.innerHTML = `<span class="piano-dot" style="background:${n.color}"></span><span class="piano-label">${n.name}</span>`;
      k.addEventListener("click", () => {
        sfxNote(n.freq); k.classList.add("lit"); setTimeout(() => k.classList.remove("lit"), 220);
        if (challengeActive && targetNote) {
          if (n.name === targetNote.name) {
            pianoScore++; recordHit(0);
            document.getElementById("piano-msg").textContent = `🎉 Sí! Era ${n.name}! · Encerts d'entrenament: ${pianoScore}`;
            setTimeout(nextEarNote, 900);
          } else {
            document.getElementById("piano-msg").textContent = `Has tocat ${n.name} — escolta una altra vegada!`;
          }
        } else { document.getElementById("piano-msg").textContent = `🎵 Nota: ${n.name}`; }
      });
      keyEls[n.name] = k; pianoWrap.appendChild(k);
    });
    function nextEarNote() {
      targetNote = pick(state.level === "easy" ? NOTES.slice(0, 4) : NOTES);
      challengeActive = true;
      document.getElementById("btn-replay-note").classList.remove("hidden");
      document.getElementById("question-prompt").textContent = "Escolta la nota... i toca-la al piano!";
      sfxNote(targetNote.freq);
      if (state.level === "easy") { keyEls[targetNote.name].classList.add("lit"); setTimeout(() => keyEls[targetNote.name].classList.remove("lit"), 650); }
    }
    document.getElementById("btn-ear-challenge").addEventListener("click", nextEarNote);
    document.getElementById("btn-replay-note").addEventListener("click", () => { if (targetNote) sfxNote(targetNote.freq); });
    const demoWrap = document.getElementById("demo-songs");
    SONGS.forEach((song) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "diff-pill"; b.textContent = `Escolta ${song.name}`;
      b.addEventListener("click", () => {
        challengeActive = false;
        document.getElementById("piano-msg").textContent = `🎶 Sonant ${song.name}: ${song.seq.join(" - ")}`;
        song.seq.forEach((noteName, i) => {
          setTimeout(() => {
            const note = NOTES.find((x) => x.name === noteName);
            if (!note) return;
            sfxNote(note.freq); keyEls[noteName].classList.add("lit");
            setTimeout(() => keyEls[noteName].classList.remove("lit"), 300);
          }, i * 420);
        });
      });
      demoWrap.appendChild(b);
    });
  }

  function startSetClockRound(count = ROUND_LENGTH) {
    const minsPool = state.level === "easy" ? [0, 30] : [0, 15, 30, 45];
    roundQuestions = Array.from({ length: count }, () => ({ h: randInt(1, 12), m: pick(minsPool) }));
    renderSetClockStep();
  }

  function renderSetClockStep() {
    resetPlayStage();
    answeredCurrent = false;
    const target = roundQuestions[qIndex];
    let curH = 12, curM = 0;

    document.getElementById("round-counter").textContent = `Rellotge ${qIndex + 1} de ${roundQuestions.length}`;
    document.getElementById("round-progress-fill").style.width = `${Math.round((qIndex / roundQuestions.length) * 100)}%`;
    document.getElementById("question-kicker").textContent = "Posa tu l'hora! 🕹️";
    document.getElementById("question-prompt").textContent = `Mou les busques fins a posar: ${formatTimeText(target.h, target.m)}`;

    const stage = document.getElementById("interactive-stage");
    stage.classList.remove("hidden");
    stage.innerHTML = `
      <div id="live-clock-svg"></div>
      <div class="clock-controls">
        <button type="button" class="clock-ctrl-btn hour-btn" id="c-h-minus">−1 hora</button>
        <button type="button" class="clock-ctrl-btn hour-btn" id="c-h-plus">+1 hora</button>
        <button type="button" class="clock-ctrl-btn min-btn" id="c-m-minus">−15 min</button>
        <button type="button" class="clock-ctrl-btn min-btn" id="c-m-plus">+15 min</button>
      </div>
      <div style="margin-top:16px"><button type="button" class="submit-btn" id="btn-check-clock">Comprovar hora ✓</button></div>
    `;
    const drawClock = () => { document.getElementById("live-clock-svg").innerHTML = buildClockSVG(curH, curM); };
    drawClock();
    document.getElementById("c-h-plus").addEventListener("click", () => { if (!answeredCurrent) { curH = (curH % 12) + 1; sfxPop(1); drawClock(); } });
    document.getElementById("c-h-minus").addEventListener("click", () => { if (!answeredCurrent) { curH = curH === 1 ? 12 : curH - 1; sfxPop(0); drawClock(); } });
    document.getElementById("c-m-plus").addEventListener("click", () => { if (!answeredCurrent) { curM = (curM + 15) % 60; sfxPop(3); drawClock(); } });
    document.getElementById("c-m-minus").addEventListener("click", () => { if (!answeredCurrent) { curM = (curM + 45) % 60; sfxPop(2); drawClock(); } });
    document.getElementById("btn-check-clock").addEventListener("click", () => {
      if (answeredCurrent) return;
      answeredCurrent = true;
      const ok = curH === target.h && curM === target.m;
      const rewardable = isAdventureRewardEnabled();
      const fb = document.getElementById("feedback-box");
      fb.classList.remove("hidden", "ok", "ko");
      if (ok) {
        roundCorrect++; const earned = rewardable ? (state.streak >= 3 ? 2 : 1) : 0; roundStars += earned; recordHit(earned); sfxCorrect();
        fb.classList.add("ok");
        document.getElementById("feedback-emoji").innerHTML = window.JULIA_MEGA.renderJuliaAvatarSVG(state, "julia-svg-avatar julia-svg-sm");
        document.getElementById("feedback-title").textContent = rewardable ? `${pick(CHEERS)} (+${earned} ⭐)` : `${pick(CHEERS)} (Entrenament 🏋️)`;
        document.getElementById("feedback-detail").textContent = `Exacte! Has posat ${formatTimeText(target.h, target.m)}!`;
      } else {
        if (rewardable) { state.streak = 0; saveState(); updateHeaderUI(); }
        sfxWrong();
        fb.classList.add("ko");
        document.getElementById("feedback-emoji").textContent = "💡";
        document.getElementById("feedback-title").textContent = pick(ENCOURAGE);
        document.getElementById("feedback-detail").textContent = `Havies posat ${formatTimeText(curH, curM)} i buscàvem ${formatTimeText(target.h, target.m)}.`;
      }
      const nextBtn = document.getElementById("btn-next");
      nextBtn.textContent = qIndex + 1 >= roundQuestions.length ? "Veure resultat 🏆" : "Següent →";
      nextBtn.focus();
    });
  }

  function startBlitzGame() {
    resetPlayStage();
    blitzSeconds = 60; roundCorrect = 0; roundStars = 0;
    document.getElementById("blitz-bar").classList.remove("hidden");
    document.getElementById("blitz-timer").textContent = "60s";
    document.getElementById("blitz-score").textContent = "0";
    document.getElementById("blitz-best").textContent = String(state.blitzBest || 0);
    document.getElementById("round-counter").textContent = "Mode Ràpid ⚡";

    const nextBlitzQ = () => {
      const op = pick(["+", "+", "-", "×"]);
      let a, b, ans;
      if (op === "+") { a = randInt(2, 18); b = randInt(2, 15); ans = a + b; }
      else if (op === "-") { a = randInt(10, 28); b = randInt(2, a - 1); ans = a - b; }
      else { a = pick([2, 3, 4, 5, 10]); b = randInt(1, 10); ans = a * b; }
      const set = new Set([ans]);
      while (set.size < 4) { const cand = ans + pick([-3, -2, -1, 1, 2, 3, 5]); if (cand >= 0) set.add(cand); }
      document.getElementById("question-kicker").textContent = "Contrarellotge 60s ⚡";
      document.getElementById("question-visual").innerHTML = `<div class="math-equation">${a} ${op} ${b} = ?</div>`;
      document.getElementById("question-prompt").textContent = "Ràpid! Tria el resultat:";
      const optGrid = document.getElementById("options-grid");
      optGrid.classList.remove("hidden"); optGrid.innerHTML = "";
      shuffle([...set]).forEach((val) => {
        const btn = document.createElement("button");
        btn.type = "button"; btn.className = "option-btn"; btn.textContent = String(val);
        btn.addEventListener("click", () => {
          if (val === ans) {
            roundCorrect++; recordHit(0); sfxCorrect();
            document.getElementById("blitz-score").textContent = String(roundCorrect);
            if (roundCorrect > (state.blitzBest || 0)) {
              state.blitzBest = roundCorrect; saveState();
              document.getElementById("blitz-best").textContent = String(state.blitzBest);
            }
          } else sfxWrong();
          nextBlitzQ();
        });
        optGrid.appendChild(btn);
      });
    };
    nextBlitzQ();
    blitzInterval = setInterval(() => {
      blitzSeconds--;
      document.getElementById("blitz-timer").textContent = `${blitzSeconds}s`;
      document.getElementById("round-progress-fill").style.width = `${Math.round(((60 - blitzSeconds) / 60) * 100)}%`;
      if (blitzSeconds <= 0) {
        stopBlitzTimer();
        roundQuestions = Array(Math.max(roundCorrect, 1)).fill(null);
        showSummary(`Has encertat ${roundCorrect} càlculs en 60 segons! Rècord: ${state.blitzBest} 🏆`, `${roundCorrect} encerts`);
      }
    }, 1000);
  }

  // ---------------- RENDERITZADOR DE PREGUNTA ----------------
  function renderQuestion() {
    resetPlayStage();
    answeredCurrent = false;
    const q = roundQuestions[qIndex];
    const total = roundQuestions.length;

    document.getElementById("round-counter").textContent = `Pregunta ${qIndex + 1} de ${total}`;
    document.getElementById("round-progress-fill").style.width = `${Math.round((qIndex / total) * 100)}%`;
    const pb = document.getElementById("round-progressbar");
    pb.setAttribute("aria-valuemax", String(total));
    pb.setAttribute("aria-valuenow", String(qIndex + 1));

    document.getElementById("question-kicker").textContent = q.kicker;
    document.getElementById("question-visual").innerHTML = q.visualHtml || "";
    document.getElementById("question-prompt").textContent = q.prompt;

    if (q.speakText) {
      document.getElementById("audio-row").classList.remove("hidden");
      document.getElementById("speak-label").textContent = q.speakLabel || "Escolta";
      document.getElementById("btn-speak").onclick = () => speakText(q.speakText, q.speakLang || "en-GB", 0.85);
      const slowBtn = document.getElementById("btn-speak-slow");
      if (slowBtn) {
        slowBtn.classList.toggle("hidden", !q.allowSlowSpeech);
        slowBtn.onclick = () => speakText(q.speakText, q.speakLang || "ca-ES", 0.52);
      }
      if (q.allowSlowSpeech) setTimeout(() => speakText(q.speakText, q.speakLang || "ca-ES", 0.8), 180);
    }
    if (q.hint) {
      document.getElementById("btn-hint").classList.remove("hidden");
      document.getElementById("hint-text").textContent = q.hint;
    }

    if (q.inputMode === "vertical") { renderVerticalMathBoard(q); return; }
    if (q.inputMode === "mult_visual") { renderMultiplicationVisual(q); return; }
    if (q.inputMode === "sort") {
      window.JULIA_SORT.renderSortBoard(q, {
        sfxPop,
        sfxWrong,
        onComplete: (ok) => handleAnswer(ok ? "__SORT_OK__" : "__SORT_KO__")
      });
      return;
    }

    const optGrid = document.getElementById("options-grid");
    const inputForm = document.getElementById("input-form");
    const numpad = document.getElementById("numpad");
    const ansInput = document.getElementById("answer-input");

    if (q.inputMode === "number" || q.inputMode === "text") {
      inputForm.classList.remove("hidden");
      ansInput.value = ""; ansInput.disabled = false;
      if (q.inputMode === "number") {
        ansInput.inputMode = "numeric"; ansInput.placeholder = "?"; ansInput.classList.remove("text-wide");
        numpad.classList.remove("hidden");
      } else {
        ansInput.inputMode = "text"; ansInput.placeholder = "Escriu ací..."; ansInput.classList.add("text-wide");
      }
      setTimeout(() => ansInput.focus(), 50);
    } else {
      optGrid.classList.remove("hidden");
      q.opts.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.type = "button"; btn.className = "option-btn"; btn.dataset.val = opt; btn.textContent = opt;
        btn.setAttribute("aria-label", `Opció ${idx + 1}: ${opt}`);
        btn.addEventListener("click", () => handleAnswer(opt, btn));
        optGrid.appendChild(btn);
      });
    }
  }

  function handleAnswer(given, clickedBtn = null) {
    if (answeredCurrent) return;
    const clean = String(given).trim();
    if (!clean) return;
    answeredCurrent = true;

    const q = roundQuestions[qIndex];
    const isCorrect = q.inputMode === "text"
      ? normalizeText(clean) === normalizeText(q.ans)
      : clean.toLowerCase() === String(q.ans).trim().toLowerCase();

    document.querySelectorAll(".option-btn").forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.val === q.ans) btn.classList.add("is-correct");
      else if (btn === clickedBtn && !isCorrect) btn.classList.add("is-wrong");
    });
    document.getElementById("answer-input").disabled = true;

    const fb = document.getElementById("feedback-box");
    fb.classList.remove("hidden", "ok", "ko");
    window.JULIA_MEGA.onBossHit(isCorrect);

    const rewardable = isAdventureRewardEnabled();
    if (isCorrect) {
      roundCorrect++;
      const earned = rewardable ? (state.streak >= 3 ? 2 : 1) : 0;
      roundStars += earned;
      recordHit(earned);
      sfxCorrect();
      if (q.speakText) speakText(q.speakText, q.speakLang || "en-GB");
      fb.classList.add("ok");
      document.getElementById("feedback-emoji").innerHTML = window.JULIA_MEGA.renderJuliaAvatarSVG(state, "julia-svg-avatar julia-svg-sm");
      document.getElementById("feedback-title").textContent = rewardable ? `${pick(CHEERS)} (+${earned} ⭐)` : `${pick(CHEERS)} (Entrenament 🏋️)`;
      document.getElementById("feedback-detail").textContent = q.exp || "";
    } else {
      if (rewardable) { state.streak = 0; saveState(); updateHeaderUI(); }
      sfxWrong();
      fb.classList.add("ko");
      document.getElementById("feedback-emoji").textContent = "💡";
      document.getElementById("feedback-title").textContent = pick(ENCOURAGE);
      document.getElementById("feedback-detail").textContent = q.inputMode === "sort"
        ? (q.exp || "Mira com anava cada grup!")
        : (q.exp ? `Resposta: ${q.ans} · ${q.exp}` : `La resposta correcta era: ${q.ans}`);
    }

    const nextBtn = document.getElementById("btn-next");
    nextBtn.textContent = qIndex + 1 >= roundQuestions.length ? "Veure resultat 🏆" : "Següent →";
    nextBtn.focus();
  }

  function nextStep() {
    if (qIndex + 1 < roundQuestions.length) {
      qIndex++;
      if (currentMode.id === "word_scramble") renderScrambleStep();
      else if (currentMode.id === "setclock") renderSetClockStep();
      else renderQuestion();
    } else {
      showSummary();
    }
  }

  function showSummary(customSubtitle = null, customScore = null) {
    document.getElementById("round-progress-fill").style.width = "100%";
    const total = roundQuestions.length;
    const ratio = total > 0 ? roundCorrect / total : 1;

    // RECOMPENSES NOMÉS EN MODE AVENTURA (Pràctica Lliure = Mode Entrenament sense estreles ni sobres!)
    const rewardable = isAdventureRewardEnabled();
    let advUnlockMsg = "";
    let packsEarned = 0;
    let legendPacksEarned = 0;
    let spinsEarned = 0;
    if (rewardable && ratio >= 0.5) packsEarned += 1; // +1 Sobre Normal per cada ronda d'Aventura superada!

    if (activeAdventureLevel) {
      const passed = ratio >= 0.5;
      if (passed) {
        const levelStars = ratio >= 0.9 ? 3 : ratio >= 0.7 ? 2 : 1;
        const prev = state.adventureStars[activeAdventureLevel.id] || 0;
        const firstClear = prev === 0;
        if (levelStars > prev) state.adventureStars[activeAdventureLevel.id] = levelStars;
        if (firstClear && activeAdventureLevel.castle) {
          const isFinal = activeAdventureLevel.id === 60;
          const bonus = isFinal ? 25 : 5;
          legendPacksEarned += isFinal ? 2 : 1;
          spinsEarned += isFinal ? 2 : 1;
          state.stars += bonus;
          roundStars += bonus;
          const giftMsg = window.JULIA_MEGA.unlockRandomWardrobeGift(state);
          advUnlockMsg = `🏰 Jefe vençut! +${bonus} ⭐, ${giftMsg} +${legendPacksEarned} Sobre Llegenda 👑 i +${spinsEarned} Tirada Ruleta 🎰!`;
        } else if (firstClear) {
          advUnlockMsg = `🗺️ Nivell superat (${"⭐".repeat(levelStars)})! S'ha obert la següent casella del caminet!`;
        } else {
          advUnlockMsg = `🗺️ Nivell completat amb ${"⭐".repeat(levelStars)}!`;
        }
      } else {
        advUnlockMsg = "Has d'encertar almenys la meitat per a avançar pel caminet. Torna-ho a provar!";
      }
    }

    if (rewardable && (packsEarned > 0 || legendPacksEarned > 0 || spinsEarned > 0)) {
      state.packs = (state.packs || 0) + packsEarned;
      state.legendPacks = (state.legendPacks || 0) + legendPacksEarned;
      state.spins = (state.spins || 0) + spinsEarned;
      saveState();
      updateHeaderUI();
    } else if (activeAdventureLevel) {
      saveState();
      updateHeaderUI();
    }

    const playerName = "Júlia";

    document.getElementById("sum-correct").textContent = customScore || `${roundCorrect}/${total}`;
    document.getElementById("sum-stars").textContent = rewardable ? `+${roundStars} ⭐` : "🏋️ Entrenament";

    const trainingHint = "Bona pràctica! Recorda que les ⭐, 👗 Complements, ⚽ Cromos i 🎰 Premis es guanyen al Mapa d'Aventura!";
    if (ratio >= 0.85) {
      document.getElementById("summary-trophy").textContent = activeAdventureLevel?.castle ? "👑" : "🏆";
      document.getElementById("summary-title").textContent = `Increïble, ${playerName}!`;
      document.getElementById("summary-subtitle").textContent = rewardable ? (advUnlockMsg || customSubtitle || "Has fet una ronda espectacular!") : (customSubtitle ? `${customSubtitle} · ${trainingHint}` : trainingHint);
      sfxFanfare(); launchConfetti(rewardable ? 100 : 45);
    } else if (ratio >= 0.5) {
      document.getElementById("summary-trophy").textContent = "🌟";
      document.getElementById("summary-title").textContent = `Molt bona feina, ${playerName}!`;
      document.getElementById("summary-subtitle").textContent = rewardable ? (advUnlockMsg || customSubtitle || "Cada dia ho fas millor!") : trainingHint;
      sfxFanfare(); launchConfetti(rewardable ? 50 : 25);
    } else {
      document.getElementById("summary-trophy").textContent = "💖";
      document.getElementById("summary-title").textContent = "Bona pràctica!";
      document.getElementById("summary-subtitle").textContent = rewardable ? (advUnlockMsg || customSubtitle || "Equivocar-se ajuda el cervell a créixer. Ho provem altra vegada?") : trainingHint;
    }

    const packBanner = document.getElementById("summary-pack-banner");
    if (rewardable && (packsEarned > 0 || legendPacksEarned > 0)) {
      packBanner.classList.remove("hidden");
      const parts = [];
      if (packsEarned > 0) parts.push(`${packsEarned} Sobre Normal ⚽`);
      if (legendPacksEarned > 0) parts.push(`${legendPacksEarned} Sobre Llegenda 👑`);
      if (spinsEarned > 0) parts.push(`${spinsEarned} Tirada Ruleta 🎰`);
      document.getElementById("summary-pack-text").textContent = `Has guanyat: ${parts.join(" + ")}!`;
    } else {
      packBanner.classList.add("hidden");
    }

    document.getElementById("btn-summary-home").textContent = "🗺️ Mapa d'Aventura";

    document.getElementById("btn-summary-modes").textContent = activeAdventureLevel ? "🗺️ Tornar al Mapa d'Aventura" : "🎮 Triar altre joc";

    const banner = document.getElementById("summary-new-badge");
    if (newlyUnlockedInRound.length > 0) {
      banner.classList.remove("hidden");
      document.getElementById("summary-new-badge-text").textContent =
        `Nova medalla: ${newlyUnlockedInRound.map((b) => `${b.icon} ${b.name}`).join(" · ")}`;
    } else {
      banner.classList.add("hidden");
    }
    showView("summary");
  }

  // ---------------- DIÀLEGS ----------------
  function openBadgesDialog() {
    const list = document.getElementById("badges-list");
    list.innerHTML = "";
    window.JULIA_DATA.badges.forEach((b) => {
      const unlocked = state.unlockedBadges.includes(b.id);
      const card = document.createElement("div");
      card.className = "badge-card" + (unlocked ? " unlocked" : "");
      card.innerHTML = `<div class="badge-card-icon">${b.icon}</div><div class="badge-card-name">${b.name}</div><div class="badge-card-req">${b.req}</div>`;
      list.appendChild(card);
    });
    document.getElementById("dialog-badges").showModal();
  }

  function openParentDialog() {
    const doneLevels = Object.keys(state.adventureStars).length;
    const totalLevels = window.JULIA_DATA.adventureKingdoms.flatMap((k) => k.levels).length;
    const totalCards = window.JULIA_MEGA_DATA.footballCards.length;
    const validIds = new Set(window.JULIA_MEGA_DATA.footballCards.map((c) => c.id));
    const cardsCount = Object.keys(state.cards || {}).filter((id) => validIds.has(id)).length;
    const { owned: wOwned, total: wTotal } = window.JULIA_MEGA.countWardrobeUnlocked(state);
    const list = document.getElementById("parent-stats-list");
    list.innerHTML = `
      <div class="parent-stat-row"><span>🗺️ Nivells d'Aventura superats</span><span>${doneLevels} / ${totalLevels}</span></div>
      <div class="parent-stat-row"><span>👗 Vestits i Complements</span><span>${wOwned} / ${wTotal}</span></div>
      <div class="parent-stat-row"><span>⚽ Cromos de Futbol</span><span>${cardsCount} / ${totalCards} (Sobres: ${state.packs || 0})</span></div>
      <div class="parent-stat-row"><span>⭐ Estreles totals</span><span>${state.stars}</span></div>
      <div class="parent-stat-row"><span>🔥 Millor ratxa seguida</span><span>${state.bestStreak}</span></div>
      <div class="parent-stat-row"><span>⚡ Rècord Contrarellotge 60s</span><span>${state.blitzBest || 0} encerts</span></div>
      <div class="parent-stat-row"><span>🎁 Missions del dia</span><span>${state.dailyMissionsDone || 0}</span></div>
    `;
    Object.values(window.JULIA_DATA.subjects).forEach((s) => {
      const row = document.createElement("div");
      row.className = "parent-stat-row";
      row.innerHTML = `<span>${s.icon} ${s.name}</span><span>${state.perSubject[s.id] || 0} encerts</span>`;
      list.appendChild(row);
    });
    document.getElementById("dialog-parent").showModal();
  }

  // ---------------- EVENTS ----------------
  document.getElementById("tab-adventure").addEventListener("click", () => { activeAdventureLevel = null; showView("adventure"); });
  document.getElementById("tab-home").addEventListener("click", () => { activeAdventureLevel = null; showView("home"); });
  document.getElementById("tab-album").addEventListener("click", () => { activeAdventureLevel = null; showView("album"); });
  document.getElementById("tab-shop").addEventListener("click", () => { activeAdventureLevel = null; showView("shop"); });
  document.getElementById("btn-home-logo").addEventListener("click", () => { activeAdventureLevel = null; showView("adventure"); });
  document.getElementById("btn-modes-back").addEventListener("click", () => showView("home"));
  document.getElementById("btn-play-back").addEventListener("click", () => {
    if (activeAdventureLevel || (currentMode && currentMode.id === "super_mix")) showView("adventure");
    else openSubject(currentSubject.id);
  });
  document.getElementById("btn-summary-home").addEventListener("click", () => { activeAdventureLevel = null; showView("adventure"); });
  document.getElementById("btn-summary-modes").addEventListener("click", () => {
    if (activeAdventureLevel || (currentMode && currentMode.id === "super_mix")) showView("adventure");
    else openSubject(currentSubject.id);
  });
  document.getElementById("btn-play-again").addEventListener("click", () => {
    if (activeAdventureLevel) launchAdventureLevel(activeAdventureLevel);
    else if (currentMode && currentMode.id === "super_mix") startSuperMixRound();
    else startRound(currentMode);
  });
  document.getElementById("btn-jump-current").addEventListener("click", () => {
    const id = getHighestUnlockedLevel();
    const lv = window.JULIA_DATA.adventureKingdoms.flatMap((k) => k.levels).find((x) => x.id === id);
    if (lv) launchAdventureLevel(lv);
  });
  document.getElementById("btn-super-mix").addEventListener("click", startSuperMixRound);
  document.getElementById("btn-next").addEventListener("click", nextStep);

  document.getElementById("btn-hint").addEventListener("click", () => {
    document.getElementById("hint-text").classList.remove("hidden");
    document.getElementById("btn-hint").classList.add("hidden");
  });

  document.querySelectorAll(".subject-card").forEach((card) => {
    card.addEventListener("click", () => openSubject(card.dataset.subject));
  });

  document.querySelectorAll(".diff-pill[data-level]").forEach((pill) => {
    pill.addEventListener("click", () => { state.level = pill.dataset.level; saveState(); updateHeaderUI(); });
  });
  document.querySelectorAll(".math-size-pill[data-mathsize]").forEach((pill) => {
    pill.addEventListener("click", () => { state.mathSize = pill.dataset.mathsize; saveState(); updateHeaderUI(); renderMathSizePicker(); });
  });

  document.getElementById("btn-sound").addEventListener("click", () => {
    state.sound = !state.sound; saveState(); updateHeaderUI();
    if (state.sound) sfxCorrect();
  });

  const openWardrobe = () => { activeAdventureLevel = null; showView("shop"); };
  document.getElementById("btn-mascots").addEventListener("click", openWardrobe);
  document.getElementById("hero-mascot-btn").addEventListener("click", openWardrobe);
  document.getElementById("adv-mascot-btn").addEventListener("click", openWardrobe);
  document.getElementById("btn-badges").addEventListener("click", openBadgesDialog);
  document.getElementById("btn-parent").addEventListener("click", openParentDialog);

  document.querySelectorAll("[data-close-dialog]").forEach((btn) => {
    btn.addEventListener("click", () => btn.closest("dialog").close());
  });
  document.querySelectorAll("dialog.app-dialog").forEach((dlg) => {
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  });

  document.getElementById("btn-reset-progress").addEventListener("click", () => {
    if (confirm("Segur que vols reiniciar tot el mapa, estreles, vestits, cromos i medalles de Júlia?")) {
      state = window.JULIA_MEGA.resetActiveState(defaultState);
      updateHeaderUI(); renderAdventureMap();
      document.getElementById("dialog-parent").close();
    }
  });

  document.getElementById("input-form").addEventListener("submit", (e) => {
    e.preventDefault();
    handleAnswer(document.getElementById("answer-input").value);
  });

  // Numpad (funciona tant per a entrada normal com per a la Pissarra Vertical!)
  document.getElementById("numpad").addEventListener("click", (e) => {
    const key = e.target.closest(".num-key");
    if (!key || answeredCurrent) return;
    const val = key.dataset.num;
    if (activeVMath) {
      if (val === "del") activeVMath.deleteDigit();
      else if (val === "ok") activeVMath.submit();
      else activeVMath.inputDigit(val);
      return;
    }
    const inp = document.getElementById("answer-input");
    if (val === "del") inp.value = inp.value.slice(0, -1);
    else if (val === "ok") handleAnswer(inp.value);
    else if (inp.value.length < 5) inp.value += val;
    inp.focus();
  });

  // Teclat físic (inclou escriptura directa a la Pissarra Vertical!)
  document.addEventListener("keydown", (e) => {
    if (!views.play.classList.contains("active")) return;
    if (answeredCurrent && e.key === "Enter") { e.preventDefault(); nextStep(); return; }
    if (activeVMath && !answeredCurrent) {
      if (/^[0-9]$/.test(e.key)) { e.preventDefault(); activeVMath.inputDigit(e.key); return; }
      if (e.key === "Backspace") { e.preventDefault(); activeVMath.deleteDigit(); return; }
      if (e.key === "Enter") { e.preventDefault(); activeVMath.submit(); return; }
    }
    if (!answeredCurrent && !activeVMath && ["1", "2", "3", "4"].includes(e.key)) {
      const optBtns = [...document.querySelectorAll("#options-grid .option-btn")];
      const idx = Number(e.key) - 1;
      if (optBtns.length > idx && !optBtns[idx].disabled) optBtns[idx].click();
    }
  });

  window.JULIA_MEGA.bindEvents({
    getState: () => state,
    getDefaultState: () => defaultState,
    saveAndRefresh: () => { saveState(); updateHeaderUI(); },
    checkBadges,
    showView,
    sfxCorrect,
    sfxWrong,
    sfxFanfare,
    sfxPop,
    launchConfetti,
    onStateRestored: (newState) => {
      state = newState;
      activeAdventureLevel = null;
      updateHeaderUI();
      showView("adventure");
      sfxCorrect();
    }
  });

  updateHeaderUI();
  renderAdventureMap();
})();
