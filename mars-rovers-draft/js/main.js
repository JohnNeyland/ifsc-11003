/* ==========================================================
   Red Planet Rovers - main.js
   Progressive enhancement: every page works without this file.
   This script only ADDS extra features on top of working HTML.
   ========================================================== */

// Add a "js" class to the <html> tag so the CSS knows JavaScript is on.
document.documentElement.classList.add("js");


/* ----- 1. Mobile menu button ----- */
const menuButton = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuButton && siteNav) {
  // The button is hidden in the HTML. Show it now that JavaScript can run.
  menuButton.hidden = false;

  menuButton.addEventListener("click", function () {
    siteNav.classList.toggle("open");

    // Tell screen readers whether the menu is open or closed.
    const isOpen = siteNav.classList.contains("open");
    menuButton.setAttribute("aria-expanded", isOpen);
  });
}


/* ----- 2. Gallery filter buttons (gallery.html) ----- */
const filterBar = document.querySelector(".filter-bar");

if (filterBar) {
  filterBar.hidden = false;

  const filterButtons = document.querySelectorAll(".filter-btn");
  const photos = document.querySelectorAll(".gallery li");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const choice = button.dataset.filter; // "all", "curiosity", etc.

      // Highlight only the button that was clicked.
      filterButtons.forEach(function (otherButton) {
        otherButton.setAttribute("aria-pressed", "false");
      });
      button.setAttribute("aria-pressed", "true");

      // Show photos that match the choice and hide the rest.
      photos.forEach(function (photo) {
        if (choice === "all" || photo.dataset.rover === choice) {
          photo.hidden = false;
        } else {
          photo.hidden = true;
        }
      });
    });
  });
}


/* ----- 3. FAQ show/hide (mars-101.html) ----- */
// Without JavaScript, every answer is visible.
// With JavaScript, each question becomes a button that opens its answer.
const questions = document.querySelectorAll(".faq-q");

questions.forEach(function (question, index) {
  const answer = question.nextElementSibling;
  answer.id = "answer-" + index;
  answer.hidden = true;

  const button = document.createElement("button");
  button.type = "button";
  button.className = "faq-btn";
  button.textContent = question.textContent;
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-controls", answer.id);

  question.textContent = "";
  question.appendChild(button);

  button.addEventListener("click", function () {
    answer.hidden = !answer.hidden;
    button.setAttribute("aria-expanded", !answer.hidden);
  });
});


/* ----- 4. Mars weight calculator (mars-101.html) ----- */
const weightForm = document.querySelector("#weight-form");

if (weightForm) {
  weightForm.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading

    const earthWeight = Number(document.querySelector("#earth-weight").value);
    const unit = document.querySelector("#weight-unit").value;
    const result = document.querySelector("#weight-result");

    if (earthWeight < 1 || earthWeight > 1500) {
      result.textContent = "Please enter a number between 1 and 1,500.";
      return;
    }

    // Mars gravity is about 38% of Earth's gravity.
    const marsWeight = earthWeight * 0.38;
    result.textContent = "On Mars you would weigh about " + marsWeight.toFixed(1) + " " + unit + ".";
  });
}


/* ----- 5. Perseverance day counter (index.html) ----- */
// A Martian day (a "sol") is 24 hours, 39 minutes, 35 seconds long.
const solCounter = document.querySelector("#sol-counter");

if (solCounter) {
  const landingDate = new Date("2021-02-18T20:55:00Z");
  const msPerSol = ((24 * 60 + 39) * 60 + 35) * 1000;
  const sols = Math.floor((Date.now() - landingDate) / msPerSol);
  solCounter.textContent = sols.toLocaleString();
}
