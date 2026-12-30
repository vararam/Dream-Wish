document.addEventListener("DOMContentLoaded", () => {

  const $ = (id) => document.getElementById(id);


  // 1. WELCOME BUTTON

  $("startBtn").addEventListener("click", () => {

    $("story").scrollIntoView({
      behavior: "smooth"
    });

  });


  // 2. SCROLL REVEAL ANIMATION

  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries, obs) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          obs.unobserve(entry.target);

        }

      });

    }, {
      threshold: 0.12
    });

    revealItems.forEach(item => {
      observer.observe(item);
    });

  } else {

    revealItems.forEach(item => {
      item.classList.add("visible");
    });

  }


  // 3. SECRET LOVE LETTER

  const envelope = $("envelopeBtn");
  const letterPaper = $("letterPaper");
  const letterHint = $("letterHint");

  envelope.addEventListener("click", () => {

    const opened = letterPaper.classList.toggle("show");

    envelope.classList.toggle("open", opened);

    letterHint.textContent = opened
      ? "A little message, straight from the heart. ♥"
      : "Tap the envelope to open your letter.";

    envelope.setAttribute(
      "aria-label",
      opened ? "Close the love letter" : "Open the love letter"
    );

  });


  // 4. SONG PLAYER

  const audio = $("loveAudio");
  const playBtn = $("playBtn");
  const record = document.querySelector(".record");
  const audioStatus = $("audioStatus");

  playBtn.addEventListener("click", async () => {

    if (!audio.getAttribute("src")) {
      return;
    }

    try {

      if (audio.paused) {

        await audio.play();

        playBtn.textContent = "Ⅱ";

        record.classList.add("playing");

        audioStatus.textContent = "Now playing";

      } else {

        audio.pause();

        playBtn.textContent = "▶";

        record.classList.remove("playing");

        audioStatus.textContent = "Paused";

      }

    } catch (error) {

      audioStatus.textContent =
        "Tap play again to start the song";

    }

  });


  audio.addEventListener("ended", () => {

    playBtn.textContent = "▶";

    record.classList.remove("playing");

    audioStatus.textContent = "Song finished";

  });


  audio.addEventListener("error", () => {

    audioStatus.textContent =
      "Add images/love/our-song.mp3";

  });


  // 5. VIDEO PLAYER

  const video = $("loveVideo");
  const placeholder = $("videoPlaceholder");

  video.addEventListener("loadeddata", () => {

    placeholder.style.display = "none";

  });

  video.addEventListener("error", () => {

    placeholder.style.display = "flex";

  });


  // 6. PROPOSAL YES BUTTON

  $("yesBtn").addEventListener("click", () => {

    $("proposalResponse").textContent =
      "A beautiful new chapter begins. ♥";

    showerHearts();

    $("forever").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  });


  // 7. NEED TIME BUTTON

  $("timeBtn").addEventListener("click", () => {

    $("proposalResponse").textContent =
      "Of course. Take all the time you need. Your feelings matter. ♥";

  });


  // 8. REPLAY BUTTON

  $("replayBtn").addEventListener("click", () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });


  // 9. FALLING HEART ANIMATION

  function showerHearts() {

    const layer = $("heartsLayer");

    const symbols = ["♥", "♡", "✦"];

    for (let i = 0; i < 38; i++) {

      const heart = document.createElement("span");

      heart.className = "falling-heart";

      heart.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

      heart.style.left =
        Math.random() * 100 + "vw";

      heart.style.fontSize =
        (12 + Math.random() * 20) + "px";

      heart.style.animationDuration =
        (3 + Math.random() * 3) + "s";

      heart.style.animationDelay =
        (Math.random() * 0.8) + "s";

      layer.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 7000);

    }

  }

});