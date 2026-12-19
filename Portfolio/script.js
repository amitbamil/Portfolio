document.documentElement.classList.add("js");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const delay = (ms) => new Promise((r) => setTimeout(r, reduceMotion ? 0 : ms));

/* ---------- typing text ---------- */
const typedEl = document.getElementById("typed");
const roles = ["Software Developer", "Problem Solver", "Web Developer", "C++ Enthusiast"];
(async function typeLoop() {
  if (reduceMotion) { typedEl.textContent = roles[0]; return; }
  let r = 0;
  while (true) {
    const word = roles[r];
    for (let i = 1; i <= word.length; i++) { typedEl.textContent = word.slice(0, i); await delay(85); }
    await delay(1400);
    for (let i = word.length; i >= 0; i--) { typedEl.textContent = word.slice(0, i); await delay(45); }
    await delay(300);
    r = (r + 1) % roles.length;
  }
})();

/* ---------- bubble sort visual ---------- */
const barsEl = document.getElementById("bars");
const sortBtn = document.getElementById("sortBtn");
const shuffleBtn = document.getElementById("shuffleBtn");
const caption = document.getElementById("caption");
const BAR_COUNT = 14;
let values = [];
let running = false;
const barEls = [];

for (let i = 0; i < BAR_COUNT; i++) {
  const b = document.createElement("div");
  b.className = "bar";
  barsEl.appendChild(b);
  barEls.push(b);
}

function randomValues() {
  const nums = Array.from({ length: BAR_COUNT }, (_, i) => 15 + Math.round((i * 85) / (BAR_COUNT - 1)));
  for (let i = nums.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [nums[i], nums[j]] = [nums[j], nums[i]];
  }
  return nums;
}

function draw(highlight = [], doneFrom = BAR_COUNT) {
  barEls.forEach((bar, i) => {
    bar.style.height = values[i] + "%";
    bar.className = "bar" + (highlight.includes(i) ? " compare" : "") + (i >= doneFrom ? " done" : "");
  });
}

function shuffle() {
  if (running) return;
  values = randomValues();
  draw();
  caption.textContent = "Bubble sort in JavaScript. Press Run sort to watch it work.";
}

async function bubbleSort() {
  if (running) return;
  running = true;
  sortBtn.disabled = shuffleBtn.disabled = true;
  caption.textContent = "Comparing neighbours and moving the larger bar to the right...";
  for (let end = values.length - 1; end > 0; end--) {
    for (let i = 0; i < end; i++) {
      draw([i, i + 1], end + 1);
      await delay(70);
      if (values[i] > values[i + 1]) {
        [values[i], values[i + 1]] = [values[i + 1], values[i]];
        draw([i, i + 1], end + 1);
        await delay(70);
      }
    }
  }
  draw([], 0);
  caption.textContent = "Sorted. Shuffle and try again.";
  running = false;
  sortBtn.disabled = shuffleBtn.disabled = false;
}

sortBtn.addEventListener("click", bubbleSort);
shuffleBtn.addEventListener("click", shuffle);
shuffle();

/* ---------- scroll reveal ---------- */
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in"));
}

document.getElementById("year").textContent = new Date().getFullYear();
