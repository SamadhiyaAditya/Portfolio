import "@fontsource-variable/archivo/wdth.css";
import "./style.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ParticleField } from "./particles.js";
import { textShape, nebula, galaxy, network, scooter, chaiCup, heart, invoices, globe, bars, wave, battery, ribbon, chip, wifi } from "./shapes.js";
import { TIMELINE, CATS } from "./data.js";

gsap.registerPlugin(ScrollTrigger);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const touch = matchMedia("(hover: none)").matches;
const isWide = () => window.innerWidth > 900;

/* ---------------- render content ---------------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const linkBtns = p => [
  p.code ? `<a class="pill ghost magnetic" href="${p.code}" target="_blank" rel="noopener" data-cursor="Code">See the code</a>` : "",
  p.note ? `<span class="p-note">${esc(p.note)}</span>` : ""
].join("");

const allItems = TIMELINE.flatMap(p => p.items);
document.getElementById("count-all").textContent = allItems.length;
const initials = n => n.replace(/[^A-Za-z0-9 ]/g, "").split(" ").filter(Boolean).slice(0, 2).map(w => w[0]).join("").toUpperCase();

document.getElementById("filters").innerHTML =
  `<button class="chip" data-f="all" aria-pressed="true">All</button>` +
  Object.entries(CATS).map(([k, c]) => `<button class="chip" data-f="${k}" aria-pressed="false" style="--sc:${c.color}"><i></i>${esc(c.name)}</button>`).join("");

// small line icons per kind of work, also used large as a watermark on each card
const ICONS = {
  ai: '<circle cx="12" cy="20" r="4"/><circle cx="36" cy="10" r="4"/><circle cx="36" cy="30" r="4"/><circle cx="60" cy="20" r="4"/><path d="M16 19l16-8M16 21l16 8M40 11l16 8M40 29l16-8M36 14v12"/>',
  web: '<rect x="8" y="6" width="56" height="30" rx="4"/><path d="M8 13h56"/><circle cx="13" cy="9.5" r="1"/><circle cx="17" cy="9.5" r="1"/><path d="M16 21h22M16 27h14M48 19h8v10h-8z"/>',
  data: '<path d="M8 36h56"/><rect x="12" y="22" width="7" height="14"/><rect x="24" y="12" width="7" height="24"/><rect x="36" y="18" width="7" height="18"/><rect x="48" y="6" width="7" height="30"/>',
  systems: '<rect x="22" y="8" width="28" height="24" rx="3"/><rect x="29" y="14" width="14" height="12"/><path d="M28 8V3M36 8V3M44 8V3M28 32v5M36 32v5M44 32v5M22 14h-6M22 20h-6M22 26h-6M50 14h6M50 20h6M50 26h6"/>',
  early: '<path d="M36 4l4 12 12 4-12 4-4 12-4-12-12-4 12-4z"/><path d="M58 6l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM14 26l2 4 4 2-4 2-2 4-2-4-4-2 4-2z"/>'
};
const icon = (cat, cls) => `<svg class="${cls}" viewBox="0 0 72 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[cat]}</svg>`;

// newest first
const PERIODS = TIMELINE.map((p, pi) => ({ ...p, pi, order: p.items.map((it, k) => k).reverse() })).reverse();
document.getElementById("track").innerHTML = PERIODS.map(p => `
  <div class="period">
    <div class="period-head"><span class="period-dot"></span><b>${esc(p.period)}</b><span>${esc(p.note)}</span></div>
    <div class="period-cards">
      ${p.order.map(k => {
        const it = p.items[k];
        const name = it.name;
        const c = CATS[it.cat];
        const tags = [it.feat ? "Featured" : null, it.tag].filter(Boolean);
        return `<button class="card${it.feat ? " is-feat" : ""}" data-p="${p.pi}" data-k="${k}" data-cat="${it.cat}" style="--sc:${c.color}" data-cursor="Open">
          ${icon(it.cat, "card-mark")}
          <span class="card-top">${icon(it.cat, "card-icon")}<span class="card-cat">${esc(c.name)}</span><span class="card-when">${esc(it.when)}</span></span>
          <span class="card-name">${esc(name)}</span>
          <span class="card-line">${esc(it.line)}</span>
          <span class="card-stack">${(it.stack || []).slice(0, 3).map(esc).join(" · ")}</span>
          <span class="card-foot">
            <span class="card-tags">${tags.map(t => `<span${t === "Featured" ? ' class="feat"' : ""}>${esc(t)}</span>`).join("")}</span>
            <span class="card-cta">Read more</span>
          </span>
        </button>`;
      }).join("")}
    </div>
  </div>`).join("");

document.querySelectorAll(".chip").forEach(ch => ch.addEventListener("click", () => {
  const f = ch.dataset.f;
  document.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", String(c === ch)));
  document.querySelectorAll(".card").forEach(c => c.classList.toggle("dim", f !== "all" && c.dataset.cat !== f));
  if (activeSection?.classList.contains("journey")) applyJourney();
}));

document.querySelectorAll(".card").forEach(t => t.addEventListener("pointermove", e => {
  const r = t.getBoundingClientRect();
  t.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%");
  t.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%");
}));

/* ---------------- drawer ---------------- */
const drawer = document.getElementById("drawer"), scrim = document.getElementById("scrim"), dBody = document.getElementById("d-body");
let lastFocus = null;
function openDrawer(it) {
  const c = CATS[it.cat];
  const tags = [it.when, it.tag].filter(Boolean);
  dBody.innerHTML = `
    <div class="d-hero" style="--sc:${c.color}">${icon(it.cat, "d-icon")}<p class="d-shelf">${esc(c.name)}</p></div>
    <h3 id="d-name">${esc(it.name)}</h3>
    <div class="d-tags">${tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
    <div class="d-sec"><h4>What it is</h4><p class="d-what">${esc(it.what)}</p></div>
    ${it.why ? `<div class="d-sec"><h4>Why it exists</h4><p>${esc(it.why)}</p></div>` : ""}
    <div class="d-sec"><h4>How it works</h4><ul class="d-how" style="--sc:${c.color}">${it.how.map(h => `<li>${esc(h)}</li>`).join("")}</ul></div>
    <div class="d-sec"><h4>Built with</h4><p class="p-stack">${(it.stack || []).map(x => `<span>${esc(x)}</span>`).join("")}</p></div>
    <div class="p-links" style="--pc:${c.color}">${linkBtns(it)}</div>`;
  lastFocus = document.activeElement;
  drawer.hidden = false; scrim.hidden = false;
  requestAnimationFrame(() => { drawer.classList.add("open"); scrim.classList.add("open"); });
  lenis && lenis.stop();
  document.getElementById("d-close").focus();
}
function closeDrawer() {
  drawer.classList.remove("open"); scrim.classList.remove("open");
  setTimeout(() => { drawer.hidden = true; scrim.hidden = true; }, 450);
  lenis && lenis.start();
  lastFocus && lastFocus.focus();
}
document.getElementById("d-close").addEventListener("click", closeDrawer);
scrim.addEventListener("click", closeDrawer);
document.addEventListener("keydown", e => { if (e.key === "Escape" && !drawer.hidden) closeDrawer(); });
document.querySelectorAll(".card").forEach(t => t.addEventListener("click", () => {
  openDrawer(TIMELINE[+t.dataset.p].items[+t.dataset.k]);
}));

/* ---------------- marquee: duplicate for a seamless loop ---------------- */
const track = document.querySelector(".marquee-track");
track.insertAdjacentHTML("beforeend", track.innerHTML.replace(/<span>/g, '<span aria-hidden="true">'));

/* ---------------- clock ---------------- */
const clock = document.getElementById("time");
const tick = () => { clock.textContent = new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" }).format(new Date()); };
tick(); setInterval(tick, 20000);

/* ---------------- smooth scroll ---------------- */
let lenis = null;
if (!reduce) {
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
}
document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
  const id = a.getAttribute("href");
  const el = id === "#top" ? document.body : document.querySelector(id);
  if (!el) return;
  e.preventDefault();
  lenis ? lenis.scrollTo(id === "#top" ? 0 : el, { offset: 0 }) : el.scrollIntoView();
}));

/* ---------------- particles ---------------- */
let field = null;
try {
  field = new ParticleField(document.getElementById("gl"), isWide() ? 28000 : 12000);
} catch (e) {
  document.documentElement.classList.add("no-gl");
}

const shapeCache = {};
function getShape(key) {
  const N = field.N;
  if (key === "name") return textShape(N, ["ADITYA", "SAMADHIYA"], Math.min(field.viewWidth * (isWide() ? 0.8 : 0.94), 9.6), field.aspect > 0.8);
  if (key === "hello") return textShape(N, "HELLO", Math.min(field.viewWidth * (isWide() ? 0.72 : 0.9), 7.6), field.aspect > 0.8);
  if (!shapeCache[key]) {
    const gen = { nebula, galaxy, network, scooter, chaiCup, heart, invoices, globe, bars, wave, battery, ribbon, chip, wifi }[key];
    shapeCache[key] = gen(N);
  }
  return shapeCache[key];
}

function placement(sec) {
  const key = sec.dataset.shape;
  const vw = field.viewWidth, vh = field.viewHeight;
  if (key === "ribbon") return { x: 0, y: isWide() ? -0.2 : 0, scale: 1 };
  if (sec.classList.contains("freelance")) return isWide() ? { x: vw * 0.3, y: vh * 0.18, scale: 0.8 } : { x: 0, y: vh * 0.3, scale: 0.5 };
  if (sec.classList.contains("project") || sec.classList.contains("exp")) {
    return isWide() ? { x: vw * 0.2, y: 0, scale: Math.min(1, vw / 9) } : { x: 0, y: vh * 0.24, scale: Math.min(0.62, vw / 4.2) };
  }
  if (key === "name") return { x: 0, y: isWide() ? vh * 0.07 : vh * 0.1, scale: 1 };
  if (key === "hello") return { x: 0, y: vh * (isWide() ? 0.2 : 0.24), scale: 1 };
  if (key === "wave") return { x: 0, y: -0.4, scale: 1 };
  return { x: 0, y: 0, scale: isWide() ? 1 : 0.7, spin: 0.08 };
}

let activeSection = null;
let booted = false;
// while the project timeline scrolls, the particles take the shape of the project in the middle of the screen
const cardEls = [...document.querySelectorAll(".card")];
const itemOf = c => TIMELINE[+c.dataset.p].items[+c.dataset.k];
let journeyKey = "";
function applyJourney() {
  if (!field) return;
  const wide = isWide(), cx = innerWidth * 0.55, cy = innerHeight * 0.5;
  let best = null, bd = Infinity;
  for (const c of cardEls) {
    if (c.classList.contains("dim")) continue;
    const r = c.getBoundingClientRect(), d = wide ? Math.abs(r.left + r.width / 2 - cx) : Math.abs(r.top + r.height / 2 - cy);
    if (d < bd) { bd = d; best = c; }
  }
  if (!best) return;
  const it = itemOf(best), shape = it.shape || "nebula", color = it.color || CATS[it.cat].color;
  if (shape + color === journeyKey) return;
  journeyKey = shape + color;
  const vw = field.viewWidth, vh = field.viewHeight;
  const pl = isWide() ? { x: vw * 0.26, y: vh * 0.12, scale: Math.min(1, vw / 9) } : { x: 0, y: 0, scale: Math.min(0.6, vw / 4.2) };
  field.morphTo(getShape(shape), { color, ...pl, spin: shape === "heart" ? 0 : 0.2, beat: shape === "heart", duration: reduce ? 0.01 : 1.3 });
  gsap.to(field.uniforms.uOpacity, { value: isWide() ? 0.85 : 0.55, duration: 0.8 });
  document.documentElement.style.setProperty("--accent", color);
}

let jf = 0;
gsap.ticker.add(() => { if (++jf % 12 === 0 && activeSection?.classList.contains("journey")) applyJourney(); });

function apply(sec) {
  if (!field || !sec) return;
  activeSection = sec;
  if (sec.classList.contains("journey")) { journeyKey = ""; applyJourney(); return; }
  const p = placement(sec);
  field.morphTo(getShape(sec.dataset.shape), {
    color: sec.dataset.color, ...p,
    spin: sec.dataset.spin ? parseFloat(sec.dataset.spin) : 0,
    beat: !!sec.dataset.beat, sweep: sec.dataset.sweep ? 1 : 0, size: sec.dataset.sweep ? 3.5 : 2.9, duration: reduce ? 0.01 : (sec.dataset.shape === "name" && !booted ? 2.6 : 1.8)
  });
  gsap.to(field.uniforms.uOpacity, { value: sec.dataset.dim ? 0.75 : 1, duration: 1 });
  document.documentElement.style.setProperty("--accent", sec.dataset.color);
}

let resizeT;
window.addEventListener("resize", () => {
  clearTimeout(resizeT);
  resizeT = setTimeout(() => { if (activeSection) apply(activeSection); ScrollTrigger.refresh(); }, 250);
});

/* ---------------- scroll scenes ---------------- */
function setupScroll() {
  // timeline: pinned and scrolled sideways on wide screens
  const track = document.getElementById("track"), bar = document.getElementById("progress");
  ScrollTrigger.matchMedia({
    "(min-width: 901px)": () => {
      const dist = () => Math.max(0, track.scrollWidth - window.innerWidth + (isWide() ? 80 : 24));
      const tw = gsap.to(track, {
        x: () => -dist(), ease: "none",
        scrollTrigger: {
          trigger: ".journey", start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true,
          onUpdate: self => {
            bar.style.transform = `scaleX(${self.progress})`;
            if (activeSection?.classList.contains("journey")) applyJourney();
          }
        }
      });
      return () => { tw.kill(); gsap.set(track, { clearProps: "transform" }); };
    }
  });

  document.querySelectorAll("[data-shape]").forEach(sec => {
    ScrollTrigger.create({
      trigger: sec, start: "top 55%", end: "bottom 55%",
      onToggle: self => { if (self.isActive) apply(sec); }
    });
  });

  // statement: words light up as you scroll
  const words = document.getElementById("words");
  words.innerHTML = words.textContent.split(" ").map(w => `<span class="w">${w}</span>`).join(" ");
  if (!reduce) {
    gsap.fromTo(words.querySelectorAll(".w"), { opacity: 0.12 }, {
      opacity: 1, stagger: 0.06, ease: "none",
      scrollTrigger: { trigger: words, start: "top 80%", end: "bottom 45%", scrub: true }
    });

    gsap.from(".mega span", { yPercent: 105, duration: 1.1, ease: "power4.out", stagger: 0.1, scrollTrigger: { trigger: ".mega", start: "top 80%" } });

    gsap.from(".freelance .offer, .freelance .steps li", { opacity: 0, y: 30, duration: 0.8, stagger: 0.07, ease: "power2.out", scrollTrigger: { trigger: ".offers", start: "top 75%" } });

    gsap.from(".mail-text", { stagger: 0.12, yPercent: 100, opacity: 0, duration: 1, ease: "power4.out", scrollTrigger: { trigger: ".contact", start: "top 50%" } });
  }
}

/* ---------------- loader ---------------- */
async function boot() {
  const counter = document.getElementById("count");
  const obj = { v: 0 };
  const fontsReady = document.fonts.load("800 100px 'Archivo Variable'").catch(() => {});
  const run = gsap.to(obj, { v: 100, duration: reduce ? 0.2 : 0.9, ease: "power2.inOut", onUpdate: () => { counter.textContent = Math.round(obj.v); } });
  await Promise.all([fontsReady, run.then()]);
  await document.fonts.ready;

  const tl = gsap.timeline();
  tl.to(".loader-count, .loader-name", { yPercent: -120, opacity: 0, duration: 0.6, ease: "power3.in", stagger: 0.05 })
    .to(".loader", { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, "-=0.15")
    .add(() => {
      document.body.classList.add("ready");
      apply(document.querySelector(".hero"));
      booted = true;
      lenis && lenis.start();
      setupScroll();
    }, "-=0.5")
    .from(".reveal-up", { y: 30, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out" }, "-=0.1");
}
boot();

/* ---------------- cursor ---------------- */
if (!touch && !reduce) {
  const cur = document.querySelector(".cursor"), dot = cur.querySelector(".cursor-dot"), ring = cur.querySelector(".cursor-ring"), label = cur.querySelector(".cursor-label");
  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
  window.addEventListener("pointermove", e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px, ${my}px)`; });
  gsap.ticker.add(() => { rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16; ring.style.transform = `translate(${rx}px, ${ry}px)`; });
  document.addEventListener("pointerover", e => {
    const t = e.target.closest("a, button, [data-cursor]");
    cur.classList.toggle("hover", !!t);
    label.textContent = t?.dataset.cursor || "";
    cur.classList.toggle("labelled", !!t?.dataset.cursor);
  });
  document.body.classList.add("has-cursor");
}

/* ---------------- magnetic buttons ---------------- */
if (!touch && !reduce) {
  document.addEventListener("pointermove", e => {
    document.querySelectorAll(".magnetic").forEach(el => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const dx = e.clientX - cx, dy = e.clientY - cy;
      const near = Math.abs(dx) < r.width / 2 + 40 && Math.abs(dy) < r.height / 2 + 40;
      gsap.to(el, { x: near ? dx * 0.25 : 0, y: near ? dy * 0.35 : 0, duration: 0.5, ease: "power3.out" });
    });
  });
}
