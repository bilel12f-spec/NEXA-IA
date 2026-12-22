const input = document.querySelector("input");
const button = document.querySelector("button");
const container = document.querySelector(".container");

const messages = document.createElement("div");
messages.id = "messages";
container.appendChild(messages);

function sendMessage() {
  const text = input.value.trim();

  if (text === "") return;

  const userMessage = document.createElement("p");
  userMessage.textContent = "👤 أنت: " + text;
  messages.appendChild(userMessage);

  const reply = document.createElement("p");

  const question = text.toLowerCase();

  if (question.includes("bonjour") || question.includes("salut")) {
    reply.textContent = "🤖 NEXA-IA: Bonjour ! Comment puis-je vous aider ?";
  } else if (question.includes("سلام")) {
    reply.textContent = "🤖 NEXA-IA: وعليكم السلام! مرحبا بيك.";
  } else if (question.includes("اسمك")) {
    reply.textContent = "🤖 NEXA-IA: أنا NEXA-IA، مساعدك الذكي.";
  } else if (question.includes("كيف حالك")) {
    reply.textContent = "🤖 NEXA-IA: أنا بخير، شكرا! وأنت؟";
  } else {
    reply.textContent = "🤖 NEXA-IA: فهمت رسالتك! أنا هنا لمساعدتك.";
  }

  messages.appendChild(reply);
  input.value = "";
}

button.addEventListener("click", sendMessage);

input.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    sendMessage();
  }
});



