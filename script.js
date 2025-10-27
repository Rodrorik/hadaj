const fill = document.getElementById("fill");
const message = document.getElementById("message");
const buttons = document.querySelectorAll("#buttons button");

let loveLevel = 0;
let currentSet = 0;

const messages = [
  "Este si daleko 💕",
  "Pomaly sa priblizujes 😘",
  "Teplejsie... 💓",
  "Este viac 💖",
  "Este ovela ovela viac🥰"
];

const buttonSets = [
  ["Malo", "Mierne", "Na mesiac a naspak"],
  ["Viac jak je hviezd na oblohe", "Mega vela", "Moc moc moc"],
  ["Naveky vekov", "Z celeho srdca", "Este viac"],
  ["Viac jak kohokolvek", "Az moc", "Najviac ako sa da"],
  ["💗", "💞", "💋"]
];

// Heart animation
function spawnHeart() {
  for (let i = 0; i < 5; i++) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.textContent = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 4000);
  }
  
}

// Update buttons smoothly
function updateButtons(newSet) {
  const buttonsDiv = document.getElementById("buttons");
  buttonsDiv.classList.add("fade");
  setTimeout(() => {
    const btnElements = buttonsDiv.querySelectorAll("button");
    for (let i = 0; i < btnElements.length; i++) {
      btnElements[i].textContent = newSet[i];
    }
    buttonsDiv.classList.remove("fade");
  }, 300);
}

// Button click logic
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    loveLevel += Math.random() * 5 + 25;
    fill.style.width = Math.min(loveLevel, 100) + "%";

    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    message.textContent = randomMsg;
    spawnHeart();

    if (loveLevel > 100) {
      message.textContent = "Jeden bar nieje dost 💫";
      fill.classList.add("overflowing");
    }

    currentSet++;
    if (currentSet < buttonSets.length) {
      updateButtons(buttonSets[currentSet]);
    } else {
      message.textContent = "Slovami sa to ani neda povedat ❤️";
    }
  });
});
