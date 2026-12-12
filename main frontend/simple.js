/* CashFlow AI — easy screen: big buttons, voice, photo, traffic-light answers.
   Runs after the other scripts and reuses their globals. Every entry is confirmed before saving. */
(function () {
    "use strict";

    const T = {
        en: {
            easy: "Easy screen", more: "More", listen: "Listen", now: "Money you have now",
            in: "Money came in", out: "Money went out", buy: "Can I buy this?", season: "Crop season",
            green: "Your money is enough", yellow: "Be careful, money will be low", red: "Money will run short",
            sayIn: "Say what you received", sayOut: "Say what you spent", sayBuy: "Say the thing and its price",
            speak: "Speak", stopSpeak: "Stop", photo: "Photo of bill", type: "Or type here", next: "Next",
            thinking: "Please wait…", listening: "Listening…", check: "Is this correct?", amount: "Amount (₹)",
            what: "What", save: "Yes, save", cancel: "No", saved: "Saved", needAmount: "Enter the amount",
            micOff: "The microphone is not working. Type instead.",
            photoFail: "Could not read the photo. Type the amount.",
            photoLogin: "Sign in to read photos. You can type the amount.",
            buyGreen: "You can buy it", buyYellow: "You can buy it, but little money will be left",
            buyRed: "Do not buy now. Money will run short", lowest: "Lowest money in 90 days",
            harvest: "When will you sell the crop?", harvestAmount: "Money expected (₹)", add: "Add",
            month: "Month", nextMonths: "Money in the next 6 months", harvestName: "Harvest",
            close: "Close", sentence: "You have {cash}. {status}."
        },
        hi: {
            easy: "आसान स्क्रीन", more: "और", listen: "सुनें", now: "अभी आपके पास पैसा",
            in: "पैसा आया", out: "पैसा गया", buy: "क्या मैं खरीदूँ?", season: "फसल का मौसम",
            green: "आपका पैसा काफ़ी है", yellow: "सावधान, पैसा कम रहेगा", red: "पैसा कम पड़ जाएगा",
            sayIn: "बताइए कितना पैसा आया", sayOut: "बताइए कहाँ खर्च हुआ", sayBuy: "चीज़ और उसका दाम बताइए",
            speak: "बोलें", stopSpeak: "रोकें", photo: "बिल की फोटो", type: "या यहाँ लिखें", next: "आगे",
            thinking: "रुकिए…", listening: "सुन रहे हैं…", check: "क्या यह सही है?", amount: "रकम (₹)",
            what: "किसलिए", save: "हाँ, सेव करें", cancel: "नहीं", saved: "सेव हो गया", needAmount: "रकम लिखें",
            micOff: "माइक काम नहीं कर रहा। लिखकर बताइए।",
            photoFail: "फोटो पढ़ी नहीं गई। रकम लिखें।",
            photoLogin: "फोटो पढ़ने के लिए साइन इन करें। रकम लिख भी सकते हैं।",
            buyGreen: "आप खरीद सकते हैं", buyYellow: "खरीद सकते हैं, पर पैसा थोड़ा बचेगा",
            buyRed: "अभी न खरीदें। पैसा कम पड़ जाएगा", lowest: "90 दिन में सबसे कम पैसा",
            harvest: "फसल कब बेचेंगे?", harvestAmount: "कितना पैसा मिलेगा (₹)", add: "जोड़ें",
            month: "महीना", nextMonths: "अगले 6 महीनों का पैसा", harvestName: "फसल",
            close: "बंद करें", sentence: "आपके पास {cash} है। {status}।"
        },
        or: {
            easy: "ସହଜ ସ୍କ୍ରିନ୍", more: "ଅଧିକ", listen: "ଶୁଣନ୍ତୁ", now: "ଏବେ ଆପଣଙ୍କ ପାଖରେ ଥିବା ଟଙ୍କା",
            in: "ଟଙ୍କା ଆସିଲା", out: "ଟଙ୍କା ଗଲା", buy: "ମୁଁ କିଣିପାରିବି କି?", season: "ଫସଲ ଋତୁ",
            green: "ଆପଣଙ୍କ ଟଙ୍କା ଯଥେଷ୍ଟ", yellow: "ସାବଧାନ, ଟଙ୍କା କମ୍ ରହିବ", red: "ଟଙ୍କା ଅଭାବ ହେବ",
            sayIn: "କେତେ ଟଙ୍କା ଆସିଲା କୁହନ୍ତୁ", sayOut: "କେଉଁଥିରେ ଖର୍ଚ୍ଚ ହେଲା କୁହନ୍ତୁ", sayBuy: "ଜିନିଷ ଓ ତାର ଦାମ୍ କୁହନ୍ତୁ",
            speak: "କୁହନ୍ତୁ", stopSpeak: "ବନ୍ଦ କରନ୍ତୁ", photo: "ବିଲ୍‌ର ଫଟୋ", type: "କିମ୍ବା ଏଠାରେ ଲେଖନ୍ତୁ", next: "ଆଗକୁ",
            thinking: "ଅପେକ୍ଷା କରନ୍ତୁ…", listening: "ଶୁଣୁଛୁ…", check: "ଏହା ଠିକ୍ କି?", amount: "ପରିମାଣ (₹)",
            what: "କାହିଁକି", save: "ହଁ, ସେଭ୍ କରନ୍ତୁ", cancel: "ନା", saved: "ସେଭ୍ ହେଲା", needAmount: "ପରିମାଣ ଲେଖନ୍ତୁ",
            micOff: "ମାଇକ୍ କାମ କରୁନାହିଁ। ଲେଖି ଜଣାନ୍ତୁ।",
            photoFail: "ଫଟୋ ପଢ଼ି ହେଲା ନାହିଁ। ପରିମାଣ ଲେଖନ୍ତୁ।",
            photoLogin: "ଫଟୋ ପଢ଼ିବା ପାଇଁ ସାଇନ୍ ଇନ୍ କରନ୍ତୁ। ପରିମାଣ ଲେଖି ମଧ୍ୟ ପାରିବେ।",
            buyGreen: "ଆପଣ କିଣିପାରିବେ", buyYellow: "କିଣିପାରିବେ, କିନ୍ତୁ ଅଳ୍ପ ଟଙ୍କା ବଳିବ",
            buyRed: "ଏବେ କିଣନ୍ତୁ ନାହିଁ। ଟଙ୍କା ଅଭାବ ହେବ", lowest: "90 ଦିନରେ ସବୁଠାରୁ କମ୍ ଟଙ୍କା",
            harvest: "ଫସଲ କେବେ ବିକିବେ?", harvestAmount: "କେତେ ଟଙ୍କା ମିଳିବ (₹)", add: "ଯୋଡ଼ନ୍ତୁ",
            month: "ମାସ", nextMonths: "ଆସନ୍ତା 6 ମାସର ଟଙ୍କା", harvestName: "ଫସଲ",
            close: "ବନ୍ଦ କରନ୍ତୁ", sentence: "ଆପଣଙ୍କ ପାଖରେ {cash} ଅଛି। {status}।"
        }
    };

    const PATHS = {
        in: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 21h16"/>',
        out: '<path d="M12 15V3M7 8l5-5 5 5"/><path d="M4 21h16"/>',
        cart: '<path d="M3 4h2l2.5 11h10L20 7H6"/><circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/>',
        season: '<path d="M12 22V9"/><path d="M12 9c-3 0-5-2-5-5 3 0 5 2 5 5z"/><path d="M12 9c3 0 5-2 5-5-3 0-5 2-5 5z"/><path d="M12 16c-3 0-5-2-5-5 3 0 5 2 5 5z"/><path d="M12 16c3 0 5-2 5-5-3 0-5 2-5 5z"/>',
        mic: '<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
        camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
        sound: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
        green: '<circle cx="12" cy="12" r="10"/><path d="M8 10h.01M16 10h.01M7.5 14c2.5 3.5 6.5 3.5 9 0"/>',
        yellow: '<circle cx="12" cy="12" r="10"/><path d="M8 10h.01M16 10h.01M8 15.5h8"/>',
        red: '<circle cx="12" cy="12" r="10"/><path d="M8 10h.01M16 10h.01M7.5 17c2.5-3.5 6.5-3.5 9 0"/>'
    };

    const icon = name => '<svg viewBox="0 0 24 24" aria-hidden="true">' + PATHS[name] + "</svg>";

    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const lang = () => (T[languageSelect.value] ? languageSelect.value : "en");
    const t = key => T[lang()][key];
    const money = value => formatCurrency(value);
    const say = message => window.CashflowAudio?.speak(message);
    const hush = () => window.CashflowAudio?.stop();

    function el(tag, className, content) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (content !== undefined) node.textContent = content;
        return node;
    }

    function button(className, iconName, label, onClick) {
        const node = el("button", className);
        node.type = "button";
        if (iconName) node.innerHTML = icon(iconName);
        if (label) node.appendChild(el("span", "", label));
        node.addEventListener("click", onClick);
        return node;
    }

    /* ---------- Money check (same engine as the simulator) ---------- */

    function forecast(extra, days) {
        return processFinancialEvents(
            financialProfile.startingBalance,
            days,
            [...generateRecurringEvents(days), ...simulationEvents, ...extra]
        );
    }

    function verdict(result) {
        if (result.firstShortageDay !== null || result.minimumBalance < 0) return "red";
        return result.minimumBalance < financialProfile.monthlyExpenses ? "yellow" : "green";
    }

    /* ---------- Reading amounts without AI ---------- */

    const UNITS = [
        [/^(lakh|lakhs|lac|लाख|ଲକ୍ଷ)/, 100000],
        [/^(thousand|hazar|hajar|हज़ार|हजार|ହଜାର)/, 1000],
        [/^(hundred|सौ|ଶହ)/, 100]
    ];

    const WORDS = {
        one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
        eleven: 11, twelve: 12, fifteen: 15, twenty: 20, thirty: 30, forty: 40, fifty: 50,
        sixty: 60, seventy: 70, eighty: 80, ninety: 90
    };

    function localAmount(said) {
        const plain = said.toLowerCase()
            .replace(/[०-९]/g, d => d.charCodeAt(0) - 0x0966)
            .replace(/[୦-୯]/g, d => d.charCodeAt(0) - 0x0B66)
            .replace(/(\d),(?=\d)/g, "$1")
            .replace(/\b[a-z]+\b/g, word => (word in WORDS ? WORDS[word] : word))
            .replace(/\b([2-9]0)[ -]([1-9])\b/g, (all, tens, unit) => Number(tens) + Number(unit));

        const pattern = /(\d+(?:\.\d+)?)\s*([^\d\s]*)/g;
        let best = null;
        let match;

        while ((match = pattern.exec(plain))) {
            const unit = UNITS.find(entry => entry[0].test(match[2]));
            const value = Number(match[1]) * (unit ? unit[1] : 1);
            /* Prefer the largest figure: "2 bags for 3000" means 3000. */
            if (value > 0 && (best === null || value > best)) best = value;
        }

        return best;
    }

    async function postAI(path, body) {
        const response = await fetch("/api/ai/" + path, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...body, language: lang() }),
            signal: AbortSignal.timeout(45000)
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw Object.assign(new Error("ai"), { status: response.status });
        return data;
    }

    async function understand(said, type) {
        try {
            const data = await postAI("entry", { text: said, type });
            return { ...data, amount: data.amount ?? localAmount(said) };
        } catch (error) {
            return { amount: localAmount(said), category: "Other", name: said.slice(0, 100) };
        }
    }

    /* ---------- Overlay ---------- */

    const dashboard = document.getElementById("dashboard-page");
    const screen = el("div", "easy");
    screen.id = "easy-screen";
    screen.hidden = true;
    dashboard.appendChild(screen);

    const sheet = el("div", "easy-sheet");
    sheet.hidden = true;
    const panel = el("div", "easy-panel");
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    sheet.appendChild(panel);
    dashboard.appendChild(sheet);

    let recognition = null;
    let sheetRun = 0;

    function stopRecognition() {
        if (!recognition) return;
        recognition.onend = null;
        recognition.abort();
        recognition = null;
    }

    function openSheet(title) {
        stopRecognition();
        hush();
        sheetRun += 1;
        panel.replaceChildren();
        panel.setAttribute("aria-label", title);

        const head = el("div", "easy-head");
        head.appendChild(el("h2", "", title));
        const close = button("easy-small", null, "×", closeSheet);
        close.setAttribute("aria-label", t("close"));
        head.appendChild(close);
        panel.appendChild(head);
        sheet.hidden = false;
        return sheetRun;
    }

    function closeSheet() {
        stopRecognition();
        hush();
        sheetRun += 1;
        sheet.hidden = true;
    }

    sheet.addEventListener("click", event => {
        if (event.target === sheet) closeSheet();
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && !sheet.hidden) closeSheet();
    });

    /* ---------- Ask: voice, photo or typing ---------- */

    function ask(title, prompt, onText, onPhoto) {
        const run = openSheet(title);
        const status = el("p", "easy-status", prompt);
        status.setAttribute("aria-live", "polite");
        panel.appendChild(status);

        const choices = el("div", "easy-choices");
        panel.appendChild(choices);

        const form = el("form", "easy-type");
        const input = el("input");
        input.placeholder = t("type");
        input.setAttribute("aria-label", t("type"));
        input.maxLength = 500;
        const next = el("button", "easy-small", t("next"));
        next.type = "submit";
        form.append(input, next);
        panel.appendChild(form);

        const submit = said => {
            stopRecognition();
            status.textContent = t("thinking");
            onText(said.trim(), () => run === sheetRun);
        };

        form.addEventListener("submit", event => {
            event.preventDefault();
            if (input.value.trim()) submit(input.value);
        });

        if (Recognition) {
            const mic = button("easy-big", "mic", t("speak"), () => {
                if (recognition) {
                    recognition.stop();
                    return;
                }

                hush();
                recognition = new Recognition();
                recognition.lang = { en: "en-IN", hi: "hi-IN", or: "or-IN" }[lang()];
                recognition.interimResults = true;

                recognition.onresult = event => {
                    input.value = Array.from(event.results).map(r => r[0].transcript).join(" ");
                };

                recognition.onerror = () => {
                    status.textContent = t("micOff");
                };

                recognition.onend = () => {
                    recognition = null;
                    mic.classList.remove("listening");
                    mic.querySelector("span").textContent = t("speak");
                    if (input.value.trim()) submit(input.value);
                };

                try {
                    recognition.start();
                } catch (error) {
                    recognition = null;
                    status.textContent = t("micOff");
                    return;
                }

                input.value = "";
                mic.classList.add("listening");
                mic.querySelector("span").textContent = t("stopSpeak");
                status.textContent = t("listening");
            });
            choices.appendChild(mic);
        } else {
            status.textContent = t("micOff");
        }

        if (onPhoto) {
            const file = el("input");
            file.type = "file";
            file.accept = "image/*";
            file.setAttribute("capture", "environment");
            file.hidden = true;
            file.addEventListener("change", () => {
                if (!file.files[0]) return;
                stopRecognition();
                status.textContent = t("thinking");
                onPhoto(file.files[0], () => run === sheetRun);
            });
            choices.append(button("easy-big", "camera", t("photo"), () => file.click()), file);
        }

        say(prompt);
    }

    async function shrink(file) {
        const bitmap = await createImageBitmap(file);
        const scale = Math.min(1, 1280 / Math.max(bitmap.width, bitmap.height));
        const canvas = el("canvas");
        canvas.width = Math.round(bitmap.width * scale);
        canvas.height = Math.round(bitmap.height * scale);
        canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        return canvas.toDataURL("image/jpeg", 0.8);
    }

    /* ---------- Money in / money out ---------- */

    function addMoney(type) {
        ask(
            t(type === "income" ? "in" : "out"),
            t(type === "income" ? "sayIn" : "sayOut"),
            async (said, current) => {
                const entry = await understand(said, type);
                if (current()) confirmEntry(type, entry);
            },
            async (file, current) => {
                try {
                    const entry = await postAI("receipt", { image: await shrink(file), type });
                    if (current()) confirmEntry(type, entry);
                } catch (error) {
                    if (current()) {
                        confirmEntry(type, { amount: null, category: "Other", name: "" },
                            t(error.status === 401 ? "photoLogin" : "photoFail"));
                    }
                }
            }
        );
    }

    function field(label, control) {
        const wrap = el("label", "easy-field");
        wrap.append(el("span", "", label), control);
        return wrap;
    }

    function confirmEntry(type, entry, note) {
        openSheet(t("check"));
        if (note) panel.appendChild(el("p", "easy-status", note));

        const amount = el("input", "easy-amount");
        amount.type = "number";
        amount.min = "0.01";
        amount.step = "0.01";
        amount.inputMode = "decimal";
        amount.value = entry.amount ?? "";

        const name = el("input");
        name.maxLength = 100;
        name.value = entry.name || t(type === "income" ? "in" : "out");

        const category = el("select");
        document.querySelectorAll("#transaction-category option").forEach(option => {
            category.appendChild(new Option(getTransactionCategory(option.value), option.value));
        });
        if (![...category.options].some(o => o.value === entry.category)) {
            category.appendChild(new Option(getTransactionCategory(entry.category), entry.category));
        }
        category.value = entry.category;

        panel.append(field(t("amount"), amount), field(t("what"), name), category);
        category.setAttribute("aria-label", t("what"));

        const row = el("div", "easy-choices");
        const save = button("easy-big yes", null, t("save"), () => {
            const value = Math.round(Number(amount.value) * 100) / 100;

            if (!(value > 0)) {
                amount.focus();
                say(t("needAmount"));
                return;
            }

            save.disabled = true;
            transactions.push({
                id: Date.now().toString() + Math.random().toString(36).slice(2),
                name: name.value.trim() || t(type === "income" ? "in" : "out"),
                type,
                category: category.value,
                amount: value,
                date: getTransactionToday()
            });
            refreshTransactionData();
            closeSheet();
            render();
            say(t("saved") + ". " + money(value));
        });
        row.append(save, button("easy-big no", null, t("cancel"), closeSheet));
        panel.appendChild(row);

        if (entry.amount) say(t(type === "income" ? "in" : "out") + ". " + money(entry.amount) + ". " + t("check"));
        else {
            say(t("needAmount"));
            amount.focus();
        }
    }

    /* ---------- Can I buy this? ---------- */

    function canBuy() {
        ask(t("buy"), t("sayBuy"), async (said, current) => {
            const entry = await understand(said, "expense");
            if (current()) answerBuy(entry.name || said, entry.amount);
        });
    }

    function answerBuy(item, price) {
        const run = openSheet(t("buy"));

        if (!price) {
            panel.appendChild(el("p", "easy-status", t("needAmount")));
            const form = el("form", "easy-type");
            const input = el("input");
            input.type = "number";
            input.min = "0.01";
            input.step = "0.01";
            input.required = true;
            input.setAttribute("aria-label", t("amount"));
            const next = el("button", "easy-small", t("next"));
            next.type = "submit";
            form.append(input, next);
            form.addEventListener("submit", event => {
                event.preventDefault();
                if (Number(input.value) > 0) answerBuy(item, Number(input.value));
            });
            panel.appendChild(form);
            say(t("needAmount"));
            input.focus();
            return;
        }

        const result = forecast([{ day: 1, type: "expense", amount: price }], 90);
        const colour = verdict(result);
        const key = { green: "buyGreen", yellow: "buyYellow", red: "buyRed" }[colour];

        const face = el("div", "easy-face " + colour);
        face.innerHTML = icon(colour);
        panel.append(
            face,
            el("p", "easy-verdict", t(key)),
            el("p", "easy-status", item + " · " + money(price)),
            el("p", "easy-status", t("lowest") + ": " + money(result.minimumBalance))
        );

        const why = el("p", "easy-why");
        why.setAttribute("aria-live", "polite");
        panel.appendChild(why);
        panel.appendChild(button("easy-small", "sound", t("listen"), () => say(t(key) + ". " + why.textContent)));
        say(t(key));

        postAI("explain", {
            item: item.slice(0, 100), price, verdict: colour, lowest: result.minimumBalance
        }).then(data => {
            if (run === sheetRun) why.textContent = data.text;
        }).catch(() => { /* the colour and figures already answer the question */ });
    }

    /* ---------- Crop season ---------- */

    function monthName(offset) {
        const date = new Date();
        date.setDate(1);
        date.setMonth(date.getMonth() + offset);
        return date.toLocaleDateString(
            { en: "en-IN", hi: "hi-IN", or: "or-IN" }[lang()],
            { month: "short", numberingSystem: "latn" }
        );
    }

    function season(chosen) {
        openSheet(t("season"));
        panel.appendChild(el("p", "easy-status", t("nextMonths")));

        const result = forecast([], 180);
        const months = el("div", "easy-months");

        for (let index = 1; index <= 6; index += 1) {
            const days = result.dailyBalances.slice((index - 1) * 30 + 1, index * 30 + 1);
            const lowest = Math.min(...days);
            const colour = lowest < 0 ? "red" : lowest < financialProfile.monthlyExpenses ? "yellow" : "green";
            const cell = el("div", "easy-month " + colour);
            cell.innerHTML = icon(colour);
            cell.append(el("strong", "", monthName(index)), el("small", "", money(days[days.length - 1])));
            months.appendChild(cell);
        }
        panel.appendChild(months);

        panel.appendChild(el("h3", "", t("harvest")));
        let picked = chosen || 3;
        const picker = el("div", "easy-picker");

        for (let index = 1; index <= 6; index += 1) {
            const option = button("easy-small", null, monthName(index), () => {
                picked = index;
                [...picker.children].forEach((node, i) => node.setAttribute("aria-pressed", String(i + 1 === picked)));
            });
            option.setAttribute("aria-pressed", String(index === picked));
            picker.appendChild(option);
        }

        const form = el("form", "easy-type");
        const input = el("input");
        input.type = "number";
        input.min = "0.01";
        input.step = "0.01";
        input.required = true;
        input.placeholder = t("harvestAmount");
        input.setAttribute("aria-label", t("harvestAmount"));
        const add = el("button", "easy-small", t("add"));
        add.type = "submit";
        form.append(input, add);
        form.addEventListener("submit", event => {
            event.preventDefault();
            const amount = Math.round(Number(input.value) * 100) / 100;
            if (!(amount > 0)) return;

            simulationEvents.push({
                id: "harvest-" + Date.now().toString(36) + Math.random().toString(36).slice(2),
                name: t("harvestName"),
                type: "income",
                amount,
                day: picked * 30
            });
            renderSimulationEvents();
            runFinancialSimulation();
            season(picked);
            render();
        });
        panel.append(picker, form);

        simulationEvents.filter(event => event.id.startsWith("harvest-")).forEach(event => {
            const row = el("div", "easy-row");
            row.appendChild(el("span", "", event.name + " · " + monthName(event.day / 30) + " · " + money(event.amount)));
            const remove = button("easy-small", null, "×", () => {
                simulationEvents = simulationEvents.filter(other => other.id !== event.id);
                renderSimulationEvents();
                runFinancialSimulation();
                season(picked);
                render();
            });
            remove.setAttribute("aria-label", t("close"));
            row.appendChild(remove);
            panel.appendChild(row);
        });
    }

    /* ---------- Home ---------- */

    function render() {
        if (screen.hidden || !financialProfile) return;

        const colour = verdict(forecast([], 90));
        const cash = money(financialProfile.startingBalance);
        screen.replaceChildren();

        const top = el("div", "easy-top");
        const languages = el("div", "easy-languages");
        [["en", "English"], ["hi", "हिन्दी"], ["or", "ଓଡ଼ିଆ"]].forEach(([code, label]) => {
            const option = button("easy-small", null, label, () => {
                languageSelect.value = code;
                languageSelect.dispatchEvent(new Event("change"));
            });
            option.setAttribute("aria-pressed", String(code === lang()));
            languages.appendChild(option);
        });
        top.append(languages, button("easy-small", null, t("more"), hide));

        const status = el("section", "easy-status-card " + colour);
        const face = el("div", "easy-face " + colour);
        face.innerHTML = icon(colour);
        const words = el("div");
        words.append(el("small", "", t("now")), el("strong", "", cash), el("p", "", t(colour)));
        status.append(face, words, button("easy-small", "sound", t("listen"), () => {
            say(t("sentence").replace("{cash}", cash).replace("{status}", t(colour)));
        }));

        const grid = el("div", "easy-grid");
        grid.append(
            button("easy-big in", "in", t("in"), () => addMoney("income")),
            button("easy-big out", "out", t("out"), () => addMoney("expense")),
            button("easy-big", "cart", t("buy"), canBuy),
            button("easy-big", "season", t("season"), () => season())
        );

        screen.append(top, status, grid);
    }

    function show() {
        if (!financialProfile) return;
        screen.hidden = false;
        document.body.classList.add("easy-open");
        render();
    }

    function hide() {
        closeSheet();
        hush();
        screen.hidden = true;
        document.body.classList.remove("easy-open");
    }

    const toolbar = document.querySelector(".dashboard-toolbar");
    const opener = button("toolbar-btn easy-opener", "green", T.en.easy, show);
    toolbar.insertBefore(opener, toolbar.firstChild);

    function relabel() {
        opener.querySelector("span").textContent = t("easy");
    }

    languageSelect.addEventListener("change", () => {
        relabel();
        closeSheet();
        render();
    });

    /* Farmers land on the easy screen; others open it from the toolbar. */
    new MutationObserver(() => {
        if (dashboard.hidden) {
            hide();
        } else if (selectedProfession === "farmer") {
            /* Wait for a restored workspace to finish loading. */
            setTimeout(() => { if (!dashboard.hidden) show(); }, 0);
        }
    }).observe(dashboard, { attributes: true, attributeFilter: ["hidden"] });

    relabel();
    if (!dashboard.hidden && selectedProfession === "farmer") show();
})();
