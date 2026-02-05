let engine = null;
let isLoading = false;
const GROQ_API_KEY = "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";

async function initLocalEngine() {
  const messagesDiv = document.getElementById("chatMessages");
  const progressEl = document.createElement("div");
  progressEl.className = "text-center text-sm text-gray-600 py-4 italic";
  progressEl.innerHTML = "Loading local AI...";
  messagesDiv.appendChild(progressEl);

  try {
    const webllm = await import("https://esm.run/@mlc-ai/web-llm");
    engine = await webllm.CreateMLCEngine("TinyLlama-1.1B-Chat-v1.0-q4f32_1-MLC", {
      initProgressCallback: (report) => {
        progressEl.innerHTML = `Local AI: ${Math.round(report.progress * 100)}%`;
      },
    });
    progressEl.remove();
    addBotMessage("Local AI ready!");
  } catch (err) {
    progressEl.remove();
    console.log("Local AI skipped (using fast cloud AI)");
  }
}

function addUserMessage(text) {
  const messagesDiv = document.getElementById("chatMessages");
  const div = document.createElement("div");
  div.className = "text-right mb-4";
  div.innerHTML = `<div class="inline-block bg-yellow-100 text-black px-4 py-3 rounded-2xl max-w-xs break-words shadow-sm">${text}</div>`;
  messagesDiv.appendChild(div);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function addBotMessage(text) {
  const messagesDiv = document.getElementById("chatMessages");
  const div = document.createElement("div");
  div.className = "text-left mb-4";
  div.innerHTML = `<div class="inline-block bg-gray-200 text-gray-800 px-4 py-3 rounded-2xl max-w-xs break-words shadow-sm">${text}</div>`;
  messagesDiv.appendChild(div);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

document.addEventListener("DOMContentLoaded", () => {
  const chatToggle = document.getElementById("chatToggle");
  const chatModal = document.getElementById("chatModal");
  const chatClose = document.getElementById("chatClose");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const chatLoading = document.getElementById("chatLoading");

  chatToggle.addEventListener("click", () => {
    chatModal.classList.toggle("hidden");
    if (!chatModal.classList.contains("hidden") && !engine && !isLoading) {
      isLoading = true;
      initLocalEngine(); 
    }
  });

  chatClose.addEventListener("click", () => chatModal.classList.add("hidden"));

  chatForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const query = chatInput.value.trim();
    if (!query) return;

    addUserMessage(query);
    chatInput.value = "";
    chatLoading.classList.remove("hidden");

    const thinkingDiv = document.createElement("div");
    thinkingDiv.className = "text-left mb-4";
    thinkingDiv.innerHTML = `<div class="inline-block bg-gray-200 text-gray-800 px-4 py-3 rounded-2xl max-w-xs break-words shadow-sm">Thinking...</div>`;
    document.getElementById("chatMessages").appendChild(thinkingDiv);
    document.getElementById("chatMessages").scrollTop = document.getElementById("chatMessages").scrollHeight;

    let response = "";

    try {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${GROQ_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant", 
          messages: [
            {
              role: "system",
              content: "You are Travila AI, a friendly, expert, and enthusiastic travel assistant. Give helpful, concise answers with travel tips, locations, and excitement. Use emojis sparingly."
            },
            { role: "user", content: query }
          ],
          max_tokens: 300,
          temperature: 0.7
        })
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json();
      response = data.choices[0].message.content.trim();
    } catch (err) {
      console.error("Groq error:", err);
      response = "Sorry, I'm having connection issues. Please try again!";
    }

    thinkingDiv.querySelector(".bg-gray-200").textContent = response;
    chatLoading.classList.add("hidden");
  });
});