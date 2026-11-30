(() => {
    const path = window.location.pathname === "/" ? "/welcome" : window.location.pathname;
    document.querySelectorAll("[data-nav]").forEach((link) => {
        const href = link.getAttribute("href");
        if (path === href || path.startsWith(`${href}/`)) {
            link.setAttribute("aria-current", "page");
        }
    });

    const revealTargets = document.querySelectorAll("[data-reveal]");
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.18, rootMargin: "0px 0px -6%" });
        revealTargets.forEach((target) => observer.observe(target));
    } else {
        revealTargets.forEach((target) => target.classList.add("is-visible"));
    }

})();
