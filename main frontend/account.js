/* CashFlow AI — password reset, recovery code, account deletion and the privacy policy link. */
(function () {
    "use strict";

    const TEXT = {
        en: {
            forgot: "Forgot password?",
            privacy: "Privacy policy",
            resetTitle: "Reset your password",
            email: "Email address",
            code: "Recovery code",
            newPassword: "New password (8 characters or more)",
            password: "Current password",
            resetButton: "Set new password",
            codeTitle: "Save your recovery code",
            codeHelp: "Write this down and keep it safe. It is the only way back in if you forget your password, and it is shown only once.",
            saved: "I have saved it",
            account: "Account",
            change: "Change password",
            newCode: "Get a new recovery code",
            remove: "Delete my account",
            removeHelp: "This permanently deletes your account and all its records.",
            changed: "Password changed. Other devices have been signed out.",
            removed: "Your account has been deleted.",
            cancel: "Cancel"
        },
        hi: {
            forgot: "पासवर्ड भूल गए?",
            privacy: "गोपनीयता नीति",
            resetTitle: "पासवर्ड रीसेट करें",
            email: "ईमेल पता",
            code: "रिकवरी कोड",
            newPassword: "नया पासवर्ड (कम से कम 8 अक्षर)",
            password: "वर्तमान पासवर्ड",
            resetButton: "नया पासवर्ड रखें",
            codeTitle: "अपना रिकवरी कोड सहेजें",
            codeHelp: "इसे लिखकर सुरक्षित रखें। पासवर्ड भूलने पर वापस आने का यही एक तरीका है, और यह केवल एक बार दिखाया जाता है।",
            saved: "मैंने सहेज लिया",
            account: "खाता",
            change: "पासवर्ड बदलें",
            newCode: "नया रिकवरी कोड लें",
            remove: "मेरा खाता हटाएँ",
            removeHelp: "इससे आपका खाता और सारे रिकॉर्ड हमेशा के लिए हट जाएँगे।",
            changed: "पासवर्ड बदल गया। दूसरे डिवाइस साइन आउट कर दिए गए हैं।",
            removed: "आपका खाता हटा दिया गया है।",
            cancel: "रद्द करें"
        },
        or: {
            forgot: "ପାସୱାର୍ଡ ଭୁଲିଗଲେ?",
            privacy: "ଗୋପନୀୟତା ନୀତି",
            resetTitle: "ପାସୱାର୍ଡ ରିସେଟ୍ କରନ୍ତୁ",
            email: "ଇମେଲ୍ ଠିକଣା",
            code: "ରିକଭରି କୋଡ୍",
            newPassword: "ନୂଆ ପାସୱାର୍ଡ (ଅତି କମରେ 8 ଅକ୍ଷର)",
            password: "ବର୍ତ୍ତମାନର ପାସୱାର୍ଡ",
            resetButton: "ନୂଆ ପାସୱାର୍ଡ ରଖନ୍ତୁ",
            codeTitle: "ଆପଣଙ୍କ ରିକଭରି କୋଡ୍ ସାଇତି ରଖନ୍ତୁ",
            codeHelp: "ଏହାକୁ ଲେଖି ସୁରକ୍ଷିତ ରଖନ୍ତୁ। ପାସୱାର୍ଡ ଭୁଲିଗଲେ ଫେରିବାର ଏହା ଏକମାତ୍ର ଉପାୟ, ଏବଂ ଏହା କେବଳ ଥରେ ଦେଖାଯାଏ।",
            saved: "ମୁଁ ସାଇତି ରଖିଛି",
            account: "ଖାତା",
            change: "ପାସୱାର୍ଡ ବଦଳାନ୍ତୁ",
            newCode: "ନୂଆ ରିକଭରି କୋଡ୍ ନିଅନ୍ତୁ",
            remove: "ମୋ ଖାତା ଡିଲିଟ୍ କରନ୍ତୁ",
            removeHelp: "ଏହା ଆପଣଙ୍କ ଖାତା ଓ ସମସ୍ତ ରେକର୍ଡ ସବୁଦିନ ପାଇଁ ଡିଲିଟ୍ କରିବ।",
            changed: "ପାସୱାର୍ଡ ବଦଳିଗଲା। ଅନ୍ୟ ଡିଭାଇସଗୁଡ଼ିକ ସାଇନ୍ ଆଉଟ୍ ହୋଇଛି।",
            removed: "ଆପଣଙ୍କ ଖାତା ଡିଲିଟ୍ ହୋଇଛି।",
            cancel: "ବାତିଲ୍"
        }
    };

    const t = key => (TEXT[languageSelect.value] || TEXT.en)[key];
    const backend = window.CashflowAPI;

    function el(tag, props, ...children) {
        const node = Object.assign(document.createElement(tag), props);
        node.append(...children);
        return node;
    }

    /* A labelled text key: relabelled whenever the language changes. */
    function labelled(tag, key, props) {
        const node = el(tag, props || {});
        node.dataset.accountText = key;
        node.textContent = t(key);
        return node;
    }

    languageSelect.addEventListener("change", () => {
        document.querySelectorAll("[data-account-text]").forEach(node => {
            node.textContent = t(node.dataset.accountText);
        });
    });

    /* ---------- Dialog ---------- */

    function dialog(titleKey, fields, submitKey, onSubmit, helpKey) {
        const inputs = {};
        const error = el("p", { className: "account-error" });
        error.setAttribute("role", "alert");

        const form = el("form", {}, labelled("h3", titleKey));
        if (helpKey) form.append(labelled("p", helpKey));

        fields.forEach(([name, key, type, autocomplete]) => {
            inputs[name] = el("input", { type, required: true, autocomplete });
            form.append(el("label", {}, labelled("span", key), inputs[name]));
        });

        const submit = labelled("button", submitKey, { type: "submit", className: "account-primary" });
        const cancel = labelled("button", "cancel", { type: "button" });
        form.append(error, el("div", { className: "account-actions" }, cancel, submit));

        const box = el("dialog", { className: "account-dialog" }, form);
        document.body.append(box);
        box.addEventListener("close", () => box.remove());
        cancel.addEventListener("click", () => box.close());

        form.addEventListener("submit", async event => {
            event.preventDefault();
            error.textContent = "";
            submit.disabled = true;

            const values = Object.fromEntries(
                Object.entries(inputs).map(([name, input]) => [name, input.value]));

            try {
                await onSubmit(values);
                box.close();
            } catch (failure) {
                error.textContent = backend.msg(failure.code);
            } finally {
                submit.disabled = false;
            }
        });

        box.showModal();
    }

    function showCode(code) {
        const done = labelled("button", "saved", { type: "button", className: "account-primary" });
        const box = el("dialog", { className: "account-dialog" },
            labelled("h3", "codeTitle"),
            labelled("p", "codeHelp"),
            el("output", { className: "account-code", textContent: code }),
            el("div", { className: "account-actions" }, done));

        document.body.append(box);
        box.addEventListener("cancel", event => event.preventDefault());  // no accidental Escape
        box.addEventListener("close", () => box.remove());
        done.addEventListener("click", () => box.close());
        box.showModal();
    }

    /* ---------- Sign-in and registration pages ---------- */

    const loginForm = document.getElementById("login-form");

    const forgot = labelled("button", "forgot", { type: "button", className: "account-link" });
    forgot.addEventListener("click", () => {
        dialog("resetTitle", [
            ["email", "email", "email", "email"],
            ["code", "code", "text", "off"],
            ["password", "newPassword", "password", "new-password"]
        ], "resetButton", async values => {
            const response = await backend.api("POST", "/reset", values);
            backend.enter(response);
            showCode(response.recoveryCode);
        });
    });
    loginForm.after(forgot);

    const policyLink = () => labelled("a", "privacy",
        { href: "/privacy", target: "_blank", rel: "noopener", className: "account-link" });

    document.querySelectorAll(".register-text").forEach(paragraph => paragraph.after(policyLink()));

    /* ---------- Account card in Settings ---------- */

    const passwordField = ["password", "password", "password", "current-password"];

    function action(key, run, danger) {
        const button = labelled("button", key,
            { type: "button", className: danger ? "settings-danger-btn" : "account-button" });
        button.addEventListener("click", run);
        return button;
    }

    const note = el("p", { className: "settings-note" });
    note.setAttribute("role", "status");

    const actions = el("div", { className: "account-card-actions" },
        action("change", () => dialog("change",
            [passwordField, ["newPassword", "newPassword", "password", "new-password"]],
            "change", async values => {
                await backend.api("POST", "/password", values);
                note.textContent = t("changed");
            })),
        action("newCode", () => dialog("newCode", [passwordField], "newCode", async values => {
            const response = await backend.api("POST", "/recovery-code", values);
            showCode(response.recoveryCode);
        })),
        action("remove", () => dialog("remove", [passwordField], "remove", async values => {
            await backend.api("POST", "/account/delete", values);
            backend.forget();
            alert(t("removed"));
        }, "removeHelp"), true),
        note);

    const card = el("article", { className: "analytics-card settings-card", id: "account-card" },
        el("div", { className: "settings-card-heading" }, el("div", {}, labelled("h3", "account"))),
        actions,
        policyLink());

    const settings = document.getElementById("settings-view");
    (settings.querySelector(".settings-card")?.parentElement || settings).append(card);

    /* Guests (Explore Demo) have no account to manage. */
    new MutationObserver(() => {
        if (!settings.hidden) {
            actions.hidden = !backend.user();
            note.textContent = "";
        }
    }).observe(settings, { attributes: true, attributeFilter: ["hidden"] });

    window.CashflowAccount = { showCode };
})();
