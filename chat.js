const chatBox = document.getElementById("chatBox");
const input = document.getElementById("messageInput");
const button = document.getElementById("sendBtn");

async function sendMessage() {
  const message = input.value.trim();
  if (!message) return;

  appendMessage("user", message);
  input.value = "";
  button.disabled = true;

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userMessage: message,
        systemPrompt: "You are a helpful AI assistant."
      })
    });

    const data = await response.json();

    if (!response.ok) {
      appendMessage("ai", "Server error.");
    } else {
      appendMessage("ai", data.reply);
    }

  } catch (error) {
    appendMessage("ai", "Network error.");
  }

  button.disabled = false;
  chatBox.scrollTop = chatBox.scrollHeight;
}

function appendMessage(sender, text) {
  const div = document.createElement("div");
  div.className = sender === "user" ? "text-right" : "text-left";

  div.innerHTML = `
    <span class="${
      sender === "user"
        ? "bg-blue-600"
        : "bg-gray-700"
    } inline-block px-4 py-2 rounded-lg">
      ${text}
    </span>
  `;

  chatBox.appendChild(div);
}

button.addEventListener("click", sendMessage);

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    sendMessage();
  }
});