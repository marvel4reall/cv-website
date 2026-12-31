// Counter
const display = document.querySelector("#countDisplay");
const addButton = document.querySelector("#addBtn");
const subtractButton = document.querySelector("#subtractBtn");
const resetButton = document.querySelector("#resetBtn");

let count = 0;

function addOne() {
  count = count + 1;
  display.textContent = count;
}

function subtractOne() {
  count = count - 1;
  display.textContent = count;
}

function resetCount() {
  count = 0;
  display.textContent = count;
}

addButton.addEventListener("click", addOne);
subtractButton.addEventListener("click", subtractOne);
resetButton.addEventListener("click", resetCount);

// Live preview
const namePreview = document.querySelector("#namePreview");
const preview = document.querySelector("#preview");

namePreview.addEventListener("input", function () {
  const name = namePreview.value.trim();

  if (name === "") {
    preview.textContent = "Hello, stranger!";
  } else {
    preview.textContent = `Hello, ${name}!`;
  }
});

// Form handling
const form = document.querySelector("#signupForm");
const nameInput = document.querySelector("#nameInput");
const emailInput = document.querySelector("#emailInput");
const message = document.querySelector("#message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();

  if (name === "" || !email.includes("@")) {
    message.textContent = "Please enter your name and a valid email.";
    message.className = "error";
  } else {
    message.textContent = `Thanks, ${name}! You are signed up.`;
    message.className = "success";
    form.reset();
  }
});