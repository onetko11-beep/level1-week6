// Day 26 TODO: select the form, input, and feedback element.
const skateboardForm = document.getElementById('skateboard-form');  
const nicknameInput = document.getElementById('skater-nickname');
const resultElement = document.getElementById('result');
const activityName = 'skateboarding in the rain';

skateboardForm.addEventListener('submit', function(event) {
  event.preventDefault();
  
  const trimmedNickname = nicknameInput.value.trim();

  if (trimmedNickname === '') {
    resultElement.textContent = 'Please enter a valid nickname.';
    nicknameInput.focus();
    return;
  }

  resultElement.textContent = `Hello, ${trimmedNickname}! Enjoy ${activityName}!`;
  nicknameInput.focus();
});
  // Prevent the default form submission behavior
// TODO: register a submit listener on the form, not only a click listener.
// TODO: prevent default submission; read and trim the current input value.
// TODO: give useful blank/whitespace feedback or a fictional greeting.
// TODO: use textContent for the visible result. No completed answer is supplied.
