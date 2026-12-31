
const form = document.getElementById("chatForm");
const question = document.getElementById("question");
const messages = document.getElementById("messages");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const text = question.value.trim();

  if (!text) return;

  const message = document.createElement("div");
  message.className = "message";
  message.textContent = "Você: " + text;

  messages.appendChild(message);
  question.value = "";
});
