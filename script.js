/* =========================================================
   Kinetic type: split letters, animate on load, react to scroll.
   ========================================================= */

(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const title = document.querySelector(".hero-title");
  const hero = document.querySelector(".hero");
  const manifesto = document.querySelector(".manifesto");
  const manifestoLines = document.querySelectorAll(".manifesto-line");

  // Split each visual headline line into accessible, staggered characters.
  function splitHeadline() {
    if (!title || reduceMotion) return;

    title.querySelectorAll(".title-line").forEach((line) => {
      const originalText = line.textContent;
      line.textContent = "";

      // Preserve spaces as word gaps while wrapping individual letters.
      originalText.trim().split(/\s+/).forEach((word, wordIndex) => {
        const wordSpan = document.createElement("span");
        wordSpan.className = "word";

        Array.from(word).forEach((character) => {
          const charSpan = document.createElement("span");
          charSpan.className = "char";
          charSpan.setAttribute("aria-hidden", "true");
          charSpan.style.setProperty("--i", String(
            title.querySelectorAll(".char").length
          ));
          charSpan.textContent = character;
          wordSpan.appendChild(charSpan);
        });

        line.appendChild(wordSpan);
        if (wordIndex < originalText.trim().split(/\s+/).length - 1) {
          line.appendChild(document.createTextNode(" "));
        }
      });
    });
  }

  // Scroll progress subtly scales the main headline and spreads manifesto lines.
  let ticking = false;
  function updateScrollMotion() {
    if (reduceMotion) return;

    const viewportHeight = window.innerHeight || 1;
    const heroRect = hero.getBoundingClientRect();
    const heroProgress = Math.min(1, Math.max(0, -heroRect.top / viewportHeight));
    const scale = 1 - heroProgress * 0.075;

    if (heroRect.bottom > 0 && heroRect.top < viewportHeight) {
      hero.style.setProperty("--hero-scale", scale.toFixed(3));
    }

    if (manifesto) {
      const rect = manifesto.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0,
        (viewportHeight - rect.top) / (viewportHeight + rect.height)
      ));

      manifestoLines.forEach((line, index) => {
        const direction = index % 2 === 0 ? -1 : 1;
        const distance = (progress - 0.5) * 44 * direction;
        line.style.setProperty("--word-shift", `${distance.toFixed(1)}px`);
      });
    }

    ticking = false;
  }

  function requestScrollUpdate() {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollMotion);
      ticking = true;
    }
  }

  splitHeadline();
  updateScrollMotion();
  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate);

  // If the user changes the system preference while the page is open,
  // stop scroll-driven movement immediately.
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  motionPreference.addEventListener?.("change", (event) => {
    if (event.matches) {
      hero?.style.removeProperty("--hero-scale");
      manifestoLines.forEach((line) => line.style.removeProperty("--word-shift"));
    }
  });
})();
