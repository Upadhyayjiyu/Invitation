// ===== Countdown =====
const targetDate = new Date("2025-12-15T18:30:00+05:30"); // 15 Dec 2025, 6:30 PM IST
const d = document.getElementById("d");
const h = document.getElementById("h");
const m = document.getElementById("m");
const s = document.getElementById("s");

function tick() {
  const now = new Date();
  let diff = Math.max(0, targetDate - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  diff -= days * (1000 * 60 * 60 * 24);
  const hours = Math.floor(diff / (1000 * 60 * 60));
  diff -= hours * (1000 * 60 * 60);
  const minutes = Math.floor(diff / (1000 * 60));
  diff -= minutes * (1000 * 60);
  const seconds = Math.floor(diff / 1000);

  d.textContent = String(days).padStart(2, "0");
  h.textContent = String(hours).padStart(2, "0");
  m.textContent = String(minutes).padStart(2, "0");
  s.textContent = String(seconds).padStart(2, "0");
}
tick();
setInterval(tick, 1000);

// ===== RSVP =====
const form = document.getElementById("rsvpForm");
const success = document.getElementById("rsvpSuccess");

function setError(el, msg) {
  el.parentElement.querySelector(".error").textContent = msg || "";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  success.textContent = "";

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const guests = form.guests.value;
  const attend = (form.attend.value || "").trim();

  let ok = true;

  if (!name) { setError(form.name, "Please enter your name"); ok = false; } else setError(form.name, "");
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) { setError(form.email, "Enter a valid email"); ok = false; } else setError(form.email, "");
  if (!guests) { setError(form.guests, "Select the number of guests"); ok = false; } else setError(form.guests, "");
  if (!attend) { form.querySelector("[name='attend']").closest(".field").querySelector(".error").textContent = "Choose one"; ok = false; }
  else form.querySelector("[name='attend']").closest(".field").querySelector(".error").textContent = "";

  if (!ok) return;

  const payload = { name, email, guests, attend, time: new Date().toISOString() };
  // Save to localStorage (demo)
  const list = JSON.parse(localStorage.getItem("rsvps") || "[]");
  list.push(payload);
  localStorage.setItem("rsvps", JSON.stringify(list));

  success.textContent = "Thanks! Your RSVP has been recorded. Check your email for updates.";
  form.reset();
});

// ===== .ics download (basic) =====
document.getElementById("download-ics").addEventListener("click", () => {
  const dtStart = "20251215T130000Z";
  const dtEnd   = "20251215T153000Z";
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Nova Labs//Invite//EN",
    "BEGIN:VEVENT",
    `UID:${crypto.randomUUID()}@nova`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g,"").split(".")[0]}Z`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    "SUMMARY:Nova X Launch",
    "LOCATION:Galaxy Convention Center, BKC, Mumbai",
    "DESCRIPTION:Join us for the Nova X product launch night!",
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "NovaX-Launch.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
});
