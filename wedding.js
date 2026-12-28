
document.addEventListener("DOMContentLoaded", () => {

  // SECRET LOVE LETTER
  const envelope = document.getElementById("envelope");
  const letterBtn = document.getElementById("letterBtn");
  const letterCloseBtn = document.getElementById("letterCloseBtn");

  if (envelope && letterBtn) {

    letterBtn.addEventListener("click", () => {

      const isOpen = envelope.classList.contains("open");

      if (isOpen) {

        // CLOSE LETTER
        envelope.classList.remove("open");

        letterBtn.textContent = "Open Your Love Letter ♡";
        letterBtn.setAttribute("aria-expanded", "false");

      } else {

        // OPEN LETTER
        envelope.classList.add("open");

        letterBtn.textContent = "Close Your Love Letter ♡";
        letterBtn.setAttribute("aria-expanded", "true");

      }

    });

  }

  // CLOSE LETTER USING X BUTTON
  if (letterCloseBtn && envelope && letterBtn) {

    letterCloseBtn.addEventListener("click", () => {

      envelope.classList.remove("open");

      letterBtn.textContent = "Open Your Love Letter ♡";
      letterBtn.setAttribute("aria-expanded", "false");

    });

  }

  // FINAL SURPRISE
  const surpriseBtn = document.getElementById("surpriseBtn");
  const surpriseMessage = document.getElementById("surpriseMessage");

  if (surpriseBtn && surpriseMessage) {

    surpriseBtn.addEventListener("click", () => {

      const isOpening = surpriseMessage.hidden;

      surpriseMessage.hidden = !isOpening;

      surpriseBtn.textContent = isOpening
        ? "Close Surprise ♡"
        : "A Little Surprise ♡";

      surpriseBtn.setAttribute("aria-expanded", String(isOpening));

    });

  }

  // GOLDEN FLOATING PARTICLES
  const hero = document.querySelector(".hero");

  if (
    hero &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {

    const particleContainer = document.createElement("div");

    particleContainer.className = "gold-particles";
    particleContainer.setAttribute("aria-hidden", "true");

    for (let i = 0; i < 22; i++) {

      const particle = document.createElement("span");

      particle.className = "gold-particle";

      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;

      particle.style.animationDelay = `${Math.random() * 8}s`;
      particle.style.animationDuration = `${6 + Math.random() * 7}s`;

      particleContainer.appendChild(particle);

    }

    hero.appendChild(particleContainer);

  }

  // SMOOTH SCROLL REVEAL
  const revealElements = document.querySelectorAll(
    ".intro, .section-heading, .story-card, .gallery-item, .video-frame, .letter-section, .final-content"
  );

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    }, {
      threshold: 0.12
    });

    revealElements.forEach((element, index) => {

      element.classList.add("reveal-on-scroll");

      element.style.transitionDelay = `${(index % 3) * 120}ms`;

      observer.observe(element);

    });

  } else {

    revealElements.forEach((element) => {

      element.classList.add("visible");

    });

  }

  console.log("DreamWish Wedding Demo is ready! 💍");

});
