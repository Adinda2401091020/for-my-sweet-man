const $ = (selector) => document.querySelector(selector);

const birthdayGate = $("#birthdayGate");
$("#enterWithLove").addEventListener("click", async () => {
  document.body.classList.remove("gate-closed");
  birthdayGate.classList.add("gate-dismissed");
  window.setTimeout(() => birthdayGate.remove(), 750);
  try {
    await music.play();
    musicToggle.setAttribute("aria-pressed", "true");
    musicLabel.textContent = "Pause our song";
  } catch (error) {
    console.info("Audio could not start; use the music button to try again.");
  }
});

// Smoothly move to the first surprise.
$("#openSurprise").addEventListener("click", () => {
  $("#surprise").scrollIntoView({ behavior: "smooth" });
});

// Birthday music starts after a user gesture because browsers block autoplay.
const music = $("#backgroundMusic");
const musicToggle = $("#musicToggle");
const musicLabel = $("#musicLabel");

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicToggle.setAttribute("aria-pressed", "true");
      musicLabel.textContent = "Pause our song";
    } catch (error) {
      musicLabel.textContent = "Tap to retry song";
      console.info("Audio playback was blocked or failed.");
    }
  } else {
    music.pause();
    musicToggle.setAttribute("aria-pressed", "false");
    musicLabel.textContent = "Play our song";
  }
});

music.addEventListener("ended", () => {
  musicToggle.setAttribute("aria-pressed", "false");
  musicLabel.textContent = "Play our song";
});

// 18 editable notes. Personalize these so every line sounds like you.
const reasons = [
  "The way you make an ordinary day feel a little less ordinary.",
  "Your smile — it deserves to be seen more often.",
  "The little things you do without realizing how sweet they are.",
  "The way you keep being yourself.",
  "Your sense of humor and the moments that make me laugh.",
  "The way you can make me feel close, even from far away.",
  "Your dreams, and the way you keep moving toward them.",
  "The stories you share with me.",
  "Your voice and the comfort I find in hearing it.",
  "The way you have your own little world inside your mind.",
  "Your curiosity and the things you want to discover.",
  "The soft side of you that not everyone gets to see.",
  "The way you make our conversations feel like their own place.",
  "Your strength, even on the days you don't feel strong.",
  "The little details about you that stay in my thoughts.",
  "The way you make me want to create sweet things like this.",
  "Simply because you are you — not because you have to be perfect.",
  "And because, somehow, my heart is very fond of yours."
];
let reasonIndex = 0;
const renderReason = () => {
  $("#reasonNumber").textContent = String(reasonIndex + 1).padStart(2, "0");
  $("#reasonLabel").textContent = `little thing no. ${String(reasonIndex + 1).padStart(2, "0")}`;
  $("#reasonText").textContent = reasons[reasonIndex];
  $("#counterProgress").style.width = `${((reasonIndex + 1) / reasons.length) * 100}%`;
  $("#nextReason").textContent = reasonIndex === reasons.length - 1 ? "Read them again ↻" : "Read the next one →";
};
$("#nextReason").addEventListener("click", () => {
  reasonIndex = (reasonIndex + 1) % reasons.length;
  renderReason();
});
renderReason();

// Open-when letters.
const letters = {
  happy: {
    greeting: "For you, my sunshine ♡",
    body: "I hope you let yourself enjoy this moment fully. You deserve the good days, the little wins, and the big reasons to smile. If I could, I'd be right there celebrating with you. For now, please know that someone is very, very happy to see you happy."
  },
  tired: {
    greeting: "For my tired baby ☾",
    body: "Take a breath, sweetheart. You don't have to figure everything out tonight, and you don't have to be strong every second. Rest is allowed. Slow days are allowed. I hope you give yourself the same patience and kindness you so easily deserve."
  },
  miss: {
    greeting: "For when you miss me ♡",
    body: "Maybe we're not in the same place right now, but there's a little piece of my day that always makes room for you. Think of this as a tiny hug from me. I hope it reaches you, wherever you are."
  },
  doubt: {
    greeting: "For my sweet man ✧",
    body: "Please don't let one difficult day convince you that you aren't capable. I see someone who is still learning, growing, trying, and becoming. You don't need to have everything figured out to be worthy of good things. I believe in you."
  }
};
document.querySelectorAll(".letter-card").forEach((card) => {
  card.addEventListener("click", () => {
    const letter = letters[card.dataset.letter];
    $("#letterGreeting").textContent = letter.greeting;
    $("#letterBody").textContent = letter.body;
    $("#letterReveal").hidden = false;
    $("#letterReveal").scrollIntoView({ behavior: "smooth", block: "center" });
  });
});
$("#closeLetter").addEventListener("click", () => {
  $("#letterReveal").hidden = true;
});

const storyPages = [
  { title: "A little birthday magic", copy: "Today, the whole little universe gets to celebrate you. I hope you feel just how special you are.", art: "☾", signoff: "page one: press start ♡", accent: "#f2cd72" },
  { title: "Your quiet magic", copy: "You make ordinary conversations feel like the best place to be. Somehow, even the small moments shine with you in them.", art: "✦", signoff: "page two: the little things", accent: "#9adbd0" },
  { title: "The way you keep trying", copy: "I see how much heart you put into the things you care about. I hope you feel proud of every step, even the tiny ones.", art: "↗", signoff: "page three: keep going", accent: "#f3a5a9" },
  { title: "My favorite little details", copy: "Your smile, your thoughts, the way you tell a story. I collect these pieces of you without even trying.", art: "♡", signoff: "page four: saved forever", accent: "#f4d28c" },
  { title: "A soft place to land", copy: "You don't have to be perfect or have everything figured out. You can always show up exactly as you are with me.", art: "☁", signoff: "page five: take a breath", accent: "#a4c7e8" },
  { title: "For every brave dream", copy: "I hope this next year brings you closer to the things that make your eyes light up. I'll be cheering for you all along the way.", art: "✧", signoff: "page six: dream big", accent: "#c2a8e8" },
  { title: "A pocket full of joy", copy: "May your year be sprinkled with belly laughs, good food, unexpected wins, and a hundred tiny reasons to grin.", art: "☀", signoff: "page seven: joy unlocked", accent: "#f5b27d" },
  { title: "What I wish for you", copy: "Gentle mornings. Peaceful nights. New adventures. And the steady reminder that you are loved more than you know.", art: "✿", signoff: "page eight: my birthday wish", accent: "#e895ae" },
  { title: "A tiny promise", copy: "I'll keep choosing the real you: the growing, figuring-it-out, wonderfully human you. I believe in your heart.", art: "♥", signoff: "page nine: always in your corner", accent: "#8fd2b2" },
  { title: "My favorite person", copy: "Happy birthday, Mazen. Thank you for being you. I hope this little book finds you smiling, today and whenever you need it.", art: "★", signoff: "page ten: all my love, always ♡", accent: "#f0ca6c" }
];
const storyPage = $("#storyPage");
const storyPrevious = $("#storyPrevious");
const storyNext = $("#storyNext");
const storyDots = $("#storyDots");
let storyIndex = 0;
let storyAnimating = false;

storyPages.forEach((page, index) => {
  const dot = document.createElement("button");
  dot.className = "story-dot";
  dot.type = "button";
  dot.setAttribute("aria-label", `Go to page ${index + 1}`);
  dot.addEventListener("click", () => showStoryPage(index, index > storyIndex ? "next" : "previous"));
  storyDots.append(dot);
});

function showStoryPage(index, direction = "next") {
  if (storyAnimating || index < 0 || index >= storyPages.length || index === storyIndex) return;
  storyAnimating = true;
  const turnDuration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 560;
  storyPrevious.disabled = true;
  storyNext.disabled = true;
  storyDots.querySelectorAll("button").forEach((dot) => { dot.disabled = true; });
  storyPage.classList.add(direction === "next" ? "turn-next" : "turn-previous");
  window.setTimeout(() => {
    storyIndex = index;
    const page = storyPages[storyIndex];
    $("#storyPageNumber").textContent = `PAGE ${String(storyIndex + 1).padStart(2, "0")} / 10`;
    $("#storyStamp").textContent = page.art;
    $("#storyArt").textContent = page.art;
    $("#storyTitle").textContent = page.title;
    $("#storyCopy").textContent = page.copy;
    $("#storySignoff").textContent = page.signoff;
    storyPage.style.setProperty("--page-accent", page.accent);
    $("#storyProgressLabel").textContent = `${String(storyIndex + 1).padStart(2, "0")} / 10`;
    $("#storyProgressFill").style.width = `${((storyIndex + 1) / storyPages.length) * 100}%`;
    storyDots.querySelectorAll("button").forEach((dot, dotIndex) => {
      if (dotIndex === storyIndex) dot.setAttribute("aria-current", "page");
      else dot.removeAttribute("aria-current");
    });
  }, turnDuration / 2);
  window.setTimeout(() => {
    storyDots.querySelectorAll("button").forEach((dot) => { dot.disabled = false; });
    storyPrevious.disabled = storyIndex === 0;
    storyNext.disabled = storyIndex === storyPages.length - 1;
    storyPage.classList.remove("turn-next", "turn-previous");
    storyAnimating = false;
  }, turnDuration);
}

storyPrevious.addEventListener("click", () => showStoryPage(storyIndex - 1, "previous"));
storyNext.addEventListener("click", () => showStoryPage(storyIndex + 1, "next"));
storyDots.querySelector("button").setAttribute("aria-current", "page");

const birthdayGifts = {
  comfort: {
    title: "A soft landing, whenever you need it",
    message: "On the heavy days, you never have to earn a little kindness. Imagine me saving you the comfiest spot and reminding you that you are doing better than you think."
  },
  wish: {
    title: "My wish for your new year",
    message: "May this year bring you brave ideas, peaceful nights, belly laughs, and the kind of small surprises that make an ordinary day glow. You deserve all of it."
  },
  promise: {
    title: "One tiny promise from me",
    message: "I will keep cheering for the person you are and the person you are becoming. On your loud days and your quiet ones, I am always in your corner."
  }
};
document.querySelectorAll(".gift-card").forEach((gift) => {
  gift.addEventListener("click", () => {
    const message = birthdayGifts[gift.dataset.gift];
    document.querySelectorAll(".gift-card").forEach((card) => card.setAttribute("aria-pressed", String(card === gift)));
    $("#giftTitle").textContent = message.title;
    $("#giftMessage").textContent = message.message;
    $("#giftReveal").hidden = false;
  });
});

// Tiny star-finding game.
let foundStars = 0;
document.querySelectorAll(".hidden-star").forEach((star) => {
  star.addEventListener("click", () => {
    if (star.classList.contains("found")) return;
    star.classList.add("found");
    star.textContent = "✦";
    star.disabled = true;
    foundStars += 1;
    $("#starStatus").textContent = `${foundStars} of 3 stars found`;
    if (foundStars === 3) {
      $("#secretMessage").hidden = false;
      $("#secretMessage").scrollIntoView({ behavior: "smooth", block: "center" });
      $("#starStatus").textContent = "All stars found — your message is unlocked ♡";
    }
  });
});

// Gentle reveal on scroll, with a fallback for browsers without IntersectionObserver.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}
