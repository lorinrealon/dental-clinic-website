const db = supabase.createClient(
  "https://uokhagnkjzfbyxltsxpp.supabase.co",
  "sb_publishable_KddOvISa9gbQqopbw34ISA_Mqun-_a6",
);
const form = document.querySelector("form");
const message = document.querySelector("#form-status");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  const { error } = await db.from("appointments").insert(data);

  if (error) {
    console.log(error);
    message.textContent = "Something went wrong. Please try again.";
  } else {
    message.textContent = "Request sent! Please wait for confirmation.";
    form.reset();
  }
});

const items = document.querySelectorAll(
  ".hero, h2, body > p, body > ul, .card, form",
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.replace("hidden", "fade-in");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 },
);

items.forEach((item) => {
  item.classList.add("hidden");
  observer.observe(item);
});

const hero = document.querySelector(".hero");
const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
let lastRipple = 0;

hero.addEventListener("pointermove", (event) => {
  if (calm.matches || Date.now() - lastRipple < 150) return;
  lastRipple = Date.now();

  const box = hero.getBoundingClientRect();
  const ripple = document.createElement("span");
  ripple.className = "ripple";
  ripple.style.left = `${event.clientX - box.left}px`;
  ripple.style.top = `${event.clientY - box.top}px`;
  hero.append(ripple);

  ripple.addEventListener("animationend", () => ripple.remove());
});

let targetX = 0;
let targetY = 0;

let glowX = 0;
let glowY = 0;

window.addEventListener("pointermove", (event) => {
  if (calm.matches) return;
  targetX = event.clientX;
  targetY = event.clientY;
  document.body.style.setProperty("--glow", "1");
});

document.documentElement.addEventListener("pointerleave", () => {
  document.body.style.setProperty("--glow", "0");
});

function moveGlow() {
  glowX += (targetX - glowX) * 0.06;
  glowY += (targetY - glowY) * 0.06;

  document.body.style.setProperty("--x", `${glowX}px`);
  document.body.style.setProperty("--y", `${glowY}px`);

  requestAnimationFrame(moveGlow);
}

moveGlow();
