import "@fontsource-variable/archivo/wdth.css";
import "./style.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ParticleField } from "./particles.js";
import { textShape, nebula, scooter, chaiCup, heart, invoices, globe, bars, wave } from "./shapes.js";
import { FEATURED, MORE } from "./data.js";

gsap.registerPlugin(ScrollTrigger);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const touch = matchMedia("(hover: none)").matches;
const isWide = () => window.innerWidth > 900;

/* ---------------- render content ---------------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

document.getElementById("projects").innerHTML = FEATURED.map((p, i) => `
  <section class="project" data-shape="${p.shape}" data-color="${p.color}" data-spin="${p.spin ?? 0.25}" ${p.beat ? 'data-beat="1"' : ""} style="--pc:${p.color}">
    <div class="p-copy">
      <div class="p-top"><span class="p-num">${i + 1} / ${FEATURED.length}</span><span class="p-for">Built for ${esc(p.for)}</span></div>
      <h3 class="p-name"><span>${esc(p.name)}</span></h3>
      <p class="p-sum">${esc(p.summary)}</p>
      <ul class="p-points">${p.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      <p class="p-stack">${p.stack.map(s => `<span>${esc(s)}</span>`).join("")}</p>
      <div class="p-links">
        ${p.live ? `<a class="pill magnetic" href="${p.live}" target="_blank" rel="noopener" data-cursor="Open">Try it live</a>` : ""}
        ${p.code ? `<a class="pill ghost magnetic" href="${p.code}" target="_blank" rel="noopener" data-cursor="Code">See the code</a>` : ""}
        ${p.note ? `<span class="p-note">${esc(p.note)}</span>` : ""}
      </div>
    </div>
  </section>`).join("");

document.getElementById("rows").innerHTML = MORE.map((p, i) => `
  <li class="row" style="--rc:${p.color}">
    <button class="row-head" aria-expanded="false" aria-controls="row-${i}">
      <span class="row-name">${esc(p.name)}</span>
      <span class="row-kind">${esc(p.kind)}</span>
      <span class="row-year">${esc(p.when)}</span>
    </button>
    <div class="row-body" id="row-${i}">
      <div class="row-body-inner">
        <p>${esc(p.desc)}</p>
        <div class="row-links">
          ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">Live site</a>` : ""}
          ${p.code ? `<a href="${p.code}" target="_blank" rel="noopener">Code</a>` : ""}
          ${p.note ? `<span>${esc(p.note)}</span>` : ""}
        </div>
      </div>
    </div>
  </li>`).join("");

document.querySelectorAll(".row-head").forEach(b => b.addEventListener("click", () => {
  const open = b.getAttribute("aria-expanded") === "true";
  document.querySelectorAll(".row-head").forEach(o => { o.setAttribute("aria-expanded", "false"); o.parentElement.classList.remove("open"); });
  if (!open) { b.setAttribute("aria-expanded", "true"); b.parentElement.classList.add("open"); }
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
  field = new ParticleField(document.getElementById("gl"), isWide() ? 20000 : 9000);
} catch (e) {
  document.documentElement.classList.add("no-gl");
}

const shapeCache = {};
function getShape(key) {
  const N = field.N;
  if (key === "name") return textShape(N, "ADITYA", Math.min(field.viewWidth * 0.84, 9.4));
  if (key === "hello") return textShape(N, "HELLO", Math.min(field.viewWidth * 0.72, 7.6));
  if (!shapeCache[key]) {
    const gen = { nebula, scooter, chaiCup, heart, invoices, globe, bars, wave }[key];
    shapeCache[key] = gen(N);
  }
  return shapeCache[key];
}

function placement(sec) {
  const key = sec.dataset.shape;
  const vw = field.viewWidth, vh = field.viewHeight;
  if (sec.classList.contains("project")) {
    return isWide() ? { x: vw * 0.2, y: 0, scale: Math.min(1, vw / 9) } : { x: 0, y: vh * 0.24, scale: Math.min(0.62, vw / 4.2) };
  }
  if (key === "name") return { x: 0, y: isWide() ? vh * 0.06 : vh * 0.12, scale: 1 };
  if (key === "hello") return { x: 0, y: vh * (isWide() ? 0.2 : 0.24), scale: 1 };
  if (key === "wave") return { x: 0, y: -0.4, scale: 1 };
  return { x: 0, y: 0, scale: isWide() ? 1 : 0.7, spin: 0.08 };
}

let activeSection = null;
function apply(sec) {
  if (!field || !sec) return;
  activeSection = sec;
  const p = placement(sec);
  field.morphTo(getShape(sec.dataset.shape), {
    color: sec.dataset.color, ...p,
    spin: sec.classList.contains("project") ? parseFloat(sec.dataset.spin) : (p.spin || 0),
    beat: !!sec.dataset.beat, duration: reduce ? 0.01 : 1.8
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

    document.querySelectorAll(".project").forEach(sec => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: "top 62%" } });
      tl.from(sec.querySelector(".p-name span"), { yPercent: 110, duration: 1, ease: "power4.out" })
        .from(sec.querySelectorAll(".p-top, .p-sum, .p-points li, .p-stack, .p-links"), { opacity: 0, y: 24, duration: 0.7, stagger: 0.06, ease: "power2.out" }, "-=0.7");
    });

    gsap.from(".mail-text", { yPercent: 100, opacity: 0, duration: 1, ease: "power4.out", scrollTrigger: { trigger: ".contact", start: "top 50%" } });
  }
}

/* ---------------- loader ---------------- */
async function boot() {
  const counter = document.getElementById("count");
  const obj = { v: 0 };
  const fontsReady = document.fonts.load("800 100px 'Archivo Variable'").catch(() => {});
  const run = gsap.to(obj, { v: 100, duration: reduce ? 0.2 : 1.6, ease: "power2.inOut", onUpdate: () => { counter.textContent = Math.round(obj.v); } });
  await Promise.all([fontsReady, run.then()]);
  await document.fonts.ready;

  const tl = gsap.timeline();
  tl.to(".loader-count, .loader-name", { yPercent: -120, opacity: 0, duration: 0.6, ease: "power3.in", stagger: 0.05 })
    .to(".loader", { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, "-=0.15")
    .add(() => {
      document.body.classList.add("ready");
      apply(document.querySelector(".hero"));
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
