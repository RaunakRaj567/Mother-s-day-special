document.addEventListener('DOMContentLoaded', () => {
    // 1. Bloom Title Animation
    const heroTitle = document.getElementById('hero-title');
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    [...text].forEach((char, i) => {
        const span = document.createElement('span');
        span.textContent = char === ' ' ? '\u00A0' : char;
        span.style.animationDelay = `${i * 0.1}s`;
        heroTitle.appendChild(span);
    });

    // 2. Falling Petals
    const petalsContainer = document.getElementById('petals-container');
    const isMobile = window.innerWidth < 768;
    const petalCount = isMobile ? 12 : 25;

    function createPetal() {
        if (petalsContainer.children.length >= petalCount) return;
        const petal = document.createElement('div');
        petal.classList.add('petal');
        const size = Math.random() * 15 + 10;
        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`;
        petal.style.left = `${Math.random() * 100}vw`;
        petal.style.animationDuration = `${Math.random() * 5 + 5}s`;
        const colors = ['#E8A0BF', '#ffc0cb', '#FFD1DC'];
        petal.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        petalsContainer.appendChild(petal);
        petal.addEventListener('animationend', () => {
            petal.remove();
            createPetal();
        });
    }
    for (let i = 0; i < petalCount; i++) setTimeout(createPetal, Math.random() * 5000);

    // 3. Music Logic
    const bgMusic = document.getElementById('bg-music');
    let isPlaying = false;
    bgMusic.volume = 0.7;

    function startMusic() {
        if (!isPlaying) {
            bgMusic.play().then(() => {
                isPlaying = true;
                document.removeEventListener('click', startMusic);
                document.removeEventListener('touchstart', startMusic);
            }).catch(() => {});
        }
    }

    // 4. Entry & Letter Logic
    const openBtn = document.getElementById('open-tribute');
    const mainContent = document.getElementById('main-content');
    const letterPreview = document.getElementById('letter-preview');

    openBtn.addEventListener('click', () => {
        const content = `To the Most Wonderful Woman,

Happy Mother's Day! 

Thank you for being such a beautiful presence in our lives. Your kindness, strength, and love have shaped us in more ways than words can ever describe. Today, we celebrate you and the incredible warmth you bring to everyone around you. 

Thank you for the guidance, the laughter, and the selfless care you give so freely. You are a true inspiration and a blessing to this family. We hope your day is as bright and wonderful as you are!

With all our love and gratitude ❤️`;

        letterPreview.textContent = content;
        mainContent.classList.add('show-content');
        startMusic();
        
        setTimeout(() => {
            document.getElementById('letter-section').scrollIntoView({ behavior: 'smooth' });
        }, 500);
        
        document.querySelector('.entry-box').style.display = 'none';
    });

    // 5. Fireworks Logic
    const canvas = document.getElementById('fireworks-canvas');
    const ctx = canvas.getContext('2d');
    let fireworks = [];
    let particles = [];

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    class Firework {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height;
            this.destX = this.x + (Math.random() - 0.5) * 200;
            this.destY = Math.random() * (canvas.height / 2);
            this.speed = 4 + Math.random() * 2;
            this.color = `hsl(${Math.random() * 360}, 100%, 60%)`;
        }
        update() {
            this.y -= this.speed;
            if (this.y <= this.destY) {
                this.explode();
                return true;
            }
            return false;
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
        }
        explode() {
            const particleCount = isMobile ? 25 : 50;
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle(this.x, this.y, this.color));
            }
        }
    }

    class Particle {
        constructor(x, y, color) {
            this.x = x;
            this.y = y;
            this.color = color;
            this.angle = Math.random() * Math.PI * 2;
            this.speed = Math.random() * 5 + 1;
            this.friction = 0.95;
            this.gravity = 0.1;
            this.alpha = 1;
        }
        update() {
            this.speed *= this.friction;
            this.x += Math.cos(this.angle) * this.speed;
            this.y += Math.sin(this.angle) * this.speed + this.gravity;
            this.alpha -= 0.01;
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

    function animateFireworks() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        fireworks = fireworks.filter(f => {
            if (f.update()) return false;
            f.draw();
            return true;
        });
        particles = particles.filter(p => {
            p.update();
            p.draw();
            return p.alpha > 0;
        });
        requestAnimationFrame(animateFireworks);
    }
    animateFireworks();

    function launchFireworks() {
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                fireworks.push(new Firework());
            }, i * 300);
        }
    }

    // 6. Translation Logic
    const translateBtn = document.getElementById('translate-btn');
    let isHindi = false;

    const englishContent = `To the Most Wonderful Woman,

Happy Mother's Day! 

Thank you for being such a beautiful presence in our lives. Your kindness, strength, and love have shaped us in more ways than words can ever describe. Today, we celebrate you and the incredible warmth you bring to everyone around you. 

Thank you for the guidance, the laughter, and the selfless care you give so freely. You are a true inspiration and a blessing to this family. We hope your day is as bright and wonderful as you are!

With all our love and gratitude ❤️`;

    const hindiContent = `हमारी प्यारी और सबसे खास महिला के लिए,

मदर्स डे की ढेर सारी शुभकामनाएँ! 🌸

आप हमारे जीवन की वो मिठास हैं जिसके बिना सब अधूरा है। आपकी ममता, आपका साथ और वो अनमोल प्यार... इसे शब्दों में बयां करना नामुमकिन है। आप सिर्फ हमारा ख्याल ही नहीं रखतीं, बल्कि अपनी मुस्कुराहट से हमारे घर को खुशियों से भर देती हैं।

हर छोटी-बड़ी बात पर हमारा साथ देने के लिए और बिना किसी स्वार्थ के हमें इतना प्यार देने के लिए बहुत-बहुत शुक्रिया। आप हमारे परिवार का सबसे बड़ा आशीर्वाद हैं। हम दुआ करते हैं कि आपका हर दिन खुशियों से भरा हो!

बहुत सारा प्यार और सम्मान,
आपका अपना फेवरेट ❤️`;

    translateBtn.addEventListener('click', () => {
        isHindi = !isHindi;
        letterPreview.textContent = isHindi ? hindiContent : englishContent;
        translateBtn.textContent = isHindi ? "Switch to English" : "Hindi में अनुवाद करें";
        
        if (isHindi) {
            letterPreview.classList.add('hindi-font');
        } else {
            letterPreview.classList.remove('hindi-font');
        }
    });

    // 7. Celebrate Logic
    const celebrateBtn = document.getElementById('celebrate-btn');
    celebrateBtn.addEventListener('click', () => {
        launchFireworks();
        // Optional: Keep confetti too
        if (typeof createConfetti === 'function') createConfetti();
    });

    function createConfetti() {
        for (let i = 0; i < 80; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 70%)`;
            confetti.style.top = '100%';
            confetti.style.left = `${Math.random() * 100}%`;
            confetti.style.zIndex = '1000';
            confetti.style.borderRadius = '50%';
            document.body.appendChild(confetti);
            confetti.animate([
                { transform: 'translate(0, 0)', opacity: 1 },
                { transform: `translate(${(Math.random() - 0.5) * 500}px, -${Math.random() * 1000}px)`, opacity: 0 }
            ], { duration: 2000, easing: 'cubic-bezier(0, .9, .57, 1)', fill: 'forwards' });
            setTimeout(() => confetti.remove(), 2500);
        }
    }
});
