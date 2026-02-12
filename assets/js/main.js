// Main JavaScript File
class AuctionHub {
    constructor() {
        this.init();
        this.setupEventListeners();
        this.initializeAnimations();
        this.loadSampleAuctions();
    }

    init() {
        // Initialize navigation
        this.navToggle = document.getElementById('navToggle');
        this.navMenu = document.getElementById('navMenu');
        this.modalContainer = document.getElementById('modalContainer');
        this.modalBody = document.getElementById('modalBody');
        
        // Initialize scroll animations
        this.setupScrollAnimations();
        
        // Initialize particles
        this.createParticles();
        
        // Initialize countdown timers
        this.initializeCountdowns();
    }

    setupEventListeners() {
        // Navigation toggle
        if (this.navToggle) {
            this.navToggle.addEventListener('click', () => {
                this.navMenu.classList.toggle('active');
            });
        }

        // Close mobile menu when clicking links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.navMenu.classList.remove('active');
            });
        });

        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Filter buttons
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.filterAuctions(btn.dataset.filter);
            });
        });

        // Category cards
        const categoryCards = document.querySelectorAll('.category-card');
        categoryCards.forEach(card => {
            card.addEventListener('click', () => {
                const category = card.dataset.category;
                this.filterByCategory(category);
            });
        });

        // Process tabs
        const tabBtns = document.querySelectorAll('.tab-btn');
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const tabId = btn.dataset.tab;
                this.switchTab(tabId);
            });
        });

        // Newsletter form
        const newsletterForm = document.querySelector('.newsletter-form');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.subscribeNewsletter(e.target);
            });
        }

        // Modal overlay click
        if (this.modalContainer) {
            this.modalContainer.addEventListener('click', (e) => {
                if (e.target === this.modalContainer || e.target.classList.contains('modal-overlay')) {
                    this.closeModal();
                }
            });
        }

        // Escape key to close modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modalContainer.classList.contains('active')) {
                this.closeModal();
            }
        });

        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    initializeAnimations() {
        // Initialize intersection observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        // Observe all scroll-animate elements
        document.querySelectorAll('.scroll-animate, .scroll-animate-left, .scroll-animate-right, .scroll-animate-scale').forEach(el => {
            observer.observe(el);
        });
    }

    setupScrollAnimations() {
        // Add scroll-animate classes to elements
        const elementsToAnimate = [
            '.section-header',
            '.auction-card',
            '.category-card',
            '.vendor-card',
            '.feature-card',
            '.testimonial-card',
            '.step'
        ];

        elementsToAnimate.forEach(selector => {
            document.querySelectorAll(selector).forEach((el, index) => {
                el.classList.add('scroll-animate');
                el.style.animationDelay = `${index * 0.1}s`;
            });
        });
    }

    createParticles() {
        const particlesContainer = document.getElementById('heroParticles');
        if (!particlesContainer) return;

        const particleCount = 50;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 4 + 's';
            particle.style.animationDuration = (Math.random() * 3 + 4) + 's';
            
            const size = Math.random() * 4 + 2;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particle.style.background = `rgba(99, 102, 241, ${Math.random() * 0.5 + 0.1})`;
            particle.style.borderRadius = '50%';
            
            particlesContainer.appendChild(particle);
        }
    }

    loadSampleAuctions() {
        const auctionsGrid = document.getElementById('auctionsGrid');
        if (!auctionsGrid) return;

        const sampleAuctions = [
            {
                id: 1,
                title: 'Vintage Rolex Submariner',
                currentBid: 12500,
                bids: 34,
                watchers: 892,
                timeLeft: '02:45:30',
                image: 'rolex-submariner-vintage-1960',
                category: 'electronics'
            },
            {
                id: 2,
                title: 'MacBook Pro 16" M2 Max',
                currentBid: 2800,
                bids: 18,
                watchers: 456,
                timeLeft: '05:12:15',
                image: 'macbook-pro-m2-max-16',
                category: 'electronics'
            },
            {
                id: 3,
                title: 'Original Abstract Painting',
                currentBid: 3500,
                bids: 12,
                watchers: 234,
                timeLeft: '01:30:45',
                image: 'abstract-painting-original',
                category: 'art'
            },
            {
                id: 4,
                title: '2020 Tesla Model 3',
                currentBid: 35000,
                bids: 45,
                watchers: 1203,
                timeLeft: '03:20:00',
                image: 'tesla-model-3-2020',
                category: 'vehicles'
            },
            {
                id: 5,
                title: 'Designer Handbag Collection',
                currentBid: 1200,
                bids: 8,
                watchers: 167,
                timeLeft: '04:15:30',
                image: 'designer-handbags-collection',
                category: 'fashion'
            },
            {
                id: 6,
                title: 'Industrial CNC Machine',
                currentBid: 8500,
                bids: 6,
                watchers: 89,
                timeLeft: '06:45:00',
                image: 'industrial-cnc-machine',
                category: 'industrial'
            }
        ];

        auctionsGrid.innerHTML = sampleAuctions.map(auction => this.createAuctionCard(auction)).join('');
        this.initializeCountdowns();
    }

    createAuctionCard(auction) {
        return `
            <div class="auction-card scroll-animate" data-category="${auction.category}">
                <div class="auction-card-image">
                    <img src="https://picsum.photos/seed/${auction.image}/400/300" alt="${auction.title}">
                    <div class="auction-card-timer" data-time="${auction.timeLeft}">
                        <i class="fas fa-clock"></i> ${auction.timeLeft}
                    </div>
                </div>
                <div class="auction-card-body">
                    <h3 class="auction-card-title">${auction.title}</h3>
                    <div class="auction-card-bid">
                        <span class="auction-card-amount">$${auction.currentBid.toLocaleString()}</span>
                        <span class="bid-label">Current Bid</span>
                    </div>
                    <div class="auction-card-stats">
                        <span><i class="fas fa-users"></i> ${auction.bids} bids</span>
                        <span><i class="fas fa-eye"></i> ${auction.watchers} watching</span>
                    </div>
                    <button class="btn btn-primary btn-block" onclick="placeBid(${auction.id})">
                        <i class="fas fa-gavel"></i> Place Bid
                    </button>
                </div>
            </div>
        `;
    }

    filterAuctions(filter) {
        const cards = document.querySelectorAll('.auction-card');
        
        cards.forEach(card => {
            if (filter === 'all') {
                card.style.display = 'block';
            } else {
                // Apply filter logic based on filter type
                // This is a simplified version - in production, you'd have real data
                card.style.display = 'block';
            }
        });
    }

    filterByCategory(category) {
        const cards = document.querySelectorAll('.auction-card');
        
        cards.forEach(card => {
            if (card.dataset.category === category) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });

        // Scroll to auctions section
        document.getElementById('auctions').scrollIntoView({ behavior: 'smooth' });
    }

    switchTab(tabId) {
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.tab === tabId) {
                btn.classList.add('active');
            }
        });

        // Update tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
            if (content.id === tabId) {
                content.classList.add('active');
            }
        });
    }

    initializeCountdowns() {
        const timers = document.querySelectorAll('[data-time]');
        
        timers.forEach(timer => {
            const timeString = timer.dataset.time;
            const parts = timeString.split(':');
            let totalSeconds = parseInt(parts[0]) * 3600 + parseInt(parts[1]) * 60 + parseInt(parts[2]);
            
            setInterval(() => {
                totalSeconds--;
                if (totalSeconds <= 0) {
                    timer.innerHTML = '<i class="fas fa-flag-checkered"></i> Ended';
                    timer.classList.add('ended');
                    return;
                }
                
                const hours = Math.floor(totalSeconds / 3600);
                const minutes = Math.floor((totalSeconds % 3600) / 60);
                const seconds = totalSeconds % 60;
                
                timer.innerHTML = `<i class="fas fa-clock"></i> ${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
                
                // Add warning class when time is low
                if (totalSeconds < 300) { // Less than 5 minutes
                    timer.classList.add('countdown-warning');
                }
            }, 1000);
        });
    }

    subscribeNewsletter(form) {
        const email = form.querySelector('input[type="email"]').value;
        
        if (!email) {
            this.showNotification('Please enter your email address', 'error');
            return;
        }
        
        // Simulate newsletter subscription
        this.showNotification('Successfully subscribed to newsletter!', 'success');
        form.reset();
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type} notification-slide-in`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
            </div>
            <button class="notification-close" onclick="this.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.classList.add('notification-slide-out');
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }

    getNotificationIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }
}

// Modal Functions
function openModal(type) {
    const modalContainer = document.getElementById('modalContainer');
    const modalBody = document.getElementById('modalBody');
    
    if (!modalContainer || !modalBody) return;
    
    let modalContent = '';
    
    switch(type) {
        case 'login':
            modalContent = `
                <div class="modal-header">
                    <h2>Welcome Back</h2>
                    <p>Login to your account</p>
                </div>
                <form class="auth-form" onsubmit="handleLogin(event)">
                    <div class="form-group">
                        <label for="email">Email Address</label>
                        <input type="email" id="email" name="email" required>
                    </div>
                    <div class="form-group">
                        <label for="password">Password</label>
                        <input type="password" id="password" name="password" required>
                    </div>
                    <div class="form-options">
                        <label class="checkbox-label">
                            <input type="checkbox" name="remember">
                            <span>Remember me</span>
                        </label>
                        <a href="#" class="forgot-password">Forgot password?</a>
                    </div>
                    <button type="submit" class="btn btn-primary btn-block">Login</button>
                </form>
                <div class="auth-divider">
                    <span>or</span>
                </div>
                <div class="social-auth">
                    <button class="btn btn-outline btn-block">
                        <i class="fab fa-google"></i> Continue with Google
                    </button>
                    <button class="btn btn-outline btn-block">
                        <i class="fab fa-facebook"></i> Continue with Facebook
                    </button>
                </div>
                <div class="auth-switch">
                    <p>Don't have an account? <a href="#" onclick="openModal('register')">Sign up</a></p>
                </div>
            `;
            break;
            
        case 'register':
            modalContent = `
                <div class="modal-header">
                    <h2>Create Account</h2>
                    <p>Join our auction community</p>
                </div>
                <form class="auth-form" onsubmit="handleRegister(event)">
                    <div class="form-group">
                        <label for="fullName">Full Name</label>
                        <input type="text" id="fullName" name="fullName" required>
                    </div>
                    <div class="form-group">
                        <label for="email">Email Address</label>
                        <input type="email" id="email" name="email" required>
                    </div>
                    <div class="form-group">
                        <label for="password">Password</label>
                        <input type="password" id="password" name="password" required>
                    </div>
                    <div class="form-group">
                        <label for="userType">I want to</label>
                        <select id="userType" name="userType" required>
                            <option value="">Select your role</option>
                            <option value="buyer">Buy items</option>
                            <option value="vendor">Sell items</option>
                            <option value="both">Buy and sell</option>
                        </select>
                    </div>
                    <div class="form-options">
                        <label class="checkbox-label">
                            <input type="checkbox" name="terms" required>
                            <span>I agree to the Terms of Service</span>
                        </label>
                    </div>
                    <button type="submit" class="btn btn-primary btn-block">Create Account</button>
                </form>
                <div class="auth-switch">
                    <p>Already have an account? <a href="#" onclick="openModal('login')">Login</a></p>
                </div>
            `;
            break;
            
        case 'vendor-register':
            modalContent = `
                <div class="modal-header">
                    <h2>Become a Vendor</h2>
                    <p>Start selling on AuctionHub</p>
                </div>
                <form class="auth-form" onsubmit="handleVendorRegister(event)">
                    <div class="form-group">
                        <label for="storeName">Store Name</label>
                        <input type="text" id="storeName" name="storeName" required>
                    </div>
                    <div class="form-group">
                        <label for="storeDescription">Store Description</label>
                        <textarea id="storeDescription" name="storeDescription" rows="3"></textarea>
                    </div>
                    <div class="form-group">
                        <label for="category">Primary Category</label>
                        <select id="category" name="category" required>
                            <option value="">Select category</option>
                            <option value="electronics">Electronics</option>
                            <option value="vehicles">Vehicles</option>
                            <option value="art">Art & Collectibles</option>
                            <option value="fashion">Fashion</option>
                            <option value="industrial">Industrial Equipment</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="email">Business Email</label>
                        <input type="email" id="email" name="email" required>
                    </div>
                    <div class="form-group">
                        <label for="phone">Phone Number</label>
                        <input type="tel" id="phone" name="phone" required>
                    </div>
                    <div class="form-options">
                        <label class="checkbox-label">
                            <input type="checkbox" name="verify" required>
                            <span>I want to verify my business (recommended)</span>
                        </label>
                    </div>
                    <button type="submit" class="btn btn-primary btn-block">Create Vendor Account</button>
                </form>
            `;
            break;
    }
    
    modalBody.innerHTML = modalContent;
    modalContainer.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modalContainer = document.getElementById('modalContainer');
    if (modalContainer) {
        modalContainer.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function handleLogin(event) {
    event.preventDefault();
    // Simulate login
    auctionHub.showNotification('Login successful! Redirecting...', 'success');
    setTimeout(() => {
        closeModal();
        // In a real app, redirect to dashboard
    }, 1500);
}

function handleRegister(event) {
    event.preventDefault();
    // Simulate registration
    auctionHub.showNotification('Account created successfully!', 'success');
    setTimeout(() => {
        closeModal();
    }, 1500);
}

function handleVendorRegister(event) {
    event.preventDefault();
    // Simulate vendor registration
    auctionHub.showNotification('Vendor account created! Redirecting to dashboard...', 'success');
    setTimeout(() => {
        closeModal();
        // Redirect to vendor dashboard
        window.location.href = 'vendor/dashboard.html';
    }, 1500);
}

function placeBid(auctionId) {
    // Simulate bid placement
    auctionHub.showNotification('Bid placed successfully!', 'success');
    
    // Update bid count (in real app, this would be handled by backend)
    const bidButton = event.target;
    bidButton.innerHTML = '<i class="fas fa-check"></i> Bid Placed';
    bidButton.classList.add('btn-success');
    bidButton.disabled = true;
}

// Initialize the app
let auctionHub;
document.addEventListener('DOMContentLoaded', () => {
    auctionHub = new AuctionHub();
});

// Add notification styles dynamically
const notificationStyles = `
<style>
.notification {
    position: fixed;
    top: 20px;
    right: 20px;
    background: white;
    border-radius: 0.5rem;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    z-index: 3000;
    max-width: 400px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem;
    border-left: 4px solid var(--primary-color);
}

.notification-success {
    border-left-color: var(--success-color);
}

.notification-error {
    border-left-color: var(--danger-color);
}

.notification-warning {
    border-left-color: var(--warning-color);
}

.notification-content {
    display: flex;
    align-items: center;
    gap: 0.75rem;
}

.notification-content i {
    font-size: 1.25rem;
}

.notification-success .notification-content i {
    color: var(--success-color);
}

.notification-error .notification-content i {
    color: var(--danger-color);
}

.notification-warning .notification-content i {
    color: var(--warning-color);
}

.notification-close {
    background: none;
    border: none;
    color: var(--text-secondary);
    cursor: pointer;
    padding: 0.25rem;
}

.notification-close:hover {
    color: var(--text-primary);
}

.modal-header {
    text-align: center;
    margin-bottom: 2rem;
}

.modal-header h2 {
    margin-bottom: 0.5rem;
}

.auth-form .form-group {
    margin-bottom: 1.5rem;
}

.auth-form label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 600;
}

.auth-form input,
.auth-form select,
.auth-form textarea {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid var(--border-color);
    border-radius: 0.5rem;
    font-size: 1rem;
}

.auth-form input:focus,
.auth-form select:focus,
.auth-form textarea:focus {
    outline: none;
    border-color: var(--primary-color);
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.form-options {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
    font-size: 0.875rem;
}

.checkbox-label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
}

.checkbox-label input[type="checkbox"] {
    width: auto;
}

.forgot-password {
    color: var(--primary-color);
    text-decoration: none;
}

.forgot-password:hover {
    text-decoration: underline;
}

.auth-divider {
    text-align: center;
    margin: 1.5rem 0;
    position: relative;
}

.auth-divider::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 0;
    right: 0;
    height: 1px;
    background: var(--border-color);
}

.auth-divider span {
    background: white;
    padding: 0 1rem;
    position: relative;
    color: var(--text-secondary);
}

.social-auth {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    margin-bottom: 1.5rem;
}

.auth-switch {
    text-align: center;
    font-size: 0.875rem;
}

.auth-switch a {
    color: var(--primary-color);
    text-decoration: none;
    font-weight: 600;
}

.auth-switch a:hover {
    text-decoration: underline;
}

.navbar.scrolled {
    background: rgba(255, 255, 255, 0.98);
    box-shadow: var(--shadow-md);
}

.btn-success {
    background: var(--success-color);
    color: white;
}

.auction-card-timer.ended {
    background: var(--success-color);
    color: white;
}
</style>
`;

document.head.insertAdjacentHTML('beforeend', notificationStyles);
