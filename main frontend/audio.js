/* CashFlow AI — audio: read-aloud (text-to-speech) and voice input (speech recognition).
   Uses the browser's built-in speech engines; nothing is sent to a paid service. */
(function () {
    "use strict";

    const synth = window.speechSynthesis;
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const canSpeak = Boolean(synth) && typeof SpeechSynthesisUtterance === "function";

    if (!canSpeak && !Recognition) return;

    const languageSelectEl = document.getElementById("language-select");

    const LANG = { en: "en-IN", hi: "hi-IN", or: "or-IN" };

    const WORDS = {
        en: { rupees: "rupees", percent: "percent", plus: "plus", minus: "minus" },
        hi: { rupees: "रुपये", percent: "प्रतिशत", plus: "प्लस", minus: "माइनस" },
        or: { rupees: "ଟଙ୍କା", percent: "ପ୍ରତିଶତ", plus: "ପ୍ଲସ୍", minus: "ମାଇନସ୍" }
    };

    const LABELS = {
        en: { listen: "Listen", stop: "Stop", ask: "Speak your question", auto: "Read replies aloud" },
        hi: { listen: "सुनें", stop: "रोकें", ask: "बोलकर पूछें", auto: "उत्तर पढ़कर सुनाएं" },
        or: { listen: "ଶୁଣନ୍ତୁ", stop: "ବନ୍ଦ କରନ୍ତୁ", ask: "କହି ପଚାରନ୍ତୁ", auto: "ଉତ୍ତର ପଢ଼ି ଶୁଣାନ୍ତୁ" }
    };

    const ICON_PLAY =
        '<svg class="ico-play" viewBox="0 0 24 24" aria-hidden="true">' +
        '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';

    const ICON_STOP =
        '<svg class="ico-stop" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>';

    const ICON_MIC =
        '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="12" rx="3"/>' +
        '<path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';

    const lang = () => (languageSelectEl.value in LANG ? languageSelectEl.value : "en");
    const labels = () => LABELS[lang()];

    let voices = [];
    let active = null;
    let runId = 0;

    if (canSpeak) {
        voices = synth.getVoices();
        synth.onvoiceschanged = () => { voices = synth.getVoices(); };
    }

    function pickVoice(code) {
        const wanted = code.toLowerCase();
        const normal = voice => voice.lang.replace("_", "-").toLowerCase();

        return voices.find(voice => normal(voice) === wanted) ||
            voices.find(voice => normal(voice).startsWith(wanted.split("-")[0]));
    }

    function rate() {
        return window.CashflowPersona?.current()?.speechRate || 1;
    }

    function setLabel(button) {
        if (!button) return;

        const text = button.classList.contains("speaking") ? labels().stop : labels().listen;
        button.setAttribute("aria-label", text);
        button.title = text;
    }

    function setActive(button) {
        if (active) {
            active.classList.remove("speaking");
            active.setAttribute("aria-pressed", "false");
            setLabel(active);
        }

        active = button;

        if (active) {
            active.classList.add("speaking");
            active.setAttribute("aria-pressed", "true");
            setLabel(active);
        }
    }

    function stop() {
        runId++;
        window.CashflowGnani?.stop();
        if (canSpeak) synth.cancel();
        setActive(null);
    }

    function normalise(text) {
        const words = WORDS[lang()];

        return text
            .replace(/[←-⇿⌀-⏿■-◿☀-➿⬀-⯿\u{1F300}-\u{1FAFF}️]/gu, " ")
            .replace(/(^|[\s,(])([+−-])\s*(?=[₹\d])/g, (match, lead, sign) =>
                lead + (sign === "+" ? words.plus : words.minus) + " ")
            .replace(/₹\s*([\d,]+(?:\.\d+)?)/g, (match, number) => number.replace(/,/g, "") + " " + words.rupees)
            .replace(/(\d)\s*%/g, "$1 " + words.percent)
            .replace(/[·•|]/g, ",")
            .replace(/\s+/g, " ")
            .trim();
    }

    function chunk(text) {
        const sentences = text.split(/(?<=[.!?।])\s+/);
        const parts = [];
        let current = "";

        sentences.forEach(sentence => {
            if (current && (current + " " + sentence).length > 170) {
                parts.push(current);
                current = "";
            }

            current = current ? current + " " + sentence : sentence;

            while (current.length > 220) {
                let cut = current.lastIndexOf(" ", 200);
                if (cut < 80) cut = 200;
                parts.push(current.slice(0, cut).trim());
                current = current.slice(cut).trim();
            }
        });

        if (current.trim()) parts.push(current.trim());
        return parts;
    }

    function speak(text, button) {
        stop();

        const clean = normalise(text || "");
        if (!clean || !canSpeak) return;

        /* gnani.ai reads Hindi and English for signed-in users; the browser covers the rest. */
        const gnani = window.CashflowGnani;
        if (gnani?.ready(lang())) {
            const run = ++runId;
            setActive(button);
            gnani.speak(chunk(clean), lang(), rate() < 1)
                .then(() => { if (run === runId) setActive(null); })
                .catch(() => { if (run === runId) speakInBrowser(clean, button); });
            return;
        }

        speakInBrowser(clean, button);
    }

    function speakInBrowser(clean, button) {
        const code = LANG[lang()];
        const voice = pickVoice(code);

        if (!voice && lang() === "or") {
            if (button) {
                button.classList.add("no-voice");
                setTimeout(() => button.classList.remove("no-voice"), 600);
            }
            return;
        }

        const id = ++runId;
        const parts = chunk(clean);

        setActive(button);

        setTimeout(() => {
            if (id !== runId) return;

            parts.forEach((part, index) => {
                const utterance = new SpeechSynthesisUtterance(part);

                utterance.lang = code;
                utterance.rate = rate();
                if (voice) utterance.voice = voice;

                const finish = () => {
                    if (id === runId && index === parts.length - 1) setActive(null);
                };

                utterance.onend = finish;
                utterance.onerror = event => {
                    if (event.error !== "interrupted" && event.error !== "canceled") finish();
                };

                synth.speak(utterance);
            });
        }, 60);
    }

    function toggle(button, getText) {
        if (active === button) {
            stop();
            return;
        }

        speak(getText(), button);
    }

    /* ---------- Reading what is on screen ---------- */

    const SKIP =
        "button,select,input,textarea,canvas,svg,nav,script,style,.speak-btn,.notification-panel," +
        ".chart-labels,.slider-labels,.dashboard-footer,[aria-hidden='true'],[class*='icon']";

    const BLOCK = "p,h1,h2,h3,h4,h5,li,label,div,small,tr";

    function collect(container) {
        const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
            acceptNode(node) {
                const element = node.parentElement;

                if (!element || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
                if (element.closest(SKIP)) return NodeFilter.FILTER_REJECT;
                if (!element.getClientRects().length) return NodeFilter.FILTER_REJECT;

                return NodeFilter.FILTER_ACCEPT;
            }
        });

        const blocks = new Map();

        while (walker.nextNode()) {
            const element = walker.currentNode.parentElement;
            const inCell = element.closest("td,th");
            const key = inCell ? inCell.closest("tr") : element.closest(BLOCK);

            if (!key) continue;

            if (!blocks.has(key)) blocks.set(key, []);
            blocks.get(key).push(walker.currentNode.nodeValue.trim());
        }

        return Array.from(blocks.entries())
            .map(([key, texts]) => texts.join(key.tagName === "TR" ? ", " : " ").replace(/[.!?।,:;]+$/, ""))
            .filter(Boolean)
            .join(". ");
    }

    /* ---------- Buttons ---------- */

    function makeSpeakButton() {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "speak-btn";
        button.setAttribute("aria-pressed", "false");
        button.innerHTML = ICON_PLAY + ICON_STOP;
        setLabel(button);

        return button;
    }

    function relabelAll() {
        document.querySelectorAll(".speak-btn, #read-aloud-btn").forEach(setLabel);

        const mic = document.getElementById("mic-btn");
        if (mic) {
            mic.setAttribute("aria-label", labels().ask);
            mic.title = labels().ask;
        }

        const auto = document.getElementById("ai-autoread");
        if (auto) {
            auto.setAttribute("aria-label", labels().auto);
            auto.title = labels().auto;
        }
    }

    if (canSpeak) {
        const toolbar = document.querySelector(".dashboard-toolbar");
        const main = document.querySelector(".dashboard-main");

        const pageButton = document.createElement("button");
        pageButton.type = "button";
        pageButton.id = "read-aloud-btn";
        pageButton.className = "toolbar-btn";
        pageButton.setAttribute("aria-pressed", "false");
        pageButton.innerHTML = ICON_PLAY + ICON_STOP;
        setLabel(pageButton);
        pageButton.addEventListener("click", () => toggle(pageButton, () => collect(main)));
        toolbar.insertBefore(pageButton, toolbar.firstChild);

        const excluded =
            ".ai-chat-card, .settings-card, .quick-actions-card, .transaction-history, " +
            ".report-table-card, .report-cover, .ai-privacy-card, .simulation-timeline";

        document.querySelectorAll(".summary-card, .analytics-card").forEach(card => {
            if (card.matches(excluded)) return;
            if (card.closest(".ai-context-panel") || card.querySelector("form")) return;

            const button = makeSpeakButton();
            const header = card.querySelector(":scope > .analytics-header");

            (header || card).appendChild(button);
            button.addEventListener("click", () => toggle(button, () => collect(card)));
        });

        /* Spoken replies in the AI assistant */

        const messages = document.getElementById("ai-messages");
        const header = document.querySelector(".ai-chat-header");
        const clearButton = document.getElementById("ai-clear-chat");

        let autoRead = localStorage.getItem("cashflow-autoread") === "1";

        const auto = document.createElement("button");
        auto.type = "button";
        auto.id = "ai-autoread";
        auto.className = "audio-icon-btn";
        auto.setAttribute("aria-pressed", String(autoRead));
        auto.innerHTML = ICON_PLAY;
        auto.addEventListener("click", () => {
            autoRead = !autoRead;
            auto.setAttribute("aria-pressed", String(autoRead));
            localStorage.setItem("cashflow-autoread", autoRead ? "1" : "0");
            if (!autoRead) stop();
        });
        header.insertBefore(auto, clearButton);

        clearButton.addEventListener("click", stop);

        const streamed = new WeakSet();
        const decorated = new WeakSet();
        let scanQueued = false;

        function scanMessages() {
            scanQueued = false;

            messages.querySelectorAll(".ai-message.assistant").forEach(message => {
                if (message.classList.contains("ai-streaming")) {
                    streamed.add(message);
                    return;
                }

                if (decorated.has(message)) return;

                const body = message.querySelector(".ai-message-content");

                if (!body || body.querySelector(".ai-thinking") || !body.textContent.trim()) return;

                decorated.add(message);

                const button = makeSpeakButton();
                message.appendChild(button);
                button.addEventListener("click", () => toggle(button, () => body.textContent));

                if (autoRead && streamed.has(message)) speak(body.textContent, button);
            });
        }

        new MutationObserver(() => {
            if (scanQueued) return;
            scanQueued = true;
            requestAnimationFrame(scanMessages);
        }).observe(messages, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["class"]
        });
    }

    /* ---------- Voice input for the AI assistant ---------- */

    if (Recognition) {
        const form = document.getElementById("ai-chat-form");
        const sendButton = document.getElementById("ai-send-btn");
        const input = document.getElementById("ai-chat-input");

        const mic = document.createElement("button");
        mic.type = "button";
        mic.id = "mic-btn";
        mic.className = "audio-icon-btn";
        mic.setAttribute("aria-pressed", "false");
        mic.innerHTML = ICON_MIC;
        form.insertBefore(mic, sendButton);

        let recognition = null;
        let heardFinal = false;

        mic.addEventListener("click", () => {
            if (recognition) {
                recognition.stop();
                return;
            }

            stop();

            recognition = new Recognition();
            recognition.lang = LANG[lang()];
            recognition.interimResults = true;
            recognition.continuous = false;
            heardFinal = false;

            recognition.onstart = () => {
                mic.classList.add("listening");
                mic.setAttribute("aria-pressed", "true");
            };

            recognition.onresult = event => {
                const results = Array.from(event.results);

                input.value = results.map(result => result[0].transcript).join(" ");
                heardFinal = results.some(result => result.isFinal);
            };

            recognition.onerror = event => {
                if (event.error === "not-allowed" || event.error === "service-not-allowed") {
                    mic.classList.add("no-voice");
                    setTimeout(() => mic.classList.remove("no-voice"), 600);
                }
            };

            recognition.onend = () => {
                recognition = null;
                mic.classList.remove("listening");
                mic.setAttribute("aria-pressed", "false");

                if (heardFinal && input.value.trim() && typeof sendAIMessage === "function") {
                    sendAIMessage(input.value);
                }
            };

            try {
                recognition.start();
            } catch (error) {
                recognition = null;
            }
        });
    }

    relabelAll();

    languageSelectEl.addEventListener("change", () => {
        stop();
        relabelAll();
    });

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) stop();
    });

    window.addEventListener("pagehide", stop);

    window.CashflowAudio = { stop, speak: text => speak(text, null), collect, supported: canSpeak };
})();
