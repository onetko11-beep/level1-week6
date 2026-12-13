const day29Activities = [
  { title: "Cedar Creek Sketching", topic: "Art", minutes: 45 },
  { title: "Cedar Creek Trail Walk", topic: "Nature", minutes: 60 },
  { title: "Midnight Chess Endgame", topic: "Strategy", minutes: 30 }
];

function findActivities(items, query) {
  const normalizedQuery = String(query ?? "").trim().toLowerCase();
  const matches = [];

  for (const item of items) {
    const titleText = String(item.title ?? "").toLowerCase();
    if (titleText.includes(normalizedQuery)) {
      matches.push(item);
    }
  }

  return matches;
}

function renderActivities(items) {
  const resultsList = document.getElementById("activity-results");
  const statusEl = document.getElementById("status-message");

  if (!resultsList || !statusEl) {
    return;
  }

  resultsList.replaceChildren();

  if (items.length === 0) {
    statusEl.textContent = "No matching activities found. Try another keyword or submit an empty search to show all 3.";
    return;
  }

  for (const item of items) {
    const listItem = document.createElement("li");
    listItem.textContent = `${item.title} — ${item.topic} (${item.minutes} min)`;
    resultsList.appendChild(listItem);
  }

  statusEl.textContent = items.length === 1
    ? "Showing 1 matching activity."
    : `Showing ${items.length} matching activities.`;
}

document.addEventListener("DOMContentLoaded", () => {
  const searchForm = document.getElementById("activity-search-form");
  const queryInput = document.getElementById("activity-query");

  renderActivities(day29Activities);

  if (!searchForm || !queryInput) {
    return;
  }

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const matches = findActivities(day29Activities, queryInput.value);
    renderActivities(matches);
    queryInput.focus();
  });
});