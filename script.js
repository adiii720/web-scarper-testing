// Mock Product Data
const mockProducts = [
    {
        id: 1,
        title: "Wireless Bluetooth Headphones",
        price: 79.99,
        rating: 4.5,
        reviews: 1234,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop",
        description: "High-quality wireless headphones with noise cancellation and 30-hour battery life."
    },
    {
        id: 2,
        title: "Smart Fitness Watch",
        price: 199.99,
        rating: 4.3,
        reviews: 856,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop",
        description: "Advanced fitness tracking with heart rate monitor, GPS, and water resistance."
    },
    {
        id: 3,
        title: "Programming Book: JavaScript Guide",
        price: 29.99,
        rating: 4.7,
        reviews: 2341,
        category: "books",
        image: "https://images.unsplash.com/photo-1544716278-ca5e7f4d8047?w=300&h=300&fit=crop",
        description: "Comprehensive guide to modern JavaScript development with practical examples."
    },
    {
        id: 4,
        title: "Cotton T-Shirt - Premium Quality",
        price: 19.99,
        rating: 4.2,
        reviews: 567,
        category: "clothing",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop",
        description: "Soft, comfortable cotton t-shirt available in multiple colors and sizes."
    },
    {
        id: 5,
        title: "Coffee Maker - Programmable",
        price: 89.99,
        rating: 4.4,
        reviews: 789,
        category: "home",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=300&fit=crop",
        description: "12-cup programmable coffee maker with built-in grinder and thermal carafe."
    },
    {
        id: 6,
        title: "Gaming Mechanical Keyboard",
        price: 129.99,
        rating: 4.6,
        reviews: 1456,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=300&h=300&fit=crop",
        description: "RGB backlit mechanical keyboard with customizable keys and macro support."
    },
    {
        id: 7,
        title: "Design Thinking Book",
        price: 24.99,
        rating: 4.8,
        reviews: 892,
        category: "books",
        image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=300&fit=crop",
        description: "Learn design thinking methodology for innovation and problem-solving."
    },
    {
        id: 8,
        title: "Denim Jeans - Classic Fit",
        price: 49.99,
        rating: 4.1,
        reviews: 423,
        category: "clothing",
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300&h=300&fit=crop",
        description: "Classic fit denim jeans made from premium cotton with stretch comfort."
    },
    {
        id: 9,
        title: "Smart Home Security Camera",
        price: 149.99,
        rating: 4.5,
        reviews: 1123,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop",
        description: "1080p HD security camera with night vision and mobile app control."
    },
    {
        id: 10,
        title: "Garden Tool Set",
        price: 39.99,
        rating: 4.3,
        reviews: 234,
        category: "home",
        image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&h=300&fit=crop",
        description: "Complete garden tool set with ergonomic handles and rust-resistant coating."
    },
    {
        id: 11,
        title: "Python Programming Book",
        price: 34.99,
        rating: 4.6,
        reviews: 1876,
        category: "books",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=300&fit=crop",
        description: "Complete Python programming guide from beginner to advanced concepts."
    },
    {
        id: 12,
        title: "Running Shoes - Athletic",
        price: 89.99,
        rating: 4.4,
        reviews: 678,
        category: "clothing",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop",
        description: "Lightweight running shoes with advanced cushioning and breathable mesh."
    }
];

// Application State
let currentProducts = [...mockProducts];
let cart = [];
let currentPage = 1;
const productsPerPage = 8;

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartCount = document.getElementById('cartCount');
const cartModal = document.getElementById('cartModal');
const productModal = document.getElementById('productModal');
const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const searchCategory = document.getElementById('searchCategory');
const sortSelect = document.getElementById('sortSelect');
const priceRange = document.getElementById('priceRange');
const ratingFilter = document.getElementById('ratingFilter');
const loadMoreButton = document.getElementById('loadMoreButton');
const productsCount = document.getElementById('productsCount');
const exploreButton = document.getElementById('exploreButton');

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    renderProducts();
    updateCartCount();
});

function initializeApp() {
    // Set initial products count
    updateProductsCount();
    
    // Show loading state
    showLoading();
    
    // Simulate loading delay
    setTimeout(() => {
        hideLoading();
        renderProducts();
    }, 1000);
}

function setupEventListeners() {
    // Search functionality
    searchButton.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });

    // Filter and sort functionality
    sortSelect.addEventListener('change', handleSort);
    priceRange.addEventListener('change', handlePriceFilter);
    ratingFilter.addEventListener('change', handleRatingFilter);

    // Load more products
    loadMoreButton.addEventListener('click', loadMoreProducts);

    // Explore button
    exploreButton.addEventListener('click', function() {
        document.querySelector('.products-section').scrollIntoView({ 
            behavior: 'smooth' 
        });
    });

    // Modal close buttons
    document.getElementById('closeCart').addEventListener('click', closeCartModal);
    document.getElementById('closeProduct').addEventListener('click', closeProductModal);

    // Close modals when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === cartModal) {
            closeCartModal();
        }
        if (e.target === productModal) {
            closeProductModal();
        }
    });

    // Cart section click
    document.getElementById('cartSection').addEventListener('click', openCartModal);
}

function showLoading() {
    productsGrid.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
        </div>
    `;
}

function hideLoading() {
    const loading = productsGrid.querySelector('.loading');
    if (loading) {
        loading.remove();
    }
}

function renderProducts() {
    const startIndex = 0;
    const endIndex = currentPage * productsPerPage;
    const productsToShow = currentProducts.slice(startIndex, endIndex);

    if (productsToShow.length === 0) {
        productsGrid.innerHTML = `
            <div class="text-center" style="grid-column: 1 / -1; padding: 2rem;">
                <h3>No products found</h3>
                <p>Try adjusting your search or filters</p>
            </div>
        `;
        return;
    }

    productsGrid.innerHTML = productsToShow.map(product => createProductCard(product)).join('');

    // Update load more button visibility
    loadMoreButton.style.display = endIndex < currentProducts.length ? 'block' : 'none';
    
    updateProductsCount();
}

function createProductCard(product) {
    const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
    
    return `
        <div class="product-card" data-product-id="${product.id}">
            <img src="${product.image}" alt="${product.title}" class="product-image" loading="lazy">
            <h3 class="product-title">${product.title}</h3>
            <div class="product-rating">
                <span class="stars">${stars}</span>
                <span class="rating-text">${product.rating} (${product.reviews})</span>
            </div>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <div class="product-actions">
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> Add to Cart
                </button>
                <button class="view-details-btn" onclick="viewProductDetails(${product.id})">
                    <i class="fas fa-eye"></i> View
                </button>
            </div>
        </div>
    `;
}

function addToCart(productId) {
    const product = mockProducts.find(p => p.id === productId);
    if (!product) return;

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
    showCartNotification();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCartItems();
}

function updateCartQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = newQuantity;
            updateCartCount();
            renderCartItems();
        }
    }
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function showCartNotification() {
    // Create temporary notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: #4CAF50;
        color: white;
        padding: 1rem;
        border-radius: 4px;
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = 'Item added to cart!';
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 2000);
}

function openCartModal() {
    cartModal.style.display = 'block';
    renderCartItems();
}

function closeCartModal() {
    cartModal.style.display = 'none';
}

function renderCartItems() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="text-center" style="padding: 2rem;">
                <h4>Your cart is empty</h4>
                <p>Add some products to get started!</p>
            </div>
        `;
        cartTotal.textContent = '0.00';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.title}" class="cart-item-image">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            </div>
            <div class="cart-item-quantity">
                <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
            </div>
            <button class="remove-item-btn" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
}

function viewProductDetails(productId) {
    const product = mockProducts.find(p => p.id === productId);
    if (!product) return;

    const modalBody = document.getElementById('productModalBody');
    const modalTitle = document.getElementById('modalProductTitle');
    
    modalTitle.textContent = product.title;
    
    const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
    
    modalBody.innerHTML = `
        <div class="text-center mb-3">
            <img src="${product.image}" alt="${product.title}" class="product-detail-image">
        </div>
        <h2 class="product-detail-title">${product.title}</h2>
        <div class="product-detail-rating">
            <span class="stars">${stars}</span>
            <span>${product.rating} out of 5 stars</span>
            <span>(${product.reviews} reviews)</span>
        </div>
        <div class="product-detail-price">$${product.price.toFixed(2)}</div>
        <div class="product-detail-description">
            <strong>Description:</strong><br>
            ${product.description}
        </div>
        <div class="text-center mt-3">
            <button class="add-to-cart-btn" onclick="addToCart(${product.id}); closeProductModal();" style="padding: 1rem 2rem; font-size: 1.1rem;">
                <i class="fas fa-cart-plus"></i> Add to Cart - $${product.price.toFixed(2)}
            </button>
        </div>
    `;

    productModal.style.display = 'block';
}

function closeProductModal() {
    productModal.style.display = 'none';
}

function handleSearch() {
    const query = searchInput.value.toLowerCase().trim();
    const category = searchCategory.value;
    
    currentProducts = mockProducts.filter(product => {
        const matchesQuery = query === '' || 
            product.title.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query);
        
        const matchesCategory = category === 'all' || product.category === category;
        
        return matchesQuery && matchesCategory;
    });
    
    currentPage = 1;
    applyFilters();
    renderProducts();
}

function handleSort() {
    const sortBy = sortSelect.value;
    
    switch (sortBy) {
        case 'price-low':
            currentProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            currentProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            currentProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            currentProducts.sort((a, b) => b.id - a.id);
            break;
        default:
            // Keep original order (relevance)
            break;
    }
    
    renderProducts();
}

function handlePriceFilter() {
    applyFilters();
}

function handleRatingFilter() {
    applyFilters();
}

function applyFilters() {
    const priceFilter = priceRange.value;
    const ratingFilterValue = ratingFilter.value;
    
    let filtered = [...mockProducts];
    
    // Apply search filter
    const query = searchInput.value.toLowerCase().trim();
    const category = searchCategory.value;
    
    filtered = filtered.filter(product => {
        const matchesQuery = query === '' || 
            product.title.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query);
        
        const matchesCategory = category === 'all' || product.category === category;
        
        return matchesQuery && matchesCategory;
    });
    
    // Apply price filter
    if (priceFilter !== 'all') {
        const [min, max] = priceFilter.split('-').map(Number);
        filtered = filtered.filter(product => {
            if (max) {
                return product.price >= min && product.price <= max;
            } else {
                return product.price >= min;
            }
        });
    }
    
    // Apply rating filter
    if (ratingFilterValue !== 'all') {
        const minRating = parseFloat(ratingFilterValue);
        filtered = filtered.filter(product => product.rating >= minRating);
    }
    
    currentProducts = filtered;
    currentPage = 1;
    renderProducts();
}

function loadMoreProducts() {
    currentPage++;
    renderProducts();
}

function updateProductsCount() {
    const count = currentProducts.length;
    productsCount.textContent = `Showing ${Math.min(currentPage * productsPerPage, count)} of ${count} products`;
}

// Checkout functionality
document.getElementById('checkoutButton').addEventListener('click', function() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Thank you for your purchase! Total: $${total.toFixed(2)}\n\nThis is a demo - no actual payment was processed.`);
    
    // Clear cart after checkout
    cart = [];
    updateCartCount();
    closeCartModal();
    renderCartItems();
});

// Add CSS animation for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add some interactive features
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to product cards
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
        });
    });
    
    // Add search suggestions (simple implementation)
    const searchSuggestions = [
        'wireless headphones',
        'smart watch',
        'programming book',
        'coffee maker',
        'gaming keyboard',
        'running shoes',
        'security camera',
        'garden tools'
    ];
    
    searchInput.addEventListener('focus', function() {
        if (this.value === '') {
            this.placeholder = 'Try: wireless headphones, smart watch...';
        }
    });
    
    searchInput.addEventListener('blur', function() {
        this.placeholder = 'Search for products...';
    });
});

// Performance optimization: Lazy loading for images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading when DOM is ready
document.addEventListener('DOMContentLoaded', lazyLoadImages);
