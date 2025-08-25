// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', (e) => {
        e.preventDefault();
        toggleMobileMenu();
    });

    // Close mobile menu when clicking on a link with smooth animation
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            
            // Smooth close animation
            navMenu.style.transform = 'translateX(-100%)';
            navMenu.style.opacity = '0';
            setTimeout(() => {
                navMenu.classList.remove('active');
                navMenu.style.transform = '';
                navMenu.style.opacity = '';
            }, 300);
        }
    }));
}

// Header scroll effect
const header = document.querySelector('.header');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        header.style.background = 'rgba(0, 0, 0, 0.98)';
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.8)';
    } else {
        header.style.background = 'rgba(0, 0, 0, 0.95)';
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.5)';
    }
    
    lastScrollTop = scrollTop;
});

// Enhanced smooth scrolling for navigation links
let isScrolling = false;

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        
        // Prevent multiple rapid clicks
        if (isScrolling) return;
        
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        
        if (target && targetId !== '#' && targetId !== '') {
            isScrolling = true;
            
            // Remove active class from all nav links
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            
            // Add active class to clicked link
            if (this.classList.contains('nav-link')) {
                this.classList.add('active');
            }
            
            // Calculate offset accounting for fixed header
            const headerHeight = document.querySelector('.header')?.offsetHeight || 80;
            const offsetTop = Math.max(0, target.offsetTop - headerHeight - 20);
            
            // Add click feedback to the nav link
            this.style.transform = 'scale(0.95)';
            this.style.transition = 'transform 0.2s ease';
            
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            // Create page transition overlay
            createPageTransition();
            
            // Smooth scroll with delay for visual effect
            setTimeout(() => {
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Add destination glow effect
                setTimeout(() => {
                    target.style.transform = 'scale(1.01)';
                    target.style.transition = 'all 0.6s ease';
                    target.style.boxShadow = '0 0 30px rgba(255, 107, 53, 0.4)';
                    target.style.filter = 'brightness(1.05)';
                    
                    setTimeout(() => {
                        target.style.transform = 'scale(1)';
                        target.style.boxShadow = 'none';
                        target.style.filter = 'brightness(1)';
                    }, 800);
                }, 400);
            }, 200);
            
            // Reset scrolling flag after animation
            setTimeout(() => {
                isScrolling = false;
            }, 1200);
        }
    });
});

// Intersection Observer for animations
const animationObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            
            // Special animation for food items
            if (entry.target.classList.contains('menu-item')) {
                entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
            }
        }
    });
}, animationObserverOptions);

// Intersection Observer for navigation highlighting
const navObserverOptions = {
    threshold: 0.3,
    rootMargin: '-80px 0px -50% 0px'
};

const navObserver = new IntersectionObserver((entries) => {
    if (isScrolling) return; // Don't update nav while manually scrolling
    
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const sectionId = entry.target.id;
            if (sectionId) {
                // Remove active class from all nav links
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                
                // Add active class to corresponding nav link
                const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        }
    });
}, navObserverOptions);

// Observe elements for animation
document.querySelectorAll('.menu-item, .benefit-card, .icon-item, .inspiration-title').forEach(el => {
    animationObserver.observe(el);
});

// Observe sections for navigation highlighting
document.querySelectorAll('section[id]').forEach(section => {
    navObserver.observe(section);
});

// Create page transition overlay
function createPageTransition() {
    // Remove existing overlay if any
    const existingOverlay = document.querySelector('.page-transition');
    if (existingOverlay) {
        existingOverlay.remove();
    }
    
    // Create transition overlay
    const overlay = document.createElement('div');
    overlay.className = 'page-transition';
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(45deg, 
            rgba(0, 0, 0, 0.1) 0%, 
            rgba(255, 107, 53, 0.1) 50%, 
            rgba(0, 0, 0, 0.1) 100%);
        pointer-events: none;
        z-index: 9999;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    document.body.appendChild(overlay);
    
    // Animate in
    setTimeout(() => {
        overlay.style.opacity = '1';
    }, 10);
    
    // Animate out
    setTimeout(() => {
        overlay.style.opacity = '0';
        setTimeout(() => {
            if (overlay.parentNode) {
                overlay.remove();
            }
        }, 300);
    }, 400);
}

// Enhanced mobile menu transitions
function toggleMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.classList.toggle('active');
        
        if (navMenu.classList.contains('active')) {
            // Closing animation
            navMenu.style.transform = 'translateX(0)';
            navMenu.style.opacity = '1';
            
            setTimeout(() => {
                navMenu.style.transform = 'translateX(-100%)';
                navMenu.style.opacity = '0';
                setTimeout(() => {
                    navMenu.classList.remove('active');
                    navMenu.style.transform = '';
                    navMenu.style.opacity = '';
                }, 300);
            }, 50);
        } else {
            // Opening animation
            navMenu.classList.add('active');
            navMenu.style.transform = 'translateX(-100%)';
            navMenu.style.opacity = '0';
            
            setTimeout(() => {
                navMenu.style.transform = 'translateX(0)';
                navMenu.style.opacity = '1';
            }, 50);
        }
    }
}

// Set initial active state on page load
document.addEventListener('DOMContentLoaded', () => {
    // Set home as active by default
    const homeLink = document.querySelector('.nav-link[href="#home"]');
    if (homeLink) {
        homeLink.classList.add('active');
    }
    
    // Add smooth page load animation
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Enhanced hero image animation
function createHeroImageAnimation() {
    const heroImage = document.querySelector('.main-food-image-large');
    
    if (heroImage) {
        // Add subtle breathing animation
        heroImage.style.animation = 'heroBreath 4s ease-in-out infinite';
    }
}

// Restaurant-specific interactions
document.addEventListener('DOMContentLoaded', () => {
    createHeroImageAnimation();
    
    // Add hover effects to menu items
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(255, 107, 53, 0.2)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.2)';
        });
    });
    
    // Add click effect to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('div');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// Reservation system (mock functionality)
function handleReservation() {
    const reservationBtns = document.querySelectorAll('.btn-primary');
    
    reservationBtns.forEach(btn => {
        if (btn.textContent.includes('RESERVATION') || btn.textContent.includes('MAKE')) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                showReservationModal();
            });
        }
    });
}

function showReservationModal() {
    // Create modal overlay
    const modal = document.createElement('div');
    modal.className = 'reservation-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h2>Make a Reservation</h2>
                    <button class="modal-close">&times;</button>
                </div>
                <form class="reservation-form">
                    <div class="form-row">
                        <input type="text" placeholder="Full Name" required>
                        <input type="email" placeholder="Email" required>
                    </div>
                    <div class="form-row">
                        <input type="tel" placeholder="Phone Number" required>
                        <select required>
                            <option value="">Party Size</option>
                            <option value="1">1 Person</option>
                            <option value="2">2 People</option>
                            <option value="3">3 People</option>
                            <option value="4">4 People</option>
                            <option value="5">5+ People</option>
                        </select>
                    </div>
                    <div class="form-row">
                        <input type="date" required>
                        <input type="time" required>
                    </div>
                    <textarea placeholder="Special requests (optional)" rows="3"></textarea>
                    <button type="submit" class="btn btn-primary">Confirm Reservation</button>
                </form>
            </div>
        </div>
    `;
    
    // Add modal styles
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 2000;
        display: flex;
        justify-content: center;
        align-items: center;
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');
    
    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });
    
    function closeModal() {
        modal.remove();
        document.body.style.overflow = '';
    }
    
    // Handle form submission
    const form = modal.querySelector('.reservation-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        showNotification('Reservation request submitted! We will contact you soon.', 'success');
        closeModal();
    });
}

// Add modal styles to page
const modalStyles = `
    .modal-overlay {
        background: rgba(0, 0, 0, 0.9);
        width: 100%;
        height: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 20px;
    }
    
    .modal-content {
        background: #111111;
        border-radius: 15px;
        padding: 2rem;
        max-width: 500px;
        width: 100%;
        max-height: 90vh;
        overflow-y: auto;
        animation: slideIn 0.3s ease;
        border: 1px solid rgba(255, 255, 255, 0.1);
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.8);
    }
    
    @keyframes slideIn {
        from { transform: translateY(-50px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }
    
    .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1.5rem;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        padding-bottom: 1rem;
    }
    
    .modal-header h2 {
        color: #ffffff;
        margin: 0;
    }
    
    .modal-close {
        background: none;
        border: none;
        color: #ffffff;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        width: 30px;
        height: 30px;
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 50%;
        transition: background 0.3s ease;
    }
    
    .modal-close:hover {
        background: rgba(255, 255, 255, 0.1);
    }
    
    .reservation-form {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }
    
    .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
    }
    
    .reservation-form input,
    .reservation-form select,
    .reservation-form textarea {
        padding: 0.8rem;
        border: 2px solid rgba(255, 255, 255, 0.2);
        border-radius: 8px;
        background: #000000;
        color: #ffffff;
        font-family: inherit;
    }
    
    .reservation-form input::placeholder,
    .reservation-form textarea::placeholder {
        color: rgba(255, 255, 255, 0.6);
    }
    
    .reservation-form input:focus,
    .reservation-form select:focus,
    .reservation-form textarea:focus {
        outline: none;
        border-color: #ff6b35;
    }
    
    @media (max-width: 480px) {
        .form-row {
            grid-template-columns: 1fr;
        }
        
        .modal-content {
            padding: 1.5rem;
        }
    }
`;

// Inject modal styles
const styleSheet = document.createElement('style');
styleSheet.textContent = modalStyles;
document.head.appendChild(styleSheet);

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#ff6b35'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.6);
        z-index: 2001;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
        font-weight: 500;
        border: 1px solid rgba(255, 255, 255, 0.1);
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

// Menu item interaction
function initMenuInteractions() {
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            const foodName = this.querySelector('h3').textContent;
            const description = this.querySelector('.description').textContent;
            const price = this.querySelector('.price')?.textContent || 'Market Price';
            
            showFoodModal(foodName, description, price);
        });
        
        // Add cursor pointer
        item.style.cursor = 'pointer';
    });
}

function showFoodModal(name, description, price) {
    const modal = document.createElement('div');
    modal.className = 'food-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h2>${name}</h2>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="food-details">
                    <p class="food-price">${price}</p>
                    <p class="food-description">${description}</p>
                    <div class="food-actions">
                        <button class="btn btn-primary">Add to Order</button>
                        <button class="btn btn-secondary">View Nutrition</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 2000;
        display: flex;
        justify-content: center;
        align-items: center;
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Close functionality
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');
    
    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });
    
    function closeModal() {
        modal.remove();
        document.body.style.overflow = '';
    }
    
    // Handle actions
    const addToOrderBtn = modal.querySelector('.btn-primary');
    addToOrderBtn.addEventListener('click', () => {
        showNotification(`${name} added to your order!`, 'success');
        closeModal();
    });
}

// Initialize all interactions
document.addEventListener('DOMContentLoaded', () => {
    handleReservation();
    initMenuInteractions();
});

// Add custom CSS animations
const additionalAnimations = `
    @keyframes ripple {
        from {
            transform: scale(0);
            opacity: 1;
        }
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
    
    @keyframes heroBreath {
        0%, 100% { 
            transform: translate(-50%, -50%) scale(1); 
        }
        50% { 
            transform: translate(-50%, -50%) scale(1.01); 
        }
    }
    
    .food-details {
        text-align: center;
        padding: 1rem 0;
    }
    
    .food-price {
        color: #ff6b35;
        font-size: 1.5rem;
        font-weight: 700;
        margin-bottom: 1rem;
    }
    
    .food-description {
        color: rgba(255, 255, 255, 0.8);
        margin-bottom: 2rem;
        line-height: 1.6;
    }
    
    .food-actions {
        display: flex;
        gap: 1rem;
        justify-content: center;
        flex-wrap: wrap;
    }
`;

// Inject additional animations
const animationStyles = document.createElement('style');
animationStyles.textContent = additionalAnimations;
document.head.appendChild(animationStyles);

// Back to top button for better navigation
const backToTopButton = document.createElement('button');
backToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
backToTopButton.className = 'back-to-top';
backToTopButton.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: #ff6b35;
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 999;
    box-shadow: 0 4px 12px rgba(255, 107, 53, 0.3);
`;

document.body.appendChild(backToTopButton);

// Show/hide back to top button
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopButton.style.opacity = '1';
        backToTopButton.style.visibility = 'visible';
    } else {
        backToTopButton.style.opacity = '0';
        backToTopButton.style.visibility = 'hidden';
    }
});

// Back to top functionality
backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});