// script.js

// Track number of "No" button clicks
var noClickCount = 0;

// Function to create falling hearts animation
function createFallingHearts() {
    const container = document.getElementById('falling-hearts');
    const hearts = ['❤️', '💕', '💖', '💗', '💝'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * window.innerWidth + 'px';
        heart.style.animationDuration = (2 + Math.random() * 2) + 's';
        container.appendChild(heart);
        
        setTimeout(() => heart.remove(), 4000);
    }, 300);
}

// Function to handle button click events
function selectOption(option) {
    // Check which option was clicked
    if (option === 'yes') {
        // Instantly accept on first click
        // Flash rainbow colors
        flashRainbowColors(function() {
            document.getElementById('question').style.display = 'none'; // Hide the question
            document.getElementById('options').style.display = 'none';
            document.getElementById('title').style.display = 'block';
            document.getElementById('message').style.display = 'block';
            confetti(); // Show confetti
            displayCatHeart(); // Display the cat-heart.gif
        });
    } else if (option === 'no') {
        noClickCount++;
        
        var noButton = document.getElementById('no-button');
        
        // If already clicked 7 times, hide the button
        if (noClickCount >= 7) {
            noButton.style.display = 'none'; // Hide the button after 7 clicks
            return;
        }
        
        // Shrink the No button on each click by 30%
        var currentScale = parseFloat(noButton.style.transform.replace('scale(', '').replace(')', '')) || 1;
        var newScale = currentScale * 0.3; // Shrink by 30% each click
        noButton.style.transform = 'scale(' + newScale + ')';
        
        // Change text on the "No" button to "You sure?"
        if (noButton.innerText === 'No') {
            noButton.innerText = 'You sure baby?';
        }
        
        // Increase font size of "Yes" button
        var yesButton = document.getElementById('yes-button');
        var currentFontSize = window.getComputedStyle(yesButton).getPropertyValue('font-size');
        var newSize = parseFloat(currentFontSize) * 5.5; // Increase by 40% per No click
        yesButton.style.fontSize = newSize + 'px';
        
        // Make the No button move away from the cursor on hover (evasive)
        if (!noButton.dataset.evasive) {
            noButton.dataset.evasive = 'true';
            var evasiveHandler = function(e) {
                noButton.style.position = 'fixed';
                var rect = noButton.getBoundingClientRect();
                var btnCenterX = rect.left + rect.width / 2;
                var btnCenterY = rect.top + rect.height / 2;
                var dx = e.clientX - btnCenterX;
                var dy = e.clientY - btnCenterY;
                var dist = Math.sqrt(dx * dx + dy * dy);
                var threshold = 100;
                if (dist < threshold) {
                    // Move away from cursor in opposite direction
                    var moveDistance = 150;
                    var angle = Math.atan2(dy, dx);
                    var moveX = rect.left - Math.cos(angle) * moveDistance;
                    var moveY = rect.top - Math.sin(angle) * moveDistance;
                    var maxX = window.innerWidth - noButton.offsetWidth - 50;
                    var maxY = window.innerHeight - noButton.offsetHeight - 50;
                    if (moveX < 50) moveX = 50;
                    if (moveY < 50) moveY = 50;
                    if (moveX > maxX) moveX = maxX;
                    if (moveY > maxY) moveY = maxY;
                    noButton.style.left = moveX + 'px';
                    noButton.style.top = moveY + 'px';
                }
            };

            document.addEventListener('mousemove', evasiveHandler);
        }
        // Make the No button jump away when the user tries to click it
        if (!noButton.dataset.moveOnClick) {
            noButton.dataset.moveOnClick = 'true';
            noButton.addEventListener('mousedown', function(e) {
                e.preventDefault();
                e.stopPropagation();
                noButton.style.position = 'fixed';
                var btnW = noButton.offsetWidth;
                var btnH = noButton.offsetHeight;
                var maxX = window.innerWidth - btnW - 20;
                var maxY = window.innerHeight - btnH - 20;
                var x = Math.random() * (Math.max(20, maxX) - 20) + 20;
                var y = Math.random() * (Math.max(20, maxY) - 20) + 20;
                noButton.style.left = x + 'px';
                noButton.style.top = y + 'px';
                // Temporarily disable pointer events so the click doesn't register
                noButton.style.pointerEvents = 'none';
                setTimeout(function() { noButton.style.pointerEvents = ''; }, 300);
            });
        }
    } else {
        alert('Invalid option!');
    }
}

// Function to flash rainbow colors and then execute a callback function
function flashRainbowColors(callback) {
    var colors = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3'];
    var i = 0;
    var interval = setInterval(function() {
        document.body.style.backgroundColor = colors[i];
        i = (i + 1) % colors.length;
    }, 200); // Change color every 200 milliseconds
    setTimeout(function() {
        clearInterval(interval);
        document.body.style.backgroundColor = '';
        document.body.style.background = 'linear-gradient(135deg, #9c27b0 0%, #6a1b9a 100%)';
        if (callback) {
            callback();
        }
    }, 2000); // Flash colors for 2 seconds
}

// Function to display the cat.gif initially
function displayCat() {
    // Get the container where the image will be displayed
    var imageContainer = document.getElementById('image-container');
    // Create a new Image element for the cat
    var catImage = new Image();
    // Set the source (file path) for the cat image
    catImage.src = 'mua.gif'; // Assuming the cat image is named "cat.gif"
    // Set alternative text for the image (for accessibility)
    catImage.alt = 'Cat';
    // When the cat image is fully loaded, add it to the image container
    catImage.onload = function() {
        imageContainer.appendChild(catImage);
    };
    // If image fails to load, show a placeholder
    catImage.onerror = function() {
        imageContainer.innerHTML = '🐱';
    };
}

// Function to display the cat-heart.gif
function displayCatHeart() {
    // Clear existing content in the image container
    document.getElementById('image-container').innerHTML = '';
    // Get the container where the image will be displayed
    var imageContainer = document.getElementById('image-container');
    // Create a new Image element for the cat-heart
    var catHeartImage = new Image();
    // Set the source (file path) for the cat-heart image
    catHeartImage.src = 'luv.gif'; // Assuming the cat-heart image is named "cat-heart.gif"
    // Set alternative text for the image (for accessibility)
    catHeartImage.alt = 'Cat Heart';
    // When the cat-heart image is fully loaded, add it to the image container
    catHeartImage.onload = function() {
        imageContainer.appendChild(catHeartImage);
    };
    // If image fails to load, show a placeholder
    catHeartImage.onerror = function() {
        imageContainer.innerHTML = '🐱❤️';
    };
}

// Confetti animation function
function confetti() {
    const confettiPieces = [];
    const colors = ['#240433', '#d44ff5', '#8604a0', '#741699', '#490d41', '#ffc400'];
    
    for (let i = 0; i < 50; i++) {
        const piece = document.createElement('div');
        piece.style.position = 'fixed';
        piece.style.width = '10px';
        piece.style.height = '10px';
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.left = Math.random() * window.innerWidth + 'px';
        piece.style.top = '-10px';
        piece.style.borderRadius = '50%';
        piece.style.pointerEvents = 'none';
        piece.style.zIndex = '1000';
        document.body.appendChild(piece);
        
        const duration = 2 + Math.random() * 1;
        const xVel = (Math.random() - 0.5) * 300;
        const yVel = Math.random() * 300 + 100;
        
        let startTime = Date.now();
        function animate() {
            const elapsed = (Date.now() - startTime) / 1000;
            if (elapsed > duration) {
                piece.remove();
                return;
            }
            
            piece.style.left = (parseFloat(piece.style.left) + xVel * 0.016) + 'px';
            piece.style.top = (parseFloat(piece.style.top) + yVel * elapsed * 0.016) + 'px';
            piece.style.opacity = 1 - (elapsed / duration);
            
            requestAnimationFrame(animate);
        }
        animate();
    }
}

// Display the cat.gif initially
displayCat();

// Start falling hearts animation
createFallingHearts();