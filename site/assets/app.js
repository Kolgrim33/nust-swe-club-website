/* NUST SWE Club — shared behaviour: nav/footer, cinematic fx, reveals, counters, graph, join form */
const CONFIG = {
  // EDIT THESE once real: they feed the home-page numbers and the Join page next step.
  stats: { members: 0, projects: 0, events: 0 },
  whatsapp: "",   // e.g. "https://chat.whatsapp.com/XXXX"
  discord: "",    // e.g. "https://discord.gg/XXXX"
  github: "",     // GitHub organisation URL
  firebase: {
    apiKey: "AIzaSyD6hC_Slp83aeOP1gtRX3jloihEwEpzlCQ",
    authDomain: "nust-swe-club.firebaseapp.com",
    projectId: "nust-swe-club",
    storageBucket: "nust-swe-club.firebasestorage.app",
    messagingSenderId: "565177377941",
    appId: "1:565177377941:web:fb6d77843211ccd31d279c"
  }
};

const PAGES = [["/", "Home"], ["/projects", "Projects"], ["/events", "Events"], ["/about", "About"], ["/team", "Team"], ["/join", "Join"]];
const path = location.pathname.replace(/\.html$/, "").replace(/\/index$/, "/") || "/";
const on = (p) => (p === path || (p !== "/" && path.startsWith(p)));

function chrome() {
  const body = document.body;
  body.classList.add("loading");
  body.insertAdjacentHTML("afterbegin", `
    <div id="loader"><img src="/assets/logo1.png" alt=""></div>
    <div class="bar t"></div><div class="bar b"></div>
    <canvas id="fx" aria-hidden="true"></canvas><div id="cursor" aria-hidden="true"></div>
    <div id="grain" aria-hidden="true"></div><div id="vignette" aria-hidden="true"></div>
    <nav id="nav"><div class="wrap">
      <a class="brand" href="/" aria-label="NUST SWE Club home"><img src="/assets/logo2.png" alt="NUST SWE Club"></a>
      <ul id="menu">${PAGES.map(([h, n]) => `<li><a href="${h}" class="${on(h) ? "on" : ""}">${n}</a></li>`).join("")}</ul>
      <a class="btn sm cta" href="/join">Join the club</a>
      <button class="burger" id="burger" aria-label="Menu" aria-expanded="false">☰</button>
    </div></nav>`);
  body.insertAdjacentHTML("beforeend", `
    <footer><div class="wrap">
      <div><img src="/assets/logo1.png" alt="NUST SWE Club"><p style="margin-top:14px;max-width:300px">Learn it. Build it. Ship it.<br>Software engineering at NUST.</p></div>
      <ul>${PAGES.map(([h, n]) => `<li><a href="${h}">${n}</a></li>`).join("")}</ul>
      <ul class="mono"><li>© ${new Date().getFullYear()} NUST SWE Club</li>${CONFIG.github ? `<li><a href="${CONFIG.github}">GitHub</a></li>` : ""}${CONFIG.discord ? `<li><a href="${CONFIG.discord}">Discord</a></li>` : ""}</ul>
    </div></footer>`);

  const nav = document.getElementById("nav"), menu = document.getElementById("menu"), burger = document.getElementById("burger");
  const sc = () => nav.classList.toggle("solid", scrollY > 30); sc(); addEventListener("scroll", sc, { passive: true });
  burger.onclick = () => { const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); burger.textContent = o ? "✕" : "☰"; body.classList.toggle("noscroll", o); };
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) { menu.classList.remove("open"); body.classList.remove("noscroll"); } });
  addEventListener("load", () => setTimeout(() => body.classList.remove("loading"), 650));
  setTimeout(() => body.classList.remove("loading"), 2500); // safety
}

function fx() {
  const c = document.getElementById("fx"), x = c.getContext("2d");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let W, H, cols, drops; const glyphs = "01{}[]<>/=+;#$&*SWEUST".split("");
  const size = innerWidth < 640 ? 20 : 16; // fewer columns on phones
  const resize = () => { W = c.width = innerWidth; H = c.height = innerHeight; cols = Math.ceil(W / size); drops = Array.from({ length: cols }, () => Math.random() * -60); };
  resize(); addEventListener("resize", resize);
  setInterval(() => {
    x.fillStyle = "rgba(0,0,0,.12)"; x.fillRect(0, 0, W, H);
    x.font = size + "px JetBrains Mono, monospace";
    for (let i = 0; i < cols; i++) {
      if (drops[i] > 0) { x.fillStyle = Math.random() > .96 ? "#fff" : "rgba(255,255,255,.35)"; x.fillText(glyphs[(Math.random() * glyphs.length) | 0], i * size, drops[i] * size); }
      if (drops[i] * size > H && Math.random() > .975) drops[i] = 0;
      drops[i] += .5;
    }
  }, 60);
  const cur = document.getElementById("cursor");
  addEventListener("pointermove", (e) => { cur.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; }, { passive: true });
}

function reveals() {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll(".rv").forEach((el) => io.observe(el));
  document.querySelectorAll(".card").forEach((cd) => cd.addEventListener("pointermove", (e) => { const r = cd.getBoundingClientRect(); cd.style.setProperty("--mx", e.clientX - r.left + "px"); cd.style.setProperty("--my", e.clientY - r.top + "px"); }));
  // counters
  const co = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; co.unobserve(e.target);
    const k = e.target.dataset.stat, to = CONFIG.stats[k] || 0, t0 = performance.now();
    const step = (t) => { const p = Math.min((t - t0) / 1600, 1); e.target.textContent = Math.round(to * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .5 });
  document.querySelectorAll("[data-stat]").forEach((el) => co.observe(el));
  // typed line
  const ty = document.querySelector("[data-type]");
  if (ty) { const full = ty.dataset.type; let i = 0; ty.textContent = ""; ty.classList.add("typed"); setTimeout(function t() { ty.textContent = full.slice(0, ++i); if (i < full.length) setTimeout(t, 45); }, 1800); }
}

function graph() {
  const g = document.getElementById("graph"); if (!g) return;
  // Illustrative pattern (deterministic) until wired to the club's GitHub organisation.
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const weeks = 52; let html = "";
  for (let w = 0; w < weeks; w++) for (let d = 0; d < 7; d++) {
    const bias = .35 + .45 * Math.sin(w / 5) ** 2, v = rnd() < bias ? Math.ceil(rnd() * 4) : 0;
    html += `<i data-l="${v}" style="animation-delay:${(w * 18 + d * 4)}ms"></i>`;
  }
  g.innerHTML = html;
}

async function join() {
  const f = document.getElementById("joinForm"); if (!f) return;
  const msg = document.getElementById("msg");
  f.addEventListener("submit", async (e) => {
    e.preventDefault(); msg.textContent = "";
    const fd = new FormData(f);
    if (fd.get("website")) return; // honeypot
    const data = {
      name: String(fd.get("name") || "").trim().slice(0, 100),
      faculty: String(fd.get("faculty") || "").trim().slice(0, 120),
      year: String(fd.get("year") || ""),
      skill: String(fd.get("skill") || ""),
      interests: fd.getAll("interests").map(String).slice(0, 12),
    };
    if (!data.name || !data.faculty || !data.year || !data.skill) { msg.textContent = "Please fill in all the required fields."; return; }
    const btn = f.querySelector("button[type=submit]"); btn.disabled = true; btn.textContent = "Transmitting…";
    try {
      const [{ initializeApp }, { getFirestore, collection, addDoc, serverTimestamp }] = await Promise.all([
        import("https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js"),
        import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js"),
      ]);
      const db = getFirestore(initializeApp(CONFIG.firebase));
      await addDoc(collection(db, "members"), { ...data, createdAt: serverTimestamp() });
      f.style.display = "none";
      const n = document.getElementById("next"); n.classList.add("show");
      const links = document.getElementById("nextLinks");
      const out = [];
      if (CONFIG.whatsapp) out.push(`<a class="btn" href="${CONFIG.whatsapp}" target="_blank" rel="noopener">Join WhatsApp</a>`);
      if (CONFIG.discord) out.push(`<a class="btn ghost" href="${CONFIG.discord}" target="_blank" rel="noopener">Join Discord</a>`);
      links.innerHTML = out.join("") || `<p style="color:var(--mute)">We'll reach out with the community link soon.</p>`;
      n.scrollIntoView({ behavior: "smooth", block: "center" });
    } catch (err) {
      console.error(err);
      msg.textContent = "Something went wrong sending your details. Please try again.";
      btn.disabled = false; btn.textContent = "Join the club →";
    }
  });
}

chrome(); fx(); reveals(); graph(); join();
