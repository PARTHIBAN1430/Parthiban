// Typing Effect

const typingElement = document.querySelector(".typing");

const textArray = ["Web Developer", "Designer", "Coder"];

let textIndex = 0;

let charIndex = 0;

function type() {

  if (charIndex < textArray[textIndex].length) {

    typingElement.textContent += textArray[textIndex].charAt(charIndex);

    charIndex++;

    setTimeout(type, 150);

  } else {

    setTimeout(erase, 1000);

  }

}

function erase() {

  if (charIndex > 0) {

    typingElement.textContent = textArray[textIndex].substring(0, charIndex - 1);

    charIndex--;

    setTimeout(erase, 100);

  } else {

    textIndex = (textIndex + 1) % textArray.length;

    setTimeout(type, 200);

  }

}

document.addEventListener("DOMContentLoaded", () => {

  if (textArray.length) type();

});

// Dark Mode Toggle

const toggleBtn = document.getElementById("darkModeToggle");

toggleBtn.addEventListener("click", () => {

  document.body.classList.toggle("dark-mode");

  toggleBtn.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";

});