// Mini-project TODO: create your OWN three-object fictional workshop collection.
// TODO: define a reusable function returning a NEW array of normalized title matches.
const workshops = [
  {
    id: "ws-1",
    title: "Yin Yoga",
    level: "All Levels",
    focus: "Stillness and Deep Tissue Mobility",
  },
  {
    id: "ws-2",
    title: "Arm Balance Introduction",
    level: "Intermediate",
    focus: "Strength",
  },
  {
    id: "ws-3",
    title: "Vinyasa Flow Yoga",
    level: "Beginner",
    focus: "Energy and Flexibility",
  },
];

const list = document.querySelector("#workshop-list");
const statusEl = document.querySelector("#status-message");
const form = document.querySelector("#workshop-form");
const searchInput = document.querySelector("#workshop-search");

function findWorkshops(items, query) {
  const normalizedQuery = query.trim().toLowerCase();
  const matches = [];

  for (const item of items) {
    if (normalizedQuery === "" || item.title.toLowerCase().includes(normalizedQuery)) {
      matches.push(item);
    }
  }

  return matches;
}

function renderWorkshops(items) {
  list.replaceChildren();

  if (items.length === 0) {
    statusEl.textContent = "No matching workshops found. Submit a blank search to restore all workshops.";
    return;
  }

  const label = items.length === 1 ? "workshop" : "workshops";
  statusEl.textContent = `Showing ${items.length} ${label}.`;

  for (const workshop of items) {
    const li = document.createElement("li");
    li.textContent = `${workshop.title} — Level: ${workshop.level} | Focus: ${workshop.focus}`;
    list.append(li);
  }
}

renderWorkshops(workshops);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const results = findWorkshops(workshops, searchInput.value);
  renderWorkshops(results);
  searchInput.focus();
});

// TODO: use for...of and push; preserve the original data; blank means all.
// TODO: define a separate renderer that clears rows and uses safe DOM creation/textContent.
// TODO: render all initially and connect the form submit event without reloading.
// TODO: update accurate polite status/no-match feedback; keep keyboard focus usable.
// This is an incomplete scaffold, not an instructor answer.
