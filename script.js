// УКАЖИТЕ дату свадьбы в формате YYYY-MM-DDTHH:MM:SS.
// Для времени используйте локальное время устройства гостей.
const WEDDING_DATE = "2027-06-12T16:00:00";

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

// Flower petals: select a program item to update the central information panel.
const petals = [...document.querySelectorAll(".petal-card")];
const title = document.querySelector("#event-title");
const desc = document.querySelector("#event-desc");
const time = document.querySelector("#event-time");
const number = document.querySelector(".detail-number");
petals.forEach((petal, index) => {
  petal.addEventListener("click", () => {
    petals.forEach(item => item.classList.remove("active"));
    petal.classList.add("active");
    title.textContent = petal.dataset.title;
    desc.textContent = petal.dataset.desc;
    time.textContent = petal.dataset.time;
    number.textContent = String(index + 1).padStart(2, "0");
  });
});

// Countdown.
const targetDate = new Date(WEDDING_DATE).getTime();
const pad = n => String(n).padStart(2, "0");
function updateCountdown() {
  const remaining = targetDate - Date.now();
  if (!Number.isFinite(targetDate) || remaining <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(id => {
      document.getElementById(id).textContent = "00";
    });
    return;
  }
  document.getElementById("days").textContent = String(Math.floor(remaining / 86400000)).padStart(3, "0");
  document.getElementById("hours").textContent = pad(Math.floor(remaining / 3600000) % 24);
  document.getElementById("minutes").textContent = pad(Math.floor(remaining / 60000) % 60);
  document.getElementById("seconds").textContent = pad(Math.floor(remaining / 1000) % 60);
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Subtle cursor light on desktop.
const glow = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", event => {
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
}, { passive: true });

// RSVP sends data to the Node server. If opened as a static file, show a clear setup hint.
document.querySelector("#rsvp-form").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const message = document.querySelector("#form-message");
  const payload = Object.fromEntries(new FormData(form).entries());
  try {
    const response = await fetch("/api/rsvp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Не удалось отправить ответ");
    message.textContent = "Спасибо! Ваш ответ успешно отправлен ♡";
    form.reset();
  } catch (error) {
    message.textContent = location.protocol === "file:"
      ? "Для отправки ответов запустите сайт через Node.js (инструкция в README)."
      : "Не удалось отправить ответ. Попробуйте ещё раз чуть позже.";
    console.error(error);
  }
});
