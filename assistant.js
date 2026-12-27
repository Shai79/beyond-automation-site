(function () {
  let staff = "I'm afraid I don't know that. Would you like a member of staff to contact you back, to book a free call with the team, or to email us at hello@beyond-automation.co.uk?";
  let greeting =
    "Hello and welcome to Solved by Automation, where we take care of all your automated services so you can focus on what matters most. May I please ask who I'm speaking with?";
  const local = location.hostname === "localhost" || location.hostname === "127.0.0.1";
  const api = local ? "http://127.0.0.1:8790" : "https://foothold-engraver-unmade.ngrok-free.dev";
  // Free ngrok blocks browser calls without this header (returns an HTML interstitial).
  const apiHeaders = { "content-type": "application/json", "ngrok-skip-browser-warning": "1" };
  const waLink = "https://wa.me/447446587523";
  const tgUser = "BeyondAutomationUKBot";
  const tgLink = tgUser ? `https://t.me/${tgUser}` : "";
  const root = document.createElement("div");
  root.className = "ba-assist";
  root.innerHTML = `
    <button type="button" class="ba-greet"><strong>Hi.</strong><span class="ba-greet-copy">Welcome to Solved by Automation</span></button>
    <section class="ba-panel" hidden>
      <header class="ba-head">
        <img src="/assets/mark.png" alt="">
        <div><p class="name">Solved by Automation</p><p class="role">Assistant</p></div>
        <button type="button" class="ba-close" aria-label="Close chat">×</button>
      </header>
      <ol class="ba-log"></ol>
      <div class="ba-channels">
        <a class="ba-whatsapp" href="${waLink}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 13.89c-.24.68-1.4 1.25-1.93 1.33-.49.07-1.1.1-1.78-.11-.41-.13-.94-.3-1.62-.59-2.85-1.23-4.7-4.1-4.84-4.29-.14-.19-1.16-1.54-1.16-2.94s.73-2.08 1-2.37c.24-.26.64-.38 1.02-.38.26 0 .42.01.6.01.19.01.45-.07.7.54.26.64.88 2.2.96 2.36.08.16.13.35.03.56-.1.21-.15.34-.3.52-.15.18-.31.4-.44.54-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.71.81 2 .95.29.15.48.22.55.34.07.12.07.7-.17 1.38z"/></svg>WhatsApp</a>
        <a class="ba-telegram" href="${tgLink}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.5 4.5 2.8 11.2c-1.3.5-1.2 1.2-.2 1.5l4.8 1.5 11.1-7c.5-.3 1-.1.6.2l-9 8.1-.3 4.8c.5 0 .7-.2 1-.5l2.4-2.3 5 3.7c.9.5 1.6.2 1.8-.9l3.3-15.4c.3-1.3-.5-1.9-1.6-1.4z"/></svg>Telegram</a>
      </div>
      <form class="ba-form">
        <textarea id="ba-message" rows="1" placeholder="Type and press Enter" aria-label="Message"></textarea>
        <button type="button" class="ba-mic" aria-pressed="false" aria-label="Dictate"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z"/></svg></button>
        <button type="submit" class="ba-send" aria-label="Send">↑</button>
      </form>
    </section>
    <div class="ba-dock">
      <button type="button" class="ba-min" aria-label="Minimise help"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M6 10l6 6 6-6"/></svg></button>
      <button type="button" class="ba-icon ba-wa" aria-label="WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 13.89c-.24.68-1.4 1.25-1.93 1.33-.49.07-1.1.1-1.78-.11-.41-.13-.94-.3-1.62-.59-2.85-1.23-4.7-4.1-4.84-4.29-.14-.19-1.16-1.54-1.16-2.94s.73-2.08 1-2.37c.24-.26.64-.38 1.02-.38.26 0 .42.01.6.01.19.01.45-.07.7.54.26.64.88 2.2.96 2.36.08.16.13.35.03.56-.1.21-.15.34-.3.52-.15.18-.31.4-.44.54-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.71.81 2 .95.29.15.48.22.55.34.07.12.07.7-.17 1.38z"/></svg></button>
      <button type="button" class="ba-icon ba-tg" aria-label="Telegram"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.5 4.5 2.8 11.2c-1.3.5-1.2 1.2-.2 1.5l4.8 1.5 11.1-7c.5-.3 1-.1.6.2l-9 8.1-.3 4.8c.5 0 .7-.2 1-.5l2.4-2.3 5 3.7c.9.5 1.6.2 1.8-.9l3.3-15.4c.3-1.3-.5-1.9-1.6-1.4z"/></svg></button>
      <button type="button" class="ba-launch" aria-expanded="false" aria-label="Open chat"><img src="/assets/mark.png" alt=""></button>
    </div>
    <button type="button" class="ba-restore">Help</button>`;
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

  function add(role, text, buttons) {
    const item = document.createElement("li");
    item.className = role;
    if (role === "bot") {
      const copy = document.createElement("div");
      copy.className = "ba-copy";
      linkify(copy, text);
      item.append(copy);
      appendActionButtons(item, Array.isArray(buttons) ? buttons : bookingButtonsFromText(text));
    } else {
      item.textContent = text;
    }
    log.append(item);
    log.scrollTop = log.scrollHeight;
    return item;
  }

  const bookUrl = "https://solvedbyautomation.co.uk/book";
  const mailUrl = "mailto:hello@beyond-automation.co.uk";

  function bookingButtonsFromText(text) {
    const value = String(text || "");
    const match = value.match(/https?:\/\/[^\s]*solvedbyautomation\.co\.uk\/book[^\s]*/i);
    if (match || /choose a (different )?date|earliest I have|free slot on the diary/i.test(value)) {
      return [
        { text: "Choose a date and time", url: match ? match[0].replace(/[.,;:!?)]+$/, "") : bookUrl },
        { text: "Email us", url: mailUrl },
        { text: "Ask for a call back", action: "callback", message: "call me back" },
      ];
    }
    return [];
  }

  function appendActionButtons(item, actions) {
    if (!actions.length) return;
    const row = document.createElement("div");
    row.className = "ba-actions";
    for (const action of actions) {
      if (action.url) {
        const a = document.createElement("a");
        a.className = "ba-book-btn";
        a.href = action.url;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = action.text || "Open link";
        row.append(a);
      } else {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ba-book-btn";
        btn.textContent = action.text || "Ask for a call back";
        btn.addEventListener("click", () => {
          const message = String(action.message || "call me back").trim();
          if (message) say(message);
        });
        row.append(btn);
      }
    }
    item.append(row);
  }

  function linkify(node, text) {
    const value = String(text || "");
    // Turn booking phrases into links / actions.
    const pattern =
      /(https?:\/\/[^\s]+)|(\bchoose a different date and time\b)|(\bchoose a date\b)|(\bemail us\b)|(\bask for a call back\b)|(hello@beyond-automation\.co\.uk)/gi;
    let last = 0;
    let found;
    while ((found = pattern.exec(value))) {
      if (found.index > last) node.append(document.createTextNode(value.slice(last, found.index)));
      if (/^ask for a call back$/i.test(found[0])) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ba-inline-link ba-inline-action";
        btn.textContent = found[0];
        btn.addEventListener("click", () => say("call me back"));
        node.append(btn);
      } else {
        const a = document.createElement("a");
        a.target = "_blank";
        a.rel = "noopener";
        if (found[1]) {
          a.href = found[1].replace(/[.,;:!?)]+$/, "");
          a.textContent = found[1].replace(/[.,;:!?)]+$/, "");
        } else if (/^choose a (different date and time|date)$/i.test(found[0])) {
          a.href = bookUrl;
          a.textContent = found[0];
        } else if (/^email us$/i.test(found[0]) || /@/.test(found[0])) {
          a.href = mailUrl;
          a.textContent = found[0];
        }
        a.className = "ba-inline-link";
        node.append(a);
      }
      last = found.index + found[0].length;
    }
    if (last < value.length) node.append(document.createTextNode(value.slice(last)));
  }

  async function loadLines() {
    if (!api) return;
    try {
      const response = await fetch(api + "/api/health", { headers: { "ngrok-skip-browser-warning": "1" } });
      if (!response.ok) return;
      const body = await response.json();
      if (body.nameAskLine) greeting = body.nameAskLine;
      if (body.staffOptionsLine) staff = body.staffOptionsLine;
    } catch {
      /* keep defaults that match Reception catalog */
    }
  }

  async function openFromReception() {
    if (!api) {
      add("bot", greeting);
      return;
    }
    try {
      const response = await fetch(api + "/api/chat", {
        method: "POST",
        headers: apiHeaders,
        body: JSON.stringify({ sessionId: sessionId(), open: true }),
      });
      const body = response.ok ? await response.json() : {};
      add("bot", body.reply || greeting);
    } catch {
      add("bot", greeting);
    }
  }

  function setOpen(next) {
    const place = window.scrollY;
    open = next;
    root.classList.toggle("is-open", open);
    panel.hidden = !open;
    window.scrollTo(0, place);
    root.querySelector(".ba-launch").setAttribute("aria-expanded", open ? "true" : "false");
    if (open && !greeted) {
      greeted = true;
      openFromReception();
    }
    if (!open) closeMic();
  }

  loadLines();

  let live = false;
  let speakingText = "";
  let voiceOpen = false;
  let audioCtx = null;
  let playToken = 0;
  let spokenUntil = 0;
  let bargeMark = 0;
  let bargeStream = null;
  let askNumber = false;
  let lastReply = "";
  let whatsappTold = false;
  // Casual website visitors are not remembered across refresh. Only Reception
  // keeps lasting identity after someone becomes a client (booking / call-back).
  sessionStorage.removeItem("ba-assistant");
  let theirNumber = "";
  sessionStorage.removeItem("ba-their-whatsapp");
  const playing = [];
  let liveSessionId = "";

  function sessionId() {
    if (!liveSessionId) liveSessionId = crypto.randomUUID();
    return liveSessionId;
  }

  function audioContext() {
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  function readNumber(text) {
    const digits = String(text || "").replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) return "";
    if (String(text).trim().startsWith("+")) return `+${digits}`;
    if (digits.startsWith("44")) return `+${digits}`;
    if (digits.startsWith("0")) return `+44${digits.slice(1)}`;
    return "";
  }

  function stopBarge() {
    bargeMark += 1;
    if (bargeStream) {
      bargeStream.getTracks().forEach((track) => track.stop());
      bargeStream = null;
    }
  }

  function stopAudio() {
    playToken += 1;
    voiceOpen = false;
    stopBarge();
    for (const source of playing) {
      try { source.stop(); } catch { /* already finished */ }
    }
    playing.length = 0;
    spokenUntil = 0;
  }

  function watchInterrupt(token) {
    if (!live || !navigator.mediaDevices?.getUserMedia) return;
    const mark = ++bargeMark;
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: false } }).then((stream) => {
      if (mark !== bargeMark || token !== playToken || !voiceOpen) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      bargeStream = stream;
      const audio = audioContext();
      const source = audio.createMediaStreamSource(stream);
      const analyser = audio.createAnalyser();
      analyser.fftSize = 1024;
      source.connect(analyser);
      const data = new Uint8Array(analyser.fftSize);
      const opened = performance.now();
      let loud = 0;
      const tick = () => {
        if (mark !== bargeMark || token !== playToken || !voiceOpen) {
          stream.getTracks().forEach((track) => track.stop());
          if (bargeStream === stream) bargeStream = null;
          return;
        }
        analyser.getByteTimeDomainData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i += 1) {
          const sample = (data[i] - 128) / 128;
          sum += sample * sample;
        }
        const level = Math.sqrt(sum / data.length);
        if (performance.now() - opened > 700 && level > 0.2) loud += 1;
        else loud = 0;
        if (loud >= 10) {
          stream.getTracks().forEach((track) => track.stop());
          bargeStream = null;
          stopAudio();
          listen();
          return;
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }).catch(() => { /* playback continues if the microphone is unavailable */ });
  }

  let pauseTimer = 0;
  let committed = "";

  function closeMic() {
    live = false;
    permitted = false;
    listening = false;
    clearTimeout(pauseTimer);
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
    source._startAt = startAt;
    playing.push(source);
    source.onended = () => {
      const index = playing.indexOf(source);
      if (index >= 0) playing.splice(index, 1);
      if (token === playToken && !voiceOpen && !playing.length && live) listen();
    };
  }

  function showWithVoice(sentence, token, onStart) {
    const job = fetch(api + "/api/speak", {
      method: "POST",
      headers: apiHeaders,
      body: JSON.stringify({ text: sentence, provider: "gemini" }),
    });
    return { job, sentence, token, onStart };
  }

  async function playReady(ready) {
    const { job, sentence, token, onStart } = ready;
    let started = false;
    const reveal = () => {
      if (started || token !== playToken) return;
      started = true;
      onStart(sentence);
    };
    if (!api) {
      reveal();
      return;
    }
    voiceOpen = true;
    generation += 1;
    recognition?.abort();
    watchInterrupt(token);
    try {
      const response = await job;
      if (!response.ok || token !== playToken) return;
      const rate = Number(response.headers.get("x-audio-rate")) || 24000;
      const reader = response.body.getReader();
      let pending = new Uint8Array(0);
      let firstAt = null;
      const take = (bytes) => {
        const before = spokenUntil;
        schedulePcm(bytes, rate, token);
        if (firstAt == null) firstAt = Math.max(before || audioContext().currentTime, audioContext().currentTime);
      };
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
          if (even) take(merged.slice(0, even));
          pending = merged.slice(even);
        }
        if (done) break;
      }
      if (pending.length >= 2 && token === playToken) take(pending.slice(0, pending.length - (pending.length % 2)));
      if (firstAt == null || token !== playToken) return;
      const wait = Math.max(0, (firstAt - audioContext().currentTime) * 1000);
      await new Promise((resolve) => setTimeout(resolve, wait));
      reveal();
    } catch {
      /* the line still appears if the voice fails */
    } finally {
      if (token !== playToken) return;
      reveal();
      voiceOpen = false;
      stopBarge();
    }
  }

  async function deliver(text) {
    if (!theirNumber || !text || !api) return;
    try {
      const response = await fetch(api + "/api/whatsapp", {
        method: "POST",
        headers: apiHeaders,
        body: JSON.stringify({ phone: theirNumber, text }),
      });
      const body = await response.json();
      if (!whatsappTold) {
        whatsappTold = true;
        add("bot", body.sent ? "I'll send the answers to your WhatsApp." : (body.error || "WhatsApp did not accept the message. We can keep talking here."));
      }
    } catch { /* the answer stays in the chat */ }
  }

  async function say(text) {
    const number = askNumber ? readNumber(text) : "";
    if (askNumber && number) {
      askNumber = false;
      theirNumber = number;
      theirNumber = number;
      add("you", number);
      await deliver(lastReply || "Solved by Automation will send answers to this number.");
      return;
    }
    askNumber = false;
    clearTimeout(pauseTimer);
    stopAudio();
    const token = playToken;
    generation += 1;
    recognition?.abort();
    add("you", text);
    const item = add("bot", "");
    item.classList.add("is-wait");
    let reply = "";
    let replyButtons = [];
    let buffer = "";
    let queued = false;
    let chain = Promise.resolve();
    const reveal = (sentence) => {
      if (token !== playToken) return;
      item.classList.remove("is-wait");
      const copy = item.querySelector(".ba-copy") || item;
      copy.textContent = `${copy.textContent}${copy.textContent ? " " : ""}${sentence.trim()}`;
      log.scrollTop = log.scrollHeight;
    };
    const queueSentence = (sentence) => {
      const clean = sentence.replace(/\s+/g, " ").trim();
      if (!clean) return;
      queued = true;
      reveal(clean);
      const ready = showWithVoice(clean, token, () => {});
      chain = chain.then(() => playReady(ready));
    };
    const takeSentences = (force) => {
      while (true) {
        const match = buffer.match(/^[\s\S]*?[.!?]+(?:\s+|$)/);
        if (!match) break;
        queueSentence(match[0]);
        buffer = buffer.slice(match[0].length);
      }
      if (!force && buffer.length > 160) {
        const cut = buffer.lastIndexOf(" ", 140);
        if (cut > 40) {
          queueSentence(buffer.slice(0, cut));
          buffer = buffer.slice(cut);
        }
      }
      if (force && buffer.trim()) {
        queueSentence(buffer);
        buffer = "";
      }
    };
    if (api) {
      try {
        const response = await fetch(api + "/api/chat", {
          method: "POST",
          headers: apiHeaders,
          body: JSON.stringify({ sessionId: sessionId(), text, dialogue: true, stream: true }),
        });
        const type = response.headers.get("content-type") || "";
        if (!response.ok) {
          reply = staff;
        } else if (!type.includes("text/event-stream")) {
          const body = await response.json();
          reply = body.reply || staff;
        } else {
          const reader = response.body.getReader();
          const decoder = new TextDecoder();
          let pending = "";
          while (true) {
            const { done, value } = await reader.read();
            if (token !== playToken) {
              reader.cancel();
              return;
            }
            pending += decoder.decode(value || new Uint8Array(), { stream: !done });
            const parts = pending.split("\n\n");
            pending = parts.pop() ?? "";
            for (const part of parts) {
              const data = part.split("\n").filter((line) => line.startsWith("data:")).map((line) => line.slice(5).trim()).join("");
              if (!data) continue;
              let event;
              try { event = JSON.parse(data); } catch { continue; }
              if (event.delta) {
                buffer += event.delta;
                reply += event.delta;
                takeSentences(false);
              }
              if (event.done && event.reply) {
                reply = event.reply;
                if (Array.isArray(event.buttons)) replyButtons = event.buttons;
              }
            }
            if (done) break;
          }
          takeSentences(true);
        }
      } catch {
        reply = staff;
      }
    }
    if (token !== playToken) return;
    if (!reply.trim()) reply = staff;
    takeSentences(true);
    if (!queued) queueSentence(reply);
    // Final render: clickable links + booking buttons when present.
    item.replaceChildren();
    const copy = document.createElement("div");
    copy.className = "ba-copy";
    linkify(copy, reply);
    item.append(copy);
    appendActionButtons(item, replyButtons.length ? replyButtons : bookingButtonsFromText(reply));
    speakingText = reply;
    lastReply = reply;
    await chain;
    if (token !== playToken) return;
    if (theirNumber) deliver(reply);
    if (live) {
      const wait = Math.max(0, (spokenUntil - audioContext().currentTime) * 1000);
      setTimeout(() => { if (token === playToken && live) listen(); }, wait);
    }
  }

  function listen() {
    if (!live || !permitted) return;
    if (!SpeechRecognition) return;
    listening = true;
    const current = ++generation;
    const previous = recognition;
    recognition = new SpeechRecognition();
    recognition.lang = "en-GB";
    recognition.continuous = true;
    recognition.interimResults = true;
    const dangling = (value) => /\b(and|or|but|so|because|which|that|with|about|for|like|to|of|a|an|the|my|mine|more|less|around|than|if|when)\s*$/i.test(value);
    const sendHeard = () => {
      const text = (heard || "").trim();
      if (!live || !text) return;
      heard = "";
      committed = "";
      box.value = "";
      const echo = speakingText && speakingText.toLowerCase().includes(text.toLowerCase());
      if (!echo) say(text);
    };
    const scheduleSend = () => {
      clearTimeout(pauseTimer);
      const text = (heard || "").trim();
      if (!text) return;
      pauseTimer = setTimeout(sendHeard, dangling(text) ? 4000 : 1700);
    };
    recognition.onresult = (event) => {
      if (current !== generation) return;
      const latest = [...event.results].map((result) => result[0].transcript).join(" ").trim();
      heard = `${committed} ${latest}`.replace(/\s+/g, " ").trim();
      box.value = heard;
      scheduleSend();
    };
    recognition.onend = () => {
      if (current !== generation || !live) return;
      committed = (heard || "").trim();
      listen();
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

  function setMinimised(next) {
    root.classList.toggle("is-min", next);
    if (next) sessionStorage.setItem("ba-assist-min", "1");
    else sessionStorage.removeItem("ba-assist-min");
    if (next) setOpen(false);
  }

  function openWhatsApp() {
    window.open(waLink, "_blank", "noopener");
  }

  root.querySelector(".ba-min").addEventListener("click", () => setMinimised(true));
  root.querySelector(".ba-restore").addEventListener("click", () => setMinimised(false));
  root.querySelector(".ba-wa").addEventListener("click", openWhatsApp);
  function openTelegram() {
    window.open(tgLink, "_blank", "noopener");
  }

  root.querySelector(".ba-tg").addEventListener("click", openTelegram);
  // .ba-whatsapp / .ba-telegram are direct app links
  if (sessionStorage.getItem("ba-assist-min")) setMinimised(true);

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
