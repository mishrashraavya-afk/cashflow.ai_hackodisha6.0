/* CashFlow AI — gnani.ai voice (Hindi and English, signed-in users).
   Loaded before audio.js and simple.js: it stands in for SpeechRecognition, so their mic buttons
   work unchanged, and offers speak() for read-aloud. Anything gnani cannot do (Odia, demo mode,
   no key) goes to the browser's own speech engine. */
(function () {
    "use strict";

    const Native = window.SpeechRecognition || window.webkitSpeechRecognition;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const canRecord = Boolean(window.MediaRecorder && navigator.mediaDevices?.getUserMedia && AudioCtx);

    const MAX_MS = 28000;      // the service accepts 30 seconds
    const QUIET_MS = 1500;     // stop after this much silence following speech
    const NO_SPEECH_MS = 8000;

    let languages = [];        // what the server can do for this user
    let checkedFor = null;

    async function check() {
        const user = window.CashflowAPI?.user();
        if (!user) { languages = []; checkedFor = null; return; }
        if (checkedFor === user.email) return;
        checkedFor = user.email;
        try {
            const status = await window.CashflowAPI.api("GET", "/voice/status");
            languages = status.configured ? status.languages : [];
        } catch (error) {
            checkedFor = null;  // try again later
        }
    }
    setInterval(check, 1500);

    const ready = language => Boolean(window.CashflowAPI?.user()) && languages.includes(language);

    /* ---------- Speech to text ---------- */

    /* Recordings arrive as WebM or MP4; the service wants WAV, so resample to 16 kHz mono. */
    async function toWav(blob) {
        const context = new AudioCtx();
        try {
            const decoded = await context.decodeAudioData(await blob.arrayBuffer());
            const offline = new OfflineAudioContext(1, Math.max(1, Math.ceil(decoded.duration * 16000)), 16000);
            const source = offline.createBufferSource();
            source.buffer = decoded;
            source.connect(offline.destination);
            source.start();
            const samples = (await offline.startRendering()).getChannelData(0).subarray(0, 29 * 16000);

            const view = new DataView(new ArrayBuffer(44 + samples.length * 2));
            const ascii = (at, word) => [...word].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)));
            ascii(0, "RIFF"); view.setUint32(4, 36 + samples.length * 2, true); ascii(8, "WAVE");
            ascii(12, "fmt "); view.setUint32(16, 16, true); view.setUint16(20, 1, true);
            view.setUint16(22, 1, true); view.setUint32(24, 16000, true); view.setUint32(28, 32000, true);
            view.setUint16(32, 2, true); view.setUint16(34, 16, true);
            ascii(36, "data"); view.setUint32(40, samples.length * 2, true);
            samples.forEach((s, i) => view.setInt16(44 + i * 2, Math.max(-1, Math.min(1, s)) * 32767, true));
            return new Uint8Array(view.buffer);
        } finally {
            context.close();
        }
    }

    function base64(bytes) {
        let binary = "";
        for (let i = 0; i < bytes.length; i += 0x8000) {
            binary += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
        }
        return btoa(binary);
    }

    class Recognition {
        start() {
            const language = (this.lang || "en-IN").slice(0, 2);
            if (ready(language) && canRecord) this.record(language);
            else this.useNative();
        }

        stop() {
            this.wanted = false;
            if (this.native) this.native.stop();
            else this.finishRecording();
        }

        abort() {
            this.discarded = true;
            if (this.native) this.native.abort();
            else this.finishRecording();
        }

        useNative() {
            if (!Native) throw new Error("speech recognition unavailable");
            const native = this.native = new Native();
            ["lang", "interimResults", "continuous"].forEach(key => {
                if (this[key] !== undefined) native[key] = this[key];
            });
            ["onstart", "onresult", "onerror", "onend"].forEach(name => {
                native[name] = event => this[name]?.(event);
            });
            native.start();
        }

        finishRecording() {
            if (this.recorder?.state === "recording") this.recorder.stop();
        }

        async record(language) {
            this.wanted = true;
            let stream, context, timer;
            try {
                stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                if (!this.wanted || this.discarded) return;

                const chunks = [];
                const recorder = this.recorder = new MediaRecorder(stream);
                recorder.ondataavailable = event => chunks.push(event.data);
                const stopped = new Promise(resolve => { recorder.onstop = resolve; });

                context = new AudioCtx();
                const analyser = context.createAnalyser();
                context.createMediaStreamSource(stream).connect(analyser);
                const wave = new Float32Array(analyser.fftSize);
                const began = Date.now();
                let heard = 0;

                recorder.start();
                this.onstart?.();

                timer = setInterval(() => {
                    analyser.getFloatTimeDomainData(wave);
                    const loudness = Math.sqrt(wave.reduce((sum, v) => sum + v * v, 0) / wave.length);
                    const now = Date.now();
                    if (loudness > 0.02) heard = now;
                    if (now - began > MAX_MS || (heard && now - heard > QUIET_MS) ||
                        (!heard && now - began > NO_SPEECH_MS)) this.finishRecording();
                }, 100);

                await stopped;
                if (this.discarded) return;

                const wav = await toWav(new Blob(chunks, { type: recorder.mimeType }));
                const { text } = await window.CashflowAPI.api("POST", "/voice/transcribe",
                    { language, audio: base64(wav) });

                if (text && !this.discarded) {
                    const result = [{ transcript: text }];
                    result.isFinal = true;
                    this.onresult?.({ results: [result] });
                }
            } catch (error) {
                const denied = error.name === "NotAllowedError" || error.name === "SecurityError";
                this.onerror?.({ error: denied ? "not-allowed" : "network" });
            } finally {
                clearInterval(timer);
                context?.close();
                stream?.getTracks().forEach(track => track.stop());
                this.onend?.();
            }
        }
    }

    if (Native || canRecord) {
        window.SpeechRecognition = window.webkitSpeechRecognition = Recognition;
    }

    /* ---------- Text to speech ---------- */

    const player = new Audio();
    let run = 0;
    let release = null;

    function stop() {
        run++;
        player.pause();
        release?.();
    }

    /* Join short sentences so there are fewer requests. */
    function batches(parts) {
        return parts.reduce((out, part) => {
            const last = out[out.length - 1];
            if (last && last.length + part.length < 500) out[out.length - 1] = last + " " + part;
            else out.push(part);
            return out;
        }, []).slice(0, 8);
    }

    async function speak(parts, language, slow) {
        stop();
        const mine = run;

        for (const text of batches(parts)) {
            const response = await fetch("/api/voice/speak", {
                method: "POST",
                credentials: "same-origin",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text, language, slow })
            });
            if (!response.ok) throw new Error("voice " + response.status);
            const url = URL.createObjectURL(await response.blob());

            try {
                if (mine !== run) return;
                player.src = url;
                await player.play();
                await new Promise((resolve, reject) => {
                    release = resolve;
                    player.onended = resolve;
                    player.onerror = reject;
                });
                if (mine !== run) return;
            } finally {
                URL.revokeObjectURL(url);
            }
        }
    }

    window.CashflowGnani = { ready, speak, stop };
})();
