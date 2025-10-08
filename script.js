// Fireworks Canvas Setup
const canvas = document.getElementById('fireworksCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Firework Class
class Firework {
    constructor(x, y, targetX, targetY, color) {
        this.x = x;
        this.y = y;
        this.targetX = targetX;
        this.targetY = targetY;
        this.color = color;
        this.speed = 2;
        this.acceleration = 1.05;
        this.launched = false;
        this.particles = [];
        this.trail = [];
    }

    update() {
        if (!this.launched) {
            this.trail.push({ x: this.x, y: this.y });
            if (this.trail.length > 10) {
                this.trail.shift();
            }

            const dx = this.targetX - this.x;
            const dy = this.targetY - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 5) {
                this.launched = true;
                this.createParticles();
            } else {
                this.x += (dx / distance) * this.speed;
                this.y += (dy / distance) * this.speed;
                this.speed *= this.acceleration;
            }
        } else {
            this.particles.forEach((particle, index) => {
                particle.update();
                if (particle.alpha <= 0) {
                    this.particles.splice(index, 1);
                }
            });
        }
    }

    createParticles() {
        const particleCount = 50;
        for (let i = 0; i < particleCount; i++) {
            const angle = (Math.PI * 2 * i) / particleCount;
            const speed = Math.random() * 3 + 2;
            this.particles.push(new Particle(this.x, this.y, angle, speed, this.color));
        }
    }

    draw() {
        if (!this.launched) {
            // Draw trail
            ctx.beginPath();
            this.trail.forEach((point, index) => {
                const alpha = index / this.trail.length;
                ctx.fillStyle = `rgba(255, 215, 0, ${alpha})`;
                ctx.fillRect(point.x, point.y, 2, 2);
            });

            // Draw rocket
            ctx.beginPath();
            ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
        } else {
            this.particles.forEach(particle => particle.draw());
        }
    }

    isComplete() {
        return this.launched && this.particles.length === 0;
    }
}

// Particle Class
class Particle {
    constructor(x, y, angle, speed, color) {
        this.x = x;
        this.y = y;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.alpha = 1;
        this.color = color;
        this.gravity = 0.1;
        this.friction = 0.98;
    }

    update() {
        this.vx *= this.friction;
        this.vy *= this.friction;
        this.vy += this.gravity;
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= 0.015;
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.restore();
    }
}

// Fireworks Array
let fireworks = [];

// Create random firework
function createRandomFirework() {
    const colors = ['#FFD700', '#FF8C00', '#FF4500', '#FF1493', '#00FF00', '#00CED1', '#FF69B4'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const startX = Math.random() * canvas.width;
    const startY = canvas.height;
    const targetX = Math.random() * canvas.width;
    const targetY = Math.random() * (canvas.height * 0.5);
    
    fireworks.push(new Firework(startX, startY, targetX, targetY, color));
}

// Automatic fireworks
setInterval(createRandomFirework, 2000);

// Animation loop for fireworks
function animateFireworks() {
    ctx.fillStyle = 'rgba(26, 0, 51, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    fireworks.forEach((firework, index) => {
        firework.update();
        firework.draw();
        if (firework.isComplete()) {
            fireworks.splice(index, 1);
        }
    });

    requestAnimationFrame(animateFireworks);
}

animateFireworks();

// Cracker Button Interactions
const crackerButtons = document.querySelectorAll('.cracker-btn');

crackerButtons.forEach(button => {
    button.addEventListener('click', function() {
        const type = this.dataset.type;
        triggerCrackerEffect(type, this);
    });
});

function triggerCrackerEffect(type, button) {
    // Add click animation
    button.style.transform = 'scale(0.9)';
    setTimeout(() => {
        button.style.transform = '';
    }, 200);

    // Create multiple fireworks for the clicked cracker
    const rect = button.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            const targetX = centerX + (Math.random() - 0.5) * 200;
            const targetY = centerY - Math.random() * 200;
            const colors = {
                'rocket': '#FF4500',
                'sparkler': '#FFD700',
                'fountain': '#00CED1',
                'chakri': '#FF1493'
            };
            fireworks.push(new Firework(centerX, canvas.height, targetX, targetY, colors[type]));
        }, i * 200);
    }

    // Play sound effect (you can add actual audio files)
    playSound(type);
}

function playSound(type) {
    // Placeholder for sound effects
    console.log(`Playing ${type} sound effect`);
}

// Diya Lighting Interaction
const diyas = document.querySelectorAll('.diya');

diyas.forEach(diya => {
    diya.addEventListener('click', function() {
        const isLit = this.dataset.lit === 'true';
        this.dataset.lit = !isLit;
        
        if (!isLit) {
            // Create sparkles when lighting
            createSparkles(this);
        }
    });
});

function createSparkles(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.textContent = '✨';
            sparkle.style.position = 'fixed';
            sparkle.style.left = centerX + 'px';
            sparkle.style.top = centerY + 'px';
            sparkle.style.fontSize = '20px';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '1000';
            sparkle.style.animation = 'sparkleFloat 1s ease-out forwards';
            document.body.appendChild(sparkle);

            const angle = (Math.PI * 2 * i) / 10;
            const distance = 50;
            const endX = centerX + Math.cos(angle) * distance;
            const endY = centerY + Math.sin(angle) * distance;

            sparkle.animate([
                { transform: 'translate(-50%, -50%) scale(0)', opacity: 1 },
                { transform: `translate(${endX - centerX}px, ${endY - centerY}px) scale(1.5)`, opacity: 0 }
            ], {
                duration: 1000,
                easing: 'ease-out'
            });

            setTimeout(() => sparkle.remove(), 1000);
        }, i * 50);
    }
}

// Floating Diyas Animation
function createFloatingDiya() {
    const container = document.querySelector('.floating-diyas-container');
    const diya = document.createElement('div');
    diya.textContent = '🪔';
    diya.style.position = 'absolute';
    diya.style.fontSize = Math.random() * 20 + 20 + 'px';
    diya.style.left = Math.random() * 100 + '%';
    diya.style.bottom = '-50px';
    diya.style.opacity = Math.random() * 0.5 + 0.3;
    diya.style.animation = `floatUp ${Math.random() * 10 + 15}s linear`;
    diya.style.filter = 'drop-shadow(0 0 10px rgba(255, 165, 0, 0.8))';
    
    container.appendChild(diya);

    setTimeout(() => diya.remove(), 25000);
}

// Create floating diyas periodically
setInterval(createFloatingDiya, 3000);

// CSS for floating animation
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(0) rotate(0deg);
            bottom: -50px;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            bottom: 100vh;
        }
    }
`;
document.head.appendChild(style);

// Click anywhere to create firework
canvas.addEventListener('click', (e) => {
    const colors = ['#FFD700', '#FF8C00', '#FF4500', '#FF1493', '#00FF00', '#00CED1', '#FF69B4'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    fireworks.push(new Firework(e.clientX, canvas.height, e.clientX, e.clientY, color));
});

// Smooth scroll for better mobile experience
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

// Add particle cursor trail effect
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.9) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = e.clientX + 'px';
        particle.style.top = e.clientY + 'px';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.borderRadius = '50%';
        particle.style.background = '#FFD700';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '999';
        particle.style.animation = 'cursorFade 1s ease-out forwards';
        document.body.appendChild(particle);

        setTimeout(() => particle.remove(), 1000);
    }
});

const cursorStyle = document.createElement('style');
cursorStyle.textContent = `
    @keyframes cursorFade {
        0% {
            transform: scale(1);
            opacity: 1;
        }
        100% {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(cursorStyle);

// Confetti Effect
const confettiBtn = document.getElementById('confettiBtn');
confettiBtn.addEventListener('click', createConfetti);

function createConfetti() {
    const colors = ['#FFD700', '#FF8C00', '#FF4500', '#FF1493', '#00FF00', '#00CED1', '#FF69B4', '#FFA500'];
    const confettiCount = 150;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-20px';
            confetti.style.width = Math.random() * 10 + 5 + 'px';
            confetti.style.height = Math.random() * 10 + 5 + 'px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '9999';
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            
            document.body.appendChild(confetti);
            
            const animation = confetti.animate([
                {
                    transform: `translateY(0) rotate(0deg)`,
                    opacity: 1
                },
                {
                    transform: `translateY(${window.innerHeight + 50}px) rotate(${Math.random() * 720}deg)`,
                    opacity: 0
                }
            ], {
                duration: Math.random() * 3000 + 2000,
                easing: 'cubic-bezier(.25,.46,.45,.94)'
            });
            
            animation.onfinish = () => confetti.remove();
        }, i * 20);
    }
    
    // Trigger multiple fireworks
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const colors = ['#FFD700', '#FF8C00', '#FF4500', '#FF1493'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            const x = Math.random() * canvas.width;
            const y = Math.random() * (canvas.height * 0.5);
            fireworks.push(new Firework(x, canvas.height, x, y, color));
        }, i * 300);
    }
}

// Wish Generator
const wishTemplates = [
    "Dear {name}, may your Diwali be filled with joy, prosperity, and countless blessings! ✨",
    "{name}, wishing you a Diwali that brings happiness, prosperity and joy to you and your loved ones! 🪔",
    "Happy Diwali {name}! May the festival of lights brighten your life with peace and happiness! 🎆",
    "{name}, may this Diwali illuminate your life with endless joy and prosperity! 🌟",
    "Wishing {name} a sparkling Diwali filled with love, laughter, and sweet memories! 🎊",
    "Dear {name}, may the divine light of Diwali spread peace, prosperity, and happiness in your life! 💫",
    "{name}, may this festival of lights bring you success and good fortune! Happy Diwali! 🎇"
];

const generateBtn = document.getElementById('generateWish');
const nameInput = document.getElementById('nameInput');
const generatedWish = document.getElementById('generatedWish');
const copyBtn = document.getElementById('copyWish');

generateBtn.addEventListener('click', function() {
    const name = nameInput.value.trim() || 'Friend';
    const template = wishTemplates[Math.floor(Math.random() * wishTemplates.length)];
    const wish = template.replace('{name}', name);
    
    generatedWish.textContent = wish;
    copyBtn.style.display = 'block';
    
    // Animate the wish
    generatedWish.style.animation = 'none';
    setTimeout(() => {
        generatedWish.style.animation = 'fadeIn 1s ease-in';
    }, 10);
    
    // Create sparkles
    createWishSparkles();
});

copyBtn.addEventListener('click', function() {
    const wish = generatedWish.textContent;
    navigator.clipboard.writeText(wish).then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✅ Copied!';
        setTimeout(() => {
            copyBtn.textContent = originalText;
        }, 2000);
    });
});

function createWishSparkles() {
    const rect = generatedWish.getBoundingClientRect();
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.textContent = '✨';
            sparkle.style.position = 'fixed';
            sparkle.style.left = rect.left + Math.random() * rect.width + 'px';
            sparkle.style.top = rect.top + Math.random() * rect.height + 'px';
            sparkle.style.fontSize = Math.random() * 20 + 10 + 'px';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '9999';
            document.body.appendChild(sparkle);
            
            sparkle.animate([
                { transform: 'translateY(0) scale(0)', opacity: 1 },
                { transform: `translateY(-50px) scale(1.5)`, opacity: 0 }
            ], {
                duration: 1500,
                easing: 'ease-out'
            }).onfinish = () => sparkle.remove();
        }, i * 50);
    }
}

// Gift Boxes Interaction
const giftBoxes = document.querySelectorAll('.gift-box');

giftBoxes.forEach(box => {
    box.addEventListener('click', function() {
        if (this.dataset.opened === 'false') {
            this.dataset.opened = 'true';
            
            // Create burst effect
            const rect = this.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            for (let i = 0; i < 30; i++) {
                setTimeout(() => {
                    const particle = document.createElement('div');
                    particle.textContent = ['✨', '🌟', '⭐', '💫'][Math.floor(Math.random() * 4)];
                    particle.style.position = 'fixed';
                    particle.style.left = centerX + 'px';
                    particle.style.top = centerY + 'px';
                    particle.style.fontSize = Math.random() * 20 + 10 + 'px';
                    particle.style.pointerEvents = 'none';
                    particle.style.zIndex = '9999';
                    document.body.appendChild(particle);
                    
                    const angle = (Math.PI * 2 * i) / 30;
                    const distance = Math.random() * 100 + 50;
                    const endX = centerX + Math.cos(angle) * distance;
                    const endY = centerY + Math.sin(angle) * distance;
                    
                    particle.animate([
                        { transform: 'translate(-50%, -50%) scale(0)', opacity: 1 },
                        { transform: `translate(${endX - centerX}px, ${endY - centerY}px) scale(1.5)`, opacity: 0 }
                    ], {
                        duration: 1500,
                        easing: 'ease-out'
                    }).onfinish = () => particle.remove();
                }, i * 30);
            }
            
            // Trigger firework
            const colors = ['#FFD700', '#FF1493', '#00FF00', '#FF8C00'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            fireworks.push(new Firework(centerX, canvas.height, centerX, centerY, color));
        }
    });
});

// Floating Particles
function createFloatingParticle() {
    const container = document.querySelector('.particles-container');
    const particle = document.createElement('div');
    const symbols = ['✨', '⭐', '💫', '🌟', '✦', '✧', '◆', '◇'];
    particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    particle.style.position = 'absolute';
    particle.style.fontSize = Math.random() * 15 + 10 + 'px';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.opacity = Math.random() * 0.5 + 0.3;
    particle.style.animation = `particleFloat ${Math.random() * 10 + 5}s ease-in-out infinite`;
    particle.style.animationDelay = Math.random() * 5 + 's';
    
    container.appendChild(particle);
    
    setTimeout(() => particle.remove(), 20000);
}

// Create particles periodically
setInterval(createFloatingParticle, 500);

// Floating Lanterns
function createFloatingLantern() {
    const container = document.querySelector('.lanterns-container');
    const lantern = document.createElement('div');
    lantern.textContent = '🏮';
    lantern.style.position = 'absolute';
    lantern.style.fontSize = Math.random() * 30 + 30 + 'px';
    lantern.style.left = Math.random() * 100 + '%';
    lantern.style.bottom = '-50px';
    lantern.style.opacity = Math.random() * 0.7 + 0.3;
    lantern.style.animation = `floatUp ${Math.random() * 15 + 20}s linear`;
    lantern.style.filter = 'drop-shadow(0 0 15px rgba(255, 69, 0, 0.8))';
    
    container.appendChild(lantern);
    
    setTimeout(() => lantern.remove(), 35000);
}

// Create lanterns periodically
setInterval(createFloatingLantern, 4000);

// Add particle float animation
const particleFloatStyle = document.createElement('style');
particleFloatStyle.textContent = `
    @keyframes particleFloat {
        0%, 100% {
            transform: translate(0, 0) rotate(0deg);
        }
        25% {
            transform: translate(20px, -20px) rotate(90deg);
        }
        50% {
            transform: translate(0, -40px) rotate(180deg);
        }
        75% {
            transform: translate(-20px, -20px) rotate(270deg);
        }
    }
`;
document.head.appendChild(particleFloatStyle);

// Music Toggle (placeholder for future audio implementation)
const musicToggle = document.getElementById('musicToggle');
let musicPlaying = false;

musicToggle.addEventListener('click', function() {
    musicPlaying = !musicPlaying;
    const musicIcon = this.querySelector('.music-icon');
    
    if (musicPlaying) {
        musicIcon.textContent = '🔊';
        this.style.background = 'linear-gradient(135deg, rgba(0, 255, 0, 0.8), rgba(0, 200, 0, 0.8))';
        console.log('Music would play here - add your audio file!');
    } else {
        musicIcon.textContent = '🎵';
        this.style.background = 'linear-gradient(135deg, rgba(255, 140, 0, 0.8), rgba(255, 69, 0, 0.8))';
        console.log('Music paused');
    }
});

// Add 3D tilt effect to cards
const cards = document.querySelectorAll('.wishes-card, .wish-generator-card');

cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
});

console.log('🪔 Happy Diwali! 🎆 Enhanced website loaded successfully!');
