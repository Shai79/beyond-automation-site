(function () {
  const owner = "447908168676";
  const whatsapp = "https://wa.me/" + owner + "?text=" + encodeURIComponent("Hello, Beyond Automation.");
  const staff = "A member of staff will contact you within 24 hours. Is there anything else I can help with?";
  const greeting = "Hello, this is Beyond Automation. I can explain our services, or you can message us on WhatsApp.";
  const services = "We build practical AI for a business: customer service and sales agents, voice agents, WhatsApp and website chat, team assistants, document processing, social media systems, and integration and training. A person approves anything that is posted. The next step is a free 30-minute consultation. There are no prices published on the site.";
  const local = location.hostname === "localhost" || location.hostname === "127.0.0.1";
  const api = local ? "http://127.0.0.1:8790" : "";
  const root = document.createElement("div");
  root.className = "ba-assist";
  root.innerHTML = `
    <button type="button" class="ba-greet"><strong>Hello.</strong><span>I can help from here.</span></button>
    <section class="ba-panel" hidden>
      <header class="ba-head">
        <img src="/assets/logo-mark.png" alt="">
        <div><p class="name">Beyond Automation</p><p class="role">Assistant</p></div>
        <button type="button" class="ba-close" aria-label="Close chat">×</button>
      </header>
      <ol class="ba-log"></ol>
      <a class="ba-whatsapp" href="${whatsapp}" target="_blank" rel="noopener">Message us on WhatsApp</a>
      <form class="ba-form">
        <label class="sr" for="ba-message">Message</label>
        <textarea id="ba-message" rows="1" placeholder="Type and press Enter"></textarea>
        <button type="button" class="ba-mic" aria-pressed="false" aria-label="Dictate"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z"/></svg></button>
        <button type="submit" class="ba-send" aria-label="Send">↑</button>
      </form>
    </section>
    <button type="button" class="ba-launch" aria-expanded="false" aria-label="Open chat"><img src="/assets/logo-mark.png" alt=""></button>`;
  document.body.append(root);

  const panel = root.querySelector(".ba-panel");
  const log = root.querySelector(".ba-log");
  const form = root.querySelector(".ba-form");
  const box = root.querySelector("#ba-message");
  const mic = root.querySelector(".ba-mic");
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let open = false;
  let greeted = false;
  let listening = false;
  let permitted = false;
  let recognition = null;
  let generation = 0;
  let heard = "";

  function add(role, text) {
    const item = document.createElement("li");
    item.className = role;
    item.textContent = text;
    log.append(item);
    item.scrollIntoView({ block: "end" });
  }

  function setOpen(next) {
    open = next;
    root.classList.toggle("is-open", open);
    panel.hidden = !open;
    root.querySelector(".ba-launch").setAttribute("aria-expanded", open ? "true" : "false");
    if (open && !greeted) {
      greeted = true;
      add("bot", greeting);
    }
    if (!open) closeMic();
  }

  function closeMic() {
    permitted = false;
    listening = false;
    generation += 1;
    recognition?.abort();
    mic.classList.remove("is-on");
    mic.setAttribute("aria-pressed", "false");
    mic.setAttribute("aria-label", "Dictate");
  }

  function fallback(text) {
    const value = text.toLowerCase();
    if (/^(hi|hello|hey)\b/.test(value)) return greeting;
    if (value.includes("service") || value.includes("what do you")) return services;
    return staff;
  }

  async function say(text) {
    add("you", text);
    const replyTo = fallback(text);
    if (!api) {
      add("bot", replyTo);
      return;
    }
    try {
      const response = await fetch(api + "/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          sessionId: sessionStorage.getItem("ba-assistant") || (sessionStorage.setItem("ba-assistant", crypto.randomUUID()), sessionStorage.getItem("ba-assistant")),
          text,
        }),
      });
      const body = await response.json();
      add("bot", body.reply || replyTo);
    } catch {
      add("bot", replyTo);
    }
  }

  root.querySelector(".ba-greet").addEventListener("click", () => setOpen(true));
  root.querySelector(".ba-launch").addEventListener("click", () => setOpen(!open));
  root.querySelector(".ba-close").addEventListener("click", () => setOpen(false));

  box.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      form.requestSubmit();
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = box.value.trim();
    if (!text) return;
    box.value = "";
    closeMic();
    say(text);
  });

  mic.addEventListener("click", () => {
    if (listening) {
      closeMic();
      return;
    }
    if (!SpeechRecognition) return;
    permitted = true;
    listening = true;
    mic.classList.add("is-on");
    mic.setAttribute("aria-pressed", "true");
    mic.setAttribute("aria-label", "Stop dictation");
    const current = ++generation;
    const previous = recognition;
    recognition = new SpeechRecognition();
    recognition.lang = "en-GB";
    recognition.interimResults = true;
    heard = "";
    recognition.onresult = (event) => {
      if (current !== generation) return;
      heard = [...event.results].map((result) => result[0].transcript).join(" ").trim();
      box.value = heard;
    };
    recognition.onend = () => {
      if (current !== generation || !listening) return;
      if (heard.trim()) box.value = heard.trim();
      closeMic();
    };
    previous?.abort();
    if (permitted) recognition.start();
  });
})();
