/* CashFlow AI — backend client.
   Runs after script.js and reuses its globals. Adds real sign-in/registration and keeps the
   signed-in user's workspace saved on the server. "Explore Demo" stays a local-only session.

   Unsaved changes are also written to localStorage, so a dropped network or an expired session
   loses nothing. Saves carry the version they started from; when another device saved first,
   the two sets of edits are merged record by record. */
(function () {
    "use strict";

    const SAVE_DELAY = 600;
    const POLL_MS = 500;
    const MAX_RETRY_MS = 60000;
    const PENDING = "cf_pending:";

    /* New strings are needed only for cases the original UI had no wording for. */
    const MESSAGES = {
        en: {
            bad_credentials: "Incorrect email or password.",
            wrong_password: "Incorrect password.",
            email_taken: "An account with this email already exists.",
            too_many_attempts: "Too many attempts. Try again later.",
            too_many_requests: "Too many requests. Wait a minute and try again.",
            invalid_password: "Use a password of 8 to 200 characters.",
            network: "Could not reach the server.",
            generic: "Something went wrong. Please try again.",
            unsaved: "Not saved yet. Your changes are kept on this device and will be sent again.",
            signed_out: "You were signed out. Sign in again to save your changes.",
            rejected: "These changes could not be saved. Download a backup from Settings.",
            merged: "Changes from your other device have been added."
        },
        hi: {
            bad_credentials: "ईमेल या पासवर्ड गलत है।",
            wrong_password: "पासवर्ड गलत है।",
            email_taken: "इस ईमेल से खाता पहले से मौजूद है।",
            too_many_attempts: "बहुत अधिक प्रयास। बाद में पुनः प्रयास करें।",
            too_many_requests: "बहुत अधिक अनुरोध। एक मिनट रुककर पुनः प्रयास करें।",
            invalid_password: "8 से 200 अक्षरों का पासवर्ड रखें।",
            network: "सर्वर तक नहीं पहुँच सके।",
            generic: "कुछ गड़बड़ हो गई। कृपया दोबारा प्रयास करें।",
            unsaved: "अभी सहेजा नहीं गया। बदलाव इस डिवाइस पर सुरक्षित हैं और दोबारा भेजे जाएँगे।",
            signed_out: "आप साइन आउट हो गए हैं। बदलाव सहेजने के लिए दोबारा साइन इन करें।",
            rejected: "ये बदलाव सहेजे नहीं जा सके। सेटिंग्स से बैकअप डाउनलोड करें।",
            merged: "आपके दूसरे डिवाइस के बदलाव जोड़ दिए गए हैं।"
        },
        or: {
            bad_credentials: "ଇମେଲ୍ କିମ୍ବା ପାସୱାର୍ଡ ଭୁଲ୍।",
            wrong_password: "ପାସୱାର୍ଡ ଭୁଲ୍।",
            email_taken: "ଏହି ଇମେଲ୍ ସହ ଖାତା ପୂର୍ବରୁ ଅଛି।",
            too_many_attempts: "ଅତ୍ୟଧିକ ଚେଷ୍ଟା। ପରେ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
            too_many_requests: "ଅତ୍ୟଧିକ ଅନୁରୋଧ। ଏକ ମିନିଟ୍ ପରେ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
            invalid_password: "8 ରୁ 200 ଅକ୍ଷରର ପାସୱାର୍ଡ ରଖନ୍ତୁ।",
            network: "ସର୍ଭର୍ ସହ ସଂଯୋଗ ହେଲା ନାହିଁ।",
            generic: "କିଛି ଭୁଲ ହେଲା। ଦୟାକରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",
            unsaved: "ଏପର୍ଯ୍ୟନ୍ତ ସଂରକ୍ଷିତ ହୋଇନାହିଁ। ପରିବର୍ତ୍ତନ ଏହି ଡିଭାଇସରେ ଅଛି ଏବଂ ପୁଣି ପଠାଯିବ।",
            signed_out: "ଆପଣ ସାଇନ୍ ଆଉଟ୍ ହୋଇଛନ୍ତି। ପରିବର୍ତ୍ତନ ସଂରକ୍ଷଣ ପାଇଁ ପୁଣି ସାଇନ୍ ଇନ୍ କରନ୍ତୁ।",
            rejected: "ଏହି ପରିବର୍ତ୍ତନ ସଂରକ୍ଷିତ ହୋଇପାରିଲା ନାହିଁ। ସେଟିଂସରୁ ବ୍ୟାକଅପ୍ ଡାଉନଲୋଡ୍ କରନ୍ତୁ।",
            merged: "ଆପଣଙ୍କ ଅନ୍ୟ ଡିଭାଇସର ପରିବର୍ତ୍ତନ ଯୋଡାଯାଇଛି।"
        }
    };

    const msg = key => (MESSAGES[languageSelect.value] || MESSAGES.en)[key] || MESSAGES.en.generic;

    let user = null;          // { name, email } while signed in
    let guest = false;        // in "Explore Demo"
    let restoring = false;
    let base = null;          // { version, data } last known to be on the server
    let saveTimer = null;
    let retryMs = 0;
    let saving = null;        // promise of the save in progress
    let rejected = null;      // data the server refused; not resent until it changes

    /* ---------- HTTP ---------- */

    async function api(method, path, body, extra) {
        let response;
        try {
            response = await fetch("/api" + path, {
                method,
                credentials: "same-origin",
                headers: body === undefined ? {} : { "Content-Type": "application/json" },
                body: body === undefined ? undefined : JSON.stringify(body),
                ...extra
            });
        } catch (error) {
            throw { code: "network" };
        }

        let data = {};
        try { data = await response.json(); } catch (error) { /* empty body */ }

        if (!response.ok) throw { code: data.error || "generic", status: response.status, data };
        return data;
    }

    /* ---------- Status line ---------- */

    const banner = document.createElement("div");
    banner.id = "sync-status";
    banner.setAttribute("role", "status");
    banner.hidden = true;
    document.body.appendChild(banner);
    let bannerTimer = null;

    function status(key, brief) {
        clearTimeout(bannerTimer);
        banner.hidden = !key;
        banner.textContent = key ? msg(key) : "";
        if (key && brief) bannerTimer = setTimeout(() => status(null), 5000);
    }

    /* ---------- Comparing and merging ---------- */

    /* JSON with sorted keys, so equal records compare equal whatever order they arrive in. */
    const canon = value => JSON.stringify(value, (key, item) =>
        item && typeof item === "object" && !Array.isArray(item)
            ? Object.fromEntries(Object.entries(item).sort(([a], [b]) => (a < b ? -1 : 1)))
            : item);

    function mergeList(baseList, mine, theirs) {
        const index = list => new Map((list || []).map(item => [item.id, item]));
        const before = index(baseList), local = index(mine), remote = index(theirs);
        const ids = new Set([...remote.keys(), ...local.keys()]);
        const out = [];

        ids.forEach(id => {
            const changedHere = canon(local.get(id)) !== canon(before.get(id));
            const item = changedHere ? local.get(id) : remote.get(id);
            if (item) out.push(item);
        });

        return out;
    }

    /* Three-way merge: whatever changed on this device since `old` wins; the rest follows the server. */
    function merge(old, mine, theirs) {
        if (!theirs) return mine;

        const before = old || {};
        const pick = key => (canon(mine[key]) !== canon(before[key]) ? mine[key] : theirs[key]);

        return {
            profession: pick("profession"),
            openingBalance: pick("openingBalance"),
            monthlyIncome: pick("monthlyIncome"),
            monthlyExpenses: pick("monthlyExpenses"),
            preferences: pick("preferences"),
            transactions: mergeList(before.transactions, mine.transactions, theirs.transactions),
            simulationEvents: mergeList(before.simulationEvents, mine.simulationEvents, theirs.simulationEvents)
        };
    }

    const strip = workspace => {
        if (!workspace) return null;
        const { version, updatedAt, ...data } = workspace;
        return data;
    };

    /* ---------- Changes kept on this device ---------- */

    function readPending() {
        try { return JSON.parse(localStorage.getItem(PENDING + user.email)); } catch (error) { return null; }
    }

    function writePending(data) {
        try {
            localStorage.setItem(PENDING + user.email, JSON.stringify({ base, data }));
        } catch (error) { /* storage full or blocked: the retry loop still has the data */ }
    }

    function clearPending(email) {
        try { localStorage.removeItem(PENDING + email); } catch (error) { /* blocked */ }
    }

    /* ---------- Workspace <-> app state ---------- */

    function snapshot() {
        if (!user || restoring || !financialProfile || !selectedProfession) return null;

        return {
            profession: selectedProfession,
            openingBalance: baseCashBalance,
            monthlyIncome: financialProfile.monthlyIncome,
            monthlyExpenses: financialProfile.monthlyExpenses,
            preferences: {
                language: languageSelect.value,
                theme: root.getAttribute("data-theme") === "light" ? "light" : "dark"
            },
            transactions: transactions.map(item => ({
                id: item.id, name: item.name, type: item.type,
                category: item.category, amount: item.amount, date: item.date
            })),
            simulationEvents: simulationEvents.map(item => ({
                id: item.id, name: item.name, type: item.type, amount: item.amount, day: item.day,
                ...(item.nameKey ? { nameKey: item.nameKey } : {}),
                ...(item.groupId ? { groupId: item.groupId } : {}),
                ...(item.delayAdjustment ? { delayAdjustment: true } : {})
            }))
        };
    }

    const isDirty = data => !!data && (!base || canon(data) !== canon(base.data));

    /* Put a workspace into the app. The page in view is left alone when already on the dashboard. */
    function apply(workspace) {
        restoring = true;

        try {
            const prefs = workspace.preferences || {};

            if (prefs.language && prefs.language !== languageSelect.value) {
                languageSelect.value = prefs.language;
                languageSelect.dispatchEvent(new Event("change"));
            }

            if (prefs.theme && prefs.theme !== root.getAttribute("data-theme")) {
                applyTheme(prefs.theme);
                updateButtonLanguage();
                updateDashboardTheme();
            }

            const onDashboard = financialProfile && !dashboardPage.hidden;

            if (workspace.profession !== selectedProfession) {
                document.querySelector(
                    '.profession-card[data-profession="' + workspace.profession + '"]'
                )?.click();
                if (onDashboard) updateDashboardProfile();
            }

            if (!onDashboard) {
                startingBalance.value = workspace.openingBalance;
                monthlyIncome.value = workspace.monthlyIncome;
                monthlyExpenses.value = workspace.monthlyExpenses;

                loginPage.hidden = true;
                registerPage.hidden = true;
                professionPage.hidden = true;
                financialPage.hidden = false;

                financialForm.requestSubmit();
            }

            financialProfile.startingBalance = workspace.openingBalance;
            financialProfile.monthlyIncome = workspace.monthlyIncome;
            financialProfile.monthlyExpenses = workspace.monthlyExpenses;

            transactions = workspace.transactions.map(item => ({ ...item }));
            baseCashBalance = workspace.openingBalance;
            simulationEvents = workspace.simulationEvents.map(item => ({ ...item }));

            refreshTransactionData();
            renderSimulationEvents();
            if (simulationEvents.length) runFinancialSimulation();
        } finally {
            restoring = false;
        }
    }

    /* ---------- Saving ---------- */

    function schedule(delay) {
        if (saveTimer === null) {  // never push an already scheduled save further away
            saveTimer = setTimeout(() => { saveTimer = null; save(); }, delay);
        }
    }

    function save() {
        if (saving) return saving;

        const data = snapshot();
        if (!isDirty(data) || canon(data) === rejected) return Promise.resolve();

        const owner = user;
        writePending(data);
        const body = { ...data, baseVersion: base ? base.version : 0 };

        saving = api("PUT", "/workspace", body, { keepalive: JSON.stringify(body).length < 60000 })
            .then(response => {
                if (user !== owner) { clearPending(owner.email); return; }
                base = { version: response.version, data };
                retryMs = 0;
                status(null);
                if (isDirty(snapshot())) writePending(snapshot());
                else clearPending(owner.email);
            })
            .catch(error => {
                if (user !== owner) return;  // signed out meanwhile; the copy stays on this device

                if (error.status === 409) {
                    const server = error.data.workspace;
                    const merged = merge(base && base.data, snapshot() || data, strip(server));
                    base = server ? { version: server.version, data: strip(server) } : null;
                    apply(merged);
                    status("merged", true);
                    schedule(0);
                } else if (error.status === 401) {
                    sessionExpired();
                } else if (error.status === 400 || error.status === 413) {
                    rejected = canon(data);
                    status("rejected");
                } else {
                    retryMs = Math.min(retryMs * 2 || 2000, MAX_RETRY_MS);
                    status("unsaved");
                    schedule(retryMs);
                }
            })
            .finally(() => { saving = null; });

        return saving;
    }

    function sessionExpired() {
        const data = snapshot();
        if (isDirty(data)) writePending(data);
        user = null;
        base = null;
        logoutButton.click();  // script.js clears the screen
        status("signed_out");
    }

    setInterval(() => {
        const data = snapshot();
        if (!isDirty(data)) return;
        writePending(data);
        if (!retryMs) schedule(SAVE_DELAY);
    }, POLL_MS);

    /* Pick up edits made elsewhere when the tab comes back. */
    async function refresh() {
        if (!user || saving) return;
        if (isDirty(snapshot())) { save(); return; }

        const owner = user;
        try {
            const response = await api("GET", "/me");
            if (user !== owner) return;
            if (!response.user) { sessionExpired(); return; }

            const server = response.workspace;
            if (server && base && server.version > base.version && !isDirty(snapshot())) {
                base = { version: server.version, data: strip(server) };
                apply(base.data);
                base.data = snapshot() || base.data;
                status("merged", true);
            }
        } catch (error) { /* offline: try again next time */ }
    }

    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") refresh();
        else save();
    });
    window.addEventListener("online", () => { retryMs = 0; save(); });
    window.addEventListener("pagehide", save);
    window.addEventListener("beforeunload", event => {
        if (isDirty(snapshot())) {
            save();
            event.preventDefault();
            event.returnValue = "";
        }
    });

    /* ---------- Signing in ---------- */

    function enter(response) {
        user = response.user;
        guest = false;
        rejected = null;
        retryMs = 0;
        status(null);

        const server = response.workspace;
        const pending = readPending();
        base = server ? { version: server.version, data: strip(server) } : null;

        document.getElementById("dashboard-user").textContent = user.name;
        loginPage.hidden = true;
        registerPage.hidden = true;

        // A new sign-in starts from the server, not from whatever a guest session left behind.
        dashboardPage.hidden = true;

        if (pending) {
            apply(merge(pending.base && pending.base.data, pending.data, base && base.data));
            schedule(0);
        } else if (server) {
            apply(base.data);
            base.data = snapshot();
        } else {
            professionPage.hidden = false;
            window.scrollTo(0, 0);
        }

        document.getElementById("dashboard-user").textContent = user.name;
    }

    const loginForm = document.getElementById("login-form");
    const loginButton = loginForm.querySelector('[type="submit"]');
    const logoutButton = document.getElementById("logout-btn");

    const loginError = document.createElement("p");
    loginError.id = "login-error";
    loginError.setAttribute("role", "alert");
    loginForm.insertBefore(loginError, loginButton);

    function setBusy(button, busy) {
        button.disabled = busy;
        button.setAttribute("aria-busy", busy ? "true" : "false");
    }

    document.addEventListener("submit", async event => {
        if (event.target !== loginForm) return;

        event.preventDefault();
        event.stopImmediatePropagation();

        loginError.textContent = "";
        setBusy(loginButton, true);

        try {
            const response = await api("POST", "/login", {
                email: document.getElementById("email").value,
                password: passwordInput.value
            });

            loginForm.reset();
            enter(response);
        } catch (error) {
            loginError.textContent = msg(error.code);
        } finally {
            setBusy(loginButton, false);
        }
    }, true);

    /* ---------- Registration ---------- */

    const registerButton = registerForm.querySelector('[type="submit"]');

    document.addEventListener("submit", async event => {
        if (event.target !== registerForm) return;

        event.preventDefault();
        event.stopImmediatePropagation();

        const t = translations[languageSelect.value] || translations.en;
        const password = document.getElementById("register-password").value;

        registerError.textContent = "";

        if (password.length < 8) {
            registerError.textContent = t.passwordLength;
            return;
        }

        if (password !== document.getElementById("confirm-password").value) {
            registerError.textContent = t.passwordMismatch;
            return;
        }

        setBusy(registerButton, true);

        try {
            const response = await api("POST", "/register", {
                name: document.getElementById("register-name").value,
                email: document.getElementById("register-email").value,
                password
            });

            registerForm.reset();
            financialProfile = null;
            enter(response);
            window.CashflowAccount?.showCode(response.recoveryCode);
        } catch (error) {
            registerError.textContent = msg(error.code);
        } finally {
            setBusy(registerButton, false);
        }
    }, true);

    /* ---------- Logout ---------- */

    /* Capture phase: runs before script.js clears the in-memory state. */
    document.addEventListener("click", event => {
        if (!event.target.closest("#logout-btn")) return;
        guest = false;
        if (!user) return;

        const pendingSave = save();  // takes its snapshot and local copy now
        user = null;
        base = null;
        status(null);

        pendingSave.then(() => api("POST", "/logout", {})).catch(() => {});
    }, true);

    /* Explore Demo is a guest session: every feature, but nothing is stored. */
    document.getElementById("demo-btn").addEventListener("click", () => {
        user = null;
        guest = true;
        base = null;
        status(null);
        document.getElementById("dashboard-user").textContent = "Demo User";
    });

    /* ---------- Resume an existing session ---------- */

    api("GET", "/me").then(response => {
        if (response.user) enter(response);
    }).catch(() => { /* offline or static hosting: stay on the sign-in page */ });

    window.CashflowAPI = {
        save,
        api,
        msg,
        enter,
        user: () => user,
        /* Signed in or in the demo: AI and voice are available. */
        session: () => (user ? user.email : guest ? "demo" : null),
        /* The account was deleted: forget it and return to the sign-in page. */
        forget() {
            if (user) clearPending(user.email);
            user = null;
            base = null;
            logoutButton.click();
        }
    };
})();
