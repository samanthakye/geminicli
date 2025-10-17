const ingredients = document.querySelectorAll('.ingredient');
const saladBowl = document.getElementById('salad-bowl');
const finishButton = document.getElementById('finish-button');
const result = document.getElementById('result');

let salad = [];

const ingredientEmojis = {
    tomato: '🍅',
    chicken: '🍗',
    lettuce: '🥬',
    beans: '🫘',
    tuna: '🐟',
    carrots: '🥕',
    cucumbers: '🥒',
    apple: '🍎',
    cheese: '🧀',
    croutons: '🍞',
    olives: '🫒',
};

ingredients.forEach(ingredient => {
    ingredient.addEventListener('dragstart', dragStart);
});

saladBowl.addEventListener('dragover', dragOver);
saladBowl.addEventListener('drop', drop);

finishButton.addEventListener('click', () => {
    if (salad.length > 0) {
        result.innerHTML = 'Your salad is ready! 🥗';
        saladBowl.innerHTML = ''; // Clear the bowl
        salad = []; // Reset the salad array
    } else {
        result.innerHTML = 'Your salad is empty!';
    }
});

function dragStart(e) {
    e.dataTransfer.setData('text/plain', e.target.dataset.ingredient);
}

function dragOver(e) {
    e.preventDefault();
}

function drop(e) {
    e.preventDefault();
    const ingredient = e.dataTransfer.getData('text/plain');
    salad.push(ingredient);
    const emojiEl = document.createElement('div');
    emojiEl.textContent = ingredientEmojis[ingredient];
    emojiEl.classList.add('salad-ingredient');

    // Get bowl dimensions
    const bowlRect = saladBowl.getBoundingClientRect();
    const bowlRadius = bowlRect.width / 2;

    // Generate random position within the circle
    const angle = Math.random() * 2 * Math.PI;
    const radius = Math.random() * (bowlRadius - 30); // -30 to keep it from the edge

    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;

    // Apply position
    emojiEl.style.left = `${bowlRadius + x - 15}px`; // center and offset by half emoji size
    emojiEl.style.top = `${bowlRadius + y - 15}px`;

    saladBowl.appendChild(emojiEl);
}
