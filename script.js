// Initialize Icons
lucide.createIcons();

// --- 1. Canvas Rain Effect ---
const canvas = document.getElementById('rain-canvas');
const ctx = canvas.getContext('2d');
let width, height, drops;

function initRain() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    drops = [];
    const dropCount = window.innerWidth < 768 ? 150 : 400; // Less drops on mobile

    for(let i = 0; i < dropCount; i++) {
        drops.push({
            x: Math.random() * width,
            y: Math.random() * height,
            length: Math.random() * 20 + 10,
            speed: Math.random() * 15 + 10,
            opacity: Math.random() * 0.5 + 0.1,
            thickness: Math.random() * 1.5 + 0.5
        });
    }
}

function drawRain() {
    ctx.clearRect(0, 0, width, height);

    // Subtle angle for wind
    const angle = 0.05;

    for(let i = 0; i < drops.length; i++) {
        const drop = drops[i];
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x + drop.length * angle, drop.y + drop.length);

        // Color leaning towards cyan/white
        ctx.strokeStyle = `rgba(180, 240, 255, ${drop.opacity})`;
        ctx.lineWidth = drop.thickness;
        ctx.stroke();

        // Move drop
        drop.y += drop.speed;
        drop.x += drop.speed * angle;

        // Reset drop if it goes off screen
        if(drop.y > height) {
            drop.y = -drop.length;
            drop.x = Math.random() * width;
        }
    }
    requestAnimationFrame(drawRain);
}

window.addEventListener('resize', initRain);
initRain();
drawRain();


// --- 2. Typewriter Effect with Intersection Observer ---
const quoteText = "I've seen things you people wouldn't believe. Attack ships on fire off the shoulder of Orion. I watched C-beams glitter in the dark near the Tannhäuser Gate. All those moments will be lost in time, like tears in rain. Time to die.";
const typeTarget = document.getElementById('typewriter-text');
const authorTarget = document.getElementById('quote-author');
const archivesSection = document.getElementById('archives');
let typeStarted = false;

function typeWriter(text, i) {
    if (i < text.length) {
        // Remove cursor
        let currentHTML = typeTarget.innerHTML.replace('<span class="cursor"></span>', '');

        // Add next char and cursor
        typeTarget.innerHTML = currentHTML + text.charAt(i) + '<span class="cursor"></span>';

        // Randomize typing speed slightly for realism
        let speed = Math.random() * 40 + 30;

        // Pause at punctuation
        if(text.charAt(i) === '.' || text.charAt(i) === ',') speed += 300;

        setTimeout(() => typeWriter(text, i + 1), speed);
    } else {
        // Done typing, keep cursor blinking briefly then fade in author
        setTimeout(() => {
            authorTarget.classList.remove('opacity-0');
            typeTarget.innerHTML = typeTarget.innerHTML.replace('<span class="cursor"></span>', '');
        }, 1000);
    }
}

const observerOptions = {
    threshold: 0.5 // Trigger when 50% of the section is visible
};

const typeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !typeStarted) {
            typeStarted = true;
            typeTarget.innerHTML = '<span class="cursor"></span>'; // Initial cursor
            setTimeout(() => typeWriter(quoteText, 0), 500); // Slight delay before starting
        }
    });
}, observerOptions);

typeObserver.observe(archivesSection);


// --- 3. Fade In Sections on Scroll ---
const fadeElements = document.querySelectorAll('.fade-in-section');

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            // Optional: stop observing once faded in
            fadeObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });

fadeElements.forEach(el => fadeObserver.observe(el));


// --- 4. Navbar Background on Scroll ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('bg-void/90', 'shadow-[0_4px_30px_rgba(0,0,0,0.5)]');
        navbar.classList.remove('bg-void/80');
    } else {
        navbar.classList.add('bg-void/80');
        navbar.classList.remove('bg-void/90', 'shadow-[0_4px_30px_rgba(0,0,0,0.5)]');
    }
});
