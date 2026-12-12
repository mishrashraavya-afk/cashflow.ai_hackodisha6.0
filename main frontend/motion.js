/* CashFlow AI — GSAP motion for the app.
   Watches for screens, cards, dialogs and messages appearing and eases them in, so the other
   scripts need no changes. Does nothing without GSAP or when reduced motion is requested. */
(function () {
    "use strict";

    const gsap = window.gsap;
    if (!gsap || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    /* What eases in when it, or the screen around it, is shown. */
    const BLOCKS = [
        ".login-showcase", ".login-panel > *", ".register-showcase", ".register-panel > *",
        ".profession-card", ".financial-header", ".financial-layout > *", ".financial-actions",
        ".dashboard-welcome", ".summary-card", ".analytics-card",
        ".notification-panel", ".module-modal-content", ".account-dialog",
        ".easy-top", ".easy-status-card", ".easy-grid > *", ".easy-panel > *"
    ].join(",");

    /* Added one at a time while a screen is open. */
    const ITEMS = ".ai-message, .notification-item, .detected-risk-item, .simulation-timeline-item";

    const waiting = new Set();

    function visible(node) {
        return node.isConnected && node.getClientRects().length > 0;
    }

    function play() {
        const nodes = [...waiting].filter(visible)
            .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
        waiting.clear();
        if (!nodes.length) return;

        gsap.killTweensOf(nodes);
        gsap.fromTo(nodes,
            { opacity: 0, y: 16, transition: "none" },
            {
                opacity: 1, y: 0, duration: 0.45, ease: "power2.out",
                stagger: Math.min(0.06, 0.4 / nodes.length),
                /* Leave no inline styles: a leftover transform would trap fixed-position children. */
                clearProps: "opacity,transform,translate,rotate,scale,transition"
            });
    }

    function queue(root) {
        if (!(root instanceof Element) || root.closest("[hidden]")) return;

        const found = [...root.querySelectorAll(BLOCKS)];
        if (root.matches(BLOCKS) || root.matches(ITEMS)) found.push(root);
        if (!found.length) return;

        /* Run before the next paint, once every change in this turn has been seen. */
        if (!waiting.size) queueMicrotask(play);
        found.forEach(node => waiting.add(node));
    }

    new MutationObserver(records => {
        records.forEach(record => {
            if (record.type === "childList") {
                record.addedNodes.forEach(queue);
            } else if (record.attributeName === "open" ? record.target.open : !record.target.hidden) {
                /* Only react to a change from hidden to shown. */
                if (record.attributeName === "open" || record.oldValue !== null) queue(record.target);
            }
        });
    }).observe(document.body, {
        subtree: true, childList: true,
        attributes: true, attributeFilter: ["hidden", "open"], attributeOldValue: true
    });

    /* The sign-in page sits under the splash screen, so it enters when the splash leaves. */
    const splash = document.getElementById("splash-screen");
    if (splash) {
        const leaving = new MutationObserver(() => {
            if (!splash.classList.contains("splash-hidden")) return;
            leaving.disconnect();
            queue(document.getElementById("login-page"));
        });
        leaving.observe(splash, { attributes: true, attributeFilter: ["class"] });
    }

    /* A small press response on the main buttons. */
    const PRESSABLE = ".login-btn, .demo-btn, .profession-card, .easy-grid button, .easy-small, .account-button";

    document.addEventListener("pointerdown", event => {
        const button = event.target.closest(PRESSABLE);
        if (!button || button.disabled) return;

        gsap.fromTo(button, { scale: 1, transition: "none" }, {
            scale: 0.96, duration: 0.09, yoyo: true, repeat: 1, ease: "power1.out",
            overwrite: "auto", clearProps: "transform,translate,rotate,scale,transition"
        });
    });
})();
