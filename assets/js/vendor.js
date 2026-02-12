// Vendor Dashboard JavaScript
class VendorManager {
    constructor() {
        this.currentSection = 'overview';
        this.listings = [];
        this.orders = [];
        this.init();
    }

    init() {
        this.loadVendorData();
        this.setupEventListeners();
        this.initializeAnimations();
    }

    loadVendorData() {
        // Load vendor data from localStorage or API
        const vendorData = JSON.parse(localStorage.getItem('vendorData')) || {
            storeName: 'TechGadgets Pro',
            storeEmail: 'support@techgadgetspro.com',
            storeDescription: 'Premium electronics and gadgets auction specialist',
            stats: {
                totalRevenue: 45678,
                activeListings: 156,
                totalOrders: 89,
                totalCustomers: 1234
            },
            verification: {
                business: 'pending',
                email: 'completed',
                phone: 'pending'
            }
        };

        this.updateVendorDisplay(vendorData);
        this.loadSampleListings();
        this.loadSampleOrders();
    }

    updateVendorDisplay(data) {
        // Update vendor info in sidebar
        const vendorName = document.querySelector('.vendor-details h3');
        if (vendorName) vendorName.textContent = data.storeName;

        // Update stats cards
        const statValues = document.querySelectorAll('.stat-info h4');
        if (statValues.length >= 4) {
            statValues[0].textContent = `$${data.stats.totalRevenue.toLocaleString()}`;
            statValues[1].textContent = data.stats.activeListings;
            statValues[2].textContent = data.stats.totalOrders;
            statValues[3].textContent = data.stats.totalCustomers.toLocaleString()}`;
        }
    }

    loadSampleListings() {
        this.listings = [
            {
                id: 1,
                title: 'Vintage Rolex Submariner',
                currentBid: 2450,
                timeLeft: '2h 15m',
                bids: 12,
                status: 'active',
                image: 'vendor-rolex-listing-789'
            },
            {
                id: 2,
                title: 'MacBook Pro 16" M2 Max',
                currentBid: 2800,
                timeLeft: '5h 30m',
                bids: 8,
                status: 'active',
                image: 'vendor-macbook-listing-456'
            },
            {
                id: 3,
                title: 'iPhone 14 Pro Max',
                currentBid: 1200,
                timeLeft: '1d 3h',
                bids: 15,
                status: 'active',
                image: 'vendor-iphone-listing-123'
            }
        ];
    }

    loadSampleOrders() {
        this.orders = [
            {
                id: '12345',
                customer: 'Sarah Johnson',
                customerEmail: 'sarah.j@email.com',
                status: 'processing',
                items: [
                    {
                        title: 'Vintage Rolex Submariner',
                        finalBid: 2450,
                        image: 'order-rolex-789'
                    }
                ],
                date: new Date().toISOString()
            },
            {
                id: '12346',
                customer: 'Mike Chen',
                customerEmail: 'mike.c@email.com',
                status: 'completed',
                items: [
                    {
                        title: 'MacBook Pro 16" M2 Max',
                        finalBid: 2800,
                        image: 'order-macbook-456'
                    }
                ],
                date: new Date(Date.now() - 86400000).toISOString()
            }
        ];
    }

    setupEventListeners() {
        // Settings form submission
        const settingsForm = document.querySelector('.settings-form');
        if (settingsForm) {
            settingsForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveSettings();
            });
        }

        // Order filters
        const orderFilters = document.querySelectorAll('.orders-filters .filter-btn');
        orderFilters.forEach(btn => {
            btn.addEventListener('click', () => {
                this.filterOrders(btn.dataset.filter);
                orderFilters.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    }

    initializeAnimations() {
        // Animate cards on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fade-in');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.stat-card, .activity-item, .listing-card, .order-card').forEach(card => {
            observer.observe(card);
        });
    }

    showSection(sectionId) {
        // Hide all sections
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });

        // Show selected section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
        }

        // Update menu active state
        document.querySelectorAll('.menu-item').forEach(item => {
            item.classList.remove('active');
        });
        
        const activeMenuItem = document.querySelector('[href="#' + sectionId + '"]');
        if (activeMenuItem) {
            activeMenuItem.classList.add('active');
        }

        this.currentSection = sectionId;
    }

    // Listings Management
    addNewListing() {
        showNotification('Add new listing form would open here', 'info');
    }

    filterListings(filter) {
        const listingCards = document.querySelectorAll('.listing-card');
        
        listingCards.forEach(card => {
            const status = card.querySelector('.listing-status').textContent.toLowerCase();
            if (filter === 'all' || status === filter) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    editListing(id) {
        showNotification('Edit listing ' + id + ' form would open here', 'info');
    }

    viewListing(id) {
        showNotification('View listing ' + id + ' details', 'info');
    }

    endListing(id) {
        if (confirm('Are you sure you want to end this auction?')) {
            showNotification('Listing ' + id + ' ended', 'success');
        }
    }

    // Orders Management
    filterOrders(filter) {
        const orderCards = document.querySelectorAll('.order-card');
        
        orderCards.forEach(card => {
            const status = card.querySelector('.order-status').textContent.toLowerCase();
            if (filter === 'all' || status === filter) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    markAsShipped(orderId) {
        const order = this.orders.find(o => o.id === orderId);
        if (order) {
            order.status = 'shipped';
            showNotification('Order ' + orderId + ' marked as shipped', 'success');
            this.updateOrderDisplay(orderId);
        }
    }

    updateOrderDisplay(orderId) {
        const orderCard = document.querySelector('[data-order-id="' + orderId + '"] .order-status');
        if (orderCard) {
            orderCard.textContent = 'Shipped';
            orderCard.className = 'order-status shipped';
        }
    }

    viewOrderDetails(orderId) {
        showNotification('Order ' + orderId + ' details would open here', 'info');
    }

    // Customer Management
    viewCustomerOrders(customerEmail) {
        showNotification('View orders for ' + customerEmail, 'info');
    }

    sendMessage(customerEmail) {
        showNotification('Message composer for ' + customerEmail, 'info');
    }

    // Settings Management
    saveSettings() {
        const formData = new FormData(document.querySelector('.settings-form'));
        const settings = {
            storeName: formData.get('storeName'),
            storeDescription: formData.get('storeDescription'),
            storeEmail: formData.get('storeEmail')
        };

        // Save to localStorage (in real app, this would be an API call)
        localStorage.setItem('vendorData', JSON.stringify(settings));
        
        showNotification('Settings saved successfully!', 'success');
    }

    // KYC/Verification Management
    completeVerification() {
        showNotification('KYC verification process would start here', 'info');
    }

    uploadDocument(type) {
        showNotification('Upload ' + type + ' document', 'info');
    }

    // Analytics
    loadAnalytics() {
        // In a real app, this would fetch analytics data from API
        showNotification('Analytics data loaded', 'info');
    }

    // Notifications
    showNotification(message, type = 'info') {
        if (window.showNotification) {
            window.showNotification(message, type);
        } else {
            console.log(type.toUpperCase() + ': ' + message);
        }
    }
}

// Global functions for onclick handlers
function showSection(sectionId) {
    if (window.vendorManager) {
        window.vendorManager.showSection(sectionId);
    }
}

function addNewListing() {
    if (window.vendorManager) {
        window.vendorManager.addNewListing();
    }
}

function filterListings(filter) {
    if (window.vendorManager) {
        window.vendorManager.filterListings(filter);
    }
}

function editListing(id) {
    if (window.vendorManager) {
        window.vendorManager.editListing(id);
    }
}

function viewListing(id) {
    if (window.vendorManager) {
        window.vendorManager.viewListing(id);
    }
}

function endListing(id) {
    if (window.vendorManager) {
        window.vendorManager.endListing(id);
    }
}

function markAsShipped(orderId) {
    if (window.vendorManager) {
        window.vendorManager.markAsShipped(orderId);
    }
}

function viewOrderDetails(orderId) {
    if (window.vendorManager) {
        window.vendorManager.viewOrderDetails(orderId);
    }
}

function viewCustomerOrders(customerEmail) {
    if (window.vendorManager) {
        window.vendorManager.viewCustomerOrders(customerEmail);
    }
}

function sendMessage(customerEmail) {
    if (window.vendorManager) {
        window.vendorManager.sendMessage(customerEmail);
    }
}

function completeVerification() {
    if (window.vendorManager) {
        window.vendorManager.completeVerification();
    }
}

// User menu toggle
function toggleUserMenu() {
    const dropdown = document.getElementById('userDropdown');
    if (dropdown) {
        dropdown.classList.toggle('active');
    }
}

// Close dropdowns when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.user-menu')) {
        const dropdowns = document.querySelectorAll('.user-dropdown');
        dropdowns.forEach(dropdown => {
            dropdown.classList.remove('active');
        });
    }
});

// Initialize vendor manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.vendorManager = new VendorManager();
});

// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('userData');
        localStorage.removeItem('vendorData');
        window.location.href = '../auth/login.html';
    }
}
