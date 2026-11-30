(function () {
  const owner = "447908168676";
  const whatsapp = "https://wa.me/" + owner + "?text=" + encodeURIComponent("Hello, Beyond Automation.");
  const staff = "A member of staff will contact you within 24 hours. Is there anything else I can help with?";
  const greeting = "Hello, this is Beyond Automation. I can explain our services, or you can message us on WhatsApp.";
  const local = location.hostname === "localhost" || location.hostname === "127.0.0.1";
  const api = local ? "http://127.0.0.1:8790" : "https://region-appears-per-missed.trycloudflare.com";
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

  let live = false;
  let speakingText = "";
  let audioCtx = null;
  let playToken = 0;
  let spokenUntil = 0;
  const playing = [];

  function sessionId() {
    let value = sessionStorage.getItem("ba-assistant");
    if (!value) {
      value = crypto.randomUUID();
      sessionStorage.setItem("ba-assistant", value);
    }
    return value;
  }

  function audioContext() {
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  function stopAudio() {
    playToken += 1;
    for (const source of playing) {
      try { source.stop(); } catch { /* already finished */ }
    }
    playing.length = 0;
    spokenUntil = 0;
  }

  function closeMic() {
    live = false;
    permitted = false;
    listening = false;
    generation += 1;
    recognition?.abort();
    mic.classList.remove("is-on");
    mic.setAttribute("aria-pressed", "false");
    mic.setAttribute("aria-label", "Dictate");
  }

  function schedulePcm(bytes, rate, token) {
    const audio = audioContext();
    const samples = new Int16Array(bytes.buffer, bytes.byteOffset, Math.floor(bytes.byteLength / 2));
    const floats = new Float32Array(samples.length);
    for (let i = 0; i < samples.length; i += 1) floats[i] = samples[i] / 32768;
    const buffer = audio.createBuffer(1, floats.length, rate);
    buffer.copyToChannel(floats, 0);
    const source = audio.createBufferSource();
    source.buffer = buffer;
    source.connect(audio.destination);
    const startAt = Math.max(spokenUntil || audio.currentTime, audio.currentTime + 0.02);
    source.start(startAt);
    spokenUntil = startAt + buffer.duration;
    playing.push(source);
    source.onended = () => {
      const index = playing.indexOf(source);
      if (index >= 0) playing.splice(index, 1);
      if (token === playToken && !playing.length && live) listen();
    };
  }

  async function playReply(text, token) {
    if (live) listen();
    if (!api) return;
    const response = await fetch(api + "/api/speak", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text, provider: "gemini" }),
    });
    if (!response.ok || token !== playToken) return;
    const rate = Number(response.headers.get("x-audio-rate")) || 24000;
    const reader = response.body.getReader();
    let pending = new Uint8Array(0);
    while (true) {
      const { done, value } = await reader.read();
      if (token !== playToken) {
        reader.cancel();
        return;
      }
      if (value?.byteLength) {
        const merged = new Uint8Array(pending.length + value.length);
        merged.set(pending);
        merged.set(value, pending.length);
        const even = merged.length - (merged.length % 2);
        if (even) schedulePcm(merged.slice(0, even), rate, token);
        pending = merged.slice(even);
      }
      if (done) break;
    }
    if (token === playToken && !spokenUntil && live) listen();
  }

  async function say(text) {
    stopAudio();
    const token = playToken;
    generation += 1;
    recognition?.abort();
    add("you", text);
    let reply = staff;
    if (api) {
      try {
        const response = await fetch(api + "/api/chat", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ sessionId: sessionId(), text, dialogue: true }),
        });
        const body = await response.json();
        reply = body.reply || staff;
      } catch {
        reply = "I can't reach the desk just now. You can message us on WhatsApp, or try again in a moment.";
      }
    }
    if (token !== playToken) return;
    add("bot", reply);
    speakingText = reply;
    await playReply(reply, token);
  }

  function listen() {
    if (!live || !permitted) return;
    if (!SpeechRecognition) return;
    listening = true;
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
      if (playing.length) stopAudio();
    };
    recognition.onend = () => {
      if (current !== generation || !live) return;
      const text = heard.trim();
      heard = "";
      box.value = "";
      const echo = speakingText && text && speakingText.toLowerCase().includes(text.toLowerCase());
      if (text && !echo) say(text);
      else listen();
    };
    previous?.abort();
    try { recognition.start(); } catch { /* already starting */ }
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
    audioContext();
    const text = box.value.trim();
    if (!text) return;
    box.value = "";
    heard = "";
    say(text);
  });

  mic.addEventListener("click", () => {
    audioContext();
    if (live) {
      closeMic();
      stopAudio();
      return;
    }
    if (!SpeechRecognition) return;
    live = true;
    permitted = true;
    mic.classList.add("is-on");
    mic.setAttribute("aria-pressed", "true");
    mic.setAttribute("aria-label", "Stop");
    stopAudio();
    listen();
  });
})();
