// --------------------------------------
// TEST BUTTON CHECK
// --------------------------------------
console.log("JavaScript working!");

const testBtn = document.getElementById("testBtn");
if (testBtn) {
  testBtn.addEventListener("click", () => {
    alert("JS connected successfully!");
  });
}



// --------------------------------------
// CONTACT FORM VALIDATION
// --------------------------------------
const form = document.getElementById("contactForm");

if (form) {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  const errName = document.getElementById("err-name");
  const errEmail = document.getElementById("err-email");
  const errMessage = document.getElementById("err-message");
  const resultBox = document.getElementById("form-result");

  function validateName() {
    const v = nameInput.value.trim();
    if (!v) return "Name cannot be empty.";
    if (v.length < 2) return "Enter at least 2 characters.";
    return "";
  }

  function validateEmail() {
    const v = emailInput.value.trim();
    if (!v) return "Email cannot be empty.";
    if (!/^\S+@\S+\.\S+$/.test(v)) return "Enter a valid email address.";
    return "";
  }

  function validateMessage() {
    const v = messageInput.value.trim();
    if (!v) return "Message cannot be empty.";
    if (v.length < 10) return "Message must be at least 10 characters.";
    return "";
  }

  // Live validation
  nameInput.addEventListener("input", () => { errName.textContent = validateName(); });
  emailInput.addEventListener("input", () => { errEmail.textContent = validateEmail(); });
  messageInput.addEventListener("input", () => { errMessage.textContent = validateMessage(); });

  // Submit event
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    resultBox.textContent = "";

    const nErr = validateName();
    const eErr = validateEmail();
    const mErr = validateMessage();

    errName.textContent = nErr;
    errEmail.textContent = eErr;
    errMessage.textContent = mErr;

    if (nErr) { nameInput.focus(); return; }
    if (eErr) { emailInput.focus(); return; }
    if (mErr) { messageInput.focus(); return; }

    resultBox.textContent = "Message validated locally. Opening your email client...";

    form.removeAttribute("novalidate");

    setTimeout(() => { form.submit(); }, 700);
  });
}



// --------------------------------------
// SMOOTH SCROLL
// --------------------------------------
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (!href || href === "#") return;

    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});



// --------------------------------------
// IMAGE SLIDER
// --------------------------------------
(function () {
  const slides = Array.from(document.querySelectorAll(".slide"));
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const dotsContainer = document.getElementById("sliderDots");
  if (!slides.length) return;

  let index = 0;
  const total = slides.length;
  let autoPlayTimer = null;
  const AUTO_PLAY_MS = 4000;

  // Create dots
  slides.forEach((_, i) => {
    const btn = document.createElement("button");
    btn.setAttribute("aria-label", "Go to slide " + (i + 1));
    if (i === 0) btn.classList.add("active");
    btn.addEventListener("click", () => goTo(i));
    dotsContainer.appendChild(btn);
  });

  function update() {
    const slidesWrap = document.querySelector(".slides");
    slidesWrap.style.transform = `translateX(-${index * 100}%)`;

    // Update dots
    Array.from(dotsContainer.children).forEach((b, i) =>
      b.classList.toggle("active", i === index)
    );
  }

  function goTo(i) {
    index = (i + total) % total;
    update();
    restartAutoPlay();
  }

  function next() { goTo(index + 1); }
  function prev() { goTo(index - 1); }

  nextBtn.addEventListener("click", next);
  prevBtn.addEventListener("click", prev);

  function startAutoPlay() {
    stopAutoPlay();
    autoPlayTimer = setInterval(next, AUTO_PLAY_MS);
  }

  function stopAutoPlay() {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer);
      autoPlayTimer = null;
    }
  }

  function restartAutoPlay() {
    stopAutoPlay();
    startAutoPlay();
  }

  const sliderEl = document.getElementById("slider");
  sliderEl.addEventListener("mouseenter", stopAutoPlay);
  sliderEl.addEventListener("mouseleave", startAutoPlay);
  sliderEl.addEventListener("touchstart", stopAutoPlay, { passive: true });
  sliderEl.addEventListener("touchend", startAutoPlay, { passive: true });

  update();
  startAutoPlay();
})();
