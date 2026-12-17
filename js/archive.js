const BLANK =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'%3E%3Crect width='1' height='1' fill='%23fff'/%3E%3C/svg%3E";

const PLATES = [
  { image: "images1/1_1.png?v=ch3" },
  { image: "images1/1_2.png?v=ch3" },
  { image: "images1/1_3.png?v=ch3" },
  { image: "images1/1_4.png?v=ch3" },
  { image: "images1/1_5.png?v=ch3" },
  { image: "images1/1_6.png?v=ch3" },
  { image: "images1/1_7.png?v=ch3" },
  { image: "images1/1_8.mp4?v=ch3" },
  { image: "images1/1_9.png?v=ch3" },
  { image: "images1/2_1.png?v=ch3" },
  { image: "images1/2_2.png?v=ch3" },
  { image: "images1/2_3.png?v=ch3" },
  { image: "images1/2_4.png?v=ch3" },
  { image: "images1/2_5.png?v=ch3" },
  { image: "images1/2_6.png?v=ch3" },
  { image: "images1/2_7.gif?v=ch3" },
  { image: "images1/2_8.png?v=ch3" },
  { image: "images1/2_9.png?v=ch3" },
  { image: "images1/3_1.png?v=ch3" },
  { image: "images1/3_2.png?v=ch3" },
  { image: "images1/3_3.png?v=ch3" },
  { image: BLANK },
  { image: BLANK },
  { image: BLANK },
  { image: "images1/3_7.png?v=ch3" },
  { image: "images1/3_8.png?v=ch3" },
  { image: "images1/3_9.png?v=ch3" },
  { image: "images2/4_1.png?v=ch3" },
  { image: "images2/4_2.png?v=ch3" },
  { image: "images2/4_3.png?v=ch3" },
  { image: "images2/4_4.png?v=ch3" },
  { image: "images2/4_5.png?v=ch3" },
  { image: "images2/4_6.png?v=ch3" },
  { image: "images2/4_7.png?v=ch3" },
  { image: "images2/4_8.png?v=ch3" },
  { image: "images2/4_9.png?v=ch3" },
  { image: "images2/5_1.png?v=ch3" },
  { image: "images2/5_2.png?v=ch3" },
  { image: "images2/5_3.png?v=ch3" },
  { image: "images2/5_4.gif?v=ch3" },
  { image: "images2/5_5.png?v=ch3" },
  { image: "images2/5_6.mov?v=ch3" },
  { image: "images2/5_7.png?v=ch3" },
  { image: "images2/5_8.png?v=ch3" },
  { image: "images2/5_9.mp4?v=ch3" },
  { image: "images2/6_1.png?v=ch3" },
  { image: "images2/6_2.png?v=ch3" },
  { image: "images2/6_3.png?v=ch3" },
  { image: "images2/6_4.png?v=ch3" },
  { image: "images2/6_5.png?v=ch3" },
  { image: "images2/6_6.png?v=ch3" },
  { image: "images2/6_7.png?v=ch3" },
  { image: "images2/6_8.png?v=ch3" },
  { image: "images2/6_9.png?v=ch3" },
  { image: "images3/7_1.png?v=ch7" },
  { image: "images3/7_2.png?v=ch7" },
  { image: "images3/7_3.png?v=ch7" },
  { image: "images3/7_4.png?v=ch7" },
  { image: "images3/7_5.png?v=ch7" },
  { image: "images3/7_6.png?v=ch7" },
  { image: "images3/7_7.png?v=ch7" },
  { image: "images3/7_8.png?v=ch7" },
  { image: "images3/7_9.png?v=ch7" },
  { image: "images3/8_1.png?v=web" },
  { image: "images3/8_2.png?v=web" },
  { image: "images3/8_3.png?v=web" },
  { image: "images3/8_4.png?v=web" },
  { image: "images3/8_5.png?v=web" },
  { image: "images3/8_6.png?v=web" },
  { image: "images3/8_7.png?v=web" },
  { image: "images3/8_8.png?v=web" },
  { image: "images3/8_9.mov?v=ch7" },
  { image: "images3/9_1.png?v=ch9" },
  { image: "images3/9_2.png?v=ch9" },
  { image: "images3/9_3.png?v=ch9" },
  { image: "images3/9_4.png?v=ch9" },
  { image: "images3/9_5.png?v=ch9" },
  { image: "images3/9_6.png?v=ch9" },
  { image: "images3/9_7.png?v=ch9" },
  { image: "images3/9_8.png?v=ch9" },
  { image: "images3/9_9.png?v=ch9" },
];

const SECTIONS = [
  "Physical Version",
  "Going Digital",
  "Fonts",
  "50%",
  "Interaction",
  "80%",
  "Iteration",
  "segway-ninebot.design",
  "One More Thing",
];

const TOTAL = 81;
const PER = TOTAL / SECTIONS.length;

const stage = document.querySelector("[data-stage]");
const plane = document.querySelector("[data-plane]");
const count = document.querySelector("[data-count]");
const cursor = document.querySelector("[data-cursor]");
const viewer = document.querySelector("[data-viewer]");
const frame = viewer.querySelector(".viewer__media");

const entries = Array.from({ length: Math.max(TOTAL, PLATES.length) }, (_, index) => {
  const plate = PLATES[index];
  return {
    image: plate && plate.image ? plate.image : "",
    note: plate && plate.note ? plate.note : "",
  };
});

const n = entries.length;
const lift = new Float64Array(Math.max(TOTAL, PLATES.length));
const rise = new Float64Array(Math.max(TOTAL, PLATES.length));
let seeded = false;
let hot = -1;
const loose = document.createElement("div");
loose.className = "loose";
document.body.append(loose);
const freed = Array(n).fill(null);
let pull = null;
let looseZ = 1;

let heard = -1;

const cards = entries.map((entry, index) => {
  const card = document.createElement("button");
  card.className = "card";
  card.type = "button";
  const media = document.createElement("span");
  media.className = "card__media";
  if (entry.image) {
    const videoFile = /\.(mp4|mov|webm|m4v)(\?|$)/i.test(entry.image);
    const mediaNode = videoFile ? document.createElement("video") : document.createElement("img");
    mediaNode.draggable = false;
    if (videoFile) {
      mediaNode.muted = true;
      mediaNode.defaultMuted = true;
      mediaNode.loop = true;
      mediaNode.autoplay = true;
      mediaNode.playsInline = true;
      mediaNode.preload = "auto";
      mediaNode.setAttribute("muted", "");
      mediaNode.setAttribute("autoplay", "");
      mediaNode.setAttribute("loop", "");
      mediaNode.setAttribute("playsinline", "");
      mediaNode.setAttribute("webkit-playsinline", "");
      mediaNode.src = entry.image;
      const keep = () => {
        if (heard === index) return;
        mediaNode.muted = true;
        mediaNode.defaultMuted = true;
        mediaNode.setAttribute("muted", "");
        if (mediaNode.paused) mediaNode.play().catch(() => {});
      };
      mediaNode.addEventListener("loadeddata", keep);
      mediaNode.addEventListener("canplay", keep);
      mediaNode.addEventListener("pause", keep);
    } else {
      mediaNode.alt = "";
      mediaNode.src = entry.image;
    }
    media.append(mediaNode);
  }
  card.append(media);
  card.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    if (present && present.index === index) return;
    event.stopPropagation();
    moved = 0;
    const rect = card.getBoundingClientRect();
    pull = {
      index,
      pointerId: event.pointerId,
      x0: event.clientX,
      y0: event.clientY,
      ox: event.clientX - (rect.left + rect.width / 2),
      oy: event.clientY - (rect.top + rect.height / 2),
    };
    if (freed[index]) freed[index].z = ++looseZ;
    event.preventDefault();
    try { card.setPointerCapture(event.pointerId); } catch (error) { /* pointer already released */ }
  });
  card.addEventListener("wheel", (event) => {
    if (!freed[index] || freed[index].returning || event.ctrlKey) return;
    event.preventDefault();
    event.stopPropagation();
    const factor = event.deltaY > 0 ? 0.92 : 1.08;
    freed[index].scale = Math.min(4.5, Math.max(0.4, freed[index].scale * factor));
  }, { passive: false });
  card.addEventListener("dblclick", (event) => {
    if (!freed[index] || freed[index].returning) return;
    event.preventDefault();
    event.stopPropagation();
    pull = null;
    const home = ringViewport(index);
    freed[index].tx = home.x;
    freed[index].ty = home.y;
    freed[index].ts = home.scale;
    freed[index].returning = true;
  });
  card.addEventListener("click", (event) => {
    if (event.detail > 1) return;
    choose(index);
  });
  plane.append(card);
  const video = card.querySelector("video");
  if (video && video.paused) video.play().catch(() => {});
  return card;
});

const labels = SECTIONS.map((name, section) => {
  const label = document.createElement("button");
  label.type = "button";
  label.className = "sector";
  label.textContent = name;
  label.addEventListener("pointerdown", (event) => {
    event.stopPropagation();
    moved = 0;
  });
  label.addEventListener("click", (event) => {
    event.stopPropagation();
    if (moved > 8) return;
    goTo(section * PER);
  });
  plane.append(label);
  return label;
});

let spin = 0;
let goal = 0;
let dragging = false;
let pointerX = 0;
let pointerY = 0;
let pointerOn = false;
let dragX = 0;
let dragY = 0;
let dragSpin = 0;
let moved = 0;
let open = -1;
let present = null;

function mod(value) {
  return ((value % n) + n) % n;
}

const DESIGN_W = 1400;
const DESIGN_H = 875;

function pageScale() {
  return Math.min(window.innerWidth / DESIGN_W, window.innerHeight / DESIGN_H);
}

let scaleApplied = 0;

function syncScale() {
  const next = pageScale();
  if (next === scaleApplied) return next;
  scaleApplied = next;
  document.documentElement.style.setProperty("--s", String(next));
  return next;
}

function radii() {
  const s = syncScale();
  return {
    x: 560 * s,
    y: 210 * s,
  };
}

function cardUnderPointer() {
  if (!pointerOn || dragging || open >= 0 || Math.abs(goal - spin) > 0.2) return -1;
  const { x: rx, y: ry } = radii();
  const origin = plane.getBoundingClientRect();
  let best = -1;
  let bestDepth = -Infinity;
  for (let index = 0; index < n; index += 1) {
    if (freed[index]) continue;
    const angle = ((index - spin) / n) * Math.PI * 2;
    const depth = Math.cos(angle);
    const base = 0.4 + ((depth + 1) / 2) * 0.64;
    const half = ((cards[index].offsetWidth || 108) * base) / 2;
    const cx = origin.left + Math.sin(angle) * rx;
    const cy = origin.top + Math.cos(angle) * ry;
    if (Math.abs(pointerX - cx) <= half && Math.abs(pointerY - cy) <= half && depth > bestDepth) {
      bestDepth = depth;
      best = index;
    }
  }
  return best;
}

function ringBox() {
  return 108 * pageScale();
}

function deviceSize(px) {
  const dpr = window.devicePixelRatio || 1;
  return Math.round(px * dpr) / dpr;
}

function enlargedSize() {
  return deviceSize(630 * pageScale());
}

function paintLoose(card, spot) {
  const visual = ringBox() * spot.scale;
  const layout = spot.layout || ringBox();
  card.style.width = `${layout}px`;
  card.style.height = `${layout}px`;
  card.style.transform = `translate(${spot.x}px, ${spot.y}px) translate(-50%, -50%) scale(${visual / layout})`;
}

function clearLoose(card) {
  card.style.width = "";
  card.style.height = "";
}

function ringViewport(index) {
  const { x: rx, y: ry } = radii();
  const origin = plane.getBoundingClientRect();
  const angle = ((index - spin) / n) * Math.PI * 2;
  const depth = Math.cos(angle);
  return {
    x: origin.left + Math.sin(angle) * rx,
    y: origin.top + Math.cos(angle) * ry,
    scale: 0.4 + ((depth + 1) / 2) * 0.64,
  };
}

function glide(spot, returning) {
  const pace = reduceMotion ? 1 : (returning ? 0.55 : 0.28);
  const dx = spot.tx - spot.x;
  const dy = spot.ty - spot.y;
  const ds = spot.ts - spot.scale;
  const dist = Math.hypot(dx, dy);
  const near = returning ? dist < 48 && Math.abs(ds) < 0.45 : dist < 24 && Math.abs(ds) < 0.18;
  if (near) {
    spot.x = spot.tx;
    spot.y = spot.ty;
    spot.scale = spot.ts;
    return true;
  }
  spot.x += dx * pace;
  spot.y += dy * pace;
  spot.scale += ds * pace;
  return false;
}

function layout() {
  const { x: rx, y: ry } = radii();
  const focus = ((Math.round(mod(spin)) % n) + n) % n;
  hot = cardUnderPointer();

  cards.forEach((card, index) => {
    if (present && present.index === index) {
      const home = ringViewport(index);
      if (present.closing) {
        present.tx = home.x;
        present.ty = home.y;
        present.ts = home.scale;
      } else {
        const size = enlargedSize();
        present.tx = window.innerWidth / 2;
        present.ty = window.innerHeight / 2;
        present.ts = size / ringBox();
        present.layout = size;
      }
      const settled = glide(present, present.closing);
      card.style.zIndex = "10000";
      card.style.opacity = "1";
      card.style.filter = "none";
      paintLoose(card, present);
      card.classList.add("is-loose");
      card.classList.remove("is-front");
      card.classList.remove("is-hot");
      if (present.closing && settled) {
        lift[index] = present.scale;
        present = null;
        open = -1;
        card.classList.remove("is-loose");
        card.style.filter = "";
        clearLoose(card);
        plane.append(card);
      } else {
        return;
      }
    }
    if (freed[index]) {
      const spot = freed[index];
      if (!spot.returning) spot.layout = deviceSize(ringBox() * Math.max(4.5, spot.scale));
      if (spot.returning) {
        const home = ringViewport(index);
        spot.tx = home.x;
        spot.ty = home.y;
        spot.ts = home.scale;
        if (glide(spot, true)) {
          lift[index] = spot.scale;
          freed[index] = null;
          card.classList.remove("is-loose");
          card.style.filter = "";
          clearLoose(card);
          plane.append(card);
        }
      }
      if (freed[index]) {
        card.style.zIndex = String(spot.z);
        card.style.opacity = "1";
        card.style.filter = open >= 0 ? "blur(4px)" : "none";
        paintLoose(card, spot);
        card.classList.add("is-loose");
        card.classList.remove("is-front");
        card.classList.remove("is-hot");
        return;
      }
    }
    card.classList.remove("is-loose");
    card.style.filter = "";
    const angle = ((index - spin) / n) * Math.PI * 2;
    const depth = Math.cos(angle);
    const base = 0.4 + ((depth + 1) / 2) * 0.64;
    const popped = index === hot;
    const desired = base;
    const moving = Math.abs(goal - spin) > 0.2;
    if (!seeded || (moving && !popped)) lift[index] = desired;
    else lift[index] += (desired - lift[index]) * (reduceMotion ? 1 : 0.28);
    const scale = lift[index];
    const riseTarget = popped ? (card.offsetHeight || 108) * scale * 0.2 : 0;
    if (!seeded || (moving && !popped)) rise[index] = riseTarget;
    else rise[index] += (riseTarget - rise[index]) * (reduceMotion ? 1 : 0.28);
    const x = Math.sin(angle) * rx;
    const y = Math.cos(angle) * ry - rise[index];
    const around = Math.atan2(Math.sin(angle), Math.cos(angle));
    card.style.zIndex = String(Math.round((around + Math.PI) * 200) + 1);
    card.style.opacity = "1";
    card.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${scale})`;
    card.classList.toggle("is-front", index === focus);
    card.classList.toggle("is-hot", popped);
  });

  const frontSection = Math.floor(focus / PER);

  labels.forEach((label, section) => {
    const start = section * PER;
    const angle = ((start - spin) / n) * Math.PI * 2;
    const depth = Math.cos(angle);
    const scale = 0.4 + ((depth + 1) / 2) * 0.64;
    const ux = Math.sin(angle);
    const uy = Math.cos(angle);
    const half = ringBox() / 2;
    const pad = half * scale + 32 * pageScale();
    const wide = label.offsetWidth || 80;
    const limit = window.innerWidth / 2 - 12 * pageScale() - wide / 2;
    let x = ux * (rx + pad + wide / 2);
    const y = uy * (ry + pad);
    x = Math.max(-limit, Math.min(limit, x));
    label.style.zIndex = "1400";
    const fade = section === frontSection ? 1 : 0.35 + ((depth + 1) / 2) * 0.65;
    label.style.opacity = String(fade);
    label.style.pointerEvents = "auto";
    label.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`;
  });

  seeded = true;

  const shown = present && !present.closing ? present.index : focus;
  count.textContent = `${String(shown + 1).padStart(2, "0")}  /  ${String(n).padStart(2, "0")}`;
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function frameMotion() {
  if (!dragging && Math.abs(goal - spin) > 0.0004) {
    spin = reduceMotion ? goal : spin + (goal - spin) * 0.16;
  }
  layout();
  requestAnimationFrame(frameMotion);
}

function aim(index) {
  const here = mod(spin);
  let delta = index - here;
  if (delta > n / 2) delta -= n;
  if (delta < -n / 2) delta += n;
  goal = spin + delta;
}

function goTo(index) {
  aim(index);
  if (open >= 0) closeCard();
}

function choose(index) {
  if (moved > 8) return;
  if (present) {
    if (present.index === index && !present.closing) closeCard();
    return;
  }
  if (freed[index]) return;
  openCard(index);
}

function cardVideo(index) {
  const card = cards[index];
  return card ? card.querySelector("video") : null;
}

function resumeMuted(video) {
  video.muted = true;
  video.setAttribute("muted", "");
  if (video.paused) video.play().catch(() => {});
}

function quiet() {
  heard = -1;
  cards.forEach((card) => {
    const video = card.querySelector("video");
    if (video) resumeMuted(video);
  });
}

function hear(index) {
  const video = cardVideo(index);
  if (!video) {
    quiet();
    return;
  }
  heard = index;
  cards.forEach((card, i) => {
    if (i === index) return;
    const other = card.querySelector("video");
    if (other) resumeMuted(other);
  });
  video.currentTime = 0;
  video.muted = false;
  video.volume = 1;
  video.removeAttribute("muted");
  video.play().catch(() => {});
  heard = index;
}

function openCard(index) {
  const card = cards[index];
  const rect = card.getBoundingClientRect();
  const box = ringBox();
  const size = enlargedSize();
  present = {
    index,
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2,
    scale: rect.width / box,
    tx: window.innerWidth / 2,
    ty: window.innerHeight / 2,
    ts: size / box,
    layout: Math.max(size, deviceSize(rect.width)),
    closing: false,
  };
  card.classList.add("is-loose");
  loose.append(card);
  paintLoose(card, present);
  open = index;
  hot = -1;
  document.body.classList.add("is-open");
  hear(index);
}

function stepOpen(delta) {
  if (!present || present.closing) return;
  const previous = present.index;
  const next = (previous + delta + n) % n;
  const outgoing = cards[previous];
  clearLoose(outgoing);
  outgoing.classList.remove("is-loose");
  outgoing.style.filter = "";
  plane.append(outgoing);
  lift[previous] = ringViewport(previous).scale;
  rise[previous] = 0;
  if (freed[next]) freed[next] = null;
  pull = null;
  const card = cards[next];
  const box = ringBox();
  const size = enlargedSize();
  present = {
    index: next,
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
    scale: size / box,
    tx: window.innerWidth / 2,
    ty: window.innerHeight / 2,
    ts: size / box,
    layout: size,
    closing: false,
  };
  card.classList.add("is-loose");
  loose.append(card);
  paintLoose(card, present);
  open = next;
  hot = -1;
  aim(next);
  hear(next);
}

function closeCard() {
  if (!present) {
    open = -1;
    viewer.hidden = true;
    document.body.classList.remove("is-open");
    return;
  }
  if (present.closing) return;
  const home = ringViewport(present.index);
  present.tx = home.x;
  present.ty = home.y;
  present.ts = home.scale;
  present.closing = true;
  viewer.hidden = true;
  document.body.classList.remove("is-open");
  quiet();
}

function placeCursor(x, y) {
  cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
}

function placeFreed(card, spot) {
  paintLoose(card, spot);
}

function followPull(event) {
  if (!pull) return;
  if (event.buttons === 0) {
    pull = null;
    return;
  }
  const index = pull.index;
  const card = cards[index];
  if ((present && present.index === index) || (freed[index] && freed[index].returning)) return;
  pointerX = event.clientX;
  pointerY = event.clientY;
  placeCursor(event.clientX, event.clientY);
  moved = Math.max(moved, Math.hypot(event.clientX - pull.x0, event.clientY - pull.y0));
  if (!freed[index]) {
    if (moved < 8) return;
    const rect = card.getBoundingClientRect();
    const box = ringBox();
    freed[index] = {
      x: event.clientX - pull.ox,
      y: event.clientY - pull.oy,
      scale: rect.width / box,
      z: ++looseZ,
      layout: deviceSize(box * 4.5),
    };
    card.classList.add("is-loose");
    loose.append(card);
    if (hot === index) hot = -1;
    try { card.setPointerCapture(pull.pointerId); } catch (error) { /* capture lost while reparenting */ }
  }
  freed[index].x = event.clientX - pull.ox;
  freed[index].y = event.clientY - pull.oy;
  placeFreed(card, freed[index]);
}

window.addEventListener("pointermove", followPull);
window.addEventListener("pointerup", () => {
  pull = null;
});
window.addEventListener("pointercancel", () => {
  pull = null;
});

stage.addEventListener("pointerdown", (event) => {
  if (event.target.closest(".viewer")) return;
  dragging = true;
  quiet();
  moved = 0;
  dragX = event.clientX;
  dragY = event.clientY;
  dragSpin = spin;
  try { stage.setPointerCapture(event.pointerId); } catch (error) { /* pointer already released */ }
});

stage.addEventListener("pointermove", (event) => {
  pointerX = event.clientX;
  pointerY = event.clientY;
  pointerOn = true;
  placeCursor(event.clientX, event.clientY);
  if (!dragging) return;
  const dx = event.clientX - dragX;
  const dy = event.clientY - dragY;
  const along = Math.abs(dx) >= Math.abs(dy) ? dx : dy;
  moved = Math.max(moved, Math.abs(along));
  spin = dragSpin - along / 36;
  goal = spin;
});

stage.addEventListener("pointerup", () => {
  if (!dragging) return;
  dragging = false;
  goal = Math.round(spin);
});

stage.addEventListener("pointercancel", () => {
  dragging = false;
  goal = Math.round(spin);
});

stage.addEventListener("pointerleave", () => {
  pointerOn = false;
  hot = -1;
});

stage.addEventListener("wheel", (event) => {
  event.preventDefault();
  hot = -1;
  const along = Math.abs(event.deltaX) >= Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
  goal += along / 80;
}, { passive: false });

function freedIndexAt(x, y) {
  if (!Number.isFinite(x) || !Number.isFinite(y)) return -1;
  const node = document.elementFromPoint(x, y);
  const card = node && node.closest ? node.closest(".card") : null;
  if (!card) return -1;
  const index = cards.indexOf(card);
  if (index < 0 || !freed[index] || freed[index].returning) return -1;
  return index;
}

function clampZoom(value) {
  return Math.min(4.5, Math.max(0.4, value));
}

let gestureIndex = -1;
let gestureBase = 1;
let gestureOn = false;

window.addEventListener("wheel", (event) => {
  if (!event.ctrlKey) return;
  event.preventDefault();
  if (gestureOn) return;
  const index = freedIndexAt(event.clientX, event.clientY);
  if (index < 0) return;
  freed[index].scale = clampZoom(freed[index].scale * Math.exp(-event.deltaY * 0.01));
}, { capture: true, passive: false });

window.addEventListener("gesturestart", (event) => {
  event.preventDefault();
  gestureOn = true;
  gestureIndex = freedIndexAt(event.clientX, event.clientY);
  gestureBase = gestureIndex >= 0 ? freed[gestureIndex].scale : 1;
}, { passive: false });

window.addEventListener("gesturechange", (event) => {
  event.preventDefault();
  if (gestureIndex < 0 || !freed[gestureIndex] || freed[gestureIndex].returning) return;
  freed[gestureIndex].scale = clampZoom(gestureBase * event.scale);
}, { passive: false });

window.addEventListener("gestureend", (event) => {
  event.preventDefault();
  gestureOn = false;
  gestureIndex = -1;
}, { passive: false });

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeCard();
  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
    event.preventDefault();
    const delta = event.key === "ArrowRight" ? 1 : -1;
    if (present && !present.closing) stepOpen(delta);
    else goal += delta;
  }
  if (!(event.ctrlKey || event.metaKey)) return;
  if (event.key === "+" || event.key === "-" || event.key === "=" || event.key === "_" || event.key === "0") {
    event.preventDefault();
  }
});

viewer.addEventListener("click", closeCard);
stage.addEventListener("click", (event) => {
  if (open >= 0 && event.target === stage) closeCard();
});

window.addEventListener("resize", layout);
frameMotion();
layout();
