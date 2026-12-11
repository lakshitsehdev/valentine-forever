const intro = document.getElementById("intro");
const envelope = document.getElementById("envelope-container");
const openButton = document.getElementById("open-letter");
const letter = document.getElementById("letter-container");
const yesButton = document.getElementById("yes-btn");
const noButton = document.getElementById("no-btn");
const celebration = document.getElementById("celebration");
const replay = document.getElementById("replay");
const heartLayer = document.getElementById("heart-layer");

function openLetter() {
  intro.classList.add("hidden");
  letter.classList.remove("hidden");
  window.scrollTo({top:0, behavior:"smooth"});
  burstHearts(12);
}
envelope.addEventListener("click", openLetter);
envelope.addEventListener("keydown", e => { if(e.key === "Enter" || e.key === " ") { e.preventDefault(); openLetter(); }});
openButton.addEventListener("click", openLetter);

let dodges = 0;
function dodgeNo() {
  dodges++;
  const x = (Math.random() * 190 - 95);
  const y = (Math.random() * 100 - 50);
  noButton.style.transform = `translate(${x}px, ${y}px) rotate(${Math.random()*18-9}deg)`;
  if (dodges >= 3) noButton.textContent = "Hehe, try again 🙈";
  if (dodges >= 6) noButton.textContent = "Your YES is waiting 💗";
}
noButton.addEventListener("pointerenter", dodgeNo);
noButton.addEventListener("click", e => { e.preventDefault(); dodgeNo(); });
noButton.addEventListener("touchstart", e => { e.preventDefault(); dodgeNo(); }, {passive:false});

function burstHearts(count=35) {
  const symbols = ["💗","💖","💕","❤️","💘","✨","♡"];
  for(let i=0;i<count;i++) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = symbols[Math.floor(Math.random()*symbols.length)];
    heart.style.left = `${Math.random()*100}%`;
    heart.style.setProperty("--dur", `${3 + Math.random()*3}s`);
    heart.style.setProperty("--size", `${16 + Math.random()*22}px`);
    heart.style.animationDelay = `${Math.random()*1.2}s`;
    heartLayer.appendChild(heart);
    setTimeout(()=>heart.remove(), 7500);
  }
}
yesButton.addEventListener("click", () => {
  letter.classList.add("hidden");
  celebration.classList.remove("hidden");
  burstHearts(65);
});
replay.addEventListener("click", () => {
  celebration.classList.add("hidden");
  intro.classList.remove("hidden");
  noButton.style.transform = "";
  noButton.textContent = "No 🙈";
  dodges = 0;
  window.scrollTo({top:0, behavior:"smooth"});
  burstHearts(10);
});
