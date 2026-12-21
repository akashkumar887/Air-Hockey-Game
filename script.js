const CV = document.getElementById("c");
const G = CV.getContext("2d");
const W = 760;
const H = 520;
const outerEl = document.getElementById("outer");
let tableCanvas = null;

function resizeCanvas() {
	const dpr = Math.min(window.devicePixelRatio || 1, 2);
	CV.width = Math.round(W * dpr);
	CV.height = Math.round(H * dpr);
	G.setTransform(dpr, 0, 0, dpr, 0, 0);

	const scale = Math.min(window.innerWidth / 1080, window.innerHeight / 550, 1);
	outerEl.style.transform = scale < 1 ? `scale(${scale})` : "";

	buildTableCache(dpr);
}
window.addEventListener("resize", resizeCanvas);

// ── DOM refs ──
const arenaEl = document.getElementById("arena");
const readyEl = document.getElementById("ready-screen");
const pauseEl = document.getElementById("pause-screen");
const gameoverEl = document.getElementById("gameover-screen");
const goWho = document.getElementById("go-who");
const goFinal = document.getElementById("go-final");
const goWinsEl = document.getElementById("go-wins");
const goFace = document.getElementById("go-face");
const p1NameEl = document.getElementById("p1-name");
const p2NameEl = document.getElementById("p2-name");
const diffGroupEl = document.getElementById("diff-group");
const controlsHintEl = document.getElementById("ready-controls-hint");
const muteBtn = document.getElementById("mute-btn");
const pauseBtn = document.getElementById("pause-btn");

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
	if (!audioCtx) {
		audioCtx = new (window.AudioContext || window.webkitAudioContext)();
	}
	if (audioCtx.state === "suspended") audioCtx.resume();
	return audioCtx;
}
function mkNoise(ctx, dur) {
	const b = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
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

	if (type === "hit") {
		const n = mkNoise(ctx, 0.07);
		const bp = ctx.createBiquadFilter();
		bp.type = "bandpass";
		bp.frequency.value = 900 + speed * 160 + Math.random() * 350;
		bp.Q.value = 2 + Math.random() * 2.5;
		const g = ctx.createGain();
		g.gain.setValueAtTime(0.38 + Math.min(speed / 20, 0.35), t);
		g.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
		n.connect(bp);
		bp.connect(g);
		g.connect(out);
		n.start(t);
		n.stop(t + 0.07);
	} else if (type === "wall") {
		const n = mkNoise(ctx, 0.04);
		const hp = ctx.createBiquadFilter();
		hp.type = "highpass";
		hp.frequency.value = 1400 + Math.random() * 600;
		const g = ctx.createGain();
		g.gain.setValueAtTime(0.22, t);
		g.gain.exponentialRampToValueAtTime(0.001, t + 0.032);
		n.connect(hp);
		hp.connect(g);
		g.connect(out);
		n.start(t);
		n.stop(t + 0.04);
	} else if (type === "goal") {
		const sub = ctx.createOscillator();
		const sg = ctx.createGain();
		sub.type = "sine";
		sub.frequency.setValueAtTime(60, t);
		sub.frequency.exponentialRampToValueAtTime(28, t + 0.25);
		sg.gain.setValueAtTime(0.55, t);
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
				const o = ctx.createOscillator();
				const g = ctx.createGain();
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
	} else if (type === "speedup") {
		const n = mkNoise(ctx, 0.4);
		const bp = ctx.createBiquadFilter();
		bp.type = "bandpass";
		bp.Q.value = 5;
		bp.frequency.setValueAtTime(300, t);
		bp.frequency.exponentialRampToValueAtTime(3000, t + 0.38);
		const g = ctx.createGain();
		g.gain.setValueAtTime(0.22, t);
		g.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
		n.connect(bp);
		bp.connect(g);
		g.connect(out);
		n.start(t);
		n.stop(t + 0.4);
	} else if (type === "slomo_in") {
		const o = ctx.createOscillator();
		const g = ctx.createGain();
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
	for (let i = 0; i < 140; i++) {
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
function updateConfetti(fs) {
	for (let i = confetti.length - 1; i >= 0; i--) {
		const c = confetti[i];
		c.x += c.vx * fs;
		c.y += c.vy * fs;
		c.vy += 0.08 * fs;
		c.vx *= Math.pow(0.99, fs);
		c.rot += c.rotV * fs;
		if (c.y > H + 20) c.life -= 0.05 * fs;
		if (c.life <= 0) confetti.splice(i, 1);
	}
}
function drawConfetti() {
	confetti.forEach((c) => {
		G.save();
		G.globalAlpha = Math.max(0, c.life);
		G.translate(c.x, c.y);
		G.rotate(c.rot);
		G.fillStyle = c.col;
		G.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
		G.restore();
	});
}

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
const PUCK_R = 14;
const MALLET_R = 24;
const MAX_SCORE = 7;
const FRICTION = 0.995;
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

// ── Match stats ──
const stats = {
	p: { goals: 0, streak: 0, bestStreak: 0, topSpeed: 0, powerHits: 0 },
	cpu: { goals: 0, streak: 0, bestStreak: 0, topSpeed: 0, powerHits: 0 },
	rallyHits: 0
};
function resetStats() {
	stats.p = { goals: 0, streak: 0, bestStreak: 0, topSpeed: 0, powerHits: 0 };
	stats.cpu = { goals: 0, streak: 0, bestStreak: 0, topSpeed: 0, powerHits: 0 };
	stats.rallyHits = 0;
}

const score = { p: 0, cpu: 0 };

// ── Entities ──
const puck = { x: CX, y: CY, vx: 0, vy: 0, r: PUCK_R };
const trail = [];

const player = {
	x: TABLE_X + 120,
	y: CY,
	r: MALLET_R,
	pvx: 0,
	pvy: 0
};

const cpu = {
	x: W - TABLE_X - 120,
	y: CY,
	r: MALLET_R,
	vx: 0,
	vy: 0,
	mistakeTimer: 0,
	errorY: 0,
	hitCool: 0
};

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

function sparkLine(x1, y1, x2, y2, col, n = 8) {
	for (let i = 0; i < n; i++) {
		const t = Math.random();
		const x = x1 + (x2 - x1) * t + (Math.random() - 0.5) * 10;
		const y = y1 + (y2 - y1) * t + (Math.random() - 0.5) * 10;
		const a = Math.random() * Math.PI * 2;
		const s = 1 + Math.random() * 3;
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
CV.addEventListener("touchend", handleTouches, { passive: false });
CV.addEventListener("touchcancel", handleTouches, { passive: false });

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
		if (document.activeElement && document.activeElement.tagName === "BUTTON") return;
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
	const showPause = state === "play" || state === "paused" || state === "goal";
	pauseBtn.classList.toggle("hidden", !showPause);
	pauseBtn.innerHTML =
		state === "paused"
			? '<i class="fa-solid fa-play"></i>'
			: '<i class="fa-solid fa-pause"></i>';
	if (document.activeElement && document.activeElement.tagName === "BUTTON") {
		document.activeElement.blur();
	}
}

// ── Game Flow ──
function startGame() {
	clearPendingTimers();
	score.p = 0;
	score.cpu = 0;
	resetStats();
	puckSpeedMult = 1.0;
	lastSpeedUpAt = 0;
	speedUpMsg = "";
	speedUpTimer = 0;
	sloMo = false;
	sloMoAlpha = 0;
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
}

function resetRound(server) {
	trail.length = 0;
	puck.x = CX;
	puck.y = CY;
	puck.vx = 0;
	puck.vy = 0;

	player.x = TABLE_X + 120;
	player.y = CY;
	player.pvx = 0;
	player.pvy = 0;
	rawMouseX = player.x;
	rawMouseY = player.y;

	cpu.x = W - TABLE_X - 120;
	cpu.y = CY;
	cpu.vx = 0;
	cpu.vy = 0;
	cpu.mistakeTimer = 0;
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
}

function goalScored(who) {
	if (state !== "play") return;
	state = "goal";
	goalWho = who;
	goalFlash = 150;
	goalMsgScale = 0;
	playSound("goal");

	const ws = stats[who];
	const ls = stats[who === "p" ? "cpu" : "p"];
	ws.goals++;
	ws.streak++;
	ws.bestStreak = Math.max(ws.bestStreak, ws.streak);
	ls.streak = 0;

	score[who]++;
	popScoreEl(who === "p" ? DOM.scoreP : DOM.scoreCPU);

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
			}
			gameoverEl.classList.add("on");
		} else {
			resetRound(who === "p" ? "cpu" : "p");
			state = "play";
		}
	}, 1450);
}

function shake(amt) {
	shakeAmt = Math.max(shakeAmt, amt);
}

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
		const lerp = 1 - Math.exp(-0.95 * stepScale);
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
		const lerp = 1 - Math.exp(-0.95 * stepScale);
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

	const nearTopWall = cpu.y < minY + 20;
	const nearBottomWall = cpu.y > maxY - 20;
	const nearSideWall = cpu.x > maxX - 20;
	const cornered = (nearTopWall || nearBottomWall) && nearSideWall;
	const farFromHome = Math.hypot(cpu.x - homeX, cpu.y - CY) > 150;

	let tx;
	let ty;

	if (cornered || (farFromHome && !puckHeadingToMe)) {
		tx = homeX;
		ty = CY;
	} else if (puckOnMySide && puckHeadingToMe) {
		const frames = Math.max(
			1,
			Math.min((cpu.x - puck.x) / Math.max(0.5, puck.vx), 60)
		);
		tx = clamp(puck.x + puck.vx * frames * cfg.react, minX, maxX);
		ty = clamp(puck.y + puck.vy * frames * cfg.react + err, minY, maxY);
	} else if (puckOnMySide) {
		tx = clamp(puck.x - 10, minX, maxX - 30);
		ty = clamp(puck.y + err, minY, maxY);
	} else {
		tx = homeX;
		ty = clamp(puck.y * 0.5 + CY * 0.5 + err * 0.3, minY, maxY);
	}

	const prevX = cpu.x;
	const prevY = cpu.y;
	const dx = tx - cpu.x;
	const dy = ty - cpu.y;
	const dist = Math.hypot(dx, dy);
	if (dist > 0.1) {
		const step = Math.min(dist, cfg.speed * stepScale);
		cpu.x += (dx / dist) * step;
		cpu.y += (dy / dist) * step;
	}
	cpu.x = clamp(cpu.x, minX, maxX);
	cpu.y = clamp(cpu.y, minY, maxY);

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
	if (spd < 0.25) {
		puck.vx += (Math.random() - 0.5) * 0.08 * stepScale;
		puck.vy += (Math.random() - 0.5) * 0.08 * stepScale;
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
		sparkLine(puck.x - 20, ty, puck.x + 20, ty, "#00d4ff");
	}
	if (puck.y + puck.r > ty + th) {
		puck.y = ty + th - puck.r;
		puck.vy = -Math.abs(puck.vy) * WALL_BOUNCE;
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
	}

	circleMalletCollide(puck, player, true);
	circleMalletCollide(puck, cpu, false);

	// Re-clamp to table bounds in case mallet pushed puck into a wall
	puck.y = clamp(puck.y, ty + puck.r, ty + th - puck.r);
	if (puck.y <= GOAL_Y1 + 2 || puck.y >= GOAL_Y2 - 2) {
		puck.x = clamp(puck.x, tx + puck.r, tx + tw - puck.r);
	}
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

	const onCpuCool = !isPlayer && gameMode === "cpu" && cpu.hitCool > 0;

	const mvx = isPlayer ? clamp(player.pvx * 1.35, -18, 18) : clamp(mallet.vx * 1.25, -16, 16);
	const mvy = isPlayer ? clamp(player.pvy * 1.35, -18, 18) : clamp(mallet.vy * 1.25, -16, 16);

	const relVX = pk.vx - mvx;
	const relVY = pk.vy - mvy;
	const dot = relVX * nx + relVY * ny;
	if (dot >= 0) return;

	const restitution = onCpuCool ? 0.85 : isPlayer ? 1.2 : 1.15;
	const impulse = -(1 + restitution) * dot;
	pk.vx += impulse * nx;
	pk.vy += impulse * ny;

	const spd = Math.hypot(pk.vx, pk.vy);
	const cap = (isPlayer ? 21 : 18) * puckSpeedMult;
	if (spd > cap) {
		pk.vx = (pk.vx / spd) * cap;
		pk.vy = (pk.vy / spd) * cap;
	}

	if (onCpuCool) return;
	if (!isPlayer && gameMode === "cpu") cpu.hitCool = 6;

	const who = isPlayer ? "p" : "cpu";
	stats.rallyHits++;
	const mphSpd = Math.round(spd * 4);
	if (mphSpd > stats[who].topSpeed) stats[who].topSpeed = mphSpd;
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

function roundRectPath(ctx, x, y, w, h, r) {
	ctx.beginPath();
	ctx.moveTo(x + r, y);
	ctx.lineTo(x + w - r, y);
	ctx.quadraticCurveTo(x + w, y, x + w, y + r);
	ctx.lineTo(x + w, y + h - r);
	ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
	ctx.lineTo(x + r, y + h);
	ctx.quadraticCurveTo(x, y + h, x, y + h - r);
	ctx.lineTo(x, y + r);
	ctx.quadraticCurveTo(x, y, x + r, y);
	ctx.closePath();
}

function buildTableCache(dpr) {
	if (!tableCanvas) tableCanvas = document.createElement("canvas");
	tableCanvas.width = Math.round(W * dpr);
	tableCanvas.height = Math.round(H * dpr);
	const tg = tableCanvas.getContext("2d");
	tg.setTransform(dpr, 0, 0, dpr, 0, 0);

	const tx = TABLE_X;
	const ty = TABLE_Y;
	const tw = TABLE_W;
	const th = TABLE_H;

	// Outer glow
	tg.save();
	tg.shadowColor = "rgba(0,180,255,0.2)";
	tg.shadowBlur = 28;
	tg.strokeStyle = "rgba(0,180,255,0.25)";
	tg.lineWidth = 3;
	roundRectPath(tg, tx - 4, ty - 4, tw + 8, th + 8, 14);
	tg.stroke();
	tg.restore();

	// Table surface
	const surf = tg.createLinearGradient(tx, ty, tx, ty + th);
	surf.addColorStop(0, "#0a1a2e");
	surf.addColorStop(0.5, "#071422");
	surf.addColorStop(1, "#0a1a2e");
	tg.fillStyle = surf;
	roundRectPath(tg, tx, ty, tw, th, 10);
	tg.fill();

	// Air holes
	tg.save();
	tg.globalAlpha = 0.055;
	tg.fillStyle = "#4af";
	for (let gx = tx + 18; gx < tx + tw - 10; gx += 18) {
		for (let gy = ty + 18; gy < ty + th - 10; gy += 18) {
			tg.beginPath();
			tg.arc(gx, gy, 1.8, 0, Math.PI * 2);
			tg.fill();
		}
	}
	tg.restore();

	// Center circle
	tg.save();
	tg.strokeStyle = "rgba(0,212,255,0.16)";
	tg.lineWidth = 2;
	tg.setLineDash([6, 6]);
	tg.beginPath();
	tg.arc(CX, CY, 60, 0, Math.PI * 2);
	tg.stroke();
	tg.setLineDash([]);
	tg.restore();

	// Center line
	tg.save();
	tg.strokeStyle = "rgba(0,212,255,0.12)";
	tg.lineWidth = 2;
	tg.setLineDash([8, 8]);
	tg.beginPath();
	tg.moveTo(CX, ty + 2);
	tg.lineTo(CX, ty + th - 2);
	tg.stroke();
	tg.setLineDash([]);
	tg.restore();

	// Center dot
	tg.save();
	tg.shadowColor = "rgba(0,212,255,0.5)";
	tg.shadowBlur = 8;
	tg.fillStyle = "rgba(0,212,255,0.4)";
	tg.beginPath();
	tg.arc(CX, CY, 5, 0, Math.PI * 2);
	tg.fill();
	tg.restore();

	// Rails
	const rt = tg.createLinearGradient(0, ty, 0, ty + 12);
	rt.addColorStop(0, "#1a4a6e");
	rt.addColorStop(0.6, "#0e2a40");
	rt.addColorStop(1, "#0a1a2e");
	tg.fillStyle = rt;
	tg.fillRect(tx, ty, tw, 8);

	const rb = tg.createLinearGradient(0, ty + th - 8, 0, ty + th);
	rb.addColorStop(0, "#0a1a2e");
	rb.addColorStop(0.4, "#0e2a40");
	rb.addColorStop(1, "#1a4a6e");
	tg.fillStyle = rb;
	tg.fillRect(tx, ty + th - 8, tw, 8);

	// Rail glow lines
	tg.save();
	tg.shadowColor = "#00d4ff";
	tg.shadowBlur = 10;
	tg.strokeStyle = "rgba(0,212,255,0.7)";
	tg.lineWidth = 2;
	tg.beginPath();
	tg.moveTo(tx + 2, ty + 2);
	tg.lineTo(tx + tw - 2, ty + 2);
	tg.stroke();
	tg.beginPath();
	tg.moveTo(tx + 2, ty + th - 2);
	tg.lineTo(tx + tw - 2, ty + th - 2);
	tg.stroke();
	tg.restore();

	// Left goal
	tg.save();
	tg.shadowColor = "#00d4ff";
	tg.shadowBlur = 14;
	tg.strokeStyle = "rgba(0,212,255,0.7)";
	tg.lineWidth = 2.5;
	tg.beginPath();
	tg.moveTo(tx, GOAL_Y1);
	tg.lineTo(tx - GOAL_DEPTH, GOAL_Y1);
	tg.stroke();
	tg.beginPath();
	tg.moveTo(tx, GOAL_Y2);
	tg.lineTo(tx - GOAL_DEPTH, GOAL_Y2);
	tg.stroke();
	tg.strokeStyle = "rgba(0,212,255,0.3)";
	tg.lineWidth = 1.5;
	tg.beginPath();
	tg.moveTo(tx - GOAL_DEPTH, GOAL_Y1);
	tg.lineTo(tx - GOAL_DEPTH, GOAL_Y2);
	tg.stroke();
	tg.restore();

	// Right goal
	tg.save();
	tg.shadowColor = "#ff2d55";
	tg.shadowBlur = 14;
	tg.strokeStyle = "rgba(255,45,85,0.7)";
	tg.lineWidth = 2.5;
	tg.beginPath();
	tg.moveTo(tx + tw, GOAL_Y1);
	tg.lineTo(tx + tw + GOAL_DEPTH, GOAL_Y1);
	tg.stroke();
	tg.beginPath();
	tg.moveTo(tx + tw, GOAL_Y2);
	tg.lineTo(tx + tw + GOAL_DEPTH, GOAL_Y2);
	tg.stroke();
	tg.strokeStyle = "rgba(255,45,85,0.3)";
	tg.lineWidth = 1.5;
	tg.beginPath();
	tg.moveTo(tx + tw + GOAL_DEPTH, GOAL_Y1);
	tg.lineTo(tx + tw + GOAL_DEPTH, GOAL_Y2);
	tg.stroke();
	tg.restore();

	// Goal posts
	[GOAL_Y1, GOAL_Y2].forEach((gy) => {
		tg.save();
		tg.shadowColor = "#00d4ff";
		tg.shadowBlur = 12;
		tg.fillStyle = "#00d4ff";
		tg.beginPath();
		tg.arc(tx, gy, GOAL_POST_R, 0, Math.PI * 2);
		tg.fill();
		tg.restore();

		tg.save();
		tg.shadowColor = "#ff2d55";
		tg.shadowBlur = 12;
		tg.fillStyle = "#ff2d55";
		tg.beginPath();
		tg.arc(tx + tw, gy, GOAL_POST_R, 0, Math.PI * 2);
		tg.fill();
		tg.restore();
	});
}

function drawTable() {
	if (tableCanvas) {
		G.drawImage(tableCanvas, 0, 0, W, H);
	}
}

function getPuckAccent(spd) {
	if (spd > 15) return "#ff2d55";
	if (spd > 10) return "#ffc940";
	return "#00d4ff";
}

function drawPuck() {
	trail.forEach((t) => {
		const r = t.life * 9 * Math.min(t.spd / 6, 1);
		if (r < 0.5) return;
		const tCol = getPuckAccent(t.spd);
		G.save();
		G.globalAlpha = t.life * 0.5 * Math.min(t.spd / 5, 1);
		G.fillStyle = grd(t.x, t.y, 0, r * 2, tCol, "transparent");
		G.beginPath();
		G.arc(t.x, t.y, r * 2.2, 0, Math.PI * 2);
		G.fill();
		G.restore();
	});

	const bx = puck.x;
	const by = puck.y;
	const br = puck.r;
	const spd = Math.hypot(puck.vx, puck.vy);
	const accent = getPuckAccent(spd);

	G.save();
	G.shadowColor = accent;
	G.shadowBlur = 22 + spd * 1.4;
	G.fillStyle = grd(bx, by, 0, br + 8, `${accent}33`, "transparent");
	G.beginPath();
	G.arc(bx, by, br + 14, 0, Math.PI * 2);
	G.fill();
	G.restore();

	G.fillStyle = grd(bx - br * 0.3, by - br * 0.3, br * 0.1, br, "#ffffff", "#cccccc");
	G.beginPath();
	G.arc(bx, by, br, 0, Math.PI * 2);
	G.fill();

	G.save();
	G.shadowColor = accent;
	G.shadowBlur = 8;
	G.strokeStyle = accent;
	G.lineWidth = 2.5;
	G.beginPath();
	G.arc(bx, by, br - 1, 0, Math.PI * 2);
	G.stroke();
	G.restore();

	G.strokeStyle = `${accent}55`;
	G.lineWidth = 1;
	G.beginPath();
	G.arc(bx, by, br * 0.55, 0, Math.PI * 2);
	G.stroke();

	G.fillStyle = "rgba(255,255,255,0.17)";
	G.beginPath();
	G.ellipse(bx - br * 0.28, by - br * 0.3, br * 0.38, br * 0.22, -0.4, 0, Math.PI * 2);
	G.fill();
}

function drawMallet(m, col, glowCol) {
	const mx = m.x;
	const my = m.y;
	const mr = m.r;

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

	G.save();
	G.globalAlpha = 0.45;
	G.fillStyle = "rgba(0,0,0,0.7)";
	G.beginPath();
	G.ellipse(mx + 3, my + 4, mr, mr * 0.85, 0, 0, Math.PI * 2);
	G.fill();
	G.restore();

	const skirtG = G.createRadialGradient(mx - mr * 0.2, my - mr * 0.2, mr * 0.1, mx, my, mr);
	skirtG.addColorStop(0, lighten(col, 0.12));
	skirtG.addColorStop(0.65, col);
	skirtG.addColorStop(1, darken(col, 0.45));
	G.fillStyle = skirtG;
	G.beginPath();
	G.arc(mx, my, mr, 0, Math.PI * 2);
	G.fill();

	G.save();
	G.shadowColor = glowCol;
	G.shadowBlur = 12;
	G.strokeStyle = glowCol;
	G.lineWidth = 2.5;
	G.beginPath();
	G.arc(mx, my, mr - 1.5, 0, Math.PI * 2);
	G.stroke();
	G.restore();

	const grooveR = mr * 0.72;
	G.strokeStyle = "rgba(0,0,0,0.55)";
	G.lineWidth = 3;
	G.beginPath();
	G.arc(mx, my, grooveR, 0, Math.PI * 2);
	G.stroke();

	G.strokeStyle = "rgba(255,255,255,0.08)";
	G.lineWidth = 1;
	G.beginPath();
	G.arc(mx, my, grooveR + 1.5, 0, Math.PI * 2);
	G.stroke();

	const domeR = mr * 0.62;
	const domeG = G.createRadialGradient(mx - domeR * 0.3, my - domeR * 0.35, 0, mx, my, domeR);
	domeG.addColorStop(0, lighten(col, 0.35));
	domeG.addColorStop(0.5, lighten(col, 0.1));
	domeG.addColorStop(1, darken(col, 0.2));
	G.fillStyle = domeG;
	G.beginPath();
	G.arc(mx, my, domeR, 0, Math.PI * 2);
	G.fill();

	G.save();
	G.shadowColor = glowCol;
	G.shadowBlur = 14;
	G.fillStyle = glowCol;
	G.beginPath();
	G.arc(mx, my, 4.5, 0, Math.PI * 2);
	G.fill();
	G.restore();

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
}

function drawParticles() {
	particles.forEach((p) => {
		G.save();
		G.globalAlpha = Math.max(0, Math.pow(p.life, 1.4) * 0.9);
		if (p.glow) {
			G.shadowColor = p.col;
			G.shadowBlur = 10;
		}
		G.fillStyle = p.col;
		G.beginPath();
		G.arc(p.x, p.y, Math.max(0.2, p.size * p.life), 0, Math.PI * 2);
		G.fill();
		G.restore();
	});
}

function updateParticles(fs) {
	for (let i = particles.length - 1; i >= 0; i--) {
		const p = particles[i];
		p.x += p.vx * fs;
		p.y += p.vy * fs;
		p.vy += p.gravity * fs;
		p.vx *= Math.pow(0.96, fs);
		p.life -= 0.028 * fs;
		if (p.life <= 0) particles.splice(i, 1);
	}
}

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

	G.save();
	G.globalAlpha = Math.min(prog * 3, 0.16);
	G.fillStyle = isP ? "#00d4ff" : "#ff2d55";
	G.fillRect(0, 0, W, H);
	G.restore();

	goalMsgScale = Math.min(goalMsgScale + 0.12 * fs, 1);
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
}

// ── Utils ──
function clamp(v, a, b) {
	return Math.max(a, Math.min(b, v));
}
function lighten(hex, amt) {
	const r = parseInt(hex.slice(1, 3), 16);
	const g = parseInt(hex.slice(3, 5), 16);
	const b = parseInt(hex.slice(5, 7), 16);
	return `rgb(${clamp((r + amt * 255) | 0, 0, 255)},${clamp(
		(g + amt * 255) | 0,
		0,
		255
	)},${clamp((b + amt * 255) | 0, 0, 255)})`;
}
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
	requestAnimationFrame(loop);
	const dt = Math.max(0, Math.min((now - lastTime) / 1000, 0.05));
	lastTime = now;
	const frameScale = dt * 60;
	tick += frameScale;

	G.clearRect(0, 0, W, H);
	G.fillStyle = "#04060a";
	G.fillRect(0, 0, W, H);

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
			for (let i = trail.length - 1; i >= 0; i--) {
				trail[i].life -= 0.055 * simScale;
				if (trail[i].life <= 0) trail.splice(i, 1);
			}
			const lastTrail = trail[trail.length - 1];
			if (!lastTrail || Math.hypot(puck.x - lastTrail.x, puck.y - lastTrail.y) > 2) {
				trail.push({
					x: puck.x,
					y: puck.y,
					spd: Math.hypot(puck.vx, puck.vy),
					life: 1
				});
			}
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
	}

	G.save();
	G.translate(shakeX, shakeY);

	drawTable();
	drawRings();
	drawParticles();
	drawPuck();
	drawMallet(cpu, "#2a0a0a", "#ff2d55");
	drawMallet(player, "#0a1a2a", "#00d4ff");
	drawRallyBadge();
	drawGoalFlash(state === "paused" ? 0 : frameScale);
	drawSpeedUpMsg(state === "paused" ? 0 : frameScale);
	drawConfetti();

	// Slo-mo cinematic overlay
	if (sloMoAlpha > 0) {
		const vig = G.createRadialGradient(CX, CY, H * 0.15, CX, CY, H * 0.75);
		vig.addColorStop(0, "transparent");
		vig.addColorStop(1, `rgba(0,0,0,${0.65 * sloMoAlpha})`);
		G.fillStyle = vig;
		G.fillRect(0, 0, W, H);

		const barH = 32 * sloMoAlpha;
		G.fillStyle = `rgba(0,0,0,${0.88 * sloMoAlpha})`;
		G.fillRect(0, 0, W, barH);
		G.fillRect(0, H - barH, W, barH);

		G.save();
		G.globalAlpha = 0.15 * sloMoAlpha;
		G.fillStyle = "#ff0040";
		G.fillRect(0, 0, 5, H);
		G.fillRect(W - 5, 0, 5, H);
		G.fillStyle = "#0080ff";
		G.fillRect(5, 0, 5, H);
		G.fillRect(W - 10, 0, 5, H);
		G.restore();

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
			G.fillText("⚡  GAME POINT  ⚡", CX + 1, barH * 0.72 + 1);
			G.fillStyle = "#ffc940";
			G.shadowColor = "#ffc940";
			G.shadowBlur = 14;
			G.fillText("⚡  GAME POINT  ⚡", CX, barH * 0.72);
			G.restore();
		}
	}

	G.restore();
}

resizeCanvas();
updateCursorState();
requestAnimationFrame(loop);
