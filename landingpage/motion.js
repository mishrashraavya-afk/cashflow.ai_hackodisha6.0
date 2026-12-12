/* CashFlow AI — GSAP motion for the landing page.
   Without GSAP, or with reduced motion, the page keeps its CSS behaviour. */
(function () {
    "use strict";

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    if (!gsap || !ScrollTrigger || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    document.documentElement.classList.add("gsap-on");  // hands these elements over from CSS

    /* Opening */
    gsap.timeline({ defaults: { ease: "power3.out", duration: 1 } })
        .from(".hero-title .line", { yPercent: 40, opacity: 0, stagger: 0.14 }, 0.15)
        .from(".float-card", { y: 26, opacity: 0, stagger: 0.18 }, 0.7)
        .from(".hero-sub, .hero-foot", { y: 18, opacity: 0, stagger: 0.12 }, 0.8)
        .from(".wordmark, .side-nav a, .seal, .monogram", { opacity: 0, duration: 0.8, stagger: 0.05 }, 0.3);

    /* The hero drifts apart slightly as it scrolls away. */
    gsap.to(".hero-title", {
        yPercent: -18, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.6 }
    });

    /* Sections */
    gsap.set(".reveal", { opacity: 0, y: 36 });
    ScrollTrigger.batch(".reveal", {
        start: "top 88%",
        once: true,
        onEnter: nodes => gsap.to(nodes, {
            opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.12, overwrite: true
        })
    });

    window.addEventListener("load", () => ScrollTrigger.refresh());
})();
