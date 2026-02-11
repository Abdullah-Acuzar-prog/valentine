const grid = document.getElementById("grid");
const pickedDateText = document.getElementById("pickedDateText");
const timePick = document.getElementById("timePick");
const confirmBtn = document.getElementById("confirmBtn");
const confirmBox = document.getElementById("confirmBox");
const confirmText = document.getElementById("confirmText");
const backBtn = document.getElementById("backBtn");
const resetBtn = document.getElementById("resetBtn");

const monthTitle = document.getElementById("monthTitle");
const yearText = document.getElementById("yearText");

// Set the calendar to look like your example
const YEAR = 2026;
const MONTH_INDEX = 1; // February (0=Jan, 1=Feb)
const MONTH_NAME = "February";

monthTitle.textContent = MONTH_NAME;
yearText.textContent = YEAR;

// State
let selectedDay = null; // number 1..daysInMonth
let selectedTile = null;

// Build calendar
function buildCalendar(){
  grid.innerHTML = "";

  const firstDay = new Date(YEAR, MONTH_INDEX, 1).getDay(); // 0..6 (Sun..Sat)
  const daysInMonth = new Date(YEAR, MONTH_INDEX + 1, 0).getDate();

  // Empty slots before day 1
  for(let i = 0; i < firstDay; i++){
    const empty = document.createElement("div");
    empty.className = "day empty";
    grid.appendChild(empty);
  }

  // Days
  for(let day = 1; day <= daysInMonth; day++){
    const tile = document.createElement("div");
    tile.className = "day";
    tile.dataset.day = String(day);

    const num = document.createElement("div");
    num.className = "num";
    num.textContent = day;
    tile.appendChild(num);

    // Valentine's label on Feb 14
    if (MONTH_INDEX === 1 && day === 14){
      const note = document.createElement("div");
      note.className = "note";
      note.textContent = "Valentine’s Day";
      tile.appendChild(note);
    }

    tile.addEventListener("click", () => {
      selectDay(day, tile);
    });

    grid.appendChild(tile);
  }
}

function selectDay(day, tile){
  // unselect previous
  if (selectedTile) selectedTile.classList.remove("selected");

  selectedDay = day;
  selectedTile = tile;
  tile.classList.add("selected");

  pickedDateText.textContent = prettyDate(YEAR, MONTH_INDEX, selectedDay);

  // enable confirm only if time chosen too
  updateConfirmState();

  // hide previous confirmation if changing selection
  confirmBox.style.display = "none";
}

function prettyDate(y, mIndex, d){
  const dt = new Date(y, mIndex, d);
  return dt.toLocaleDateString(undefined, { weekday:"long", year:"numeric", month:"long", day:"numeric" });
}

function prettyTime(hhmm){
  const [H, M] = hhmm.split(":").map(Number);
  const t = new Date();
  t.setHours(H, M, 0, 0);
  return t.toLocaleTimeString(undefined, { hour:"numeric", minute:"2-digit" });
}

function updateConfirmState(){
  confirmBtn.disabled = !(selectedDay && timePick.value);
}

timePick.addEventListener("input", () => {
  updateConfirmState();
  confirmBox.style.display = "none";
});

confirmBtn.addEventListener("click", () => {
  if (!selectedDay || !timePick.value) return;

  // Save selection for next page
  const payload = {
    year: YEAR,
    monthIndex: MONTH_INDEX,
    day: selectedDay,
    time: timePick.value
  };

  localStorage.setItem("valentine_date_time", JSON.stringify(payload));

  // Go to next page
  window.location.href = "activities.html";
});

// Buttons
backBtn.addEventListener("click", () => {
  window.location.href = "index.html";
});

resetBtn.addEventListener("click", () => {
  if (selectedTile) selectedTile.classList.remove("selected");
  selectedDay = null;
  selectedTile = null;
  pickedDateText.textContent = "None";
  timePick.value = "";
  confirmBox.style.display = "none";
  updateConfirmState();
});

buildCalendar();
updateConfirmState();