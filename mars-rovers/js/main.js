// Red Planet Rovers - JavaScript
// The site still works without this file, this just adds extras.

document.documentElement.classList.add("js");


// mobile menu button
const menuButton = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");

if (menuButton) {
  menuButton.hidden = false;

  menuButton.addEventListener("click", function () {
    nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", nav.classList.contains("open"));
  });
}


// gallery filter buttons
const filterBar = document.querySelector(".filter-bar");

if (filterBar) {
  filterBar.hidden = false;
  const buttons = document.querySelectorAll(".filter-btn");
  const photos = document.querySelectorAll(".gallery li");

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", "false");
      });
      button.setAttribute("aria-pressed", "true");

      photos.forEach(function (photo) {
        const show = button.dataset.filter === "all" || photo.dataset.rover === button.dataset.filter;
        photo.hidden = !show;
      });
    });
  });
}


// FAQ - turn each question into a button that opens the answer
const questions = document.querySelectorAll(".faq-q");

questions.forEach(function (question, i) {
  const answer = question.nextElementSibling;
  answer.id = "answer-" + i;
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


// Mars weight calculator (Mars gravity is 0.38 of Earth's)
const weightForm = document.querySelector("#weight-form");

if (weightForm) {
  weightForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const weight = Number(document.querySelector("#earth-weight").value);
    const unit = document.querySelector("#weight-unit").value;
    const result = document.querySelector("#weight-result");

    if (weight < 1 || weight > 1500) {
      result.textContent = "Please enter a number between 1 and 1,500.";
    } else {
      result.textContent = "On Mars you would weigh about " + (weight * 0.38).toFixed(1) + " " + unit + ".";
    }
  });
}


// count Perseverance's days (sols) on Mars since it landed
const solCounter = document.querySelector("#sol-counter");

if (solCounter) {
  const landed = new Date("2021-02-18T20:55:00Z");
  const solLength = 88775000; // one sol = 24 h 39 min 35 sec in milliseconds
  solCounter.textContent = Math.floor((Date.now() - landed) / solLength).toLocaleString();
}
