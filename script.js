// --- THEME TOGGLE LOGIC ---
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    if(body.classList.contains('dark-mode')) {
        themeToggle.innerText = '☀️';
    } else {
        themeToggle.innerText = '🌙';
    }
});

// --- GLOBAL TRACKING (MOUSE + TOUCH) ---
const handleGlobalMove = e => {
    // Checks if it's a touch screen finger, otherwise uses the mouse
    const x = e.touches ? e.touches[0].clientX : e.clientX;
    const y = e.touches ? e.touches[0].clientY : e.clientY;
    
    document.body.style.setProperty('--mouse-x', `${x}px`);
    document.body.style.setProperty('--mouse-y', `${y}px`);
};

document.addEventListener('mousemove', handleGlobalMove);
document.addEventListener('touchmove', handleGlobalMove); // Adds Mobile Swipe tracking

// --- LOCAL CARD TRACKING (MOUSE + TOUCH) ---
const cards = document.querySelectorAll('.card');

cards.forEach(card => {
    const handleCardMove = e => {
        const rect = card.getBoundingClientRect();
        const x = e.touches ? e.touches[0].clientX : e.clientX;
        const y = e.touches ? e.touches[0].clientY : e.clientY;
        
        card.style.setProperty('--mouse-x', `${x - rect.left}px`);
        card.style.setProperty('--mouse-y', `${y - rect.top}px`);
    };

    card.addEventListener('mousemove', handleCardMove);
    card.addEventListener('touchmove', handleCardMove); // Adds Mobile Swipe tracking
});