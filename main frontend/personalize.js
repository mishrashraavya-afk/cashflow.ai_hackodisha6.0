/* CashFlow AI — per-category personalisation and mobile navigation.
   Runs after script.js and reuses its globals. No on-screen wording is changed. */
(function () {
    "use strict";

    const PERSONAS = {
        farmer: {
            icon: "wheat",
            nav: ["dashboard", "transactions", "assistant", "simulator", "risk", "reports", "settings"],
            categories: ["Agriculture", "Sales", "Inventory", "Equipment", "Transport", "Utilities", "Rent", "Other"],
            forecastDays: "90",
            simulationDays: "180",
            speechRate: 0.85,
            aiGuidance:
                "The user is a farmer. Use very short sentences and everyday words, and avoid financial jargon. " +
                "Relate cash flow to crop seasons, harvest timing, input costs and delayed payments from buyers."
        },
        small: {
            icon: "store",
            nav: ["dashboard", "transactions", "simulator", "risk", "assistant", "reports", "settings"],
            categories: ["Sales", "Inventory", "Rent", "Utilities", "Transport", "Equipment", "Salary", "Other"],
            forecastDays: "30",
            simulationDays: "90",
            speechRate: 0.95,
            aiGuidance:
                "The user runs a small business. Keep answers practical and relate them to daily sales, " +
                "stock purchases, rent and customers who pay late."
        },
        large: {
            icon: "building",
            nav: ["dashboard", "risk", "simulator", "reports", "transactions", "assistant", "settings"],
            categories: ["Sales", "Salary", "Inventory", "Equipment", "Utilities", "Rent", "Transport", "Other"],
            forecastDays: "90",
            simulationDays: "90",
            speechRate: 1,
            aiGuidance:
                "The user manages a large business. Use clear, structured business terms such as payroll, " +
                "operating costs, working capital and cash runway."
        },
        individual: {
            icon: "user",
            nav: ["dashboard", "transactions", "risk", "assistant", "simulator", "reports", "settings"],
            categories: ["Salary", "Rent", "Utilities", "Transport", "Sales", "Other"],
            forecastDays: "30",
            simulationDays: "30",
            speechRate: 0.95,
            aiGuidance:
                "The user is an individual managing personal finances. Use a friendly tone and relate answers " +
                "to salary, rent, bills and keeping a safety buffer."
        }
    };

    const DEFAULT_NAV = ["dashboard", "transactions", "simulator", "risk", "assistant", "reports", "settings"];
    const MENU_LABEL = { en: "Menu", hi: "मेन्यू", or: "ମେନୁ" };

    const root = document.documentElement;
    const loginPageEl = document.getElementById("login-page");
    const dashboardPageEl = document.getElementById("dashboard-page");
    const sidebar = document.querySelector(".dashboard-sidebar");
    const navButtons = Array.from(document.querySelectorAll(".sidebar-nav .nav-item"));
    const categorySelect = document.getElementById("transaction-category");
    const allCategoryOptions = Array.from(categorySelect.options);

    let currentNav = DEFAULT_NAV;

    function currentPersona() {
        return PERSONAS[root.dataset.profession] || null;
    }

    /* ---------- Category-aware setup ---------- */

    function translateOption(option) {
        const key = option.dataset.translate;
        const text = translations[languageSelect.value]?.[key] ?? translations.en[key];
        if (text !== undefined) option.textContent = text;
    }

    function applyCategories(persona) {
        categorySelect.replaceChildren();

        persona.categories.forEach(value => {
            const option = allCategoryOptions.find(item => item.value === value);
            if (!option) return;
            translateOption(option);
            categorySelect.appendChild(option);
        });

        categorySelect.selectedIndex = 0;
    }

    function ensureCategory(value) {
        if ([...categorySelect.options].some(item => item.value === value)) return;

        const option = allCategoryOptions.find(item => item.value === value);
        if (option) {
            translateOption(option);
            categorySelect.appendChild(option);
        }
    }

    const originalOpenTransactionModal = window.openTransactionModal;

    window.openTransactionModal = function (transaction) {
        if (transaction) ensureCategory(transaction.category);
        return originalOpenTransactionModal.apply(this, arguments);
    };

    function applyNavigationOrder(order) {
        currentNav = order;
        navButtons.forEach(button => {
            const index = order.indexOf(button.dataset.page);
            button.style.order = index === -1 ? order.length : index;
        });
    }

    function applyVisualTheme(key) {
        const persona = PERSONAS[key];
        if (!persona) return;

        root.dataset.profession = key;

        document.querySelectorAll(".profile-avatar, #header-avatar").forEach(element => {
            element.innerHTML = window.Icons.svg(persona.icon);
        });

        applyNavigationOrder(persona.nav);
        applyCategories(persona);
        buildMobileNav();
    }

    function clearPersona() {
        delete root.dataset.profession;
        navButtons.forEach(button => { button.style.order = ""; });
        document.querySelectorAll(".profile-avatar, #header-avatar").forEach(element => {
            element.textContent = "U";
        });
        applyCategories({ categories: ["Sales", "Salary", "Agriculture", "Inventory", "Equipment", "Utilities", "Transport", "Rent", "Other"] });
        currentNav = DEFAULT_NAV;
        buildMobileNav();
        closeSheet();
    }

    function applyDefaults(persona) {
        const forecast = document.getElementById("forecast-period");
        forecast.value = persona.forecastDays;
        forecast.dispatchEvent(new Event("change"));

        document.getElementById("simulation-duration").value = persona.simulationDays;
    }

    document.querySelectorAll(".profession-card").forEach(card => {
        card.addEventListener("click", () => applyVisualTheme(card.dataset.profession));
    });

    document.getElementById("financial-form").addEventListener("submit", () => {
        const persona = currentPersona();
        if (persona && !dashboardPageEl.hidden) applyDefaults(persona);
    });

    new MutationObserver(() => {
        if (!loginPageEl.hidden) clearPersona();
    }).observe(loginPageEl, { attributes: true, attributeFilter: ["hidden"] });

    /* ---------- AI assistant tailored to the category ---------- */

    const originalPrompt = window.buildAISystemPrompt;

    window.buildAISystemPrompt = function () {
        const persona = currentPersona();
        const base = originalPrompt.apply(this, arguments);
        return persona ? base + "\nUser profile guidance:\n" + persona.aiGuidance + "\n" : base;
    };

    /* ---------- Mobile bottom navigation ---------- */

    const bar = document.createElement("nav");
    bar.id = "mobile-nav";
    bar.setAttribute("aria-label", "Main");

    const backdrop = document.createElement("div");
    backdrop.id = "sheet-backdrop";

    dashboardPageEl.append(bar, backdrop);

    function openSheet() {
        sidebar.classList.add("open");
        document.body.classList.add("sheet-open");
        moreButton()?.setAttribute("aria-expanded", "true");
    }

    function closeSheet() {
        sidebar.classList.remove("open");
        document.body.classList.remove("sheet-open");
        moreButton()?.setAttribute("aria-expanded", "false");
    }

    function moreButton() {
        return bar.querySelector(".mobile-more");
    }

    function buildMobileNav() {
        bar.replaceChildren();

        currentNav.slice(0, 4).forEach(page => {
            const source = navButtons.find(button => button.dataset.page === page);
            if (!source) return;

            const tab = document.createElement("button");
            tab.type = "button";
            tab.className = "mobile-tab";
            tab.dataset.page = page;

            const icon = document.createElement("span");
            icon.className = "mt-icon";
            icon.innerHTML = source.querySelector("span").innerHTML;

            const sourceLabel = source.querySelector("label");
            const label = document.createElement("span");
            label.className = "mt-label";
            label.dataset.translate = sourceLabel.dataset.translate;
            label.textContent = sourceLabel.textContent;

            tab.append(icon, label);
            tab.addEventListener("click", () => window.navigateWorkspace(page));
            bar.appendChild(tab);
        });

        const more = document.createElement("button");
        more.type = "button";
        more.className = "mobile-tab mobile-more";
        more.setAttribute("aria-haspopup", "true");
        more.setAttribute("aria-expanded", "false");
        more.setAttribute("aria-label", MENU_LABEL[languageSelect.value] || MENU_LABEL.en);

        const moreIcon = document.createElement("span");
        moreIcon.className = "mt-icon";
        moreIcon.innerHTML = window.Icons.svg("menu");

        more.appendChild(moreIcon);
        more.addEventListener("click", () => {
            sidebar.classList.contains("open") ? closeSheet() : openSheet();
        });
        bar.appendChild(more);

        syncTabs(document.querySelector(".nav-item.active")?.dataset.page || "dashboard");
    }

    function syncTabs(page) {
        const primary = currentNav.slice(0, 4);

        bar.querySelectorAll(".mobile-tab[data-page]").forEach(tab => {
            const active = tab.dataset.page === page;
            tab.classList.toggle("active", active);
            if (active) tab.setAttribute("aria-current", "page");
            else tab.removeAttribute("aria-current");
        });

        moreButton()?.classList.toggle("active", !primary.includes(page));
    }

    const originalNavigate = window.navigateWorkspace;

    window.navigateWorkspace = function () {
        closeSheet();
        window.CashflowAudio?.stop();

        const result = originalNavigate.apply(this, arguments);

        syncTabs(document.querySelector(".nav-item.active")?.dataset.page || "dashboard");
        return result;
    };

    backdrop.addEventListener("click", closeSheet);

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeSheet();
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 800) closeSheet();
    });

    languageSelect.addEventListener("change", () => {
        moreButton()?.setAttribute("aria-label", MENU_LABEL[languageSelect.value] || MENU_LABEL.en);
        allCategoryOptions.forEach(translateOption);
    });

    document.getElementById("logout-btn").addEventListener("click", closeSheet);

    /* ---------- Mobile keyboard and autofill hints ---------- */

    document.querySelectorAll('input[type="number"]').forEach(input => {
        input.setAttribute("inputmode", "decimal");
    });

    const hints = {
        "email": "email",
        "password": "current-password",
        "register-name": "name",
        "register-email": "email",
        "register-password": "new-password",
        "confirm-password": "new-password"
    };

    Object.entries(hints).forEach(([id, value]) => {
        document.getElementById(id)?.setAttribute("autocomplete", value);
    });

    document.getElementById("ai-chat-input")?.setAttribute("enterkeyhint", "send");

    window.CashflowPersona = { PERSONAS, current: currentPersona };

    buildMobileNav();
})();
