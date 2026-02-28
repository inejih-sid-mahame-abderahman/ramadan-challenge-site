const btn = document.getElementById("btn");
const msg = document.getElementById("msg");

const messages = [
  "Keep going 💪",
  "No AI tonight 😤",
  "You are building your future 🚀",
  "Discipline = Success 🔥",
  "Ramadan Dev Mode ON 🌙"
];

btn.addEventListener("click", () => {
  const random = Math.floor(Math.random() * messages.length);
  msg.textContent = messages[random];
});