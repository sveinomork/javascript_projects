// Project 2: Color Palette Generator
// Your code goes here!



// Hint: You'll need to generate random hex colors
// Think about how to convert RGB values to hex format
function getRandomHexColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase()}`;
}
function copy_color_code_clipboard(color) {
    navigator.clipboard.writeText(color).then(() => {
        alert(`Color code ${color} copied to clipboard!`);
    });
}
function loadFavorites() {
    const saved = localStorage.getItem('favoriteColors');
    return saved ? JSON.parse(saved) : [];
}   
function saveFavorites(colors) {
    localStorage.setItem('favoriteColors', JSON.stringify(colors));
}

function add_to_favorites(color) {
    const favorites =loadFavorites();
    if (!favorites.includes(color)) {
        favorites.push(color);
        saveFavorites(favorites);
        displayFavorites(); // Add this line to update the display
    }
}
function displayFavorites() {
    const favorites = loadFavorites();
    favoritesContainer.innerHTML = '';
    favorites.forEach(color => {
        const colorDiv = createColorBox(color, true); // Pass true for isFavorite
        favoritesContainer.appendChild(colorDiv);
    });
}
function clear_favorites() {
    localStorage.removeItem('favoriteColors');
    displayFavorites();
}

function createColorBox(color,isFavorite = false) {
    const colorDiv = document.createElement('div');
    colorDiv.style.backgroundColor = color;
    colorDiv.classList.add('color-box');

     // Create copy button
    const copyBtn = document.createElement('span');
    copyBtn.textContent = '⎘';
    copyBtn.classList.add('copy-btn');
    copyBtn.style.cursor = 'pointer';

    // Add click event to copy
    copyBtn.addEventListener('click', function(e) {
        e.stopPropagation();
            
        // Copy to clipboard
        navigator.clipboard.writeText(color).then(() => {
            // Show feedback
            copyBtn.textContent = '✅';
            copy_color_code_clipboard(color);
            setTimeout(() => {
                copyBtn.textContent = '⎘';
            }, 1000);
        });
    });

    if (!isFavorite){
        const starBtn = document.createElement('span');
        starBtn.textContent = '⭐';
        starBtn.classList.add('star-btn');
        starBtn.style.cursor = 'pointer';
        starBtn.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent triggering parent clicks
            add_to_favorites(color);
        });
        colorDiv.appendChild(starBtn);
    }
    const colorText = document.createElement('span');
    colorText.textContent = color;
    colorDiv.appendChild(colorText);
    colorDiv.appendChild(copyBtn);
    return colorDiv;
}


const btnGenerate = document.querySelector('#generateBtn');
const paletteContainer = document.querySelector('#paletteContainer');
const favoritesContainer = document.querySelector('#favoritesContainer');
const btnClearFavorites = document.querySelector('#clearFavoritesBtn');
// Load favorites on page load
displayFavorites();

btnGenerate.addEventListener('click', function() {
    // Clear existing colors
    paletteContainer.innerHTML = '';    
    // Generate 5 random colors
    for (let i = 0; i < 5; i++) {
        const color = getRandomHexColor();
        const colorDiv = createColorBox(color);
        paletteContainer.appendChild(colorDiv); 

    }
});
btnClearFavorites.addEventListener('click', function() {
    clear_favorites();
});