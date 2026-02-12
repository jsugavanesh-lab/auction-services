// Auction System JavaScript
class AuctionSystem {
    constructor() {
        this.auctions = [];
        this.userBids = [];
        this.watchlist = [];
        this.currentUser = null;
        this.websocket = null;
        this.init();
    }

    init() {
        this.loadAuctions();
        this.setupWebSocket();
        this.setupEventListeners();
        this.initializeBiddingSystem();
        this.setupNotifications();
    }

    loadAuctions() {
        // Sample auction data - in production, this would come from an API
        this.auctions = [
            {
                id: 1,
                title: 'Vintage Rolex Submariner 1960',
                description: 'Original Rolex Submariner from 1960, excellent condition, all original parts',
                currentBid: 12500,
                startingBid: 8000,
                bidIncrement: 100,
                reservePrice: 15000,
                bids: [
                    { userId: 101, amount: 8000, timestamp: Date.now() - 3600000 },
                    { userId: 102, amount: 8500, timestamp: Date.now() - 3000000 },
                    { userId: 103, amount: 9000, timestamp: Date.now() - 2400000 },
                    { userId: 104, amount: 12500, timestamp: Date.now() - 1800000 }
                ],
                endTime: Date.now() + 9000000, // 2.5 hours from now
                startTime: Date.now() - 7200000, // Started 2 hours ago
                vendorId: 201,
                vendorName: 'Luxury Watches Co.',
                vendorRating: 4.7,
                images: ['rolex-submariner-1960-front', 'rolex-submariner-1960-side', 'rolex-submariner-1960-back'],
                category: 'electronics',
                condition: 'Excellent',
                shipping: 'Worldwide',
                views: 892,
                watchers: 45,
                type: 'auction', // auction, buy_now, both
                buyNowPrice: 18000,
                featured: true,
                verified: true
            },
            {
                id: 2,
                title: 'MacBook Pro 16" M2 Max - 64GB RAM',
                description: 'Brand new MacBook Pro with M2 Max chip, 64GB RAM, 2TB SSD',
                currentBid: 2800,
                startingBid: 2000,
                bidIncrement: 50,
                reservePrice: 3500,
                bids: [
                    { userId: 105, amount: 2000, timestamp: Date.now() - 1800000 },
                    { userId: 106, amount: 2100, timestamp: Date.now() - 1200000 },
                    { userId: 107, amount: 2800, timestamp: Date.now() - 600000 }
                ],
                endTime: Date.now() + 14400000, // 4 hours from now
                startTime: Date.now() - 3600000, // Started 1 hour ago
                vendorId: 202,
                vendorName: 'TechGadgets Pro',
                vendorRating: 4.9,
                images: ['macbook-pro-m2-max-open', 'macbook-pro-m2-max-close', 'macbook-pro-m2-max-ports'],
                category: 'electronics',
                condition: 'New',
                shipping: 'Free US',
                views: 456,
                watchers: 23,
                type: 'both',
                buyNowPrice: 3500,
                featured: false,
                verified: true
            },
            {
                id: 3,
                title: 'Original Abstract Oil Painting',
                description: 'Large abstract oil painting by emerging artist, signed and dated',
                currentBid: 3500,
                startingBid: 1500,
                bidIncrement: 100,
                reservePrice: 3000,
                bids: [
                    { userId: 108, amount: 1500, timestamp: Date.now() - 5400000 },
                    { userId: 109, amount: 2000, timestamp: Date.now() - 4800000 },
                    { userId: 110, amount: 3500, timestamp: Date.now() - 1200000 }
                ],
                endTime: Date.now() + 5400000, // 1.5 hours from now
                startTime: Date.now() - 5400000, // Started 1.5 hours ago
                vendorId: 203,
                vendorName: 'Modern Art Gallery',
                vendorRating: 5.0,
                images: ['abstract-painting-modern-canvas', 'abstract-painting-modern-frame', 'abstract-painting-modern-detail'],
                category: 'art',
                condition: 'Excellent',
                shipping: 'Worldwide',
                views: 234,
                watchers: 12,
                type: 'auction',
                buyNowPrice: null,
                featured: true,
                verified: true
            },
            {
                id: 4,
                title: '2020 Tesla Model 3 Performance',
                description: 'Low mileage Tesla Model 3 Performance, autopilot, premium interior',
                currentBid: 35000,
                startingBid: 30000,
                bidIncrement: 500,
                reservePrice: 40000,
                bids: [
                    { userId: 111, amount: 30000, timestamp: Date.now() - 7200000 },
                    { userId: 112, amount: 31000, timestamp: Date.now() - 6000000 },
                    { userId: 113, amount: 32000, timestamp: Date.now() - 4800000 },
                    { userId: 114, amount: 35000, timestamp: Date.now() - 2400000 }
                ],
                endTime: Date.now() + 10800000, // 3 hours from now
                startTime: Date.now() - 7200000, // Started 2 hours ago
                vendorId: 204,
                vendorName: 'Auto Elite',
                vendorRating: 4.5,
                images: ['tesla-model-3-performance-front', 'tesla-model-3-performance-side', 'tesla-model-3-performance-interior', 'tesla-model-3-performance-back'],
                category: 'vehicles',
                condition: 'Like New',
                shipping: 'Pickup Only',
                views: 1203,
                watchers: 67,
                type: 'auction',
                buyNowPrice: null,
                featured: false,
                verified: true
            },
            {
                id: 5,
                title: 'Designer Handbag Collection - 5 Pieces',
                description: 'Collection of 5 authentic designer handbags including Chanel, Louis Vuitton',
                currentBid: 1200,
                startingBid: 800,
                bidIncrement: 25,
                reservePrice: 1500,
                bids: [
                    { userId: 115, amount: 800, timestamp: Date.now() - 3600000 },
                    { userId: 116, amount: 900, timestamp: Date.now() - 2400000 },
                    { userId: 117, amount: 1200, timestamp: Date.now() - 1800000 }
                ],
                endTime: Date.now() + 15000000, // 4.17 hours from now
                startTime: Date.now() - 3600000, // Started 1 hour ago
                vendorId: 205,
                vendorName: 'Fashion Forward',
                vendorRating: 4.8,
                images: ['designer-handbags-collection-chanel', 'designer-handbags-collection-louis', 'designer-handbags-collection-group'],
                category: 'fashion',
                condition: 'Very Good',
                shipping: 'Worldwide',
                views: 167,
                watchers: 8,
                type: 'both',
                buyNowPrice: 2000,
                featured: false,
                verified: false
            },
            {
                id: 6,
                title: 'Industrial CNC Milling Machine',
                description: 'Professional grade CNC milling machine, perfect for small workshop',
                currentBid: 8500,
                startingBid: 5000,
                bidIncrement: 250,
                reservePrice: 10000,
                bids: [
                    { userId: 118, amount: 5000, timestamp: Date.now() - 5400000 },
                    { userId: 119, amount: 5500, timestamp: Date.now() - 4800000 },
                    { userId: 120, amount: 8500, timestamp: Date.now() - 3600000 }
                ],
                endTime: Date.now() + 24300000, // 6.75 hours from now
                startTime: Date.now() - 5400000, // Started 1.5 hours ago
                vendorId: 206,
                vendorName: 'Industrial Supplies',
                vendorRating: 4.3,
                images: ['industrial-cnc-machine-front', 'industrial-cnc-machine-side'],
                category: 'industrial',
                condition: 'Good',
                shipping: 'Freight',
                views: 89,
                watchers: 5,
                type: 'auction',
                buyNowPrice: null,
                featured: false,
                verified: true
            }
        ];
    }

    setupWebSocket() {
        // Simulate WebSocket connection for real-time updates
        // In production, this would be a real WebSocket connection
        this.simulateRealTimeUpdates();
    }

    simulateRealTimeUpdates() {
        setInterval(() => {
            // Simulate random bid updates
            if (Math.random() < 0.1) { // 10% chance every 5 seconds
                const randomAuction = this.auctions[Math.floor(Math.random() * this.auctions.length)];
                const lastBid = randomAuction.bids[randomAuction.bids.length - 1];
                const newBidAmount = lastBid.amount + randomAuction.bidIncrement;
                
                const newBid = {
                    userId: Math.floor(Math.random() * 1000) + 100,
                    amount: newBidAmount,
                    timestamp: Date.now()
                };
                
                randomAuction.bids.push(newBid);
                randomAuction.currentBid = newBidAmount;
                
                this.updateAuctionDisplay(randomAuction.id);
                this.showBidNotification(randomAuction, newBid);
            }
        }, 5000);
    }

    setupEventListeners() {
        // Bid button clicks
        document.addEventListener('click', (e) => {
            if (e.target.closest('.btn-bid')) {
                const auctionId = parseInt(e.target.closest('.btn-bid').dataset.auctionId);
                this.openBidModal(auctionId);
            }
            
            if (e.target.closest('.btn-watch')) {
                const auctionId = parseInt(e.target.closest('.btn-watch').dataset.auctionId);
                this.toggleWatchlist(auctionId);
            }
            
            if (e.target.closest('.btn-buy-now')) {
                const auctionId = parseInt(e.target.closest('.btn-buy-now').dataset.auctionId);
                this.buyNow(auctionId);
            }
        });

        // Bid form submission
        document.addEventListener('submit', (e) => {
            if (e.target.classList.contains('bid-form')) {
                e.preventDefault();
                this.placeBid(e.target);
            }
        });
    }

    initializeBiddingSystem() {
        // Initialize countdown timers
        this.updateAllTimers();
        setInterval(() => this.updateAllTimers(), 1000);
        
        // Initialize bid history displays
        this.updateBidHistories();
    }

    setupNotifications() {
        // Request notification permission
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission();
        }
    }

    updateAllTimers() {
        this.auctions.forEach(auction => {
            const timerElement = document.querySelector(`[data-auction-timer="${auction.id}"]`);
            if (timerElement) {
                const timeLeft = this.getTimeLeft(auction.endTime);
                timerElement.textContent = timeLeft.formatted;
                
                if (timeLeft.total <= 300) { // Less than 5 minutes
                    timerElement.classList.add('countdown-warning');
                }
                
                if (timeLeft.total <= 0) {
                    timerElement.textContent = 'Ended';
                    timerElement.classList.add('ended');
                    this.endAuction(auction.id);
                }
            }
        });
    }

    getTimeLeft(endTime) {
        const now = Date.now();
        const difference = endTime - now;
        
        if (difference <= 0) {
            return { total: 0, formatted: 'Ended' };
        }
        
        const hours = Math.floor(difference / 3600000);
        const minutes = Math.floor((difference % 3600000) / 60000);
        const seconds = Math.floor((difference % 60000) / 1000);
        
        return {
            total: difference,
            formatted: `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
        };
    }

    openBidModal(auctionId) {
        const auction = this.auctions.find(a => a.id === auctionId);
        if (!auction) return;
        
        const modal = document.getElementById('bidModal');
        if (!modal) {
            this.createBidModal();
            this.openBidModal(auctionId);
            return;
        }
        
        // Populate modal with auction details
        modal.querySelector('.modal-auction-title').textContent = auction.title;
        modal.querySelector('.modal-current-bid').textContent = `$${auction.currentBid.toLocaleString()}`;
        modal.querySelector('.modal-bid-increment').textContent = `$${auction.bidIncrement}`;
        modal.querySelector('.modal-minimum-bid').textContent = `$${(auction.currentBid + auction.bidIncrement).toLocaleString()}`;
        modal.querySelector('.bid-input').min = auction.currentBid + auction.bidIncrement;
        modal.querySelector('.bid-input').value = auction.currentBid + auction.bidIncrement;
        modal.querySelector('.bid-form').dataset.auctionId = auctionId;
        
        // Show modal
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    createBidModal() {
        const modalHTML = `
            <div id="bidModal" class="modal-container">
                <div class="modal-overlay" onclick="auctionSystem.closeBidModal()"></div>
                <div class="modal-content modal-large">
                    <button class="modal-close" onclick="auctionSystem.closeBidModal()">
                        <i class="fas fa-times"></i>
                    </button>
                    <div class="modal-body">
                        <div class="bid-modal-header">
                            <h2>Place Your Bid</h2>
                            <div class="bid-modal-auction-info">
                                <h3 class="modal-auction-title"></h3>
                                <div class="bid-info-grid">
                                    <div class="bid-info-item">
                                        <span class="bid-label">Current Bid:</span>
                                        <span class="modal-current-bid"></span>
                                    </div>
                                    <div class="bid-info-item">
                                        <span class="bid-label">Bid Increment:</span>
                                        <span class="modal-bid-increment"></span>
                                    </div>
                                    <div class="bid-info-item">
                                        <span class="bid-label">Minimum Bid:</span>
                                        <span class="modal-minimum-bid"></span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <form class="bid-form">
                            <div class="bid-input-group">
                                <label for="bidAmount">Your Bid Amount</label>
                                <div class="bid-input-wrapper">
                                    <span class="currency-symbol">$</span>
                                    <input type="number" id="bidAmount" class="bid-input" min="0" step="100" required>
                                </div>
                                <div class="bid-suggestions">
                                    <span>Quick bids:</span>
                                    <button type="button" class="bid-suggestion" data-amount="current+1">+1 increment</button>
                                    <button type="button" class="bid-suggestion" data-amount="current+5">+5 increments</button>
                                    <button type="button" class="bid-suggestion" data-amount="current+10">+10 increments</button>
                                </div>
                            </div>
                            <div class="bid-terms">
                                <label class="checkbox-label">
                                    <input type="checkbox" name="terms" required>
                                    <span>I agree to place this bid and understand it's binding</span>
                                </label>
                            </div>
                            <div class="bid-actions">
                                <button type="button" class="btn btn-outline" onclick="auctionSystem.closeBidModal()">Cancel</button>
                                <button type="submit" class="btn btn-primary btn-large">Place Bid</button>
                            </div>
                        </form>
                        <div class="bid-tips">
                            <h4>Bidding Tips:</h4>
                            <ul>
                                <li>All bids are binding and cannot be retracted</li>
                                <li>You'll be notified if you're outbid</li>
                                <li>Maximum bid increases apply</li>
                                <li>Auction may extend if bids are placed in final minutes</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        // Setup bid suggestion buttons
        document.querySelectorAll('.bid-suggestion').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const auctionId = parseInt(document.querySelector('.bid-form').dataset.auctionId);
                const auction = this.auctions.find(a => a.id === auctionId);
                const input = document.querySelector('.bid-input');
                
                if (e.target.dataset.amount === 'current+1') {
                    input.value = auction.currentBid + auction.bidIncrement;
                } else if (e.target.dataset.amount === 'current+5') {
                    input.value = auction.currentBid + (auction.bidIncrement * 5);
                } else if (e.target.dataset.amount === 'current+10') {
                    input.value = auction.currentBid + (auction.bidIncrement * 10);
                }
            });
        });
    }

    closeBidModal() {
        const modal = document.getElementById('bidModal');
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    placeBid(form) {
        const auctionId = parseInt(form.dataset.auctionId);
        const bidAmount = parseFloat(form.querySelector('.bid-input').value);
        const auction = this.auctions.find(a => a.id === auctionId);
        
        if (!auction) return;
        
        // Validate bid
        if (bidAmount < auction.currentBid + auction.bidIncrement) {
            this.showNotification('Bid amount is too low', 'error');
            return;
        }
        
        // Simulate user authentication check
        if (!this.currentUser) {
            this.showNotification('Please login to place a bid', 'warning');
            this.closeBidModal();
            openModal('login');
            return;
        }
        
        // Place the bid
        const newBid = {
            userId: this.currentUser.id,
            amount: bidAmount,
            timestamp: Date.now()
        };
        
        auction.bids.push(newBid);
        auction.currentBid = bidAmount;
        auction.watchers += 1;
        
        // Update displays
        this.updateAuctionDisplay(auctionId);
        this.updateBidHistories();
        
        // Show success message
        this.showNotification(`Bid placed successfully! $${bidAmount.toLocaleString()}`, 'success');
        
        // Close modal
        this.closeBidModal();
        
        // Add to user's bid history
        this.userBids.push({
            auctionId: auctionId,
            amount: bidAmount,
            timestamp: Date.now(),
            status: 'active'
        });
        
        // Send browser notification if permitted
        if (Notification.permission === 'granted') {
            new Notification('Bid Placed Successfully', {
                body: `Your bid of $${bidAmount.toLocaleString()} has been placed on ${auction.title}`,
                icon: '/assets/images/icon-192x192.png'
            });
        }
    }

    toggleWatchlist(auctionId) {
        const index = this.watchlist.indexOf(auctionId);
        const button = document.querySelector(`[data-auction-id="${auctionId}"].btn-watch`);
        
        if (index > -1) {
            // Remove from watchlist
            this.watchlist.splice(index, 1);
            button.innerHTML = '<i class="far fa-eye"></i> Watch';
            button.classList.remove('watching');
            this.showNotification('Removed from watchlist', 'info');
        } else {
            // Add to watchlist
            this.watchlist.push(auctionId);
            button.innerHTML = '<i class="fas fa-eye"></i> Watching';
            button.classList.add('watching');
            this.showNotification('Added to watchlist', 'success');
        }
    }

    buyNow(auctionId) {
        const auction = this.auctions.find(a => a.id === auctionId);
        if (!auction || !auction.buyNowPrice) return;
        
        if (!this.currentUser) {
            this.showNotification('Please login to purchase', 'warning');
            openModal('login');
            return;
        }
        
        // Confirm purchase
        if (confirm(`Are you sure you want to buy ${auction.title} for $${auction.buyNowPrice.toLocaleString()}?`)) {
            this.processPurchase(auctionId, auction.buyNowPrice);
        }
    }

    processPurchase(auctionId, amount) {
        const auction = this.auctions.find(a => a.id === auctionId);
        
        // End the auction immediately
        auction.endTime = Date.now();
        auction.currentBid = amount;
        auction.winner = this.currentUser.id;
        
        // Update displays
        this.updateAuctionDisplay(auctionId);
        
        this.showNotification('Purchase successful! Redirecting to checkout...', 'success');
        
        // In a real app, redirect to checkout
        setTimeout(() => {
            console.log('Redirect to checkout for auction', auctionId);
        }, 2000);
    }

    endAuction(auctionId) {
        const auction = this.auctions.find(a => a.id === auctionId);
        if (!auction) return;
        
        // Determine winner
        if (auction.bids.length > 0 && auction.currentBid >= (auction.reservePrice || 0)) {
            const lastBid = auction.bids[auction.bids.length - 1];
            auction.winner = lastBid.userId;
            auction.finalPrice = lastBid.amount;
            
            // Notify winner
            this.notifyAuctionEnd(auction, 'won');
        } else {
            auction.status = 'ended_no_winner';
            this.notifyAuctionEnd(auction, 'no_winner');
        }
        
        // Update UI
        this.updateAuctionDisplay(auctionId);
    }

    notifyAuctionEnd(auction, result) {
        if (result === 'won' && auction.winner === this.currentUser?.id) {
            this.showNotification(`Congratulations! You won ${auction.title} for $${auction.finalPrice.toLocaleString()}`, 'success');
        } else if (result === 'no_winner') {
            this.showNotification(`Auction ended: ${auction.title} - Reserve price not met`, 'info');
        }
    }

    updateAuctionDisplay(auctionId) {
        const auction = this.auctions.find(a => a.id === auctionId);
        if (!auction) return;
        
        // Update current bid display
        const bidElements = document.querySelectorAll(`[data-auction-id="${auctionId}"] .current-bid-amount`);
        bidElements.forEach(el => {
            el.textContent = `$${auction.currentBid.toLocaleString()}`;
        });
        
        // Update bid count
        const countElements = document.querySelectorAll(`[data-auction-id="${auctionId}"] .bid-count`);
        countElements.forEach(el => {
            el.textContent = auction.bids.length;
        });
        
        // Update watchers
        const watcherElements = document.querySelectorAll(`[data-auction-id="${auctionId}"] .watcher-count`);
        watcherElements.forEach(el => {
            el.textContent = auction.watchers;
        });
    }

    updateBidHistories() {
        this.auctions.forEach(auction => {
            const historyElement = document.querySelector(`[data-auction-id="${auction.id}"] .bid-history`);
            if (historyElement) {
                const recentBids = auction.bids.slice(-5).reverse();
                historyElement.innerHTML = recentBids.map(bid => `
                    <div class="bid-history-item">
                        <span class="bid-amount">$${bid.amount.toLocaleString()}</span>
                        <span class="bid-time">${this.formatTime(bid.timestamp)}</span>
                    </div>
                `).join('');
            }
        });
    }

    formatTime(timestamp) {
        const now = Date.now();
        const diff = now - timestamp;
        
        if (diff < 60000) return 'Just now';
        if (diff < 3600000) return `${Math.floor(diff / 60000)} min ago`;
        if (diff < 86400000) return `${Math.floor(diff / 3600000)} hours ago`;
        return `${Math.floor(diff / 86400000)} days ago`;
    }

    showBidNotification(auction, bid) {
        // Check if current user is outbid
        const userLastBid = this.userBids.find(b => b.auctionId === auction.id);
        if (userLastBid && bid.amount > userLastBid.amount) {
            this.showNotification(`You've been outbid on ${auction.title}! Current bid: $${bid.amount.toLocaleString()}`, 'warning');
            
            // Send browser notification
            if (Notification.permission === 'granted') {
                new Notification('Outbid Alert!', {
                    body: `Someone outbid you on ${auction.title}. New bid: $${bid.amount.toLocaleString()}`,
                    icon: '/assets/images/icon-192x192.png'
                });
            }
        }
    }

    showNotification(message, type = 'info') {
        // Use the main notification system if available
        if (window.auctionHub) {
            window.auctionHub.showNotification(message, type);
        } else {
            // Fallback notification
            console.log(`${type.toUpperCase()}: ${message}`);
        }
    }

    // Utility methods
    formatCurrency(amount) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(amount);
    }

    calculateCommission(amount, rate = 0.05) {
        return amount * rate;
    }

    validateBid(auction, bidAmount) {
        if (bidAmount < auction.currentBid + auction.bidIncrement) {
            return { valid: false, message: 'Bid amount is too low' };
        }
        
        if (auction.endTime <= Date.now()) {
            return { valid: false, message: 'Auction has ended' };
        }
        
        return { valid: true };
    }
}

// Initialize auction system
let auctionSystem;
document.addEventListener('DOMContentLoaded', () => {
    auctionSystem = new AuctionSystem();
});

// Add bid modal styles
const bidModalStyles = `
<style>
.modal-large {
    max-width: 600px;
}

.bid-modal-header {
    margin-bottom: 2rem;
}

.bid-modal-auction-info {
    background: var(--light-color);
    border-radius: 0.5rem;
    padding: 1.5rem;
    margin-top: 1rem;
}

.bid-info-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 1rem;
    margin-top: 1rem;
}

.bid-info-item {
    display: flex;
    flex-direction: column;
}

.bid-label {
    font-size: 0.875rem;
    color: var(--text-secondary);
    margin-bottom: 0.25rem;
}

.bid-input-group {
    margin-bottom: 1.5rem;
}

.bid-input-wrapper {
    position: relative;
    display: flex;
    align-items: center;
}

.currency-symbol {
    position: absolute;
    left: 1rem;
    font-weight: 600;
    color: var(--text-secondary);
}

.bid-input {
    width: 100%;
    padding: 1rem 1rem 1rem 2.5rem;
    border: 2px solid var(--border-color);
    border-radius: 0.5rem;
    font-size: 1.25rem;
    font-weight: 600;
}

.bid-input:focus {
    outline: none;
    border-color: var(--primary-color);
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.bid-suggestions {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-top: 0.5rem;
    font-size: 0.875rem;
    color: var(--text-secondary);
}

.bid-suggestion {
    background: var(--light-color);
    border: 1px solid var(--border-color);
    border-radius: 0.25rem;
    padding: 0.25rem 0.5rem;
    font-size: 0.75rem;
    cursor: pointer;
    transition: var(--transition);
}

.bid-suggestion:hover {
    background: var(--primary-color);
    color: white;
    border-color: var(--primary-color);
}

.bid-terms {
    margin-bottom: 1.5rem;
}

.bid-actions {
    display: flex;
    gap: 1rem;
    justify-content: flex-end;
}

.bid-tips {
    margin-top: 2rem;
    padding-top: 2rem;
    border-top: 1px solid var(--border-color);
}

.bid-tips h4 {
    margin-bottom: 0.75rem;
    color: var(--text-primary);
}

.bid-tips ul {
    list-style: none;
    padding: 0;
}

.bid-tips li {
    padding: 0.25rem 0;
    font-size: 0.875rem;
    color: var(--text-secondary);
}

.bid-tips li::before {
    content: '•';
    color: var(--primary-color);
    font-weight: bold;
    margin-right: 0.5rem;
}

.btn-watch.watching {
    background: var(--success-color);
    color: white;
}

.countdown-warning {
    color: var(--danger-color) !important;
    font-weight: 600;
    animation: pulse 1s ease-in-out infinite;
}

.ended {
    color: var(--success-color) !important;
    font-weight: 600;
}

.bid-history {
    max-height: 200px;
    overflow-y: auto;
    margin-top: 1rem;
    border-top: 1px solid var(--border-color);
    padding-top: 1rem;
}

.bid-history-item {
    display: flex;
    justify-content: space-between;
    padding: 0.5rem 0;
    font-size: 0.875rem;
}

.bid-history-item:not(:last-child) {
    border-bottom: 1px solid var(--border-color);
}

.bid-time {
    color: var(--text-secondary);
}
</style>
`;

document.head.insertAdjacentHTML('beforeend', bidModalStyles);
