
/* ==================================
   BIRTHDAY COUNTDOWN SETTINGS
================================== */

// Testing: Birthday celebration starts after 15 seconds.
const birthdayDate = new Date(2026, 11, 21, 0, 0, 0).getTime();
// For the actual birthday, replace the above line with:
// const birthdayDate = new Date("2026-12-21T00:00:00+05:30").getTime();

const countdownScreen = document.getElementById("countdownScreen");
const blastScreen = document.getElementById("blastScreen");
const mainScreen = document.getElementById("mainScreen");

const music = document.getElementById("birthdayMusic");
const musicBtn = document.getElementById("musicBtn");
const blastMusicBtn = document.getElementById("blastMusicBtn");

let countdownTimer = null;
let currentSlide = 1;
let blastStarted = false;


/* ==================================
   SCREEN MANAGEMENT
================================== */

function showScreen(screen) {

  document.querySelectorAll(".screen").forEach(item => {
    item.classList.remove("active");
  });

  screen.classList.add("active");
}


/* ==================================
   MUSIC MANAGEMENT
================================== */

function updateMusicButtons() {

  const isPlaying = !music.paused;

  musicBtn.textContent = isPlaying
    ? "♫ Pause Music"
    : "♫ Play Music";

  blastMusicBtn.textContent = isPlaying
    ? "♫ Pause Birthday Music"
    : "♫ Play Birthday Music";
}


async function playBirthdayMusic() {

  try {

    await music.play();

    updateMusicButtons();

  } catch (error) {

    // Browser may block automatic playback.
    updateMusicButtons();

    blastMusicBtn.textContent = "Tap to Play Music ♫";

    console.log("Music needs user interaction:", error);

  }
}


function toggleMusic() {

  if (music.paused) {

    playBirthdayMusic();

  } else {

    music.pause();

    updateMusicButtons();

  }

}


// Music buttons
musicBtn.addEventListener("click", toggleMusic);

blastMusicBtn.addEventListener("click", toggleMusic);


// Update buttons when music starts or stops.
music.addEventListener("play", updateMusicButtons);
music.addEventListener("pause", updateMusicButtons);


/* ==================================
   COUNTDOWN
================================== */

function updateCountdown() {

  const now = Date.now();
  const difference = birthdayDate - now;

  if (difference <= 0) {

    if (!blastStarted) {

      startBirthdayBlast();

    }

    return;

  }

  const days = Math.floor(
    difference / (1000 * 60 * 60 * 24)
  );

  const hours = Math.floor(
    (difference / (1000 * 60 * 60)) % 24
  );

  const minutes = Math.floor(
    (difference / (1000 * 60)) % 60
  );

  const seconds = Math.floor(
    (difference / 1000) % 60
  );

  document.getElementById("days").textContent =
    String(days).padStart(2, "0");

  document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");

  document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");

  document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");

}


/* ==================================
   BIRTHDAY CELEBRATION
================================== */

function startBirthdayBlast() {

  if (blastStarted) return;

  blastStarted = true;

  if (countdownTimer) {

    clearInterval(countdownTimer);

  }

  showScreen(blastScreen);

  createConfetti();

  createFloatingHearts();

  // Automatically try to start music.
  playBirthdayMusic();

}


/* ==================================
   CONFETTI EFFECT
================================== */

function createConfetti() {

  const container = document.getElementById("confettiContainer");

  // Clear previous celebration effects.
  container.innerHTML = "";

  const colors = [
    "#E8C98A",
    "#D99AAE",
    "#FFFFFF",
    "#F5B7C9"
  ];

  for (let i = 0; i < 100; i++) {

    const piece = document.createElement("div");

    piece.className = "confetti";

    piece.style.left = Math.random() * 100 + "%";

    piece.style.background =
      colors[Math.floor(Math.random() * colors.length)];

    piece.style.animationDelay =
      Math.random() * 3 + "s";

    piece.style.animationDuration =
      (3 + Math.random() * 3) + "s";

    container.appendChild(piece);

  }

}


/* ==================================
   FLOATING HEARTS
================================== */

function createFloatingHearts() {

  const container = document.getElementById("confettiContainer");

  for (let i = 0; i < 25; i++) {

    const heart = document.createElement("div");

    heart.className = "heart-particle";

    heart.textContent = "♥";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.animationDelay =
      Math.random() * 5 + "s";

    heart.style.animationDuration =
      (4 + Math.random() * 4) + "s";

    container.appendChild(heart);

  }

}


/* ==================================
   OPEN THE SURPRISE
================================== */

document.getElementById("openSurpriseBtn")
  .addEventListener("click", () => {

    showScreen(mainScreen);

    showSlide(1);

  });


/* ==================================
   SLIDE NAVIGATION
================================== */

function showSlide(number) {

  currentSlide = Math.max(1, Math.min(6, number));

  document.querySelectorAll(".story-screen").forEach(slide => {

    slide.classList.remove("active");

  });

  document.getElementById("slide" + currentSlide)
    .classList.add("active");


  document.getElementById("prevBtn").style.visibility =
    currentSlide === 1 ? "hidden" : "visible";


  document.getElementById("nextNavBtn").style.visibility =
    currentSlide === 6 ? "hidden" : "visible";


  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


// Continue buttons
document.querySelectorAll(".next-btn[data-next]")
  .forEach(button => {

    button.addEventListener("click", () => {

      const nextSlide = button.getAttribute("data-next");

      const number = Number(
        nextSlide.replace("slide", "")
      );

      showSlide(number);

    });

  });


// Previous button
document.getElementById("prevBtn")
  .addEventListener("click", () => {

    showSlide(currentSlide - 1);

  });


// Next navigation button
document.getElementById("nextNavBtn")
  .addEventListener("click", () => {

    showSlide(currentSlide + 1);

  });


/* ==================================
   REPLAY CELEBRATION
================================== */

document.getElementById("replayBtn")
  .addEventListener("click", () => {

    showScreen(blastScreen);

    createConfetti();

    createFloatingHearts();

    // User clicked replay, so try playing music again.
    playBirthdayMusic();

  });


/* ==================================
   START WEBSITE
================================== */

updateCountdown();

countdownTimer = setInterval(updateCountdown, 1000);

showSlide(1);
