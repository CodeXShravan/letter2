// --- CONFIGURATION ---
const messageContent = "I promise to be your safe place on tough days and your loudest cheer on happy ones. I promise to listen, even when words are hard to say, and to hold your hand through every up and down. No matter where life takes us, my promise is simple—you, always, with all my heart 💕✨";
const loveContent = "I Love You cutie!";

// --- VARIABLES ---
const envelope = document.querySelector('.envelope');
const heartsContainer = document.querySelector('.hearts-container');
const typingElement = document.getElementById('typing-text');
const loveElement = document.getElementById('love-text');
const music = document.getElementById('bg-music'); // The audio tag for your MP3

let isOpen = false;
let heartInterval;
let typingInterval;
let loveInterval;

// --- INTERACTION ---
envelope.addEventListener('click', () => {
    toggleEnvelope();
});

function toggleEnvelope() {
    isOpen = !isOpen;
    
    if (isOpen) {
        // OPEN
        envelope.classList.add('open');
        
        // Play Music (Reliable method for local MP3)
        music.play().catch(error => {
            console.log("Audio autoplay was prevented. User interaction required.");
        });

        // Start Hearts
        startHeartRain();

        // Start Typing (Wait 1s for card to open)
        setTimeout(typeWriter, 1000);
        
    } else {
        // CLOSE
        envelope.classList.remove('open');
        
        // Pause Music
        music.pause();
        music.currentTime = 0; // Reset song to start

        // Stop Hearts
        stopHeartRain();
        
        // Reset Text
        resetTyping();
    }
}

// --- TYPING LOGIC ---

function typeWriter() {
    resetTyping();
    let charIndex = 0;
    const textArray = Array.from(messageContent); 
    
    typingInterval = setInterval(() => {
        if (charIndex < textArray.length) {
            typingElement.innerHTML += textArray[charIndex];
            charIndex++;
        } else {
            clearInterval(typingInterval);
            typeLove(); 
        }
    }, 40); 
}

function typeLove() {
    let charIndex = 0;
    const textArray = Array.from(loveContent);
    
    loveInterval = setInterval(() => {
        if (charIndex < textArray.length) {
            loveElement.innerHTML += textArray[charIndex];
            charIndex++;
        } else {
            clearInterval(loveInterval);
        }
    }, 100); 
}

function resetTyping() {
    clearInterval(typingInterval);
    clearInterval(loveInterval);
    typingElement.innerHTML = "";
    loveElement.innerHTML = "";
}

// --- HEART ANIMATION ---
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.innerHTML = '❤️'; 
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 2 + 3 + 's'; 
    heart.style.fontSize = Math.random() * 20 + 20 + 'px';
    heartsContainer.appendChild(heart);
    setTimeout(() => { heart.remove(); }, 5000);
}

function startHeartRain() {
    heartInterval = setInterval(createHeart, 300);
}

function stopHeartRain() {
    clearInterval(heartInterval);
}