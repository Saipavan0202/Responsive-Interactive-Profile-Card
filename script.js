// Step 1: Select elements from HTML
const nameInput = document.getElementById("nameInput");
const titleInput = document.getElementById("titleInput");
const updateBtn = document.getElementById("updateBtn");

const profileName = document.getElementById("profileName");
const profileTitle = document.getElementById("profileTitle");

const hobbyBtn = document.getElementById("hobbyBtn");
const hobbyDisplay = document.getElementById("hobbyDisplay");

const viewBtn = document.getElementById("viewBtn");
const viewCount = document.getElementById("viewCount");

// Step 2: Function to update profile card with user input
function updateProfile() {
  const newName = nameInput.value.trim();
  const newTitle = titleInput.value.trim();

  if (newName !== "") {
    profileName.textContent = newName;
  }

  if (newTitle !== "") {
    profileTitle.textContent = newTitle;
  }
}

// Step 3: Predefined hobbies array
const hobbies = [
  "Reading",
  "Traveling",
  "Photography",
  "Gaming",
  "Cooking",
  "Swimming",
  "Coding"
];

// Step 4: Random hobby function
const showRandomHobby = () => {
  const randomIndex = Math.floor(Math.random() * hobbies.length);
  hobbyDisplay.innerHTML = `<strong>Hobby:</strong> ${hobbies[randomIndex]}`;
};

// Step 5: Closure for profile views counter
function createViewCounter() {
  let count = 0;

  return () => {
    count++;
    viewCount.innerHTML = `<strong>Profile Views:</strong> ${count}`;
  };
}

const incrementViews = createViewCounter();

// Step 6: Event listeners using arrow functions
updateBtn.addEventListener("click", () => {
  updateProfile();
});

hobbyBtn.addEventListener("click", () => {
  showRandomHobby();
});

viewBtn.addEventListener("click", () => {
  incrementViews();
});// JavaScript source code
