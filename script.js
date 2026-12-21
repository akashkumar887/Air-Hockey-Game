const CV = document.getElementById("c");
const G = CV.getContext("2d");
<<<<<<< HEAD
const W = 760;
const H = 520;

function resizeCanvas() {
	const dpr = Math.min(window.devicePixelRatio || 1, 2);
	CV.width = W * dpr;
	CV.height = H * dpr;
	G.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// ── DOM refs ──
const arenaEl = document.getElementById("arena");
const readyEl = document.getElementById("ready-screen");
const pauseEl = document.getElementById("pause-screen");
=======
CV.width = 760;
CV.height = 520;
const W = 760,
	H = 520;

// ── DOM refs ──
const readyEl = document.getElementById("ready-screen");
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
const gameoverEl = document.getElementById("gameover-screen");
const goWho = document.getElementById("go-who");
const goFinal = document.getElementById("go-final");
const goWinsEl = document.getElementById("go-wins");
<<<<<<< HEAD
const goFace = document.getElementById("go-face");
const p1NameEl = document.getElementById("p1-name");
const p2NameEl = document.getElementById("p2-name");
const diffGroupEl = document.getElementById("diff-group");
const controlsHintEl = document.getElementById("ready-controls-hint");
const muteBtn = document.getElementById("mute-btn");
const pauseBtn = document.getElementById("pause-btn");
=======
document.getElementById("btn-again").onclick = startGame;
>>>>>>> ff74f1158e4814973876e11125a5091754497d91

const DOM = {
	scoreP: document.getElementById("score-p"),
	scoreCPU: document.getElementById("score-cpu"),
	pStreak: document.getElementById("stat-p-streak"),
	pSpeed: document.getElementById("stat-p-speed"),
	pPower: document.getElementById("stat-p-power"),
	cpuStreak: document.getElementById("stat-cpu-streak"),
	cpuSpeed: document.getElementById("stat-cpu-speed"),
	cpuPower: document.getElementById("stat-cpu-power")
};

// ── Audio Engine ──
let audioCtx = null;
let muted = true;
function getAudio() {
<<<<<<< HEAD
	if (!audioCtx) {
		audioCtx = new (window.AudioContext || window.webkitAudioContext)();
	}
=======
	if (!audioCtx)
		audioCtx = new (window.AudioContext || window.webkitAudioContext)();
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	if (audioCtx.state === "suspended") audioCtx.resume();
	return audioCtx;
}
function mkNoise(ctx, dur) {
<<<<<<< HEAD
	const b = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
=======
	const b = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	const d = b.getChannelData(0);
	for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
	const s = ctx.createBufferSource();
	s.buffer = b;
	return s;
}
function playSound(type, speed = 1) {
	if (muted) return;
	const ctx = getAudio();
	const t = ctx.currentTime;
	const out = ctx.destination;
<<<<<<< HEAD

=======
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	if (type === "hit") {
		const n = mkNoise(ctx, 0.07);
		const bp = ctx.createBiquadFilter();
		bp.type = "bandpass";
<<<<<<< HEAD
		bp.frequency.value = 900 + speed * 160 + Math.random() * 350;
		bp.Q.value = 2 + Math.random() * 2.5;
		const g = ctx.createGain();
		g.gain.setValueAtTime(0.38 + Math.min(speed / 20, 0.35), t);
		g.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
=======
		bp.frequency.value = 900 + speed * 180 + Math.random() * 400;
		bp.Q.value = 2 + Math.random() * 3;
		const g = ctx.createGain();
		g.gain.setValueAtTime(0.5 + Math.min(speed / 18, 0.35), t);
		g.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		n.connect(bp);
		bp.connect(g);
		g.connect(out);
		n.start(t);
		n.stop(t + 0.07);
<<<<<<< HEAD
	} else if (type === "wall") {
=======
	}
	if (type === "wall") {
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		const n = mkNoise(ctx, 0.04);
		const hp = ctx.createBiquadFilter();
		hp.type = "highpass";
		hp.frequency.value = 1400 + Math.random() * 600;
		const g = ctx.createGain();
<<<<<<< HEAD
		g.gain.setValueAtTime(0.22, t);
		g.gain.exponentialRampToValueAtTime(0.001, t + 0.032);
=======
		g.gain.setValueAtTime(0.28, t);
		g.gain.exponentialRampToValueAtTime(0.001, t + 0.03);
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		n.connect(hp);
		hp.connect(g);
		g.connect(out);
		n.start(t);
		n.stop(t + 0.04);
<<<<<<< HEAD
	} else if (type === "goal") {
		const sub = ctx.createOscillator();
		const sg = ctx.createGain();
		sub.type = "sine";
		sub.frequency.setValueAtTime(60, t);
		sub.frequency.exponentialRampToValueAtTime(28, t + 0.25);
		sg.gain.setValueAtTime(0.55, t);
=======
	}
	if (type === "goal") {
		const sub = ctx.createOscillator(),
			sg = ctx.createGain();
		sub.type = "sine";
		sub.frequency.setValueAtTime(60, t);
		sub.frequency.exponentialRampToValueAtTime(28, t + 0.25);
		sg.gain.setValueAtTime(0.6, t);
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		sg.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
		sub.connect(sg);
		sg.connect(out);
		sub.start(t);
		sub.stop(t + 0.3);
		[
			[0, "sawtooth", 233],
			[0.01, "sawtooth", 220],
			[0.02, "sawtooth", 246]
		].forEach(([dt, wv, f]) => {
<<<<<<< HEAD
			const o = ctx.createOscillator();
			const g = ctx.createGain();
			o.type = wv;
			o.frequency.value = f;
			g.gain.setValueAtTime(0.12, t + dt);
			g.gain.setValueAtTime(0.12, t + 0.45);
			g.gain.exponentialRampToValueAtTime(0.001, t + 0.65);
			o.connect(g);
			g.connect(out);
			o.start(t + dt);
			o.stop(t + 0.66);
		});
	} else if (type === "victory") {
=======
			const o = ctx.createOscillator(),
				g = ctx.createGain();
			o.type = wv;
			o.frequency.value = f;
			g.gain.setValueAtTime(0.15, t + dt);
			g.gain.setValueAtTime(0.15, t + 0.5);
			g.gain.exponentialRampToValueAtTime(0.001, t + 0.7);
			o.connect(g);
			g.connect(out);
			o.start(t + dt);
			o.stop(t + 0.71);
		});
	}
	if (type === "victory") {
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		[
			[0, 392, 0.12],
			[0.13, 392, 0.12],
			[0.26, 392, 0.12],
			[0.39, 523, 0.45],
			[0.58, 494, 0.18],
			[0.77, 440, 0.18],
			[0.96, 523, 0.6]
		].forEach(([dt, f, dur]) => {
			[-4, 0, 4].forEach((cents) => {
<<<<<<< HEAD
				const o = ctx.createOscillator();
				const g = ctx.createGain();
=======
				const o = ctx.createOscillator(),
					g = ctx.createGain();
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
				o.type = "sawtooth";
				o.frequency.value = f * Math.pow(2, cents / 1200);
				const lp = ctx.createBiquadFilter();
				lp.type = "lowpass";
				lp.frequency.value = 1800;
				g.gain.setValueAtTime(0, t + dt);
				g.gain.linearRampToValueAtTime(0.08, t + dt + 0.02);
				g.gain.setValueAtTime(0.08, t + dt + dur - 0.03);
				g.gain.exponentialRampToValueAtTime(0.001, t + dt + dur);
				o.connect(lp);
				lp.connect(g);
				g.connect(out);
				o.start(t + dt);
				o.stop(t + dt + dur + 0.01);
			});
		});
<<<<<<< HEAD
	} else if (type === "speedup") {
=======
	}
	if (type === "speedup") {
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		const n = mkNoise(ctx, 0.4);
		const bp = ctx.createBiquadFilter();
		bp.type = "bandpass";
		bp.Q.value = 5;
		bp.frequency.setValueAtTime(300, t);
		bp.frequency.exponentialRampToValueAtTime(3000, t + 0.38);
		const g = ctx.createGain();
<<<<<<< HEAD
		g.gain.setValueAtTime(0.22, t);
=======
		g.gain.setValueAtTime(0.25, t);
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		g.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
		n.connect(bp);
		bp.connect(g);
		g.connect(out);
		n.start(t);
		n.stop(t + 0.4);
<<<<<<< HEAD
	} else if (type === "slomo_in") {
		const o = ctx.createOscillator();
		const g = ctx.createGain();
=======
	}
	if (type === "slomo_in") {
		const o = ctx.createOscillator(),
			g = ctx.createGain();
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		o.type = "sine";
		o.frequency.setValueAtTime(100, t);
		o.frequency.exponentialRampToValueAtTime(36, t + 0.65);
		g.gain.setValueAtTime(0.2, t);
		g.gain.exponentialRampToValueAtTime(0.001, t + 0.7);
		o.connect(g);
		g.connect(out);
		o.start(t);
		o.stop(t + 0.7);
	}
}
<<<<<<< HEAD

function updateMuteLabel() {
	muteBtn.innerHTML = muted
		? '<i class="fa-solid fa-volume-xmark"></i><span>MUTED (M)</span>'
		: '<i class="fa-solid fa-volume-high"></i><span>SOUND ON (M)</span>';
}
function toggleMute() {
	muted = !muted;
	if (!muted) getAudio();
	updateMuteLabel();
}
muteBtn.onclick = toggleMute;
updateMuteLabel();
=======
// ── Mute label ──
const muteBtn = document.getElementById("mute-btn");
function updateMuteLabel() {
	muteBtn.innerHTML = muted ? "PRESS S FOR SOUND" : "PRESS S TO MUTE";
}
updateMuteLabel();
function toggleMute() {
	muted = !muted;
	if (!muted) getAudio().resume();
	updateMuteLabel();
}
>>>>>>> ff74f1158e4814973876e11125a5091754497d91

// ── Confetti ──
const confetti = [];
const CONF_COLORS = [
	"#00d4ff",
	"#ff2d55",
	"#ffc940",
	"#ffffff",
	"#a855f7",
	"#22c55e",
	"#fb923c"
];
function spawnConfetti() {
<<<<<<< HEAD
	for (let i = 0; i < 140; i++) {
=======
	for (let i = 0; i < 160; i++) {
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		confetti.push({
			x: Math.random() * W,
			y: -10 - Math.random() * 120,
			vx: (Math.random() - 0.5) * 5,
			vy: 2 + Math.random() * 4,
			rot: Math.random() * Math.PI * 2,
			rotV: (Math.random() - 0.5) * 0.22,
			w: 6 + Math.random() * 8,
			h: 3 + Math.random() * 4,
			col: CONF_COLORS[Math.floor(Math.random() * CONF_COLORS.length)],
			life: 1
		});
	}
}
<<<<<<< HEAD
function updateConfetti(fs) {
	for (let i = confetti.length - 1; i >= 0; i--) {
		const c = confetti[i];
		c.x += c.vx * fs;
		c.y += c.vy * fs;
		c.vy += 0.08 * fs;
		c.vx *= Math.pow(0.99, fs);
		c.rot += c.rotV * fs;
		if (c.y > H + 20) c.life -= 0.05 * fs;
=======
function updateConfetti() {
	for (let i = confetti.length - 1; i >= 0; i--) {
		const c = confetti[i];
		c.x += c.vx;
		c.y += c.vy;
		c.vy += 0.08;
		c.vx *= 0.99;
		c.rot += c.rotV;
		if (c.y > H + 20) c.life -= 0.05;
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		if (c.life <= 0) confetti.splice(i, 1);
	}
}
function drawConfetti() {
	confetti.forEach((c) => {
		G.save();
<<<<<<< HEAD
		G.globalAlpha = Math.max(0, c.life);
=======
		G.globalAlpha = c.life;
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		G.translate(c.x, c.y);
		G.rotate(c.rot);
		G.fillStyle = c.col;
		G.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
		G.restore();
	});
}

<<<<<<< HEAD
// ── Constants & Config ──
const TABLE_X = 30;
const TABLE_Y = 30;
const TABLE_W = W - 60;
const TABLE_H = H - 60;
const CX = W / 2;
const CY = H / 2;
const GOAL_W = 160;
const GOAL_DEPTH = 20;
const GOAL_Y1 = CY - GOAL_W / 2;
const GOAL_Y2 = CY + GOAL_W / 2;
const GOAL_POST_R = 5;
=======
// ── Slo-mo state ──
let sloMo = false;
let sloMoAlpha = 0;
let sloMoIntro = 0;
let confettiInterval = null;
let showSadFace = false; // counts down for big entrance flash
let sloMoLabelTimer = 0; // counts down before label fades
const TABLE_X = 30,
	TABLE_Y = 30,
	TABLE_W = W - 60,
	TABLE_H = H - 60;
const CX = W / 2,
	CY = H / 2;
const GOAL_W = 160,
	GOAL_DEPTH = 20;
const GOAL_Y1 = CY - GOAL_W / 2,
	GOAL_Y2 = CY + GOAL_W / 2;
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
const PUCK_R = 14;
const MALLET_R = 24;
const MAX_SCORE = 7;
const FRICTION = 0.995;
<<<<<<< HEAD
const WALL_BOUNCE = 0.84;
const KB_SPEED = 7.8;

const DIFFICULTIES = {
	easy: { speed: 3.4, react: 0.45, errorY: 36, mistakeChance: 0.028, mistakeDur: 50 },
	medium: { speed: 4.8, react: 0.65, errorY: 22, mistakeChance: 0.015, mistakeDur: 38 },
	hard: { speed: 6.5, react: 0.88, errorY: 10, mistakeChance: 0.005, mistakeDur: 24 }
};

let gameMode = "cpu"; // "cpu" | "2p"
let difficulty = "medium";

// ── State ──
let state = "title"; // "title" | "play" | "paused" | "goal" | "over"
let tick = 0;
let shakeX = 0;
let shakeY = 0;
let shakeAmt = 0;
let goalFlash = 0;
let goalWho = "";
let goalMsgScale = 0;
let goalTimeout = null;
let puckSpeedMult = 1.0;
let lastSpeedUpAt = 0;
let speedUpMsg = "";
let speedUpTimer = 0;
let sloMo = false;
let sloMoAlpha = 0;
let sloMoLabelTimer = 0;
let confettiInterval = null;
=======
const WALL_BOUNCE = 0.82;

// CPU difficulty tuning
const CPU_SPEED = 4.6;
const CPU_REACT = 0.62;
const CPU_ERROR_Y = 26;
const CPU_MISTAKE_CHANCE = 0.018;
const CPU_MISTAKE_DUR = 42;

// ── State ──
let state = "title";
let tick = 0;
let shakeX = 0,
	shakeY = 0,
	shakeAmt = 0;
let goalFlash = 0,
	goalWho = "";
let goalMsgScale = 0;
let puckSpeedMult = 1.0; // escalates every 2 goals
let lastSpeedUpAt = 0; // total goals when last speed-up happened
let speedUpMsg = "";
let speedUpTimer = 0;
>>>>>>> ff74f1158e4814973876e11125a5091754497d91

// ── Match stats ──
const stats = {
	p: { goals: 0, streak: 0, bestStreak: 0, topSpeed: 0, powerHits: 0 },
	cpu: { goals: 0, streak: 0, bestStreak: 0, topSpeed: 0, powerHits: 0 },
<<<<<<< HEAD
	rallyHits: 0
=======
	rallyHits: 0,
	totalHits: 0
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
};
function resetStats() {
	stats.p = { goals: 0, streak: 0, bestStreak: 0, topSpeed: 0, powerHits: 0 };
	stats.cpu = { goals: 0, streak: 0, bestStreak: 0, topSpeed: 0, powerHits: 0 };
	stats.rallyHits = 0;
<<<<<<< HEAD
}

const score = { p: 0, cpu: 0 };

// ── Entities ──
const puck = { x: CX, y: CY, vx: 0, vy: 0, r: PUCK_R };
const trail = [];

const player = {
	x: TABLE_X + 120,
	y: CY,
=======
	stats.totalHits = 0;
}

// ── Score ──
const score = { p: 0, cpu: 0 };

// ── Puck ──
const puck = { x: CX, y: CY, vx: 0, vy: 0, r: PUCK_R };
const trail = [];

// ── Mallets ──
const player = {
	x: TABLE_X + 130,
	y: CY,
	tx: TABLE_X + 130,
	ty: CY,
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	r: MALLET_R,
	pvx: 0,
	pvy: 0
};
<<<<<<< HEAD

const cpu = {
	x: W - TABLE_X - 120,
=======
const cpu = {
	x: W - TABLE_X - 130,
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	y: CY,
	r: MALLET_R,
	vx: 0,
	vy: 0,
	mistakeTimer: 0,
	errorY: 0,
	hitCool: 0
};

<<<<<<< HEAD
// ── Particles & Shockwave Rings ──
const particles = [];
const rings = [];

function spawnRing(x, y, col, maxR = 45) {
	rings.push({ x, y, r: 6, maxR, col, life: 1 });
}

function burst(x, y, col1, col2, n = 22) {
	for (let i = 0; i < n; i++) {
		const a = Math.random() * Math.PI * 2;
		const s = 2 + Math.random() * 7;
=======
// ── Particles ──
const particles = [];
function burst(x, y, col1, col2, n = 22) {
	for (let i = 0; i < n; i++) {
		const a = Math.random() * Math.PI * 2,
			s = 2 + Math.random() * 7;
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		particles.push({
			x,
			y,
			vx: Math.cos(a) * s,
			vy: Math.sin(a) * s,
			life: 1,
			col: Math.random() > 0.5 ? col1 : col2,
			size: 2 + Math.random() * 4,
			glow: Math.random() > 0.4,
			gravity: 0.08 + Math.random() * 0.12
		});
	}
}
<<<<<<< HEAD

=======
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
function sparkLine(x1, y1, x2, y2, col, n = 8) {
	for (let i = 0; i < n; i++) {
		const t = Math.random();
		const x = x1 + (x2 - x1) * t + (Math.random() - 0.5) * 10;
		const y = y1 + (y2 - y1) * t + (Math.random() - 0.5) * 10;
<<<<<<< HEAD
		const a = Math.random() * Math.PI * 2;
		const s = 1 + Math.random() * 3;
=======
		const a = Math.random() * Math.PI * 2,
			s = 1 + Math.random() * 3;
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		particles.push({
			x,
			y,
			vx: Math.cos(a) * s,
			vy: Math.sin(a) * s,
			life: 1,
			col,
			size: 1.5 + Math.random() * 2,
			glow: true,
			gravity: 0.1
		});
	}
}

// ── Input ──
<<<<<<< HEAD
let rawMouseX = TABLE_X + 120;
let rawMouseY = CY;
let pointerActive = false;
let p2TouchTarget = null;
const keys = new Set();

function clientToCanvas(clientX, clientY) {
	const r = CV.getBoundingClientRect();
	return {
		x: (clientX - r.left) * (W / r.width),
		y: (clientY - r.top) * (H / r.height)
	};
}

function handlePointer(clientX, clientY) {
	const { x, y } = clientToCanvas(clientX, clientY);
	pointerActive = true;
	rawMouseX = clamp(x, TABLE_X + MALLET_R + 2, CX - MALLET_R - 2);
	rawMouseY = clamp(y, TABLE_Y + MALLET_R + 2, TABLE_Y + TABLE_H - MALLET_R - 2);
}

document.addEventListener("mousemove", (e) => {
	if (state === "play" || state === "goal") {
		handlePointer(e.clientX, e.clientY);
	}
});

function handleTouches(e) {
	e.preventDefault();
	p2TouchTarget = null;
	for (let i = 0; i < e.touches.length; i++) {
		const { x, y } = clientToCanvas(e.touches[i].clientX, e.touches[i].clientY);
		if (gameMode === "2p" && x > CX) {
			p2TouchTarget = {
				x: clamp(x, CX + MALLET_R + 2, W - TABLE_X - MALLET_R - 2),
				y: clamp(y, TABLE_Y + MALLET_R + 2, TABLE_Y + TABLE_H - MALLET_R - 2)
			};
		} else {
			pointerActive = true;
			rawMouseX = clamp(x, TABLE_X + MALLET_R + 2, CX - MALLET_R - 2);
			rawMouseY = clamp(y, TABLE_Y + MALLET_R + 2, TABLE_Y + TABLE_H - MALLET_R - 2);
		}
	}
}

CV.addEventListener("touchstart", handleTouches, { passive: false });
CV.addEventListener("touchmove", handleTouches, { passive: false });
CV.addEventListener("touchend", (e) => {
	if (e.touches.length === 0) p2TouchTarget = null;
});

document.addEventListener("keydown", (e) => {
	keys.add(e.code);
	if (
		["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)
	) {
		e.preventDefault();
	}
	if (
		["KeyW", "KeyA", "KeyS", "KeyD"].includes(e.code)
	) {
		pointerActive = false;
	}
	if (e.code === "KeyM") {
		toggleMute();
	}
	if (e.code === "KeyP" || e.code === "Escape") {
		if (state === "play") pauseGame();
		else if (state === "paused") resumeGame();
	}
	if (e.code === "Space" || e.code === "Enter") {
		if (state === "title" || state === "over") startGame();
	}
});

document.addEventListener("keyup", (e) => {
	keys.delete(e.code);
});

// ── Menu Controls ──
document.querySelectorAll("#mode-select .seg-btn").forEach((btn) => {
	btn.onclick = () => {
		document
			.querySelectorAll("#mode-select .seg-btn")
			.forEach((b) => b.classList.remove("active"));
		btn.classList.add("active");
		gameMode = btn.dataset.mode;
		diffGroupEl.classList.toggle("hidden", gameMode === "2p");
		p1NameEl.textContent = gameMode === "2p" ? "P1" : "YOU";
		p2NameEl.textContent = gameMode === "2p" ? "P2" : "CPU";
		controlsHintEl.innerHTML =
			gameMode === "2p"
				? "P1: MOUSE / WASD &nbsp;·&nbsp; P2: ARROWS / RIGHT TOUCH &nbsp;·&nbsp; P TO PAUSE"
				: "MOUSE / TOUCH OR WASD TO MOVE &nbsp;·&nbsp; P TO PAUSE &nbsp;·&nbsp; M FOR SOUND";
	};
});

document.querySelectorAll("#diff-select .seg-btn").forEach((btn) => {
	btn.onclick = () => {
		document
			.querySelectorAll("#diff-select .seg-btn")
			.forEach((b) => b.classList.remove("active"));
		btn.classList.add("active");
		difficulty = btn.dataset.diff;
	};
});

document.getElementById("btn-start").onclick = startGame;
document.getElementById("btn-again").onclick = startGame;
document.getElementById("btn-resume").onclick = resumeGame;
document.getElementById("btn-restart").onclick = startGame;
document.getElementById("btn-menu").onclick = showMenu;
document.getElementById("btn-go-menu").onclick = showMenu;
pauseBtn.onclick = () => {
	if (state === "play") pauseGame();
	else if (state === "paused") resumeGame();
};

function clearPendingTimers() {
	if (goalTimeout) {
		clearTimeout(goalTimeout);
		goalTimeout = null;
	}
	if (confettiInterval) {
		clearInterval(confettiInterval);
		confettiInterval = null;
	}
}

function showMenu() {
	clearPendingTimers();
	state = "title";
	sloMo = false;
	sloMoAlpha = 0;
	sloMoLabelTimer = 0;
	confetti.length = 0;
	particles.length = 0;
	rings.length = 0;
	pauseEl.classList.remove("on");
	gameoverEl.classList.remove("on", "lose-state");
	readyEl.classList.add("on");
	updateCursorState();
}

function pauseGame() {
	if (state !== "play") return;
	state = "paused";
	pauseEl.classList.add("on");
	updateCursorState();
}

function resumeGame() {
	if (state !== "paused") return;
	state = "play";
	pauseEl.classList.remove("on");
	updateCursorState();
}

function updateCursorState() {
	arenaEl.classList.toggle("playing", state === "play" || state === "goal");
}

// ── Game Flow ──
function startGame() {
	clearPendingTimers();
=======
// Track raw pointer; clamp inside updatePlayer so mallet stays on table regardless
let rawMouseX = TABLE_X + 120,
	rawMouseY = H / 2;
let prevRawX = TABLE_X + 120,
	prevRawY = H / 2;
let mouseVX = 0,
	mouseVY = 0;

function pointerToCanvas(clientX, clientY) {
	const r = CV.getBoundingClientRect();
	const scaleX = W / r.width,
		scaleY = H / r.height;
	const nx = (clientX - r.left) * scaleX;
	const ny = (clientY - r.top) * scaleY;
	// clamp to player's half of the table
	rawMouseX = clamp(nx, TABLE_X + MALLET_R + 2, CX - 10);
	rawMouseY = clamp(
		ny,
		TABLE_Y + MALLET_R + 2,
		TABLE_Y + TABLE_H - MALLET_R - 2
	);
}

CV.addEventListener("mousemove", (e) => pointerToCanvas(e.clientX, e.clientY));
document.addEventListener("mousemove", (e) =>
	pointerToCanvas(e.clientX, e.clientY)
);

CV.addEventListener(
	"touchmove",
	(e) => {
		e.preventDefault();
		pointerToCanvas(e.touches[0].clientX, e.touches[0].clientY);
	},
	{ passive: false }
);

CV.addEventListener(
	"touchstart",
	(e) => {
		e.preventDefault();
		pointerToCanvas(e.touches[0].clientX, e.touches[0].clientY);
	},
	{ passive: false }
);

document.addEventListener("keydown", (e) => {
	if (e.code === "KeyS") toggleMute();
	if (e.code === "Space" && state === "over") startGame();
});

// ── Game flow ──
function startGame() {
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	score.p = 0;
	score.cpu = 0;
	resetStats();
	puckSpeedMult = 1.0;
	lastSpeedUpAt = 0;
	speedUpMsg = "";
	speedUpTimer = 0;
	sloMo = false;
	sloMoAlpha = 0;
<<<<<<< HEAD
	sloMoLabelTimer = 0;
	confetti.length = 0;
	particles.length = 0;
	rings.length = 0;
	goalFlash = 0;

	p1NameEl.textContent = gameMode === "2p" ? "P1" : "YOU";
	p2NameEl.textContent = gameMode === "2p" ? "P2" : "CPU";

	resetRound("p");
	state = "play";
	readyEl.classList.remove("on");
	pauseEl.classList.remove("on");
	gameoverEl.classList.remove("on", "lose-state");
	updateStatDOM();
	updateCursorState();
=======
	sloMoIntro = 0;
	sloMoLabelTimer = 0;
	confetti.length = 0;
	if (confettiInterval) {
		clearInterval(confettiInterval);
		confettiInterval = null;
	}
	showSadFace = false;
	resetRound("p");
	state = "play";
	if (readyEl) readyEl.classList.remove("on");
	gameoverEl.classList.remove("on", "lose-state");
	particles.length = 0;
	updateStatDOM();
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
}

function resetRound(server) {
	trail.length = 0;
	puck.x = CX;
	puck.y = CY;
	puck.vx = 0;
	puck.vy = 0;
<<<<<<< HEAD

=======
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	player.x = TABLE_X + 120;
	player.y = CY;
	player.pvx = 0;
	player.pvy = 0;
<<<<<<< HEAD
	rawMouseX = player.x;
	rawMouseY = player.y;

=======
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	cpu.x = W - TABLE_X - 120;
	cpu.y = CY;
	cpu.vx = 0;
	cpu.vy = 0;
	cpu.mistakeTimer = 0;
<<<<<<< HEAD
	cpu.hitCool = 0;

	stats.rallyHits = 0;

	const dir = server === "p" ? -1 : 1;
	puck.vx = dir * (3.6 + Math.random() * 1.4) * puckSpeedMult;
	puck.vy = (Math.random() - 0.5) * 3.4 * puckSpeedMult;
}

function popScoreEl(el) {
	el.classList.remove("pop");
	void el.offsetWidth;
	el.classList.add("pop");
	setTimeout(() => el.classList.remove("pop"), 180);
=======
	stats.rallyHits = 0;
	if (server === "p") {
		puck.vx = -(3.5 + Math.random() * 1.5) * puckSpeedMult;
		puck.vy = (Math.random() - 0.5) * 3.5 * puckSpeedMult;
	} else {
		puck.vx = (3.5 + Math.random() * 1.5) * puckSpeedMult;
		puck.vy = (Math.random() - 0.5) * 3.5 * puckSpeedMult;
	}
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
}

function goalScored(who) {
	if (state !== "play") return;
	state = "goal";
	goalWho = who;
<<<<<<< HEAD
	goalFlash = 150;
	goalMsgScale = 0;
	playSound("goal");

	const ws = stats[who];
	const ls = stats[who === "p" ? "cpu" : "p"];
=======
	goalFlash = 160;
	goalMsgScale = 0;

	const ws = stats[who],
		ls = stats[who === "p" ? "cpu" : "p"];
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	ws.goals++;
	ws.streak++;
	ws.bestStreak = Math.max(ws.bestStreak, ws.streak);
	ls.streak = 0;

	score[who]++;
<<<<<<< HEAD
	popScoreEl(who === "p" ? DOM.scoreP : DOM.scoreCPU);

=======
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	const totalGoals = score.p + score.cpu;
	if (totalGoals % 2 === 0 && totalGoals > lastSpeedUpAt) {
		lastSpeedUpAt = totalGoals;
		puckSpeedMult = Math.min(puckSpeedMult + 0.14, 2.0);
		const msgs = [
			"SPEEDING UP!",
			"FASTER!!",
			"KICK IT UP!",
			"NO MERCY!",
			"LIGHT SPEED!",
			"HOLD ON!!"
		];
		speedUpMsg = msgs[Math.min(Math.floor(totalGoals / 2 - 1), msgs.length - 1)];
		speedUpTimer = 130;
<<<<<<< HEAD
		playSound("speedup");
	}

	if (who === "p") {
		burst(W - TABLE_X, CY, "#00d4ff", "#ffffff", 45);
		spawnRing(W - TABLE_X, CY, "#00d4ff", 90);
	} else {
		burst(TABLE_X, CY, "#ff2d55", "#ffffff", 45);
		spawnRing(TABLE_X, CY, "#ff2d55", 90);
	}
	burst(puck.x, puck.y, "#ffc940", "#ffffff", 28);
	shake(9);
	updateStatDOM();

	if ((score.p === MAX_SCORE - 1 || score.cpu === MAX_SCORE - 1) && !sloMo) {
		sloMo = true;
		sloMoLabelTimer = 170;
		playSound("slomo_in");
	}

	goalTimeout = setTimeout(() => {
		goalTimeout = null;
		if (score.p >= MAX_SCORE || score.cpu >= MAX_SCORE) {
			state = "over";
			updateCursorState();
			const p1Won = score.p >= MAX_SCORE;

			if (gameMode === "2p") {
				goWho.textContent = p1Won ? "P1 WINS" : "P2 WINS";
				goWho.style.color = p1Won ? "#00d4ff" : "#ff2d55";
				goWho.style.textShadow = p1Won
					? "0 0 30px #00d4ff, 0 0 60px rgba(0,212,255,0.4)"
					: "0 0 30px #ff2d55, 0 0 60px rgba(255,45,85,0.4)";
				goWinsEl.textContent = "GAME · SET · MATCH";
				goFace.textContent = "🏆";
			} else {
				goWho.textContent = p1Won ? "YOU WIN" : "CPU WINS";
				goWho.style.color = p1Won ? "#00d4ff" : "#ff2d55";
				goWho.style.textShadow = p1Won
					? "0 0 30px #00d4ff, 0 0 60px rgba(0,212,255,0.4)"
					: "0 0 30px #ff2d55, 0 0 60px rgba(255,45,85,0.4)";
				goWinsEl.textContent = p1Won
					? "GAME · SET · MATCH"
					: "BETTER LUCK NEXT TIME";
				goFace.textContent = p1Won ? "😄" : "😢";
			}

			goFinal.textContent = `${score.p} – ${score.cpu}`;
			gameoverEl.classList.toggle("lose-state", gameMode === "cpu" && !p1Won);
			burst(CX, CY, "#ffc940", "#ffffff", 80);

			if (p1Won || gameMode === "2p") {
				playSound("victory");
				spawnConfetti();
				setTimeout(spawnConfetti, 450);
				confettiInterval = setInterval(spawnConfetti, 1500);
=======
	}
	if (who === "p") burst(TABLE_X, CY, "#00d4ff", "#ffffff", 40);
	else burst(W - TABLE_X, CY, "#ff2d55", "#ffffff", 40);
	burst(puck.x, puck.y, "#ffc940", "#ffffff", 30);
	shake(8);

	updateStatDOM();

	// Slo-mo triggers when either player is now at game point (MAX_SCORE - 1)
	const newP = score.p,
		newCPU = score.cpu;
	if ((newP === MAX_SCORE - 1 || newCPU === MAX_SCORE - 1) && !sloMo) {
		sloMo = true;
		sloMoIntro = 80;
		sloMoLabelTimer = 80 + 90; // intro (80) + hold (90) then fade
	}
	// Cancel slo-mo only when a new game starts, not on game over
	// if newP >= MAX_SCORE keep sloMo running for dramatic effect

	setTimeout(() => {
		if (score.p >= MAX_SCORE || score.cpu >= MAX_SCORE) {
			state = "over";
			const playerWon = score.p >= MAX_SCORE;
			goWho.textContent = playerWon ? "YOU WIN" : "CPU WINS";
			goWho.style.color = playerWon ? "#00d4ff" : "#ff2d55";
			goWho.style.textShadow = playerWon
				? "0 0 30px #00d4ff, 0 0 60px rgba(0,212,255,0.4)"
				: "0 0 30px #ff2d55, 0 0 60px rgba(255,45,85,0.4)";
			goWinsEl.textContent = playerWon
				? "GAME · SET · MATCH"
				: "BETTER LUCK NEXT TIME";
			document.getElementById("go-face").textContent = playerWon ? "😄" : "😢";
			goFinal.textContent = `${score.p} – ${score.cpu}`;
			gameoverEl.classList.remove("lose-state");
			if (!playerWon) gameoverEl.classList.add("lose-state");
			burst(CX, CY, "#ffc940", "#ffffff", 80);
			if (playerWon) {
				playSound("victory");
				spawnConfetti();
				setTimeout(spawnConfetti, 400);
				setTimeout(spawnConfetti, 800);
				setTimeout(spawnConfetti, 1400);
				confettiInterval = setInterval(spawnConfetti, 1400);
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
			}
			gameoverEl.classList.add("on");
		} else {
			resetRound(who === "p" ? "cpu" : "p");
			state = "play";
		}
<<<<<<< HEAD
	}, 1450);
=======
	}, 1500);
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
}

function shake(amt) {
	shakeAmt = Math.max(shakeAmt, amt);
}

<<<<<<< HEAD
=======
// ── Update stat DOM ──
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
function updateStatDOM() {
	DOM.scoreP.textContent = score.p;
	DOM.scoreCPU.textContent = score.cpu;
	DOM.pStreak.textContent = stats.p.bestStreak;
	DOM.pSpeed.textContent = stats.p.topSpeed;
	DOM.pPower.textContent = stats.p.powerHits;
	DOM.cpuStreak.textContent = stats.cpu.bestStreak;
	DOM.cpuSpeed.textContent = stats.cpu.topSpeed;
	DOM.cpuPower.textContent = stats.cpu.powerHits;
}

<<<<<<< HEAD
// ── Player & P2/CPU Movement (Substepped) ──
function updatePlayer(stepScale) {
	const minX = TABLE_X + MALLET_R + 2;
	const maxX = CX - MALLET_R - 2;
	const minY = TABLE_Y + MALLET_R + 2;
	const maxY = TABLE_Y + TABLE_H - MALLET_R - 2;

	const prevX = player.x;
	const prevY = player.y;

	let kx = 0;
	let ky = 0;
	if (keys.has("KeyA")) kx -= 1;
	if (keys.has("KeyD")) kx += 1;
	if (keys.has("KeyW")) ky -= 1;
	if (keys.has("KeyS")) ky += 1;

	if (kx !== 0 || ky !== 0) {
		const len = Math.hypot(kx, ky);
		player.x += (kx / len) * KB_SPEED * stepScale;
		player.y += (ky / len) * KB_SPEED * stepScale;
		rawMouseX = player.x;
		rawMouseY = player.y;
	} else if (pointerActive) {
		const lerp = Math.min(1, stepScale * 0.65);
		player.x += (rawMouseX - player.x) * lerp;
		player.y += (rawMouseY - player.y) * lerp;
	}

	player.x = clamp(player.x, minX, maxX);
	player.y = clamp(player.y, minY, maxY);

	if (stepScale > 0.0001) {
		player.pvx = (player.x - prevX) / stepScale;
		player.pvy = (player.y - prevY) / stepScale;
	}
}

function updateP2Keyboard(stepScale) {
	const minX = CX + MALLET_R + 2;
	const maxX = W - TABLE_X - MALLET_R - 2;
	const minY = TABLE_Y + MALLET_R + 2;
	const maxY = TABLE_Y + TABLE_H - MALLET_R - 2;

	const prevX = cpu.x;
	const prevY = cpu.y;
	if (cpu.hitCool > 0) cpu.hitCool = Math.max(0, cpu.hitCool - stepScale);

	let kx = 0;
	let ky = 0;
	if (keys.has("ArrowLeft")) kx -= 1;
	if (keys.has("ArrowRight")) kx += 1;
	if (keys.has("ArrowUp")) ky -= 1;
	if (keys.has("ArrowDown")) ky += 1;

	if (kx !== 0 || ky !== 0) {
		const len = Math.hypot(kx, ky);
		cpu.x += (kx / len) * KB_SPEED * stepScale;
		cpu.y += (ky / len) * KB_SPEED * stepScale;
	} else if (p2TouchTarget) {
		const lerp = Math.min(1, stepScale * 0.65);
		cpu.x += (p2TouchTarget.x - cpu.x) * lerp;
		cpu.y += (p2TouchTarget.y - cpu.y) * lerp;
	}

	cpu.x = clamp(cpu.x, minX, maxX);
	cpu.y = clamp(cpu.y, minY, maxY);

	if (stepScale > 0.0001) {
		cpu.vx = (cpu.x - prevX) / stepScale;
		cpu.vy = (cpu.y - prevY) / stepScale;
	}
}

function updateCPU(stepScale) {
	const cfg = DIFFICULTIES[difficulty] || DIFFICULTIES.medium;
	const homeX = W - TABLE_X - 110;
	const minX = CX + MALLET_R + 2;
	const maxX = W - TABLE_X - cpu.r - 2;
	const minY = TABLE_Y + cpu.r + 2;
	const maxY = TABLE_Y + TABLE_H - cpu.r - 2;

	if (
		Math.random() < cfg.mistakeChance * stepScale &&
		cpu.mistakeTimer <= 0 &&
		puck.vx > 0
	) {
		cpu.mistakeTimer = cfg.mistakeDur;
		cpu.errorY = (Math.random() - 0.5) * cfg.errorY * 2;
	}
	if (cpu.mistakeTimer > 0) cpu.mistakeTimer = Math.max(0, cpu.mistakeTimer - stepScale);
	if (cpu.hitCool > 0) cpu.hitCool = Math.max(0, cpu.hitCool - stepScale);

	const err = cpu.mistakeTimer > 0 ? cpu.errorY : 0;
	const puckOnMySide = puck.x > CX;
	const puckHeadingToMe = puck.vx > 0;

=======
// ── CPU AI ──
function updateCPU(ts = 1) {
	const halfW = W / 2;
	const homeX = W - TABLE_X - 110;
	const minX = halfW + 10,
		maxX = W - TABLE_X - cpu.r - 2;
	const minY = TABLE_Y + cpu.r + 2,
		maxY = TABLE_Y + TABLE_H - cpu.r - 2;

	if (
		Math.random() < CPU_MISTAKE_CHANCE &&
		cpu.mistakeTimer === 0 &&
		puck.vx > 0
	) {
		cpu.mistakeTimer = CPU_MISTAKE_DUR;
		cpu.errorY = (Math.random() - 0.5) * CPU_ERROR_Y * 2;
	}
	if (cpu.mistakeTimer > 0) cpu.mistakeTimer--;
	if (cpu.hitCool > 0) cpu.hitCool--;

	const err = cpu.mistakeTimer > 0 ? cpu.errorY : 0;
	const puckOnMySide = puck.x > halfW;
	const puckHeadingToMe = puck.vx > 0;

	// Corner escape: if CPU is near a corner and puck isn't coming, go home immediately
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	const nearTopWall = cpu.y < minY + 20;
	const nearBottomWall = cpu.y > maxY - 20;
	const nearSideWall = cpu.x > maxX - 20;
	const cornered = (nearTopWall || nearBottomWall) && nearSideWall;
	const farFromHome = Math.hypot(cpu.x - homeX, cpu.y - CY) > 150;

<<<<<<< HEAD
	let tx;
	let ty;

	if (cornered || (farFromHome && !puckHeadingToMe)) {
=======
	let tx, ty;

	if (cornered || (farFromHome && !puckHeadingToMe)) {
		// Escape directly to home — ignore puck
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		tx = homeX;
		ty = CY;
	} else if (puckOnMySide && puckHeadingToMe) {
		const frames = Math.max(
			1,
			Math.min((cpu.x - puck.x) / Math.max(0.5, puck.vx), 60)
		);
<<<<<<< HEAD
		tx = clamp(puck.x + puck.vx * frames * cfg.react, minX, maxX);
		ty = clamp(puck.y + puck.vy * frames * cfg.react + err, minY, maxY);
	} else if (puckOnMySide) {
		tx = clamp(puck.x - 10, minX, maxX - 30);
		ty = clamp(puck.y + err, minY, maxY);
	} else {
=======
		tx = clamp(puck.x + puck.vx * frames * CPU_REACT, minX, maxX);
		ty = clamp(puck.y + puck.vy * frames * CPU_REACT + err, minY, maxY);
	} else if (puckOnMySide) {
		// Puck on my side drifting away — chase but don't go past the side wall corner
		tx = clamp(puck.x - 8, minX, maxX - 30);
		ty = clamp(puck.y + err, minY, maxY);
	} else {
		// Puck on player side — hold home, track Y loosely
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		tx = homeX;
		ty = clamp(puck.y * 0.5 + CY * 0.5 + err * 0.3, minY, maxY);
	}

<<<<<<< HEAD
	const prevX = cpu.x;
	const prevY = cpu.y;
	const dx = tx - cpu.x;
	const dy = ty - cpu.y;
	const dist = Math.hypot(dx, dy);
	if (dist > 0.1) {
		const step = Math.min(dist, cfg.speed * stepScale);
=======
	const prevX = cpu.x,
		prevY = cpu.y;
	const dx = tx - cpu.x,
		dy = ty - cpu.y;
	const dist = Math.hypot(dx, dy);
	if (dist > 0.1) {
		const step = Math.min(dist, CPU_SPEED * ts);
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		cpu.x += (dx / dist) * step;
		cpu.y += (dy / dist) * step;
	}
	cpu.x = clamp(cpu.x, minX, maxX);
	cpu.y = clamp(cpu.y, minY, maxY);
<<<<<<< HEAD

	if (stepScale > 0.0001) {
		cpu.vx = (cpu.x - prevX) / stepScale;
		cpu.vy = (cpu.y - prevY) / stepScale;
	}
}

// ── Physics ──
function collideGoalPost(px, py, col) {
	const dx = puck.x - px;
	const dy = puck.y - py;
	const dist = Math.hypot(dx, dy);
	const minDist = puck.r + GOAL_POST_R;
	if (dist >= minDist || dist < 0.001) return;

	const nx = dx / dist;
	const ny = dy / dist;
	puck.x = px + nx * minDist;
	puck.y = py + ny * minDist;

	const dot = puck.vx * nx + puck.vy * ny;
	if (dot < 0) {
		puck.vx -= (1 + WALL_BOUNCE) * dot * nx;
		puck.vy -= (1 + WALL_BOUNCE) * dot * ny;
		playSound("wall");
		burst(px, py, col, "#ffffff", 10);
		spawnRing(px, py, col, 24);
	}
}

function updatePuckSubstep(stepScale) {
	if (state !== "play") return;

	const spd = Math.hypot(puck.vx, puck.vy);
	if (spd < 0.8) {
		puck.vx += (Math.random() - 0.5) * 0.15 * stepScale;
		puck.vy += (Math.random() - 0.5) * 0.15 * stepScale;
	}

	puck.x += puck.vx * stepScale;
	puck.y += puck.vy * stepScale;
	const fric = Math.pow(FRICTION, stepScale);
	puck.vx *= fric;
	puck.vy *= fric;

	const tx = TABLE_X;
	const ty = TABLE_Y;
	const tw = TABLE_W;
	const th = TABLE_H;

	// Goal post circular collisions
	collideGoalPost(tx, GOAL_Y1, "#00d4ff");
	collideGoalPost(tx, GOAL_Y2, "#00d4ff");
	collideGoalPost(tx + tw, GOAL_Y1, "#ff2d55");
	collideGoalPost(tx + tw, GOAL_Y2, "#ff2d55");

	// Top/Bottom walls
	if (puck.y - puck.r < ty) {
		puck.y = ty + puck.r;
		puck.vy = Math.abs(puck.vy) * WALL_BOUNCE;
		playSound("wall");
=======
	cpu.vx = cpu.x - prevX;
	cpu.vy = cpu.y - prevY;
}

// ── Physics ──
function updatePuck() {
	if (state !== "play") return;

	const spd = Math.hypot(puck.vx, puck.vy);
	trail.push({ x: puck.x, y: puck.y, spd });
	if (trail.length > 18) trail.shift();

	if (spd < 0.8) {
		puck.vx += (Math.random() - 0.5) * 0.18;
		puck.vy += (Math.random() - 0.5) * 0.18;
	} else if (spd < 2.5) {
		puck.vx += (Math.random() - 0.5) * 0.06;
		puck.vy += (Math.random() - 0.5) * 0.06;
	}

	puck.x += puck.vx;
	puck.y += puck.vy;
	puck.vx *= FRICTION;
	puck.vy *= FRICTION;

	const tx = TABLE_X,
		ty = TABLE_Y,
		tw = TABLE_W,
		th = TABLE_H;

	if (puck.y - puck.r < ty) {
		puck.y = ty + puck.r;
		puck.vy = Math.abs(puck.vy) * WALL_BOUNCE;
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		sparkLine(puck.x - 20, ty, puck.x + 20, ty, "#00d4ff");
	}
	if (puck.y + puck.r > ty + th) {
		puck.y = ty + th - puck.r;
		puck.vy = -Math.abs(puck.vy) * WALL_BOUNCE;
<<<<<<< HEAD
		playSound("wall");
		sparkLine(puck.x - 20, ty + th, puck.x + 20, ty + th, "#00d4ff");
	}

	// Left wall / Goal
	if (puck.x - puck.r < tx) {
		if (puck.y > GOAL_Y1 + 2 && puck.y < GOAL_Y2 - 2) {
			if (puck.x < tx - 4) {
				goalScored("cpu");
				return;
			}
		} else {
			puck.x = tx + puck.r;
			puck.vx = Math.abs(puck.vx) * WALL_BOUNCE;
			playSound("wall");
			sparkLine(tx, puck.y - 20, tx, puck.y + 20, "#00d4ff");
		}
	}

	// Right wall / Goal
	if (puck.x + puck.r > tx + tw) {
		if (puck.y > GOAL_Y1 + 2 && puck.y < GOAL_Y2 - 2) {
			if (puck.x > tx + tw + 4) {
				goalScored("p");
				return;
			}
		} else {
			puck.x = tx + tw - puck.r;
			puck.vx = -Math.abs(puck.vx) * WALL_BOUNCE;
			playSound("wall");
			sparkLine(tx + tw, puck.y - 20, tx + tw, puck.y + 20, "#ff2d55");
		}
=======
		sparkLine(puck.x - 20, ty + th, puck.x + 20, ty + th, "#00d4ff");
	}
	if (puck.x - puck.r < tx) {
		if (puck.y > GOAL_Y1 && puck.y < GOAL_Y2) {
			goalScored("cpu");
			return;
		}
		puck.x = tx + puck.r;
		puck.vx = Math.abs(puck.vx) * WALL_BOUNCE;
		sparkLine(tx, puck.y - 20, tx, puck.y + 20, "#ff2d55");
	}
	if (puck.x + puck.r > tx + tw) {
		if (puck.y > GOAL_Y1 && puck.y < GOAL_Y2) {
			goalScored("p");
			return;
		}
		puck.x = tx + tw - puck.r;
		puck.vx = -Math.abs(puck.vx) * WALL_BOUNCE;
		sparkLine(tx + tw, puck.y - 20, tx + tw, puck.y + 20, "#ff2d55");
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	}

	circleMalletCollide(puck, player, true);
	circleMalletCollide(puck, cpu, false);
<<<<<<< HEAD

	// Re-clamp to table bounds in case mallet pushed puck into a wall
	puck.y = clamp(puck.y, ty + puck.r, ty + th - puck.r);
}

function circleMalletCollide(pk, mallet, isPlayer) {
	const dx = pk.x - mallet.x;
	const dy = pk.y - mallet.y;
	const dist = Math.hypot(dx, dy);
	const minDist = pk.r + mallet.r;
	if (dist >= minDist || dist < 0.001) return;

	const nx = dx / dist;
	const ny = dy / dist;
	pk.x = mallet.x + nx * minDist;
	pk.y = mallet.y + ny * minDist;

	if (!isPlayer && gameMode === "cpu" && cpu.hitCool > 0) {
		return;
	}

	const mvx = isPlayer ? clamp(player.pvx * 1.35, -18, 18) : clamp(mallet.vx * 1.25, -16, 16);
	const mvy = isPlayer ? clamp(player.pvy * 1.35, -18, 18) : clamp(mallet.vy * 1.25, -16, 16);
=======
}

function circleMalletCollide(pk, mallet, isPlayer) {
	const dx = pk.x - mallet.x,
		dy = pk.y - mallet.y;
	const dist = Math.hypot(dx, dy);
	const minDist = pk.r + mallet.r;
	if (dist >= minDist || dist < 0.01) return;

	// CPU hit cooldown — prevents corner spam loop
	if (!isPlayer && cpu.hitCool > 0) {
		const nx2 = dx / dist,
			ny2 = dy / dist;
		pk.x += nx2 * (minDist - dist);
		pk.y += ny2 * (minDist - dist);
		return;
	}

	const nx = dx / dist,
		ny = dy / dist;
	pk.x += nx * (minDist - dist);
	pk.y += ny * (minDist - dist);

	const mvx = isPlayer ? player.pvx * 1.8 : mallet.vx;
	const mvy = isPlayer ? player.pvy * 1.8 : mallet.vy;
>>>>>>> ff74f1158e4814973876e11125a5091754497d91

	const relVX = pk.vx - mvx;
	const relVY = pk.vy - mvy;
	const dot = relVX * nx + relVY * ny;
	if (dot >= 0) return;

<<<<<<< HEAD
	const restitution = isPlayer ? 1.2 : 1.15;
=======
	const restitution = isPlayer ? 1.3 : 1.1;
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	const impulse = -(1 + restitution) * dot;
	pk.vx += impulse * nx;
	pk.vy += impulse * ny;

	const spd = Math.hypot(pk.vx, pk.vy);
<<<<<<< HEAD
	const cap = (isPlayer ? 21 : 18) * puckSpeedMult;
=======
	const cap = (isPlayer ? 20 : 16) * puckSpeedMult;
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	if (spd > cap) {
		pk.vx = (pk.vx / spd) * cap;
		pk.vy = (pk.vy / spd) * cap;
	}

<<<<<<< HEAD
	if (!isPlayer && gameMode === "cpu") cpu.hitCool = 6;
=======
	if (!isPlayer) cpu.hitCool = 20;
>>>>>>> ff74f1158e4814973876e11125a5091754497d91

	const who = isPlayer ? "p" : "cpu";
	stats.rallyHits++;
	const mphSpd = Math.round(spd * 4);
	if (mphSpd > stats[who].topSpeed) stats[who].topSpeed = mphSpd;
<<<<<<< HEAD
	if (spd > 13.5) {
		stats[who].powerHits++;
		spawnRing(pk.x, pk.y, isPlayer ? "#00d4ff" : "#ff2d55", 52);
	}
	updateStatDOM();

	if (spd > 2.5) {
		playSound("hit", spd);
		const col = isPlayer ? "#00d4ff" : "#ff2d55";
		burst(pk.x, pk.y, col, "#ffffff", Math.min(28, Math.floor(spd * 1.4)));
		if (spd > 16) shake(Math.min((spd - 16) * 0.45, 4));
	}
}

=======
	if (spd > 14) stats[who].powerHits++;
	updateStatDOM();

	if (spd > 3) {
		const col = isPlayer ? "#00d4ff" : "#ff2d55";
		burst(pk.x, pk.y, col, "#ffffff", Math.floor(spd * 1.5));
		if (spd > 19) shake(Math.min((spd - 19) * 0.4, 3));
	}
}

function updatePlayer(ts = 1) {
	const dx = rawMouseX - prevRawX;
	const dy = rawMouseY - prevRawY;
	mouseVX = mouseVX * 0.4 + dx * 0.6;
	mouseVY = mouseVY * 0.4 + dy * 0.6;
	prevRawX = rawMouseX;
	prevRawY = rawMouseY;

	if (ts === 1) {
		// Normal: snap directly to mouse
		player.x = rawMouseX;
		player.y = rawMouseY;
	} else {
		// Slo-mo: lerp toward mouse so mallet also moves in slow motion
		player.x += (rawMouseX - player.x) * ts * 3;
		player.y += (rawMouseY - player.y) * ts * 3;
		player.x = clamp(player.x, TABLE_X + MALLET_R + 2, CX - 10);
		player.y = clamp(
			player.y,
			TABLE_Y + MALLET_R + 2,
			TABLE_Y + TABLE_H - MALLET_R - 2
		);
	}

	// Scale velocity by timeScale so hits feel right in slo-mo
	player.pvx = mouseVX * ts;
	player.pvy = mouseVY * ts;
}

>>>>>>> ff74f1158e4814973876e11125a5091754497d91
// ══════════════════════════════════════
//  RENDERING
// ══════════════════════════════════════

function grd(x, y, r0, r1, c0, c1) {
	const g = G.createRadialGradient(x, y, r0, x, y, r1);
	g.addColorStop(0, c0);
	g.addColorStop(1, c1);
	return g;
}
function lgrad(x0, y0, x1, y1, stops) {
	const g = G.createLinearGradient(x0, y0, x1, y1);
	stops.forEach(([t, c]) => g.addColorStop(t, c));
	return g;
}

function drawTable() {
<<<<<<< HEAD
	const tx = TABLE_X;
	const ty = TABLE_Y;
	const tw = TABLE_W;
	const th = TABLE_H;

	// Outer glow
=======
	const tx = TABLE_X,
		ty = TABLE_Y,
		tw = TABLE_W,
		th = TABLE_H;

	// outer glow
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	G.save();
	G.shadowColor = "rgba(0,180,255,0.2)";
	G.shadowBlur = 28;
	G.strokeStyle = "rgba(0,180,255,0.25)";
	G.lineWidth = 3;
	G.beginPath();
	G.roundRect(tx - 4, ty - 4, tw + 8, th + 8, 14);
	G.stroke();
	G.restore();

<<<<<<< HEAD
	// Table surface
=======
	// table surface
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	G.fillStyle = lgrad(tx, ty, tx, ty + th, [
		[0, "#0a1a2e"],
		[0.5, "#071422"],
		[1, "#0a1a2e"]
	]);
	G.beginPath();
	G.roundRect(tx, ty, tw, th, 10);
	G.fill();

<<<<<<< HEAD
	// Air holes
	G.save();
	G.globalAlpha = 0.055;
	G.fillStyle = "#4af";
	for (let gx = tx + 18; gx < tx + tw - 10; gx += 18) {
=======
	// air holes
	G.save();
	G.globalAlpha = 0.055;
	G.fillStyle = "#4af";
	for (let gx = tx + 18; gx < tx + tw - 10; gx += 18)
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		for (let gy = ty + 18; gy < ty + th - 10; gy += 18) {
			G.beginPath();
			G.arc(gx, gy, 1.8, 0, Math.PI * 2);
			G.fill();
		}
<<<<<<< HEAD
	}
	G.restore();

	// Center circle
=======
	G.restore();

	// center circle
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	G.save();
	G.strokeStyle = "rgba(0,212,255,0.16)";
	G.lineWidth = 2;
	G.setLineDash([6, 6]);
	G.beginPath();
	G.arc(CX, CY, 60, 0, Math.PI * 2);
	G.stroke();
	G.setLineDash([]);
	G.restore();

<<<<<<< HEAD
	// Center line
=======
	// center line
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	G.save();
	G.strokeStyle = "rgba(0,212,255,0.12)";
	G.lineWidth = 2;
	G.setLineDash([8, 8]);
	G.beginPath();
	G.moveTo(CX, ty + 2);
	G.lineTo(CX, ty + th - 2);
	G.stroke();
	G.setLineDash([]);
	G.restore();

<<<<<<< HEAD
	// Center dot
=======
	// center dot
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	G.save();
	G.shadowColor = "rgba(0,212,255,0.5)";
	G.shadowBlur = 8;
	G.fillStyle = "rgba(0,212,255,0.4)";
	G.beginPath();
	G.arc(CX, CY, 5, 0, Math.PI * 2);
	G.fill();
	G.restore();

<<<<<<< HEAD
	// Rails
=======
	// rails
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	const rt = lgrad(0, ty, 0, ty + 12, [
		[0, "#1a4a6e"],
		[0.6, "#0e2a40"],
		[1, "#0a1a2e"]
	]);
	G.fillStyle = rt;
	G.fillRect(tx, ty, tw, 8);
<<<<<<< HEAD

=======
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	const rb = lgrad(0, ty + th - 8, 0, ty + th, [
		[0, "#0a1a2e"],
		[0.4, "#0e2a40"],
		[1, "#1a4a6e"]
	]);
	G.fillStyle = rb;
	G.fillRect(tx, ty + th - 8, tw, 8);

<<<<<<< HEAD
	// Rail glow lines
=======
	// rail glow lines
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	G.save();
	G.shadowColor = "#00d4ff";
	G.shadowBlur = 10;
	G.strokeStyle = "rgba(0,212,255,0.7)";
	G.lineWidth = 2;
	G.beginPath();
	G.moveTo(tx + 2, ty + 2);
	G.lineTo(tx + tw - 2, ty + 2);
	G.stroke();
	G.beginPath();
	G.moveTo(tx + 2, ty + th - 2);
	G.lineTo(tx + tw - 2, ty + th - 2);
	G.stroke();
	G.restore();

<<<<<<< HEAD
	// Left goal
=======
	// left goal
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	G.save();
	G.shadowColor = "#00d4ff";
	G.shadowBlur = 14;
	G.strokeStyle = "rgba(0,212,255,0.7)";
	G.lineWidth = 2.5;
	G.beginPath();
	G.moveTo(tx, GOAL_Y1);
	G.lineTo(tx - GOAL_DEPTH, GOAL_Y1);
	G.stroke();
	G.beginPath();
	G.moveTo(tx, GOAL_Y2);
	G.lineTo(tx - GOAL_DEPTH, GOAL_Y2);
	G.stroke();
	G.strokeStyle = "rgba(0,212,255,0.3)";
	G.lineWidth = 1.5;
	G.beginPath();
	G.moveTo(tx - GOAL_DEPTH, GOAL_Y1);
	G.lineTo(tx - GOAL_DEPTH, GOAL_Y2);
	G.stroke();
	G.restore();

<<<<<<< HEAD
	// Right goal
=======
	// right goal
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	G.save();
	G.shadowColor = "#ff2d55";
	G.shadowBlur = 14;
	G.strokeStyle = "rgba(255,45,85,0.7)";
	G.lineWidth = 2.5;
	G.beginPath();
	G.moveTo(tx + tw, GOAL_Y1);
	G.lineTo(tx + tw + GOAL_DEPTH, GOAL_Y1);
	G.stroke();
	G.beginPath();
	G.moveTo(tx + tw, GOAL_Y2);
	G.lineTo(tx + tw + GOAL_DEPTH, GOAL_Y2);
	G.stroke();
	G.strokeStyle = "rgba(255,45,85,0.3)";
	G.lineWidth = 1.5;
	G.beginPath();
	G.moveTo(tx + tw + GOAL_DEPTH, GOAL_Y1);
	G.lineTo(tx + tw + GOAL_DEPTH, GOAL_Y2);
	G.stroke();
	G.restore();

<<<<<<< HEAD
	// Goal posts
=======
	// goal posts
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	[GOAL_Y1, GOAL_Y2].forEach((gy) => {
		G.save();
		G.shadowColor = "#00d4ff";
		G.shadowBlur = 12;
		G.fillStyle = "#00d4ff";
		G.beginPath();
<<<<<<< HEAD
		G.arc(tx, gy, GOAL_POST_R, 0, Math.PI * 2);
		G.fill();
		G.restore();

=======
		G.arc(tx, gy, 5, 0, Math.PI * 2);
		G.fill();
		G.restore();
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		G.save();
		G.shadowColor = "#ff2d55";
		G.shadowBlur = 12;
		G.fillStyle = "#ff2d55";
		G.beginPath();
<<<<<<< HEAD
		G.arc(tx + tw, gy, GOAL_POST_R, 0, Math.PI * 2);
=======
		G.arc(tx + tw, gy, 5, 0, Math.PI * 2);
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		G.fill();
		G.restore();
	});
}

<<<<<<< HEAD
function getPuckAccent(spd) {
	if (spd > 15) return "#ff2d55";
	if (spd > 10) return "#ffc940";
	return "#00d4ff";
}

=======
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
function drawPuck() {
	trail.forEach((t, i) => {
		const prog = i / trail.length;
		const r = prog * 9 * Math.min(t.spd / 6, 1);
		if (r < 0.5) return;
<<<<<<< HEAD
		const tCol = getPuckAccent(t.spd);
		G.save();
		G.globalAlpha = prog * 0.5 * Math.min(t.spd / 5, 1);
		G.fillStyle = grd(t.x, t.y, 0, r * 2, tCol, "transparent");
=======
		G.save();
		G.globalAlpha = prog * 0.55 * Math.min(t.spd / 5, 1);
		G.fillStyle = grd(t.x, t.y, 0, r * 2, "rgba(0,212,255,0.9)", "transparent");
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		G.beginPath();
		G.arc(t.x, t.y, r * 2.2, 0, Math.PI * 2);
		G.fill();
		G.restore();
	});

<<<<<<< HEAD
	const bx = puck.x;
	const by = puck.y;
	const br = puck.r;
	const spd = Math.hypot(puck.vx, puck.vy);
	const accent = getPuckAccent(spd);

	G.save();
	G.shadowColor = accent;
	G.shadowBlur = 22 + spd * 1.4;
	G.fillStyle = grd(bx, by, 0, br + 8, `${accent}33`, "transparent");
=======
	const bx = puck.x,
		by = puck.y,
		br = puck.r;
	const spd = Math.hypot(puck.vx, puck.vy);

	G.save();
	G.shadowColor = "#00d4ff";
	G.shadowBlur = 24 + spd * 1.5;
	G.fillStyle = grd(bx, by, 0, br + 8, "rgba(0,212,255,0.18)", "transparent");
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	G.beginPath();
	G.arc(bx, by, br + 14, 0, Math.PI * 2);
	G.fill();
	G.restore();

<<<<<<< HEAD
	G.fillStyle = grd(bx - br * 0.3, by - br * 0.3, br * 0.1, br, "#ffffff", "#cccccc");
=======
	G.fillStyle = grd(
		bx - br * 0.3,
		by - br * 0.3,
		br * 0.1,
		br,
		"#ffffff",
		"#cccccc"
	);

>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	G.beginPath();
	G.arc(bx, by, br, 0, Math.PI * 2);
	G.fill();

	G.save();
<<<<<<< HEAD
	G.shadowColor = accent;
	G.shadowBlur = 8;
	G.strokeStyle = accent;
=======
	G.shadowColor = "#00d4ff";
	G.shadowBlur = 8;
	G.strokeStyle = "#00d4ff";
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	G.lineWidth = 2.5;
	G.beginPath();
	G.arc(bx, by, br - 1, 0, Math.PI * 2);
	G.stroke();
	G.restore();

<<<<<<< HEAD
	G.strokeStyle = `${accent}55`;
=======
	G.strokeStyle = "rgba(0,212,255,0.32)";
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	G.lineWidth = 1;
	G.beginPath();
	G.arc(bx, by, br * 0.55, 0, Math.PI * 2);
	G.stroke();

	G.fillStyle = "rgba(255,255,255,0.17)";
	G.beginPath();
<<<<<<< HEAD
	G.ellipse(bx - br * 0.28, by - br * 0.3, br * 0.38, br * 0.22, -0.4, 0, Math.PI * 2);
=======
	G.ellipse(
		bx - br * 0.28,
		by - br * 0.3,
		br * 0.38,
		br * 0.22,
		-0.4,
		0,
		Math.PI * 2
	);
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	G.fill();
}

function drawMallet(m, col, glowCol) {
<<<<<<< HEAD
	const mx = m.x;
	const my = m.y;
	const mr = m.r;

=======
	const mx = m.x,
		my = m.y,
		mr = m.r;

	// outer neon glow halo
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	G.save();
	G.shadowColor = glowCol;
	G.shadowBlur = 32;
	const halo = G.createRadialGradient(mx, my, mr * 0.6, mx, my, mr + 18);
	halo.addColorStop(0, "transparent");
	halo.addColorStop(0.6, `${glowCol}22`);
	halo.addColorStop(1, "transparent");
	G.fillStyle = halo;
	G.beginPath();
	G.arc(mx, my, mr + 18, 0, Math.PI * 2);
	G.fill();
	G.restore();

<<<<<<< HEAD
=======
	// base shadow — makes it look raised off the table
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	G.save();
	G.globalAlpha = 0.45;
	G.fillStyle = "rgba(0,0,0,0.7)";
	G.beginPath();
	G.ellipse(mx + 3, my + 4, mr, mr * 0.85, 0, 0, Math.PI * 2);
	G.fill();
	G.restore();

<<<<<<< HEAD
	const skirtG = G.createRadialGradient(mx - mr * 0.2, my - mr * 0.2, mr * 0.1, mx, my, mr);
=======
	// outer plastic skirt — slightly darker, full radius
	const skirtG = G.createRadialGradient(
		mx - mr * 0.2,
		my - mr * 0.2,
		mr * 0.1,
		mx,
		my,
		mr
	);
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	skirtG.addColorStop(0, lighten(col, 0.12));
	skirtG.addColorStop(0.65, col);
	skirtG.addColorStop(1, darken(col, 0.45));
	G.fillStyle = skirtG;
	G.beginPath();
	G.arc(mx, my, mr, 0, Math.PI * 2);
	G.fill();

<<<<<<< HEAD
=======
	// neon glowing outer rim ring
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	G.save();
	G.shadowColor = glowCol;
	G.shadowBlur = 12;
	G.strokeStyle = glowCol;
	G.lineWidth = 2.5;
	G.beginPath();
	G.arc(mx, my, mr - 1.5, 0, Math.PI * 2);
	G.stroke();
	G.restore();

<<<<<<< HEAD
	const grooveR = mr * 0.72;
	G.strokeStyle = "rgba(0,0,0,0.55)";
=======
	// recessed groove ring — the "dip" you see on real strikers
	const grooveR = mr * 0.72;
	G.strokeStyle = `rgba(0,0,0,0.55)`;
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	G.lineWidth = 3;
	G.beginPath();
	G.arc(mx, my, grooveR, 0, Math.PI * 2);
	G.stroke();
<<<<<<< HEAD

	G.strokeStyle = "rgba(255,255,255,0.08)";
=======
	G.strokeStyle = `rgba(255,255,255,0.08)`;
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	G.lineWidth = 1;
	G.beginPath();
	G.arc(mx, my, grooveR + 1.5, 0, Math.PI * 2);
	G.stroke();

<<<<<<< HEAD
	const domeR = mr * 0.62;
	const domeG = G.createRadialGradient(mx - domeR * 0.3, my - domeR * 0.35, 0, mx, my, domeR);
=======
	// raised dome center — lighter in middle, darker at edge of dome
	const domeR = mr * 0.62;
	const domeG = G.createRadialGradient(
		mx - domeR * 0.3,
		my - domeR * 0.35,
		0,
		mx,
		my,
		domeR
	);
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	domeG.addColorStop(0, lighten(col, 0.35));
	domeG.addColorStop(0.5, lighten(col, 0.1));
	domeG.addColorStop(1, darken(col, 0.2));
	G.fillStyle = domeG;
	G.beginPath();
	G.arc(mx, my, domeR, 0, Math.PI * 2);
	G.fill();

<<<<<<< HEAD
=======
	// glowing center dot
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	G.save();
	G.shadowColor = glowCol;
	G.shadowBlur = 14;
	G.fillStyle = glowCol;
	G.beginPath();
	G.arc(mx, my, 4.5, 0, Math.PI * 2);
	G.fill();
	G.restore();

<<<<<<< HEAD
	G.fillStyle = "rgba(255,255,255,0.28)";
	G.beginPath();
	G.ellipse(mx - domeR * 0.3, my - domeR * 0.32, domeR * 0.32, domeR * 0.18, -0.5, 0, Math.PI * 2);
	G.fill();

	G.fillStyle = "rgba(255,255,255,0.12)";
	G.beginPath();
	G.ellipse(mx - domeR * 0.15, my - domeR * 0.5, domeR * 0.14, domeR * 0.08, -0.3, 0, Math.PI * 2);
	G.fill();
}

function drawRings() {
	rings.forEach((rg) => {
		G.save();
		G.globalAlpha = Math.max(0, rg.life * 0.75);
		G.strokeStyle = rg.col;
		G.shadowColor = rg.col;
		G.shadowBlur = 12;
		G.lineWidth = 2.5 * rg.life;
		G.beginPath();
		G.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2);
		G.stroke();
		G.restore();
	});
}

function updateRings(fs) {
	for (let i = rings.length - 1; i >= 0; i--) {
		const rg = rings[i];
		rg.r += (rg.maxR - rg.r) * 0.18 * fs;
		rg.life -= 0.055 * fs;
		if (rg.life <= 0) rings.splice(i, 1);
	}
=======
	// top-left specular highlight — sells the dome shape
	G.fillStyle = "rgba(255,255,255,0.28)";
	G.beginPath();
	G.ellipse(
		mx - domeR * 0.3,
		my - domeR * 0.32,
		domeR * 0.32,
		domeR * 0.18,
		-0.5,
		0,
		Math.PI * 2
	);
	G.fill();

	// secondary smaller highlight
	G.fillStyle = "rgba(255,255,255,0.12)";
	G.beginPath();
	G.ellipse(
		mx - domeR * 0.15,
		my - domeR * 0.5,
		domeR * 0.14,
		domeR * 0.08,
		-0.3,
		0,
		Math.PI * 2
	);
	G.fill();
}

function darken(hex, amt) {
	const r = parseInt(hex.slice(1, 3), 16),
		g = parseInt(hex.slice(3, 5), 16),
		b = parseInt(hex.slice(5, 7), 16);
	return `rgb(${Math.max(0, (r - amt * 255) | 0)},${Math.max(
		0,
		(g - amt * 255) | 0
	)},${Math.max(0, (b - amt * 255) | 0)})`;
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
}

function drawParticles() {
	particles.forEach((p) => {
		G.save();
<<<<<<< HEAD
		G.globalAlpha = Math.max(0, Math.pow(p.life, 1.4) * 0.9);
=======
		G.globalAlpha = Math.pow(p.life, 1.4) * 0.9;
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		if (p.glow) {
			G.shadowColor = p.col;
			G.shadowBlur = 10;
		}
		G.fillStyle = p.col;
		G.beginPath();
<<<<<<< HEAD
		G.arc(p.x, p.y, Math.max(0.2, p.size * p.life), 0, Math.PI * 2);
=======
		G.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		G.fill();
		G.restore();
	});
}
<<<<<<< HEAD

function updateParticles(fs) {
	for (let i = particles.length - 1; i >= 0; i--) {
		const p = particles[i];
		p.x += p.vx * fs;
		p.y += p.vy * fs;
		p.vy += p.gravity * fs;
		p.vx *= Math.pow(0.96, fs);
		p.life -= 0.028 * fs;
=======
function updateParticles() {
	for (let i = particles.length - 1; i >= 0; i--) {
		const p = particles[i];
		p.x += p.vx;
		p.y += p.vy;
		p.vy += p.gravity;
		p.vx *= 0.96;
		p.life -= 0.028;
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		if (p.life <= 0) particles.splice(i, 1);
	}
}

<<<<<<< HEAD
function drawRallyBadge() {
	if (state !== "play" || stats.rallyHits < 5) return;
	G.save();
	G.textAlign = "center";
	G.font = '700 11px "Orbitron"';
	G.fillStyle = "rgba(255, 201, 64, 0.85)";
	G.shadowColor = "#ffc940";
	G.shadowBlur = 10;
	G.fillText(`${stats.rallyHits} HIT RALLY`, CX, TABLE_Y + 24);
	G.restore();
}

function drawGoalFlash(fs) {
	if (goalFlash <= 0 || state !== "goal") return;
	const prog = goalFlash / 150;
	const isP = goalWho === "p";

=======
function drawGoalFlash() {
	if (goalFlash <= 0 || state !== "goal") return;
	const prog = goalFlash / 160,
		isP = goalWho === "p";
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	G.save();
	G.globalAlpha = Math.min(prog * 3, 0.16);
	G.fillStyle = isP ? "#00d4ff" : "#ff2d55";
	G.fillRect(0, 0, W, H);
	G.restore();

<<<<<<< HEAD
	goalMsgScale = Math.min(goalMsgScale + 0.12 * fs, 1);
=======
	goalMsgScale = Math.min(goalMsgScale + 0.12, 1);
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	const ease = 1 - Math.pow(1 - goalMsgScale, 3);
	G.save();
	G.globalAlpha = Math.min(1, prog * 3) * Math.min(1, goalFlash / 40);
	G.translate(W / 2, H / 2);
	G.scale(ease, ease);
	G.textAlign = "center";
	G.font = '900 64px "Orbitron"';
	G.fillStyle = isP ? "#00d4ff" : "#ff2d55";
	G.shadowColor = isP ? "#00d4ff" : "#ff2d55";
	G.shadowBlur = 40;
	G.fillText("GOAL!", 0, -10);
	G.shadowBlur = 0;
	G.font = '500 13px "Rajdhani"';
	G.letterSpacing = "6px";
<<<<<<< HEAD
	G.fillStyle = isP ? "rgba(0,212,255,0.8)" : "rgba(255,45,85,0.8)";
	const scorerLabel =
		gameMode === "2p"
			? isP
				? "P1 SCORES"
				: "P2 SCORES"
			: isP
			? "YOU SCORE"
			: "CPU SCORES";
	G.fillText(scorerLabel, 0, 22);
	G.restore();

	goalFlash = Math.max(0, goalFlash - fs);
}

function drawSpeedUpMsg(fs) {
	if (speedUpTimer <= 0) return;
	const t = speedUpTimer / 130;
	const scale = t > 0.85 ? 0.5 + (1 - (t - 0.85) / 0.15) * 0.5 : 1;
	const alpha = t < 0.2 ? t / 0.2 : 1;
	G.save();
	G.globalAlpha = alpha;
	G.translate(W / 2, H / 2 - 60);
	G.scale(scale, scale);
	G.textAlign = "center";
	G.font = '900 34px "Orbitron"';
	G.fillStyle = "#000";
	G.fillText(speedUpMsg, 2, 2);
	const gFill = G.createLinearGradient(-100, -30, 100, 10);
	gFill.addColorStop(0, "#ffc940");
	gFill.addColorStop(1, "#ff6820");
	G.fillStyle = gFill;
	G.shadowColor = "#ffc940";
	G.shadowBlur = 24;
	G.fillText(speedUpMsg, 0, 0);
	G.restore();
	speedUpTimer = Math.max(0, speedUpTimer - fs);
=======
	G.fillStyle = isP ? "rgba(0,212,255,0.75)" : "rgba(255,45,85,0.75)";
	G.fillText(isP ? "YOU SCORE" : "CPU SCORES", 0, 22);
	G.restore();
	goalFlash--;
}

function updatePuckScaled(ts) {
	if (ts !== 1) {
		puck.vx *= ts;
		puck.vy *= ts;
	}
	updatePuck();
	if (ts !== 1 && state === "play") {
		puck.vx /= ts;
		puck.vy /= ts;
	}
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
}

// ── Utils ──
function clamp(v, a, b) {
	return Math.max(a, Math.min(b, v));
}
function lighten(hex, amt) {
<<<<<<< HEAD
	const r = parseInt(hex.slice(1, 3), 16);
	const g = parseInt(hex.slice(3, 5), 16);
	const b = parseInt(hex.slice(5, 7), 16);
=======
	const r = parseInt(hex.slice(1, 3), 16),
		g = parseInt(hex.slice(3, 5), 16),
		b = parseInt(hex.slice(5, 7), 16);
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	return `rgb(${clamp((r + amt * 255) | 0, 0, 255)},${clamp(
		(g + amt * 255) | 0,
		0,
		255
	)},${clamp((b + amt * 255) | 0, 0, 255)})`;
}
<<<<<<< HEAD
function darken(hex, amt) {
	const r = parseInt(hex.slice(1, 3), 16);
	const g = parseInt(hex.slice(3, 5), 16);
	const b = parseInt(hex.slice(5, 7), 16);
	return `rgb(${Math.max(0, (r - amt * 255) | 0)},${Math.max(
		0,
		(g - amt * 255) | 0
	)},${Math.max(0, (b - amt * 255) | 0)})`;
}

// ── Main Loop ──
let lastTime = performance.now();
function loop(now = performance.now()) {
	const dt = Math.min((now - lastTime) / 1000, 0.05);
	lastTime = now;
	const frameScale = dt * 60;
	tick += frameScale;

=======

// ── Main Loop ──
function drawSadFace() {
	const cx = W / 2,
		cy = H / 2 - 30;
	const r = 52;
	const pulse = 0.85 + Math.sin(tick * 0.05) * 0.15;
	G.save();
	G.globalAlpha = 0.82 * pulse;

	// Face circle
	G.fillStyle = "#1a0a0a";
	G.beginPath();
	G.arc(cx, cy, r, 0, Math.PI * 2);
	G.fill();
	G.strokeStyle = "#ff2d55";
	G.lineWidth = 3;
	G.shadowColor = "#ff2d55";
	G.shadowBlur = 18;
	G.beginPath();
	G.arc(cx, cy, r, 0, Math.PI * 2);
	G.stroke();
	G.shadowBlur = 0;

	// Eyes (X marks)
	G.strokeStyle = "#ff2d55";
	G.lineWidth = 3.5;
	G.lineCap = "round";
	[
		[-18, -12],
		[18, -12]
	].forEach(([ex, ey]) => {
		G.beginPath();
		G.moveTo(cx + ex - 7, cy + ey - 7);
		G.lineTo(cx + ex + 7, cy + ey + 7);
		G.stroke();
		G.beginPath();
		G.moveTo(cx + ex + 7, cy + ey - 7);
		G.lineTo(cx + ex - 7, cy + ey + 7);
		G.stroke();
	});

	// Sad mouth
	G.strokeStyle = "#ff2d55";
	G.lineWidth = 3.5;
	G.beginPath();
	G.arc(cx, cy + 28, 20, Math.PI * 0.15, Math.PI * 0.85, false);
	G.stroke();

	G.restore();
}

function loop() {
	tick++;
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	G.clearRect(0, 0, W, H);
	G.fillStyle = "#04060a";
	G.fillRect(0, 0, W, H);

<<<<<<< HEAD
	if (state !== "paused") {
		if (sloMo) sloMoAlpha = Math.min(sloMoAlpha + 0.055 * frameScale, 1);
		else sloMoAlpha = Math.max(sloMoAlpha - 0.07 * frameScale, 0);
		if (sloMoLabelTimer > 0) sloMoLabelTimer = Math.max(0, sloMoLabelTimer - frameScale);

		if (shakeAmt > 0.3) {
			shakeX = (Math.random() - 0.5) * shakeAmt * 2;
			shakeY = (Math.random() - 0.5) * shakeAmt * 2;
			shakeAmt *= Math.pow(0.72, frameScale);
		} else {
			shakeX = 0;
			shakeY = 0;
			shakeAmt = 0;
		}
	}

	const timeScale = sloMo ? 0.55 : 1;
	const simScale = frameScale * timeScale;

	if (state === "play" || state === "goal") {
		const SUBSTEPS = 4;
		const stepScale = simScale / SUBSTEPS;

		if (state === "play") {
			trail.push({
				x: puck.x,
				y: puck.y,
				spd: Math.hypot(puck.vx, puck.vy)
			});
			if (trail.length > 18) trail.shift();
		}

		for (let s = 0; s < SUBSTEPS; s++) {
			updatePlayer(stepScale);
			if (gameMode === "2p") updateP2Keyboard(stepScale);
			else updateCPU(stepScale);
			updatePuckSubstep(stepScale);
		}
		updateParticles(simScale);
		updateRings(simScale);
	}

	if (state !== "paused") {
		updateConfetti(frameScale);
=======
	// Slo-mo: fade vignette in/out
	if (sloMo) sloMoAlpha = Math.min(sloMoAlpha + 0.055, 1);
	else sloMoAlpha = Math.max(sloMoAlpha - 0.07, 0);
	if (sloMoIntro > 0) sloMoIntro--;
	if (sloMoLabelTimer > 0) sloMoLabelTimer--;

	const timeScale = sloMo ? 0.55 : 1;

	if (shakeAmt > 0.3) {
		shakeX = (Math.random() - 0.5) * shakeAmt * 2;
		shakeY = (Math.random() - 0.5) * shakeAmt * 2;
		shakeAmt *= 0.72;
	} else {
		shakeX = 0;
		shakeY = 0;
		shakeAmt = 0;
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	}

	G.save();
	G.translate(shakeX, shakeY);

	drawTable();
<<<<<<< HEAD
	drawRings();
=======

	if (state === "play" || state === "goal") {
		// Run physics sub-steps scaled by timeScale
		const steps = sloMo ? 1 : 1;
		for (let s = 0; s < steps; s++) {
			updatePlayer(timeScale);
			updateCPU(timeScale);
			updatePuckScaled(timeScale);
			updateParticles();
		}
	}
	updateConfetti();

>>>>>>> ff74f1158e4814973876e11125a5091754497d91
	drawParticles();
	drawPuck();
	drawMallet(cpu, "#2a0a0a", "#ff2d55");
	drawMallet(player, "#0a1a2a", "#00d4ff");
<<<<<<< HEAD
	drawRallyBadge();
	drawGoalFlash(state === "paused" ? 0 : frameScale);
	drawSpeedUpMsg(state === "paused" ? 0 : frameScale);
	drawConfetti();

	// Slo-mo cinematic overlay
	if (sloMoAlpha > 0) {
		const vig = G.createRadialGradient(CX, CY, H * 0.15, CX, CY, H * 0.75);
=======
	drawGoalFlash();
	drawSpeedUpMsg();
	drawConfetti();
	if (showSadFace) drawSadFace();

	// ── Slo-mo cinematic overlay ──
	if (sloMoAlpha > 0) {
		// Vignette
		const vig = G.createRadialGradient(
			W / 2,
			H / 2,
			H * 0.15,
			W / 2,
			H / 2,
			H * 0.75
		);
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		vig.addColorStop(0, "transparent");
		vig.addColorStop(1, `rgba(0,0,0,${0.65 * sloMoAlpha})`);
		G.fillStyle = vig;
		G.fillRect(0, 0, W, H);

<<<<<<< HEAD
=======
		// Letterbox bars
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		const barH = 32 * sloMoAlpha;
		G.fillStyle = `rgba(0,0,0,${0.88 * sloMoAlpha})`;
		G.fillRect(0, 0, W, barH);
		G.fillRect(0, H - barH, W, barH);

<<<<<<< HEAD
=======
		// Chromatic edges
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		G.save();
		G.globalAlpha = 0.15 * sloMoAlpha;
		G.fillStyle = "#ff0040";
		G.fillRect(0, 0, 5, H);
		G.fillRect(W - 5, 0, 5, H);
		G.fillStyle = "#0080ff";
		G.fillRect(5, 0, 5, H);
		G.fillRect(W - 10, 0, 5, H);
		G.restore();

<<<<<<< HEAD
=======
		// GAME POINT — only show while label timer is active, pinned to top bar
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
		if (sloMoLabelTimer > 0) {
			const fadeIn = Math.min(sloMoLabelTimer / 20, 1);
			const fadeOut = sloMoLabelTimer < 30 ? sloMoLabelTimer / 30 : 1;
			const alpha = fadeIn * fadeOut * sloMoAlpha;
			const pulse = 0.88 + Math.sin(tick * 0.12) * 0.12;

			G.save();
			G.globalAlpha = alpha * pulse;
			G.textAlign = "center";
			G.font = '900 16px "Orbitron"';
			G.fillStyle = "rgba(0,0,0,0.5)";
<<<<<<< HEAD
			G.fillText("⚡  GAME POINT  ⚡", CX + 1, barH * 0.72 + 1);
			G.fillStyle = "#ffc940";
			G.shadowColor = "#ffc940";
			G.shadowBlur = 14;
			G.fillText("⚡  GAME POINT  ⚡", CX, barH * 0.72);
=======
			G.fillText("⚡  GAME POINT  ⚡", W / 2 + 1, barH * 0.72 + 1);
			G.fillStyle = "#ffc940";
			G.shadowColor = "#ffc940";
			G.shadowBlur = 14;
			G.fillText("⚡  GAME POINT  ⚡", W / 2, barH * 0.72);
			G.shadowBlur = 0;
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
			G.restore();
		}
	}

	G.restore();
	requestAnimationFrame(loop);
}

<<<<<<< HEAD
requestAnimationFrame(loop);
=======
function drawSpeedUpMsg() {
	if (speedUpTimer <= 0) return;
	const t = speedUpTimer / 130;
	// Slam in fast, hold, then fade
	const scale = t > 0.85 ? 0.5 + (1 - (t - 0.85) / 0.15) * 0.5 : 1;
	const alpha = t < 0.2 ? t / 0.2 : 1;
	G.save();
	G.globalAlpha = alpha;
	G.translate(W / 2, H / 2 - 60);
	G.scale(scale, scale);
	G.textAlign = "center";
	// Chunky outline
	G.font = '900 34px "Orbitron"';
	G.fillStyle = "#000";
	G.fillText(speedUpMsg, 2, 2);
	// Gradient fill — gold to orange
	const grd = G.createLinearGradient(-100, -30, 100, 10);
	grd.addColorStop(0, "#ffc940");
	grd.addColorStop(1, "#ff6820");
	G.fillStyle = grd;
	G.shadowColor = "#ffc940";
	G.shadowBlur = 24;
	G.fillText(speedUpMsg, 0, 0);
	G.restore();
	speedUpTimer--;
}

loop();
startGame();
>>>>>>> ff74f1158e4814973876e11125a5091754497d91
