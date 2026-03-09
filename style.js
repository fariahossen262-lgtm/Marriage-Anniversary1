// Users and Attempts
let currentUser = 'Husband';
let users = JSON.parse(localStorage.getItem('users') || '[]');
if(!users.includes(currentUser)) { users.push(currentUser); localStorage.setItem('users', JSON.stringify(users)); }

let totalAttempts = parseInt(localStorage.getItem('totalAttempts') || '0');

function checkAnswer(el, correct, nextPage) {
    let attemptsEl = document.getElementById('attempts');
    let attempts = parseInt(attemptsEl.innerText.replace('Attempts: ', '')) || 0;
    attempts++;
    totalAttempts++;
    attemptsEl.innerText = 'Attempts: ' + attempts;
    localStorage.setItem('totalAttempts', totalAttempts);

    if(correct) {
        el.classList.add('correct');
        // auto-next
        setTimeout(() => { location.href = nextPage; }, 1200);
    } else {
        el.classList.add('wrong');
        alert('Wrong answer! Try again.');
    }
}
