const startDate = new Date(2025, 7, 7); // August 7, 2024 - CHANGE THIS TO YOUR DATE!

// Counter function - shows only days
function updateCounter() {
    const now = new Date();
    const diff = now - startDate;
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    document.getElementById('days').textContent = days;
}

// Update counter on page load
updateCounter();

// Update counter daily (every 24 hours)
setInterval(updateCounter, 86400000);

// Valentine's Day Proposal Buttons
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const celebration = document.getElementById('celebration');
const questionBox = document.querySelector('.question-box');

// When she clicks "Yes"
yesBtn.addEventListener('click', function() {
    questionBox.style.display = 'none';
    celebration.classList.remove('hidden');
    
    // Create floating hearts effect
    createFloatingHearts();
});

// Make the "No" button run away when she tries to click it!
noBtn.addEventListener('mouseover', function() {
    const maxX = window.innerWidth - 150;
    const maxY = window.innerHeight - 100;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    noBtn.style.transition = 'all 0.3s ease';
});

// Create floating hearts animation
function createFloatingHearts() {
    const heartsContainer = document.querySelector('.hearts-explosion');
    const heartEmojis = ['💖', '💕', '💗', '💓', '💝', '❤️'];
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('span');
            heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            heart.style.position = 'absolute';
            heart.style.fontSize = '2rem';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animation = 'heartFloat 2s ease-in-out forwards';
            heart.style.opacity = '1';
            
            heartsContainer.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 2000);
        }, i * 100);
    }
}

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});