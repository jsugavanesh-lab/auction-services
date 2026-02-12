// Authentication System JavaScript
class AuthSystem {
    constructor() {
        this.currentUser = null;
        this.sessionTimeout = null;
        this.init();
    }

    init() {
        this.checkAuthStatus();
        this.setupSessionManagement();
        this.initializeSocialAuth();
    }

    checkAuthStatus() {
        const token = localStorage.getItem('authToken');
        const userData = localStorage.getItem('userData');
        
        if (token && userData) {
            this.currentUser = JSON.parse(userData);
            this.updateUIForAuthenticatedUser();
            this.startSessionTimer();
        }
    }

    setupSessionManagement() {
        // Auto-logout after inactivity
        document.addEventListener('mousemove', () => this.resetSessionTimer());
        document.addEventListener('keypress', () => this.resetSessionTimer());
        document.addEventListener('click', () => this.resetSessionTimer());
        document.addEventListener('scroll', () => this.resetSessionTimer());
    }

    resetSessionTimer() {
        clearTimeout(this.sessionTimeout);
        this.sessionTimeout = setTimeout(() => {
            this.logout('Session expired due to inactivity');
        }, 30 * 60 * 1000); // 30 minutes
    }

    startSessionTimer() {
        this.resetSessionTimer();
    }

    updateUIForAuthenticatedUser() {
        // Update navigation
        const navActions = document.querySelector('.nav-actions');
        if (navActions && this.currentUser) {
            navActions.innerHTML = `
                <div class="user-menu">
                    <button class="user-avatar" onclick="toggleUserMenu()">
                        <img src="${this.currentUser.avatar || `https://picsum.photos/seed/${this.currentUser.id}/40/40`}" alt="${this.currentUser.name}">
                        <i class="fas fa-chevron-down"></i>
                    </button>
                    <div class="user-dropdown" id="userDropdown">
                        <a href="auth/profile.html"><i class="fas fa-user"></i> Profile</a>
                        <a href="auth/dashboard.html"><i class="fas fa-tachometer-alt"></i> Dashboard</a>
                        <a href="auth/settings.html"><i class="fas fa-cog"></i> Settings</a>
                        <hr>
                        <a href="#" onclick="authSystem.logout()"><i class="fas fa-sign-out-alt"></i> Logout</a>
                    </div>
                </div>
            `;
        }

        // Update auth buttons
        const authButtons = document.querySelectorAll('.nav-actions .btn');
        authButtons.forEach(btn => {
            if (btn.textContent.includes('Login') || btn.textContent.includes('Register')) {
                btn.style.display = 'none';
            }
        });
    }

    async login(email, password, remember = false) {
        try {
            // Show loading state
            this.showLoading('loginForm');

            // Simulate API call
            const response = await this.mockLoginAPI(email, password);
            
            if (response.success) {
                // Store auth data
                localStorage.setItem('authToken', response.token);
                localStorage.setItem('userData', JSON.stringify(response.user));
                
                if (remember) {
                    localStorage.setItem('rememberMe', 'true');
                }

                this.currentUser = response.user;
                this.updateUIForAuthenticatedUser();
                this.startSessionTimer();

                // Show success message
                this.showNotification('Login successful! Welcome back.', 'success');

                // Redirect based on user role
                setTimeout(() => {
                    this.redirectAfterLogin();
                }, 1500);

            } else {
                throw new Error(response.message || 'Login failed');
            }

        } catch (error) {
            this.showNotification(error.message, 'error');
            this.hideLoading('loginForm');
        }
    }

    async register(userData) {
        try {
            // Show loading state
            this.showLoading('registerForm');

            // Validate form data
            const validation = this.validateRegistrationData(userData);
            if (!validation.valid) {
                throw new Error(validation.message);
            }

            // Simulate API call
            const response = await this.mockRegisterAPI(userData);
            
            if (response.success) {
                // Store auth data
                localStorage.setItem('authToken', response.token);
                localStorage.setItem('userData', JSON.stringify(response.user));

                this.currentUser = response.user;
                this.updateUIForAuthenticatedUser();
                this.startSessionTimer();

                // Show success message
                this.showNotification('Account created successfully! Welcome to AuctionHub.', 'success');

                // Redirect
                setTimeout(() => {
                    this.redirectAfterLogin();
                }, 1500);

            } else {
                throw new Error(response.message || 'Registration failed');
            }

        } catch (error) {
            this.showNotification(error.message, 'error');
            this.hideLoading('registerForm');
        }
    }

    logout(message = 'You have been logged out successfully') {
        // Clear auth data
        localStorage.removeItem('authToken');
        localStorage.removeItem('userData');
        localStorage.removeItem('rememberMe');

        this.currentUser = null;
        clearTimeout(this.sessionTimeout);

        // Show notification
        this.showNotification(message, 'info');

        // Redirect to home
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    }

    redirectAfterLogin() {
        const userRole = this.currentUser.role;
        const returnUrl = new URLSearchParams(window.location.search).get('return') || 'index.html';

        // Redirect based on user role
        if (userRole === 'vendor') {
            window.location.href = 'vendor/dashboard.html';
        } else if (userRole === 'admin') {
            window.location.href = 'admin/dashboard.html';
        } else {
            window.location.href = returnUrl;
        }
    }

    validateRegistrationData(data) {
        // Check required fields
        const required = ['firstName', 'lastName', 'email', 'password', 'confirmPassword', 'userType'];
        for (const field of required) {
            if (!data[field]) {
                return { valid: false, message: `${field.charAt(0).toUpperCase() + field.slice(1)} is required` };
            }
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            return { valid: false, message: 'Please enter a valid email address' };
        }

        // Password validation
        if (data.password.length < 8) {
            return { valid: false, message: 'Password must be at least 8 characters long' };
        }

        if (data.password !== data.confirmPassword) {
            return { valid: false, message: 'Passwords do not match' };
        }

        // Phone validation
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (data.phone && !phoneRegex.test(data.phone)) {
            return { valid: false, message: 'Please enter a valid phone number' };
        }

        return { valid: true };
    }

    validateLoginData(email, password) {
        if (!email || !password) {
            return { valid: false, message: 'Please enter both email and password' };
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return { valid: false, message: 'Please enter a valid email address' };
        }

        return { valid: true };
    }

    // Mock API calls (replace with real API endpoints)
    async mockLoginAPI(email, password) {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Mock user database
        const users = [
            {
                id: 1,
                firstName: 'John',
                lastName: 'Doe',
                email: 'john@example.com',
                password: 'password123',
                role: 'buyer',
                verified: true,
                avatar: 'https://picsum.photos/seed/user1/150/150'
            },
            {
                id: 2,
                firstName: 'Jane',
                lastName: 'Smith',
                email: 'jane@example.com',
                password: 'password123',
                role: 'vendor',
                verified: true,
                avatar: 'https://picsum.photos/seed/user2/150/150'
            },
            {
                id: 3,
                firstName: 'Admin',
                lastName: 'User',
                email: 'admin@example.com',
                password: 'admin123',
                role: 'admin',
                verified: true,
                avatar: 'https://picsum.photos/seed/admin/150/150'
            }
        ];

        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            return {
                success: true,
                token: 'mock-jwt-token-' + Date.now(),
                user: {
                    id: user.id,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    email: user.email,
                    role: user.role,
                    verified: user.verified,
                    avatar: user.avatar,
                    name: `${user.firstName} ${user.lastName}`
                }
            };
        } else {
            return {
                success: false,
                message: 'Invalid email or password'
            };
        }
    }

    async mockRegisterAPI(userData) {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Check if email already exists
        if (userData.email === 'john@example.com') {
            return {
                success: false,
                message: 'Email address already registered'
            };
        }

        // Create new user
        const newUser = {
            id: Date.now(),
            firstName: userData.firstName,
            lastName: userData.lastName,
            email: userData.email,
            phone: userData.phone,
            role: userData.userType === 'both' ? 'buyer' : userData.userType,
            verified: false,
            avatar: `https://picsum.photos/seed/user${Date.now()}/150/150`,
            name: `${userData.firstName} ${userData.lastName}`,
            createdAt: new Date().toISOString()
        };

        return {
            success: true,
            token: 'mock-jwt-token-' + Date.now(),
            user: newUser
        };
    }

    // Social Authentication
    initializeSocialAuth() {
        // Initialize Google Sign-In (if available)
        if (typeof gapi !== 'undefined') {
            gapi.load('auth2', () => {
                gapi.auth2.init({
                    client_id: 'your-google-client-id'
                });
            });
        }
    }

    async socialLogin(provider) {
        try {
            this.showNotification(`Connecting to ${provider}...`, 'info');

            // Simulate social login
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Mock social user data
            const socialUser = {
                id: Date.now(),
                firstName: 'Social',
                lastName: 'User',
                email: `user@${provider}.com`,
                role: 'buyer',
                verified: true,
                avatar: `https://picsum.photos/seed/social${Date.now()}/150/150`,
                name: `Social User`,
                provider: provider
            };

            // Store auth data
            localStorage.setItem('authToken', 'social-token-' + Date.now());
            localStorage.setItem('userData', JSON.stringify(socialUser));

            this.currentUser = socialUser;
            this.updateUIForAuthenticatedUser();
            this.startSessionTimer();

            this.showNotification(`Successfully connected with ${provider}!`, 'success');

            setTimeout(() => {
                this.redirectAfterLogin();
            }, 1500);

        } catch (error) {
            this.showNotification(`Failed to connect with ${provider}`, 'error');
        }
    }

    // Password Reset
    async requestPasswordReset(email) {
        try {
            this.showLoading('forgotPasswordForm');

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            this.showNotification('Password reset link sent to your email', 'success');
            this.hideLoading('forgotPasswordForm');

            // Redirect to login after delay
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);

        } catch (error) {
            this.showNotification('Failed to send reset link', 'error');
            this.hideLoading('forgotPasswordForm');
        }
    }

    // Utility methods
    showLoading(formId) {
        const form = document.getElementById(formId);
        if (form) {
            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            }
        }
    }

    hideLoading(formId) {
        const form = document.getElementById(formId);
        if (form) {
            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = submitBtn.getAttribute('data-original-text') || 'Submit';
            }
        }
    }

    showNotification(message, type = 'info') {
        if (window.auctionHub) {
            window.auctionHub.showNotification(message, type);
        } else {
            // Fallback notification
            const notification = document.createElement('div');
            notification.className = `notification notification-${type}`;
            notification.textContent = message;
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: white;
                padding: 1rem 1.5rem;
                border-radius: 0.5rem;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                z-index: 9999;
                animation: slideInRight 0.3s ease-out;
            `;
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.animation = 'slideOutRight 0.3s ease-out';
                setTimeout(() => notification.remove(), 300);
            }, 3000);
        }
    }

    // Check if user is authenticated
    isAuthenticated() {
        return this.currentUser !== null;
    }

    // Get current user
    getCurrentUser() {
        return this.currentUser;
    }

    // Check user role
    hasRole(role) {
        return this.currentUser && this.currentUser.role === role;
    }

    // Check if user is verified
    isVerified() {
        return this.currentUser && this.currentUser.verified;
    }
}

// Global auth system instance
let authSystem;

// Initialize auth system
document.addEventListener('DOMContentLoaded', () => {
    authSystem = new AuthSystem();
});

// Form handlers
async function handleLogin(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const email = formData.get('email');
    const password = formData.get('password');
    const remember = formData.get('remember');

    const validation = authSystem.validateLoginData(email, password);
    if (!validation.valid) {
        authSystem.showNotification(validation.message, 'error');
        return;
    }

    await authSystem.login(email, password, remember);
}

async function handleRegister(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    const userData = {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        password: formData.get('password'),
        confirmPassword: formData.get('confirmPassword'),
        userType: formData.get('userType'),
        newsletter: formData.get('newsletter'),
        terms: formData.get('terms')
    };

    await authSystem.register(userData);
}

async function handleForgotPassword(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const email = formData.get('email');

    if (!email) {
        authSystem.showNotification('Please enter your email address', 'error');
        return;
    }

    await authSystem.requestPasswordReset(email);
}

// Utility functions
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const toggle = input.nextElementSibling;
    
    if (input.type === 'password') {
        input.type = 'text';
        toggle.innerHTML = '<i class="far fa-eye-slash"></i>';
    } else {
        input.type = 'password';
        toggle.innerHTML = '<i class="far fa-eye"></i>';
    }
}

function toggleUserMenu() {
    const dropdown = document.getElementById('userDropdown');
    if (dropdown) {
        dropdown.classList.toggle('active');
    }
}

function logout() {
    authSystem.logout();
}

function socialLogin(provider) {
    authSystem.socialLogin(provider);
}

function checkPasswordStrength() {
    const password = document.getElementById('password').value;
    const strengthIndicator = document.getElementById('passwordStrength');
    
    if (!strengthIndicator) return;

    let strength = 0;
    
    // Length check
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    
    // Character variety checks
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;

    // Update strength indicator
    const strengthLevels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];
    const strengthColors = ['#ef4444', '#f59e0b', '#eab308', '#84cc16', '#22c55e', '#10b981'];
    
    strengthIndicator.textContent = strengthLevels[strength] || 'Very Weak';
    strengthIndicator.style.color = strengthColors[strength] || '#ef4444';
    strengthIndicator.style.display = 'block';
}

// Close dropdowns when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.user-menu')) {
        const dropdown = document.getElementById('userDropdown');
        if (dropdown) {
            dropdown.classList.remove('active');
        }
    }
});

// Add auth-specific styles
const authStyles = `
<style>
.auth-page {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
}

.auth-section {
    min-height: 100vh;
    display: flex;
    align-items: center;
    padding: 2rem 0;
}

.auth-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
}

.auth-visual {
    position: relative;
}

.auth-illustration {
    position: relative;
    height: 500px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 2rem;
    overflow: hidden;
}

.floating-elements {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
}

.floating-card {
    position: absolute;
    width: 80px;
    height: 80px;
    background: rgba(255, 255, 255, 0.2);
    border-radius: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
    color: white;
    backdrop-filter: blur(10px);
}

.floating-card:nth-child(1) {
    top: 20%;
    left: 20%;
}

.floating-card:nth-child(2) {
    top: 60%;
    right: 30%;
}

.floating-card:nth-child(3) {
    bottom: 20%;
    left: 40%;
}

.auth-form-container {
    max-width: 500px;
}

.auth-card {
    background: white;
    border-radius: 2rem;
    padding: 3rem;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.auth-header {
    text-align: center;
    margin-bottom: 2rem;
}

.auth-header h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.auth-header p {
    color: var(--text-secondary);
}

.form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
}

.floating-label {
    position: relative;
    margin-bottom: 1.5rem;
}

.floating-label input {
    width: 100%;
    padding: 1rem 0.75rem;
    border: 2px solid var(--border-color);
    border-radius: 0.5rem;
    font-size: 1rem;
    transition: var(--transition);
}

.floating-label input:focus {
    outline: none;
    border-color: var(--primary-color);
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.floating-label label {
    position: absolute;
    top: 1rem;
    left: 0.75rem;
    color: var(--text-secondary);
    transition: var(--transition);
    pointer-events: none;
}

.floating-label input:focus + label,
.floating-label input:not(:placeholder-shown) + label {
    top: -0.5rem;
    left: 0.5rem;
    font-size: 0.75rem;
    background: white;
    padding: 0 0.25rem;
    color: var(--primary-color);
}

.password-toggle {
    position: absolute;
    right: 0.75rem;
    top: 50%;
    transform: translateY(-50%);
    background: none;
    border: none;
    color: var(--text-secondary);
    cursor: pointer;
    padding: 0.25rem;
}

.password-strength {
    font-size: 0.875rem;
    margin-top: 0.25rem;
    display: none;
}

.form-options {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
    font-size: 0.875rem;
}

.forgot-link {
    color: var(--primary-color);
    text-decoration: none;
}

.forgot-link:hover {
    text-decoration: underline;
}

.auth-divider {
    text-align: center;
    margin: 2rem 0;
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
    margin-bottom: 2rem;
}

.social-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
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

.user-type-selector {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 1rem;
    margin-top: 0.5rem;
}

.user-type-option input[type="radio"] {
    display: none;
}

.user-type-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 1.5rem;
    border: 2px solid var(--border-color);
    border-radius: 0.5rem;
    cursor: pointer;
    transition: var(--transition);
}

.user-type-card i {
    font-size: 2rem;
    color: var(--primary-color);
    margin-bottom: 0.5rem;
}

.user-type-card h4 {
    margin-bottom: 0.25rem;
}

.user-type-card p {
    font-size: 0.875rem;
    color: var(--text-secondary);
}

.user-type-option input[type="radio"]:checked + .user-type-card {
    border-color: var(--primary-color);
    background: rgba(99, 102, 241, 0.05);
}

.user-type-card:hover {
    border-color: var(--primary-color);
    transform: translateY(-2px);
}

.user-menu {
    position: relative;
}

.user-avatar {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0.5rem;
    border-radius: 2rem;
    transition: var(--transition);
}

.user-avatar:hover {
    background: var(--light-color);
}

.user-avatar img {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    object-fit: cover;
}

.user-dropdown {
    position: absolute;
    top: 100%;
    right: 0;
    background: white;
    border-radius: 0.5rem;
    box-shadow: var(--shadow-lg);
    min-width: 200px;
    opacity: 0;
    visibility: hidden;
    transform: translateY(-10px);
    transition: var(--transition);
    z-index: 1000;
}

.user-dropdown.active {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
}

.user-dropdown a {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem 1rem;
    color: var(--text-primary);
    text-decoration: none;
    transition: var(--transition);
}

.user-dropdown a:hover {
    background: var(--light-color);
}

.user-dropdown hr {
    margin: 0.5rem 0;
    border: none;
    border-top: 1px solid var(--border-color);
}

@keyframes slideInRight {
    from {
        transform: translateX(100%);
        opacity: 0;
    }
    to {
        transform: translateX(0);
        opacity: 1;
    }
}

@keyframes slideOutRight {
    from {
        transform: translateX(0);
        opacity: 1;
    }
    to {
        transform: translateX(100%);
        opacity: 0;
    }
}

@media (max-width: 768px) {
    .auth-container {
        grid-template-columns: 1fr;
        gap: 2rem;
    }
    
    .auth-visual {
        display: none;
    }
    
    .auth-form-container {
        max-width: 100%;
    }
    
    .auth-card {
        padding: 2rem;
    }
    
    .form-row {
        grid-template-columns: 1fr;
    }
    
    .user-type-selector {
        grid-template-columns: 1fr;
    }
}
</style>
`;

document.head.insertAdjacentHTML('beforeend', authStyles);
