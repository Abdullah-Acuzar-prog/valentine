const grid = document.getElementById("activityGrid");
const confirmBtn = document.getElementById("confirmBtn");
const backBtn = document.getElementById("backBtn");

const overlay = document.getElementById("overlay");
const closeBtn = document.getElementById("closeBtn");

const summaryDate = document.getElementById("summaryDate");
const summaryTime = document.getElementById("summaryTime");
const summaryActivities = document.getElementById("summaryActivities");

// Activities you listed (with icons + small description)
const activities = [
  { id: "shopping", icon: "🛍️", name: "Shopping", desc: "Pick cute things together." },
  { id: "cinema", icon: "🎬", name: "Cinema", desc: "Movie + snacks date." },
  { id: "painting", icon: "🎨", name: "Painting / Baking Class", desc: "Make something together." },
  { id: "arcade", icon: "🕹️", name: "Arcade", desc: "Games and laughs." },
  { id: "skating", icon: "⛸️", name: "Skating", desc: "Hold hands, don’t fall 😄" },
  { id: "archery", icon: "🏹", name: "Archery", desc: "Cute + competitive." },
  { id: "bowling", icon: "🎳", name: "Bowling", desc: "Loser buys dessert." },
  { id: "eatout", icon: "🍽️", name: "Eat Out", desc: "Dinner or café date." },
  { id: "binondo", icon: "🥟", name: "Binondo Date", desc: "Food crawl adventure." },
  { id: "museum", icon: "🏛️", name: "Museum Date", desc: "Slow, cozy, meaningful." }
];

// Selected set
const selected = new Set();

// Read date/time from localStorage (from date-time page)
function getSavedDateTime() {
  try {
    const raw = localStorage.getItem("valentine_date_time");
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function prettyDate(y, mIndex, d) {
  const dt = new Date(y, mIndex, d);
  return dt.toLocaleDateString(undefined, { weekday:"long", year:"numeric", month:"long", day:"numeric" });
}

function prettyTime(hhmm){
  const [H, M] = hhmm.split(":").map(Number);
  const t = new Date();
  t.setHours(H, M, 0, 0);
  return t.toLocaleTimeString(undefined, { hour:"numeric", minute:"2-digit" });
}

function updateConfirmState() {
  confirmBtn.disabled = selected.size === 0;
}

function render() {
  grid.innerHTML = "";

  activities.forEach(a => {
    const div = document.createElement("div");
    div.className = "block";
    div.dataset.id = a.id;

    div.innerHTML = `
      <div class="icon">${a.icon}</div>
      <div class="name">${a.name}</div>
      <div class="desc">${a.desc}</div>
    `;

    div.addEventListener("click", () => {
      if (selected.has(a.id)) {
        selected.delete(a.id);
        div.classList.remove("selected");
      } else {
        selected.add(a.id);
        div.classList.add("selected");
      }
      updateConfirmState();
    });

    grid.appendChild(div);
  });

  updateConfirmState();
}

confirmBtn.addEventListener("click", () => {
  const saved = getSavedDateTime();
  if (!saved) {
    alert("I couldn’t find the saved date/time. Please go back and pick again 💖");
    return;
  }

  const dateStr = prettyDate(saved.year, saved.monthIndex, saved.day);
  const timeStr = prettyTime(saved.time);

  const pickedActivities = activities
    .filter(a => selected.has(a.id))
    .map(a => a.name);

  summaryDate.textContent = dateStr;
  summaryTime.textContent = timeStr;
  summaryActivities.textContent = pickedActivities.join(", ");

  overlay.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  overlay.style.display = "none";
});

backBtn.addEventListener("click", () => {
  window.location.href = "date-time.html";
});

render();