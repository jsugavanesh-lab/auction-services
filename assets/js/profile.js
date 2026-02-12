// Profile Management JavaScript
class ProfileManager {
    constructor() {
        this.currentSection = 'personal-info';
        this.init();
    }

    init() {
        this.loadUserProfile();
        this.setupEventListeners();
        this.initializeAnimations();
    }

    loadUserProfile() {
        // Load user data from localStorage or API
        const userData = JSON.parse(localStorage.getItem('userData')) || {
            name: 'John Doe',
            email: 'john.doe@example.com',
            phone: '+1 (555) 123-4567',
            bio: 'Passionate collector of vintage items and electronics. Always looking for unique pieces.',
            avatar: 'https://picsum.photos/seed/profile-user-default-456/150/150',
            role: 'buyer',
            stats: {
                activeBids: 24,
                itemsWon: 156,
                rating: 4.8
            }
        };

        this.updateProfileDisplay(userData);
    }

    updateProfileDisplay(userData) {
        document.getElementById('profileName').textContent = userData.name;
        document.getElementById('profileEmail').textContent = userData.email;
        document.getElementById('userRoleBadge').textContent = userData.role.charAt(0).toUpperCase() + userData.role.slice(1);
        
        // Update avatar
        const avatarImg = document.querySelector('.profile-avatar img');
        if (avatarImg) {
            avatarImg.src = userData.avatar;
        }

        // Update stats
        const statValues = document.querySelectorAll('.stat-value');
        if (statValues.length >= 3) {
            statValues[0].textContent = userData.stats.activeBids;
            statValues[1].textContent = userData.stats.itemsWon;
            statValues[2].textContent = userData.stats.rating;
        }

        // Update form fields
        document.getElementById('firstName').value = userData.name.split(' ')[0];
        document.getElementById('lastName').value = userData.name.split(' ')[1] || '';
        document.getElementById('email').value = userData.email;
        document.getElementById('phone').value = userData.phone;
        document.getElementById('bio').value = userData.bio;
    }

    setupEventListeners() {
        // Profile form submission
        const personalInfoForm = document.getElementById('personalInfoForm');
        if (personalInfoForm) {
            personalInfoForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.savePersonalInfo();
            });
        }

        // Notification form submission
        const notificationForm = document.querySelector('.notification-form');
        if (notificationForm) {
            notificationForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveNotificationPreferences();
            });
        }

        // Bidding history filters
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.filterBiddingHistory(btn.dataset.filter);
                // Update active state
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    }

    initializeAnimations() {
        // Animate profile cards on scroll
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

        // Observe all content sections
        document.querySelectorAll('.content-section').forEach(section => {
            observer.observe(section);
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
        
        const activeMenuItem = document.querySelector(`[href="#${sectionId}"]`);
        if (activeMenuItem) {
            activeMenuItem.classList.add('active');
        }

        this.currentSection = sectionId;
    }

    savePersonalInfo() {
        const formData = new FormData(document.getElementById('personalInfoForm'));
        const userData = {
            name: `${formData.get('firstName')} ${formData.get('lastName')}`,
            email: formData.get('email'),
            phone: formData.get('phone'),
            bio: formData.get('bio')
        };

        // Save to localStorage (in real app, this would be an API call)
        localStorage.setItem('userData', JSON.stringify(userData));
        
        // Update display
        this.updateProfileDisplay(userData);
        
        // Show success notification
        showNotification('Profile updated successfully!', 'success');
    }

    saveNotificationPreferences() {
        const formData = new FormData(document.querySelector('.notification-form'));
        const preferences = {};
        
        for (let [key, value] of formData.entries()) {
            preferences[key] = value === 'on';
        }

        // Save preferences (in real app, this would be an API call)
        localStorage.setItem('notificationPreferences', JSON.stringify(preferences));
        
        showNotification('Notification preferences saved!', 'success');
    }

    filterBiddingHistory(filter) {
        const bidItems = document.querySelectorAll('.bid-item');
        
        bidItems.forEach(item => {
            const statusElement = item.querySelector('span[class^="status-"]');
            if (statusElement) {
                const status = statusElement.className.replace('status-', '');
                
                if (filter === 'all' || status === filter) {
                    item.style.display = 'flex';
                    item.classList.add('animate-fade-in');
                } else {
                    item.style.display = 'none';
                }
            }
        });
    }

    // Address management
    addAddress() {
        showNotification('Add address form would open here', 'info');
    }

    editAddress(id) {
        showNotification(`Edit address ${id} form would open here`, 'info');
    }

    deleteAddress(id) {
        if (confirm('Are you sure you want to delete this address?')) {
            showNotification(`Address ${id} deleted`, 'success');
        }
    }

    // Payment method management
    addPaymentMethod() {
        showNotification('Add payment method form would open here', 'info');
    }

    editPayment(id) {
        showNotification(`Edit payment method ${id} form would open here`, 'info');
    }

    deletePayment(id) {
        if (confirm('Are you sure you want to delete this payment method?')) {
            showNotification(`Payment method ${id} deleted`, 'success');
        }
    }

    // Watchlist management
    removeFromWatchlist(id) {
        if (confirm('Remove this item from your watchlist?')) {
            const item = document.querySelector(`.watchlist-item:nth-child(${id})`);
            if (item) {
                item.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => item.remove(), 300);
            }
            showNotification('Item removed from watchlist', 'success');
        }
    }

    // Security settings
    changePassword() {
        showNotification('Change password form would open here', 'info');
    }

    setup2FA() {
        showNotification('2FA setup process would start here', 'info');
    }

    viewLoginHistory() {
        showNotification('Login history would be displayed here', 'info');
    }

    privacySettings() {
        showNotification('Privacy settings panel would open here', 'info');
    }

    // Avatar management
    changeAvatar() {
        // In a real app, this would open a file picker or camera
        const newAvatarUrl = `https://picsum.photos/seed/profile-avatar-updated-${Date.now()}/150/150`;
        const userData = JSON.parse(localStorage.getItem('userData')) || {};
        userData.avatar = newAvatarUrl;
        localStorage.setItem('userData', JSON.stringify(userData));
        
        const avatarImg = document.querySelector('.profile-avatar img');
        if (avatarImg) {
            avatarImg.src = newAvatarUrl;
        }
        
        showNotification('Avatar updated successfully!', 'success');
    }
}

// Global functions for onclick handlers
function showSection(sectionId) {
    if (window.profileManager) {
        window.profileManager.showSection(sectionId);
    }
}

function changeAvatar() {
    if (window.profileManager) {
        window.profileManager.changeAvatar();
    }
}

function addAddress() {
    if (window.profileManager) {
        window.profileManager.addAddress();
    }
}

function editAddress(id) {
    if (window.profileManager) {
        window.profileManager.editAddress(id);
    }
}

function deleteAddress(id) {
    if (window.profileManager) {
        window.profileManager.deleteAddress(id);
    }
}

function addPaymentMethod() {
    if (window.profileManager) {
        window.profileManager.addPaymentMethod();
    }
}

function editPayment(id) {
    if (window.profileManager) {
        window.profileManager.editPayment(id);
    }
}

function deletePayment(id) {
    if (window.profileManager) {
        window.profileManager.deletePayment(id);
    }
}

function removeFromWatchlist(id) {
    if (window.profileManager) {
        window.profileManager.removeFromWatchlist(id);
    }
}

function changePassword() {
    if (window.profileManager) {
        window.profileManager.changePassword();
    }
}

function setup2FA() {
    if (window.profileManager) {
        window.profileManager.setup2FA();
    }
}

function viewLoginHistory() {
    if (window.profileManager) {
        window.profileManager.viewLoginHistory();
    }
}

function privacySettings() {
    if (window.profileManager) {
        window.profileManager.privacySettings();
    }
}

function resetForm(formId) {
    document.getElementById(formId).reset();
    showNotification('Form reset', 'info');
}

// Initialize profile manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.profileManager = new ProfileManager();
});

// Utility function for notifications (if not already defined)
if (typeof showNotification === 'undefined') {
    function showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type} animate-slide-in`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
                <span>${message}</span>
            </div>
            <button class="notification-close" onclick="this.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        `;

        // Add to page
        document.body.appendChild(notification);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    }
}
