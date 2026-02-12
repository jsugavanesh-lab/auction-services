// Advanced Animations JavaScript
class AnimationController {
    constructor() {
        this.init();
        this.setupAdvancedAnimations();
        this.initializeMicroInteractions();
        this.setupParallaxEffects();
    }

    init() {
        // Check for reduced motion preference
        this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        // Initialize performance monitoring
        this.frameCount = 0;
        this.lastTime = performance.now();
        this.fps = 60;
        
        // Initialize animation queue
        this.animationQueue = [];
        this.isAnimating = false;
    }

    setupAdvancedAnimations() {
        // Staggered animations for cards
        this.setupStaggeredAnimations();
        
        // Morphing animations
        this.setupMorphingAnimations();
        
        // Liquid animations
        this.setupLiquidAnimations();
        
        // Particle systems
        this.setupParticleSystems();
        
        // Text animations
        this.setupTextAnimations();
    }

    setupStaggeredAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const staggerObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting && !entry.target.classList.contains('stagger-animated')) {
                    entry.target.classList.add('stagger-animated');
                    
                    const children = entry.target.children;
                    Array.from(children).forEach((child, childIndex) => {
                        setTimeout(() => {
                            child.style.opacity = '1';
                            child.style.transform = 'translateY(0)';
                        }, childIndex * 100);
                    });
                }
            });
        }, observerOptions);

        // Apply to grids
        document.querySelectorAll('.auctions-grid, .categories-grid, .vendors-grid, .features-grid').forEach(grid => {
            staggerObserver.observe(grid);
            
            // Initialize children
            Array.from(grid.children).forEach(child => {
                child.style.opacity = '0';
                child.style.transform = 'translateY(20px)';
                child.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            });
        });
    }

    setupMorphingAnimations() {
        // Morphing shapes for hero section
        const heroSection = document.querySelector('.hero');
        if (heroSection && !this.prefersReducedMotion) {
            this.createMorphingShapes(heroSection);
        }
    }

    createMorphingShapes(container) {
        const shapesContainer = document.createElement('div');
        shapesContainer.className = 'morphing-shapes';
        shapesContainer.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
        `;

        // Create morphing blobs
        for (let i = 0; i < 3; i++) {
            const blob = document.createElement('div');
            blob.className = 'morph-blob';
            blob.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(236, 72, 153, 0.1));
                filter: blur(40px);
                animation: morph-${i} 20s ease-in-out infinite;
                width: ${300 + i * 100}px;
                height: ${300 + i * 100}px;
                left: ${20 + i * 25}%;
                top: ${10 + i * 20}%;
            `;
            shapesContainer.appendChild(blob);
        }

        container.appendChild(shapesContainer);

        // Add morphing keyframes
        const style = document.createElement('style');
        style.textContent = `
            @keyframes morph-0 {
                0%, 100% { border-radius: 50% 50% 50% 70%; transform: rotate(0deg) scale(1); }
                25% { border-radius: 70% 50% 50% 50%; transform: rotate(90deg) scale(1.1); }
                50% { border-radius: 50% 70% 50% 50%; transform: rotate(180deg) scale(1); }
                75% { border-radius: 50% 50% 70% 50%; transform: rotate(270deg) scale(0.9); }
            }
            @keyframes morph-1 {
                0%, 100% { border-radius: 50% 60% 60% 50%; transform: rotate(0deg) scale(1); }
                33% { border-radius: 60% 50% 50% 60%; transform: rotate(120deg) scale(1.2); }
                66% { border-radius: 50% 50% 60% 60%; transform: rotate(240deg) scale(0.8); }
            }
            @keyframes morph-2 {
                0%, 100% { border-radius: 40% 60% 60% 40%; transform: rotate(0deg) scale(1); }
                50% { border-radius: 60% 40% 40% 60%; transform: rotate(180deg) scale(1.15); }
            }
        `;
        document.head.appendChild(style);
    }

    setupLiquidAnimations() {
        // Liquid button effects
        document.querySelectorAll('.btn').forEach(button => {
            this.addLiquidEffect(button);
        });
    }

    addLiquidEffect(element) {
        element.addEventListener('mouseenter', (e) => {
            const ripple = document.createElement('span');
            ripple.className = 'liquid-ripple';
            
            const rect = element.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.3);
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
                animation: liquid-ripple 0.6s ease-out;
            `;
            
            element.style.position = 'relative';
            element.style.overflow = 'hidden';
            element.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    }

    setupParticleSystems() {
        // Interactive particle system on hero section
        const heroSection = document.querySelector('.hero');
        if (heroSection && !this.prefersReducedMotion) {
            this.createInteractiveParticles(heroSection);
        }
    }

    createInteractiveParticles(container) {
        const canvas = document.createElement('canvas');
        canvas.className = 'particle-canvas';
        canvas.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1;
        `;
        
        container.appendChild(canvas);
        
        const ctx = canvas.getContext('2d');
        const particles = [];
        const particleCount = 100;
        let mouseX = 0;
        let mouseY = 0;
        
        // Resize canvas
        function resizeCanvas() {
            canvas.width = container.offsetWidth;
            canvas.height = container.offsetHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        
        // Track mouse movement
        container.addEventListener('mousemove', (e) => {
            const rect = container.getBoundingClientRect();
            mouseX = e.clientX - rect.left;
            mouseY = e.clientY - rect.top;
        });
        
        // Create particles
        class Particle {
            constructor() {
                this.reset();
            }
            
            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 3 + 1;
                this.speedX = (Math.random() - 0.5) * 0.5;
                this.speedY = (Math.random() - 0.5) * 0.5;
                this.opacity = Math.random() * 0.5 + 0.2;
                this.pulse = Math.random() * Math.PI * 2;
            }
            
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                this.pulse += 0.05;
                
                // Mouse interaction
                const dx = mouseX - this.x;
                const dy = mouseY - this.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100) {
                    const force = (100 - distance) / 100;
                    this.x -= (dx / distance) * force * 2;
                    this.y -= (dy / distance) * force * 2;
                }
                
                // Wrap around edges
                if (this.x < 0) this.x = canvas.width;
                if (this.x > canvas.width) this.x = 0;
                if (this.y < 0) this.y = canvas.height;
                if (this.y > canvas.height) this.y = 0;
            }
            
            draw() {
                const pulseFactor = 1 + Math.sin(this.pulse) * 0.2;
                ctx.globalAlpha = this.opacity;
                ctx.fillStyle = '#6366f1';
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size * pulseFactor, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        
        // Initialize particles
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
        
        // Animation loop
        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            particles.forEach(particle => {
                particle.update();
                particle.draw();
            });
            
            // Draw connections
            ctx.strokeStyle = 'rgba(99, 102, 241, 0.1)';
            ctx.lineWidth = 1;
            
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < 100) {
                        ctx.globalAlpha = (100 - distance) / 100 * 0.5;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
            
            requestAnimationFrame(animate);
        }
        
        animate();
    }

    setupTextAnimations() {
        // Animated text for hero title
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            this.animateText(heroTitle);
        }
    }

    animateText(element) {
        const text = element.textContent;
        element.textContent = '';
        
        // Wrap each character in a span
        text.split('').forEach((char, index) => {
            const span = document.createElement('span');
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.style.cssText = `
                display: inline-block;
                opacity: 0;
                transform: translateY(20px);
                animation: char-fade-in 0.5s ease-out forwards;
                animation-delay: ${index * 0.05}s;
            `;
            element.appendChild(span);
        });
        
        // Add animation keyframes
        const style = document.createElement('style');
        style.textContent = `
            @keyframes char-fade-in {
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
        document.head.appendChild(style);
    }

    initializeMicroInteractions() {
        // Button hover effects
        this.setupButtonInteractions();
        
        // Card hover effects
        this.setupCardInteractions();
        
        // Form interactions
        this.setupFormInteractions();
        
        // Scroll-based animations
        this.setupScrollInteractions();
    }

    setupButtonInteractions() {
        document.querySelectorAll('.btn').forEach(button => {
            // Magnetic effect
            button.addEventListener('mousemove', (e) => {
                const rect = button.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                button.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
            });
            
            button.addEventListener('mouseleave', () => {
                button.style.transform = '';
            });
        });
    }

    setupCardInteractions() {
        document.querySelectorAll('.auction-card, .category-card, .vendor-card, .feature-card').forEach(card => {
            // 3D tilt effect
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width;
                const y = (e.clientY - rect.top) / rect.height;
                
                const rotateX = (y - 0.5) * 10;
                const rotateY = (x - 0.5) * -10;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    setupFormInteractions() {
        // Floating labels
        document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(input => {
            const label = input.previousElementSibling;
            if (label && label.tagName === 'LABEL') {
                input.addEventListener('focus', () => {
                    label.classList.add('focused');
                });
                
                input.addEventListener('blur', () => {
                    if (!input.value) {
                        label.classList.remove('focused');
                    }
                });
                
                // Check initial value
                if (input.value) {
                    label.classList.add('focused');
                }
            }
        });
    }

    setupScrollInteractions() {
        let lastScrollY = window.scrollY;
        let ticking = false;
        
        function updateScrollAnimations() {
            const scrollY = window.scrollY;
            const scrollDirection = scrollY > lastScrollY ? 'down' : 'up';
            
            // Parallax effects
            document.querySelectorAll('[data-parallax]').forEach(element => {
                const speed = parseFloat(element.dataset.parallax) || 0.5;
                const yPos = -(scrollY * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
            
            // Progress indicators
            document.querySelectorAll('[data-progress]').forEach(element => {
                const rect = element.getBoundingClientRect();
                const progress = Math.max(0, Math.min(1, 1 - (rect.top / window.innerHeight)));
                element.style.setProperty('--progress', progress);
            });
            
            lastScrollY = scrollY;
            ticking = false;
        }
        
        function requestTick() {
            if (!ticking) {
                requestAnimationFrame(updateScrollAnimations);
                ticking = true;
            }
        }
        
        window.addEventListener('scroll', requestTick);
    }

    setupParallaxEffects() {
        // Add parallax data attributes
        document.querySelector('.hero-visual')?.setAttribute('data-parallax', '0.3');
        document.querySelector('.section-header')?.setAttribute('data-parallax', '0.2');
    }

    // Performance optimization
    throttle(callback, delay) {
        let lastCall = 0;
        return function(...args) {
            const now = Date.now();
            if (now - lastCall >= delay) {
                callback.apply(this, args);
                lastCall = now;
            }
        };
    }

    debounce(callback, delay) {
        let timeout;
        return function(...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => callback.apply(this, args), delay);
        };
    }

    // Utility methods
    animateElement(element, animation, options = {}) {
        const defaults = {
            duration: 600,
            easing: 'ease-out',
            fill: 'forwards'
        };
        
        const config = { ...defaults, ...options };
        
        return element.animate(animation, config);
    }

    staggerAnimation(elements, animation, staggerDelay = 100) {
        return Array.from(elements).map((element, index) => {
            return this.animateElement(element, animation, {
                delay: index * staggerDelay
            });
        });
    }
}

// Initialize animations when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.animationController = new AnimationController();
    }
});

// Add liquid ripple animation styles
const liquidStyles = `
<style>
@keyframes liquid-ripple {
    0% {
        transform: scale(0);
        opacity: 1;
    }
    100% {
        transform: scale(4);
        opacity: 0;
    }
}

.liquid-ripple {
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.5);
    pointer-events: none;
}

.floating-label {
    position: relative;
}

.floating-label label {
    position: absolute;
    top: 0.75rem;
    left: 0.75rem;
    transition: all 0.3s ease;
    pointer-events: none;
    color: var(--text-secondary);
}

.floating-label input:focus + label,
.floating-label input:not(:placeholder-shown) + label,
.floating-label select:focus + label,
.floating-label select:valid + label,
.floating-label textarea:focus + label,
.floating-label textarea:not(:placeholder-shown) + label {
    top: -0.5rem;
    left: 0.5rem;
    font-size: 0.75rem;
    background: white;
    padding: 0 0.25rem;
    color: var(--primary-color);
}

[data-progress] {
    position: relative;
}

[data-progress]::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(99, 102, 241, 0.3), transparent);
    transform: scaleX(var(--progress));
    transform-origin: left;
    pointer-events: none;
}

.morphing-shapes {
    overflow: hidden;
}

.particle-canvas {
    opacity: 0.6;
}

.char-fade-in {
    display: inline-block;
}

/* Enhanced hover states */
.auction-card:hover .auction-card-image img {
    transform: scale(1.1) rotate(1deg);
}

.category-card:hover .category-icon {
    transform: scale(1.1) rotate(5deg);
    box-shadow: 0 10px 30px rgba(99, 102, 241, 0.3);
}

.vendor-card:hover .vendor-logo {
    transform: scale(1.05);
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
}

.feature-card:hover .feature-icon {
    transform: translateY(-5px) scale(1.1);
    box-shadow: 0 15px 40px rgba(99, 102, 241, 0.4);
}

/* Loading states */
.skeleton {
    background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    animation: loading-skeleton 1.5s ease-in-out infinite;
}

@keyframes loading-skeleton {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
}

/* Smooth transitions */
* {
    transition: color 0.3s ease, background-color 0.3s ease, border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
}
</style>
`;

document.head.insertAdjacentHTML('beforeend', liquidStyles);
