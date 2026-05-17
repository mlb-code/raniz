// רניז · raniz — main script

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Mobile nav toggle ---------- */
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");

  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    links.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  /* ---------- Golden sparkles across every section (except hero) ---------- */
  const sparkleLayers = document.querySelectorAll(".sparkle-layer");

  if (sparkleLayers.length && !reduceMotion) {
    sparkleLayers.forEach((layer) => {
      const count = parseInt(layer.dataset.count, 10) || 80;
      const frag = document.createDocumentFragment();

      for (let i = 0; i < count; i++) {
        const s = document.createElement("span");
        s.className = "sparkle";

        const size = (Math.random() * 10 + 4).toFixed(1);        // 4–14px
        const dur = (Math.random() * 3 + 2.5).toFixed(2);        // 2.5–5.5s
        const delay = (Math.random() * 6).toFixed(2);            // 0–6s
        const maxOp = (Math.random() * 0.35 + 0.6).toFixed(2);   // 0.6–0.95

        s.style.cssText =
          `left:${(Math.random() * 100).toFixed(2)}%;` +
          `top:${(Math.random() * 100).toFixed(2)}%;` +
          `--s:${size}px;--dur:${dur}s;--delay:${delay}s;--maxop:${maxOp};`;

        frag.appendChild(s);
      }
      layer.appendChild(frag);
    });
  }
});
