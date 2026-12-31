// 37. Select elements
const heading = document.querySelector("h1");
const message = document.querySelector("#message");
const button = document.querySelector("#moodBtn");
const list = document.querySelector("#list");
const image = document.querySelector("#photo");
const link = document.querySelector("#myLink");

// 38. Change text
heading.textContent = "Hello from JavaScript";
message.textContent = "JavaScript changed this paragraph.";

// 39. Change style directly, then use a CSS class
heading.style.color = "teal";
heading.classList.add("highlight");

// 40. Toggle a class on, then remove another class
message.classList.toggle("big-text");
heading.classList.remove("highlight");
heading.classList.add("highlight");

// 41. Change attributes
image.src = "https://images.pexels.com/photos/29445973/pexels-photo-29445973.jpeg";
link.setAttribute("href", "https://github.com/marvel4reall");
link.textContent = "Visit GitHub";

// 42. Create new list items
const skills = ["Selecting elements", "Changing text", "Creating elements"];

for (const skill of skills) {
  const item = document.createElement("li");
  item.textContent = skill;
  list.append(item);
}

// 43. Mood changer
const moods = [
  { text: "I feel happy", color: "#fff3b0" },
  { text: "I feel calm", color: "#caf0f8" },
  { text: "I feel focused", color: "#d8f3dc" },
  { text: "I feel energetic", color: "#ffd2a5" }
];

let moodIndex = 0;

button.addEventListener("click", function () {
  const mood = moods[moodIndex];

  heading.textContent = mood.text;
  document.body.style.backgroundColor = mood.color;

  moodIndex = moodIndex + 1;

  if (moodIndex === moods.length) {
    moodIndex = 0;
  }
});