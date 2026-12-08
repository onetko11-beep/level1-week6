// Day 27 TODO: create three fictional activity titles in an array.
// TODO: read/observe length and the first item; push a fourth title once.
// TODO: select the list and status elements.
// TODO: define renderTitles(items), clearing before a for...of loop.
// TODO: create each list item, set textContent, append it, and update the count.
// TODO: render and check a repeated render. No completed answer is supplied.
const titleList = document.getElementById('title-list');
const titleCount = document.getElementById('title-count');

const titles = [
  'Midnight Bog Walk',
  'Rain-Barrel Canoe Sprint',
  'Lantern Kite Launch'
];

console.log('Initial length:', titles.length);
console.log('First title (index 0):', titles[0]);

titles.push('Copper Kettle Porch Jam');

console.log('Updated length after push:', titles.length);

function renderTitles(items) {
  titleList.replaceChildren();

  for (const title of items) {
    const itemElement = document.createElement('li');
    itemElement.textContent = title;
    titleList.append(itemElement);
  }

  titleCount.textContent = `Showing ${items.length} fictional activity titles.`;
}

renderTitles(titles);
// Repeat call test: calling renderTitles(titles) again should keep 4 <li> items, not grow to 8.
renderTitles(titles);