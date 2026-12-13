

// Day 27 TODO: create three fictional activity titles in an array.
const activityTitles = ["Reading circle", "Music Studio", "Garden Club"];

// Select the list and status elements.
const activityList = document.querySelector("#activity-list");
const resultStatus = document.querySelector("#result-status");
const addActivityCta = document.getElementById("add-activity");

// Define renderTitles(items), clearing before a for...of loop.
function renderTitles(items) {
  activityList.replaceChildren();

  for (const title of items) {
    const listItem = document.createElement("li");
    listItem.textContent = title;
    activityList.append(listItem);
  }

  resultStatus.textContent = items.length + " activities shown.";
}

// Initial render + fourth title test + repeat render check
renderTitles(activityTitles);
activityTitles.push("Drawing Studio");
renderTitles(activityTitles);
renderTitles(activityTitles);

function handleAddActivity() {
  const newActivity = prompt("Give us your activity");
  if (!newActivity) return;

  const cleanTitle = newActivity.trim();
  if (!cleanTitle) return;

  activityTitles.push(cleanTitle);
  renderTitles(activityTitles);
}

addActivityCta.addEventListener("click", handleAddActivity);