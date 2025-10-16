// Grid-Based Hover Pixelation Effect
const canvas = document.getElementById('pixelCanvas');
const ctx = canvas.getContext('2d');

// Gradient colors - Complete cycle from dark orange through the spectrum to black
// Dark orange → vibrant orange → skin tones → grey → blue → dark blue → black
const gradientColors = [
    '#351101ff',
    '#631400ff',
    '#8a2c01', // Very dark orange (start of cycle)
    '#b33801', // Dark orange
    '#dc4301', // Darker vibrant orange
    '#fe4701', // Vibrant orange
    '#fe5412',
    '#fe5f1f',
    '#fe6a35', // Mild orange
    '#fe7548',
    '#f8805a',
    '#f08b6d',
    '#e9a28c', // Skin color

    '#dfb4a0',
    '#d1b1ab', // Kind grey
    '#c4aead',

    '#aaa8b0',
    '#96a3b0', // Light blue grey

    '#7299b3',
    '#597b94', // Blue
    '#426d87',
    '#285472', // Dark blue
    '#1e3f54', // Darker blue
    '#142a36', // Very dark blue

    '#000000', // Black (end of cycle)
];

let nextColorIndex = 0;

// Initialize immediately
window.addEventListener('load', () => {
    resizeCanvas();
    initPixelGrid();
    animate();
});

// Set canvas size
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);

// Pixel grid settings
const pixelSize = 40; // Bigger pixels
const pixels = [];

function getNextColor() {
    const color = gradientColors[nextColorIndex];
    nextColorIndex = (nextColorIndex + 1) % gradientColors.length; // Cycle through colors
    return color;
}

// Mouse position
let mouseX = -1000;
let mouseY = -1000;

// Track mouse movement
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// Pixel grid cell class
class GridPixel {
    constructor(x, y, gridX, gridY) {
        this.x = x;
        this.y = y;
        this.gridX = gridX;
        this.gridY = gridY;
        this.opacity = 0;
        this.targetOpacity = 0;
        this.color = null; // Will be assigned when activated
    }
    
    update() {
        // Simple hover detection - one pixel at a time
        const isHovered = mouseX >= this.x && 
                         mouseX <= (this.x + pixelSize) && 
                         mouseY >= this.y && 
                         mouseY <= (this.y + pixelSize);
        
        if (isHovered && this.opacity < 0.1) {
            // Assign next color in sequence when first activated
            this.color = getNextColor();
            this.targetOpacity = 1.0;
        } else if (!isHovered) {
            this.targetOpacity = 0;
        }
        
        // Smooth transition
        if (this.targetOpacity > this.opacity) {
            this.opacity += 0.3; // Fast fade in
        } else {
            this.opacity -= 0.015; // Slow fade out for trail
        }
        
        // Clamp
        if (this.opacity < 0) this.opacity = 0;
        if (this.opacity > 1) this.opacity = 1;
    }
    
    draw() {
        if (this.opacity > 0.01 && this.color) {
            // Draw simple rectangle without border or gap
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;
            ctx.fillRect(this.x, this.y, pixelSize, pixelSize);
            ctx.globalAlpha = 1.0;
        }
    }
}

// Initialize pixel grid
function initPixelGrid() {
    pixels.length = 0;
    const cols = Math.ceil(canvas.width / pixelSize);
    const rows = Math.ceil(canvas.height / pixelSize);
    
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            const x = col * pixelSize;
            const y = row * pixelSize;
            pixels.push(new GridPixel(x, y, col, row));
        }
    }
}

// Animation loop
function animate() {
    // Clear canvas completely (no black overlay!)
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Update and draw all pixels
    pixels.forEach(pixel => {
        pixel.update();
        pixel.draw();
    });
    
    requestAnimationFrame(animate);
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Add fade-in effect to sections
document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Add stagger effect to cards
document.querySelectorAll('.project-card, .experience-card, .competition-card, .contact-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
});

// Navbar background on scroll
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.8)';
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Add active state to nav links based on scroll position
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.style.color = 'var(--text-secondary)';
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = 'var(--text-primary)';
        }
    });
});
