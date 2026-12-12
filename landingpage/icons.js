/* CashFlow AI — icon system.
   Replaces emoji and symbol glyphs with consistent line icons, including ones the app creates later.
   Only the glyph is swapped; no wording changes. */
(function () {
    "use strict";

    const PATHS = {
        dashboard: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
        transfer: '<path d="M17 3l4 4-4 4"/><path d="M3 7h18"/><path d="M7 21l-4-4 4-4"/><path d="M21 17H3"/>',
        simulate: '<path d="M12 3l9 9-9 9-9-9z"/><path d="M12 8l4 4-4 4-4-4z"/>',
        alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
        sparkle: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.7 1.8 1.8.7-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7z"/>',
        report: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h8"/>',
        chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
        settings: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
        logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/>',
        trendUp: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
        trendDown: '<path d="M3 7l6 6 4-4 8 8"/><path d="M15 17h6v-6"/>',
        heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
        check: '<path d="M20 6 9 17l-5-5"/>',
        refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
        play: '<path d="M7 4.5v15l12-7.5z"/>',
        stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
        dot: '<circle cx="12" cy="12" r="6"/>',
        sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
        moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
        download: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/>',
        edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
        contrast: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z"/>',
        clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
        menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
        arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
        arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>',
        arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
        home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10M10 20v-6h4v6"/>',
        search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
        command: '<path d="M9 6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3z"/>',
        diamond: '<path d="M12 3l7 9-7 9-7-9z"/>',
        wheat: '<path d="M12 22V9"/><path d="M12 9c-3 0-5-2-5-5 3 0 5 2 5 5z"/><path d="M12 9c3 0 5-2 5-5-3 0-5 2-5 5z"/><path d="M12 15c-3 0-5-2-5-5 3 0 5 2 5 5z"/><path d="M12 15c3 0 5-2 5-5-3 0-5 2-5 5z"/>',
        store: '<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v9h14v-9"/><path d="M10 21v-5h4v5"/>',
        building: '<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3"/>',
        user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
        lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
        globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>'
    };

    const FILLED = new Set(["play", "stop", "dot"]);

    function svg(name) {
        const cls = "ic ic-" + name + (FILLED.has(name) ? " ic-fill" : "");

        return '<svg class="' + cls + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
            (PATHS[name] || "") + "</svg>";
    }

    /* glyph -> icon. `any` applies whether the glyph stands alone or leads a label;
       `whole` only when it stands alone; `lead` only when it leads a label. */
    const MAP = {
        "▦": { any: "dashboard" }, "⇄": { any: "transfer" }, "◈": { any: "simulate" },
        "⚠": { any: "alert" }, "✦": { any: "sparkle" }, "▤": { any: "report" }, "▥": { any: "chart" },
        "⚙": { any: "settings" }, "↪": { any: "logout" }, "♥": { any: "heart" }, "✓": { any: "check" },
        "◐": { any: "contrast" }, "◷": { any: "clock" }, "✎": { any: "edit" }, "☰": { any: "menu" },
        "▶": { any: "play" }, "■": { any: "stop" }, "●": { any: "dot" }, "☀": { any: "sun" },
        "☾": { any: "moon" }, "↻": { any: "refresh" }, "↗": { any: "trendUp" }, "↘": { any: "trendDown" },
        "↓": { whole: "trendDown", lead: "download" }, "↑": { whole: "arrowUp" }, "→": { whole: "arrowRight" },
        "⌂": { any: "home" }, "⌕": { any: "search" }, "⌘": { any: "command" }, "❦": { any: "diamond" },
        "🌾": { any: "wheat" }, "🏪": { any: "store" }, "🏢": { any: "building" }, "👤": { any: "user" },
        "🧑": { any: "user" }, "📊": { any: "chart" }, "🔒": { any: "lock" }, "🌐": { any: "globe" }
    };

    const RE = new RegExp("^(\\s*)(" + Object.keys(MAP).join("|") + ")(?:\\uFE0F)?(\\s+|$)", "u");
    const SKIP = new Set(["SCRIPT", "STYLE", "TEXTAREA", "OPTION", "TITLE", "NOSCRIPT"]);

    function convert(node) {
        const parent = node.parentNode;

        if (!parent || parent.nodeType !== 1 || SKIP.has(parent.tagName)) return;
        if (parent.namespaceURI === "http://www.w3.org/2000/svg") return;

        const match = RE.exec(node.nodeValue);
        if (!match) return;

        const entry = MAP[match[2]];
        const rest = node.nodeValue.slice(match[0].length);
        const whole = !rest.trim();

        let name = whole ? (entry.whole || entry.any) : (entry.lead || entry.any);
        if (!name) return;

        if (match[2] === "↗" && parent.closest("a, .btn, .row-arrow")) name = "arrowUpRight";

        const holder = document.createElement("template");
        holder.innerHTML = svg(name);

        const icon = holder.content.firstChild;
        if (!whole) icon.classList.add("ic-lead");

        parent.insertBefore(icon, node);

        if (whole) parent.removeChild(node);
        else node.nodeValue = rest;
    }

    function scan(root) {
        if (root.nodeType === 3) {
            convert(root);
            return;
        }

        if (root.nodeType !== 1) return;

        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        const nodes = [];

        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(convert);
    }

    scan(document.body);

    new MutationObserver(mutations => {
        mutations.forEach(mutation => {
            if (mutation.type === "characterData") convert(mutation.target);
            else mutation.addedNodes.forEach(scan);
        });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });

    window.Icons = { svg, scan };
})();
