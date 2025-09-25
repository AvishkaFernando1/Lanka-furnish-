// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const cartCount = document.querySelector('.cart-count');
const productGrid = document.getElementById('productGrid');

// Sample product data
const products = [
    {
        id: 1,
        name: 'Modern Velvet Sofa',
        category: 'Sofas',
        price: 'Rs. 120,000',
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop&crop=center',
        rating: 4.5,
        isNew: true,
        isSale: false
    },
    {
        id: 2,
        name: 'Wooden Dining Table',
        category: 'Dining',
        price: 'Rs. 85,000',
        image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop&crop=center',
        rating: 4.8,
        isNew: true,
        isSale: true
    },
    {
        id: 3,
        name: 'King Size Bed Frame',
        category: 'Beds',
        price: 'Rs. 150,000',
        image: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=400&h=300&fit=crop&crop=center',
        rating: 4.7,
        isNew: false,
        isSale: false
    },
    {
        id: 4,
        name: 'Ergonomic Office Chair',
        category: 'Office',
        price: 'Rs. 45,000',
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop&crop=center',
        rating: 4.6,
        isNew: true,
        isSale: true
    },
    {
        id: 5,
        name: 'Coffee Table',
        category: 'Living Room',
        price: 'Rs. 35,000',
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop&crop=center',
        rating: 4.3,
        isNew: true,
        isSale: false
    },
    {
        id: 6,
        name: 'Bookshelf',
        category: 'Storage',
        price: 'Rs. 28,000',
        image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop&crop=center',
        rating: 4.4,
        isNew: false,
        isSale: true
    },
    {
        id: 7,
        name: 'Dining Chairs (Set of 4)',
        category: 'Dining',
        price: 'Rs. 75,000',
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop&crop=center',
        rating: 4.2,
        isNew: false,
        isSale: false
    },
    {
        id: 8,
        name: 'TV Stand',
        category: 'Entertainment',
        price: 'Rs. 42,000',
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop&crop=center',
        rating: 4.0,
        isNew: true,
        isSale: true
    }
];

// Shopping cart
let cart = JSON.parse(localStorage.getItem('lankaFurnishCart') || '[]');

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    // Initialize mobile menu
    initMobileMenu();
    
    // Load products
    loadProducts();
    
    // Add smooth scrolling to all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    hamburger.classList.remove('active');
                }
            }
        });
    });
    
    // Add scroll animation
    initScrollAnimation();
});

// Mobile menu functionality
function initMobileMenu() {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.navbar') && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
}

// Load products into the grid
function loadProducts() {
    if (!productGrid) return;
    
    productGrid.innerHTML = products.map((product, index) => `
        <div class="product-card" style="animation-delay: ${index * 0.1}s">
            ${product.isNew ? '<span class="product-badge">New</span>' : ''}
            ${product.isSale ? '<span class="product-badge" style="background: #e74c3c;">Sale</span>' : ''}
            
            <div class="product-actions">
                <button class="wishlist-btn" title="Add to Wishlist">
                    <i class="far fa-heart"></i>
                </button>
                <button class="quick-view" title="Quick View">
                    <i class="far fa-eye"></i>
                </button>
            </div>
            
            <a href="product-details.html?id=${product.id}" class="product-image-link">
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.name}" class="product-image">
                </div>
            </a>
            
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <a href="product-details.html?id=${product.id}" class="product-title-link">
                    <h3 class="product-title">${product.name}</h3>
                </a>
                
                <div class="product-price-container">
                    <span class="product-price">${product.price}</span>
                    <div class="product-rating">
                        ${getStarRating(product.rating)}
                        <span class="rating-count">(${product.rating})</span>
                    </div>
                </div>
                
                <button class="add-to-cart" data-id="${product.id}" onclick="event.preventDefault(); addToCartMain(${product.id})">
                    <i class="fas fa-shopping-cart"></i>
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
    
    // Add event listeners to add to cart buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', addToCart);
    });
}

// Get star rating HTML
function getStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = '';
    
    for (let i = 1; i <= 5; i++) {
        if (i <= fullStars) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i === fullStars + 1 && hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    
    return stars;
}
// Add item to cart
function addToCart(e) {
    const productId = parseInt(e.target.getAttribute('data-id'));
    const product = products.find(p => p.id === productId);

    if (product) {
        const existingItem = cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }

        updateCartCount();
        saveCartToStorage();
        showNotification(`${product.name} added to cart!`);
    }
}

// Update cart count in the header
function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Add animation to cart icon
    const cartIcon = document.querySelector('.fa-shopping-cart');
    cartIcon.classList.add('bounce');
    setTimeout(() => {
        cartIcon.classList.remove('bounce');
    }, 1000);
}

// Save cart to localStorage
function saveCartToStorage() {
    localStorage.setItem('lankaFurnishCart', JSON.stringify(cart));
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Trigger reflow
    notification.offsetWidth;
    
    // Add show class
    notification.classList.add('show');
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Initialize scroll animation
function initScrollAnimation() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all sections with the 'fade-in' class
    document.querySelectorAll('section, .product-card').forEach(section => {
        observer.observe(section);
    });
}

// Add CSS for notification
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    .notification {
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        transform: translateY(100px);
        opacity: 0;
        transition: all 0.3s ease;
        z-index: 1000;
    }
    
    .notification.show {
        transform: translateY(0);
        opacity: 1;
    }
    
    @keyframes bounce {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-5px); }
    }
    
    .bounce {
        animation: bounce 0.5s ease;
    }
`;

document.head.appendChild(notificationStyles);

// Add CSS for scrollbar
const scrollbarStyles = document.createElement('style');
scrollbarStyles.textContent = `
    /* Custom Scrollbar */
    ::-webkit-scrollbar {
        width: 10px;
    }
    
    ::-webkit-scrollbar-track {
        background: #f1f1f1;
    }
    
    ::-webkit-scrollbar-thumb {
        background: var(--primary-color);
        border-radius: 5px;
    }
    
    ::-webkit-scrollbar-thumb:hover {
        background: var(--accent-color);
    }
`;

document.head.appendChild(scrollbarStyles);

// Add to cart function for main page
function addToCartMain(productId) {
    const product = products.find(p => p.id === productId);

    if (product) {
        const existingItem = cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }

        updateCartCount();
        saveCartToStorage();
        showNotification(`${product.name} added to cart!`);

        // Redirect to cart page after a short delay
        setTimeout(() => {
            window.location.href = 'cart.html';
        }, 800);
    }
}
