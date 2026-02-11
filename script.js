const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const overlay = document.getElementById("overlay");
const closeBtn = document.getElementById("closeBtn");
const heartsContainer = document.getElementById("hearts");

const mainTitle = document.getElementById("mainTitle");
const mainMessage = document.getElementById("mainMessage");

/* Floating Hearts */
const hearts = ["💗","💖","💘","💝","💕"];
function spawnHeart(){
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerText = hearts[Math.floor(Math.random() * hearts.length)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 4 + Math.random() * 3 + "s";
  heartsContainer.appendChild(heart);
  setTimeout(()=> heart.remove(), 7000);
}
setInterval(spawnHeart, 400);

/* Yes button click */
yesBtn.addEventListener("click", () => {
  window.location.href = "date-time.html";
});

/* Close modal */
closeBtn.addEventListener("click", ()=>{
  overlay.style.display = "none";
});

/* Playful messages */
const messages = [
  { title: "Wait wait 😳", text: "Are you really sure about that?" },
  { title: "Hmm 🤨", text: "Maybe try pressing the other button?" },
  { title: "Okay listen 🥺", text: "I promise I'll make it worth it." },
  { title: "Be honest 💭", text: "You know you want to say yes." },
  { title: "Last warning 😏", text: "This button is getting bigger..." }
];

let messageIndex = 0;

/* 🔥 Growth Logic */
let scale = 1;
const growthStep = 0.2;  // how much it grows each time
const maxScale = 25;     // large enough to fill screen

function growYesButton(){
  scale += growthStep;

  if(scale >= maxScale){
    // Full takeover mode
    yesBtn.style.position = "fixed";
    yesBtn.style.inset = "0";
    yesBtn.style.width = "100vw";
    yesBtn.style.height = "100vh";
    yesBtn.style.borderRadius = "0";
    yesBtn.style.fontSize = "40px";
    yesBtn.style.transform = "none";
    yesBtn.textContent = "YES 💘";
    yesBtn.style.zIndex = "9999";
  } else {
    yesBtn.style.transform = `scale(${scale})`;
  }
}

/* Move No button */
function moveNo(){
  const x = (Math.random() * 300) - 150;
  const y = (Math.random() * 80) - 40;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

/* When No is attempted */
function onNoAttempt(){
  const current = messages[messageIndex];
  mainTitle.textContent = current.title;
  mainMessage.textContent = current.text;
  messageIndex = (messageIndex + 1) % messages.length;

  moveNo();
  growYesButton();
}

noBtn.addEventListener("mouseenter", onNoAttempt);
noBtn.addEventListener("touchstart", (e)=>{
  e.preventDefault();
  onNoAttempt();
}, { passive:false });