// API Configuration
const API_URL = (typeof CONFIG !== 'undefined' && CONFIG.API_URL) || 'http://localhost:3000/api';

// Initialize bikes data from server or use default
async function initializeBikesData() {
    try {
        const response = await fetch(`${API_URL}/bikes`);
        const bikes = await response.json();
        if (bikes && bikes.length > 0) {
            return bikes;
        }
    } catch (error) {
        console.log('Loading default bikes data...');
    }
    
    // Default bike data
    const defaultBikes = [
        // Mountain Bikes
    {
        id: 1,
        name: "Trek X-Caliber 9",
        category: "mountain",
        price: 4000,
        image: "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=600",
        description: "Premium mountain bike with advanced suspension",
        trending: true,
        topSale: false,
        inStock: true  // Set to false to mark as out of stock
    },
    {
        id: 2,
        name: "Giant Talon 29",
        category: "mountain",
        price: 32999,
        image: "https://images.unsplash.com/photo-1551066413-580522e8e7e7?w=600",
        description: "Versatile trail mountain bike for all terrains",
        trending: false,
        topSale: true,
        inStock: true  // Set to false to mark as out of stock
    },
    {
        id: 3,
        name: "Specialized Rockhopper",
        category: "mountain",
        price: 38999,
        image: "https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?w=600",
        description: "Reliable hardtail mountain bike",
        trending: false,
        topSale: false,
        inStock: true  // Set to false to mark as out of stock
    },
    // BMX Bikes
    {
        id: 4,
        name: "Mongoose Legion L100",
        category: "bmx",
        price: 15999,
        image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=600",
        description: "Professional BMX bike for stunts and tricks",
        trending: true,
        topSale: true,
        inStock: true  // Set to false to mark as out of stock
    },
    {
        id: 5,
        name: "Haro Downtown DLX",
        category: "bmx",
        price: 18999,
        image: "https://images.unsplash.com/photo-1571333250630-f0230c320b6d?w=600",
        description: "Street-ready BMX with durable frame",
        trending: false,
        topSale: false,
        inStock: true  // Set to false to mark as out of stock
    },
    {
        id: 6,
        name: "Fit Bike Co. STR",
        category: "bmx",
        price: 22999,
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600",
        description: "High-performance BMX for experienced riders",
        trending: false,
        topSale: true,
        inStock: true  // Set to false to mark as out of stock
    },
    // Road Bikes
    {
        id: 7,
        name: "Cannondale CAAD13",
        category: "road",
        price: 65999,
        image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=600",
        description: "Lightweight aluminum road racing bike",
        trending: true,
        topSale: false,
        inStock: true  // Set to false to mark as out of stock
    },
    {
        id: 8,
        name: "Scott Speedster 30",
        category: "road",
        price: 42999,
        image: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=600",
        description: "Fast and agile road bike",
        trending: false,
        topSale: true,
        inStock: true  // Set to false to mark as out of stock
    },
    {
        id: 9,
        name: "Giant Contend 3",
        category: "road",
        price: 38999,
        image: "https://images.unsplash.com/photo-1511994714008-b6fa5c1c9325?w=600",
        description: "Endurance road bike for long rides",
        trending: false,
        topSale: false,
        inStock: true  // Set to false to mark as out of stock
    },
    // Hybrid Bikes
    {
        id: 10,
        name: "Trek FX 3",
        category: "hybrid",
        price: 35999,
        image: "https://images.unsplash.com/photo-1559316047-d1e0e5e4de3c?w=600",
        description: "Versatile hybrid for city and trail",
        trending: true,
        topSale: true,
        inStock: true  // Set to false to mark as out of stock
    },
    {
        id: 11,
        name: "Specialized Sirrus X",
        category: "hybrid",
        price: 39999,
        image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=600",
        description: "Adventure-ready hybrid bicycle",
        trending: false,
        topSale: false,
        inStock: true  // Set to false to mark as out of stock
    },
    {
        id: 12,
        name: "Giant Escape 2",
        category: "hybrid",
        price: 28999,
        image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=600",
        description: "Comfortable hybrid for daily commuting",
        trending: false,
        topSale: true,
        inStock: true  // Set to false to mark as out of stock
    },
    // Kids Bikes
    {
        id: 13,
        name: "Trek Precaliber 20",
        category: "kids",
        price: 12999,
        image: "https://images.unsplash.com/photo-1523608192806-d85a45f17e4f?w=600",
        description: "Safe and fun bike for young riders",
        trending: false,
        topSale: true,
        inStock: true  // Set to false to mark as out of stock
    },
    {
        id: 14,
        name: "Specialized Riprock 20",
        category: "kids",
        price: 15999,
        image: "https://images.unsplash.com/photo-1519583272095-6433daf26b6e?w=600",
        description: "Adventure bike for kids aged 6-9",
        trending: true,
        topSale: false,
        inStock: true  // Set to false to mark as out of stock
    },
    {
        id: 15,
        name: "Giant XTC Jr 24",
        category: "kids",
        price: 18999,
        image: "https://images.unsplash.com/photo-1596461396492-c4752a1e8702?w=600",
        description: "Youth mountain bike for trail riding",
        trending: false,
        topSale: false,
        inStock: true  // Set to false to mark as out of stock
    }
    ];
    
    // Save default data to server
    try {
        await fetch(`${API_URL}/bikes`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(defaultBikes)
        });
    } catch (error) {
        console.log('Server not available, using local data');
    }
    return defaultBikes;
}

// Get bikes data
let bikesData = [];

// Reload bikes from server
async function reloadBikesFromServer() {
    try {
        const response = await fetch(`${API_URL}/bikes`);
        const bikes = await response.json();
        if (bikes && bikes.length > 0) {
            bikesData = bikes;
            displayProducts(); // Refresh display
            console.log('Bikes reloaded from server');
        }
    } catch (error) {
        console.log('Could not reload bikes from server');
    }
}

// Initialize and load bikes
async function initializeApp() {
    bikesData = await initializeBikesData();
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setupApp);
    } else {
        setupApp();
    }
    
    // Auto-refresh bikes every 30 seconds to check for updates
    setInterval(reloadBikesFromServer, 30000);
}

// Start initialization immediately
initializeApp();

// Shopping Cart
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Update cart count
function updateCartCount() {
    document.getElementById('cartCount').textContent = cart.length;
}

// Add to cart with animation
function addToCart(bikeId, event) {
    const bike = bikesData.find(b => b.id == bikeId);
    if (!bike) return;
    
    if (!bike.inStock) {
        alert('Sorry, this bike is currently out of stock!');
        return;
    }
    
    // Check if already in cart
    if (cart.find(item => item.id == bikeId)) {
        alert('This bike is already in your cart!');
        return;
    }
    
    cart.push(bike);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Pulse animation on cart icon
    const cartBtn = document.getElementById('cartBtn');
    cartBtn.classList.add('pulse');
    setTimeout(() => cartBtn.classList.remove('pulse'), 500);
    
    // Flying image animation
    if (event && event.target) {
        const clickedElement = event.target.closest('.product-card') || event.target.closest('button');
        if (clickedElement) {
            const productImage = clickedElement.querySelector('img') || document.createElement('img');
            productImage.src = bike.image;
            
            const flyingImg = document.createElement('img');
            flyingImg.src = bike.image;
            flyingImg.className = 'fly-animation';
            flyingImg.style.width = '80px';
            flyingImg.style.height = '80px';
            flyingImg.style.borderRadius = '10px';
            flyingImg.style.objectFit = 'cover';
            
            const rect = clickedElement.getBoundingClientRect();
            const cartRect = cartBtn.getBoundingClientRect();
            
            flyingImg.style.left = rect.left + 'px';
            flyingImg.style.top = rect.top + 'px';
            flyingImg.style.setProperty('--fly-x', (cartRect.left - rect.left) + 'px');
            flyingImg.style.setProperty('--fly-y', (cartRect.top - rect.top) + 'px');
            
            document.body.appendChild(flyingImg);
            setTimeout(() => flyingImg.remove(), 800);
        }
    }
    
    // Show success message
    const message = document.createElement('div');
    message.className = 'cart-notification';
    message.innerHTML = `<i class="fas fa-check-circle"></i> ${bike.name} added to cart!`;
    message.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #2ecc71, #27ae60);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 8px 20px rgba(46, 204, 113, 0.4);
        z-index: 10000;
        animation: slideIn 0.3s;
    `;
    document.body.appendChild(message);
    setTimeout(() => message.remove(), 3000);
}

// Remove from cart
function removeFromCart(bikeId) {
    cart = cart.filter(item => item.id != bikeId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    displayCart();
}

// Clear cart
function clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        displayCart();
    }
}

// Display cart
function displayCart() {
    const cartBody = document.getElementById('cartBody');
    
    if (cart.length === 0) {
        cartBody.innerHTML = '<div class="cart-empty"><i class="fas fa-shopping-cart" style="font-size: 3rem; color: #ddd; margin-bottom: 1rem;"></i><p>Your cart is empty</p></div>';
        document.getElementById('cartTotal').textContent = '₱0';
        return;
    }
    
    const total = cart.reduce((sum, bike) => sum + bike.price, 0);
    
    cartBody.innerHTML = cart.map(bike => `
        <div class="cart-item">
            <img src="${bike.image}" alt="${bike.name}" class="cart-item-image">
            <div class="cart-item-details">
                <div class="cart-item-name">${bike.name}</div>
                <div class="cart-item-category">${bike.category}</div>
                <div class="cart-item-price">${formatPrice(bike.price)}</div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${bike.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
    
    document.getElementById('cartTotal').textContent = formatPrice(total);
}

// Checkout
async function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    // Get customer contact info
    const customerName = prompt('Please enter your name:');
    if (!customerName) {
        alert('Name is required to complete your order.');
        return;
    }
    
    const customerEmail = prompt('Please enter your email:');
    if (!customerEmail) {
        alert('Email is required to complete your order.');
        return;
    }
    
    const customerPhone = prompt('Please enter your phone number:');
    if (!customerPhone) {
        alert('Phone number is required to complete your order.');
        return;
    }
    
    const total = cart.reduce((sum, bike) => sum + bike.price, 0);
    
    // Create order object
    const order = {
        id: Date.now(),
        date: new Date().toLocaleString(),
        customerName: customerName,
        customerEmail: customerEmail,
        customerPhone: customerPhone,
        items: cart.map(bike => ({
            id: bike.id,
            name: bike.name,
            category: bike.category,
            price: bike.price,
            image: bike.image
        })),
        total: total,
        status: 'pending'
    };
    
    // Save order to server
    try {
        await fetch(`${API_URL}/orders/add`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(order)
        });
    } catch (error) {
        console.log('Server not available, saving locally');
        let orders = JSON.parse(localStorage.getItem('orders')) || [];
        orders.push(order);
        localStorage.setItem('orders', JSON.stringify(orders));
    }
    
    // Show success message
    const message = `Thank you for your order, ${customerName}!\n\nOrder ID: #${order.id}\nItems: ${cart.length}\nTotal: ${formatPrice(total)}\n\nWe will contact you shortly at:\nEmail: ${customerEmail}\nPhone: ${customerPhone}`;
    
    alert(message);
    
    // Clear cart after checkout
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    displayCart();
    document.getElementById('cartModal').style.display = 'none';
}

// Format price to Philippine Peso
function formatPrice(price) {
    return `₱${price.toLocaleString('en-PH')}`;
}

// Create product card HTML
function createProductCard(bike) {
    const badge = !bike.inStock ? 'out-of-stock' : bike.trending ? 'trending' : bike.topSale ? 'sale' : '';
    const badgeText = !bike.inStock ? 'OUT OF STOCK' : bike.trending ? 'TRENDING' : bike.topSale ? 'TOP SALE' : '';
    const priceDisplay = !bike.inStock ? '<span style="color: #999;">Out of Stock</span>' : formatPrice(bike.price);
    const cardClass = !bike.inStock ? 'product-card out-of-stock-card' : 'product-card';
    
    return `
        <div class="${cardClass}" data-category="${bike.category}" data-id="${bike.id}">
            ${badge ? `<div class="product-badge ${badge}">${badgeText}</div>` : ''}
            <img src="${bike.image}" alt="${bike.name}" class="product-image" onclick="showProductModal(${bike.id})">
            <div class="product-info">
                <div class="product-category">${bike.category.toUpperCase()}</div>
                <h3 class="product-name" onclick="showProductModal(${bike.id})">${bike.name}</h3>
                <div class="product-price">${priceDisplay}</div>
                ${bike.inStock ? `
                    <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${bike.id}, event)">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                ` : ''}
            </div>
            <div class="product-popup" onclick="showProductModal(${bike.id})">
                <h4>${bike.name}</h4>
                <p>${bike.description}</p>
                <button class="popup-btn">${!bike.inStock ? 'Contact for Availability' : 'View Details'}</button>
            </div>
        </div>
    `;
}

// Load products into sections
function loadProducts() {
    // Top Trending - Carousel
    const trendingBikes = bikesData.filter(bike => bike.trending);
    const trendingTrack = document.getElementById('trendingTrack');
    if (trendingTrack) {
        trendingTrack.innerHTML = trendingBikes.map(bike => createProductCard(bike)).join('');
        initCarousel('trending');
    }

    // Top Sales - Carousel
    const topSalesBikes = bikesData.filter(bike => bike.topSale);
    const salesTrack = document.getElementById('salesTrack');
    if (salesTrack) {
        salesTrack.innerHTML = topSalesBikes.map(bike => createProductCard(bike)).join('');
        initCarousel('sales');
    }

    // All Products in Category Section
    const categoryContainer = document.getElementById('categoryProducts');
    if (categoryContainer) {
        categoryContainer.innerHTML = bikesData.map(bike => createProductCard(bike)).join('');
    }
}

// Carousel positions
const carouselPositions = {
    trending: 0,
    sales: 0
};

// Initialize carousel
function initCarousel(type) {
    carouselPositions[type] = 0;
    updateCarouselPosition(type);
}

// Move carousel
function moveCarousel(type, direction) {
    const track = document.getElementById(`${type}Track`);
    if (!track) return;
    
    const cards = track.children;
    const cardCount = cards.length;
    
    if (cardCount === 0) return;
    
    // Determine how many cards to show based on screen size
    const cardsPerView = window.innerWidth <= 768 ? 1 : window.innerWidth <= 1024 ? 2 : 3;
    const maxPosition = Math.max(0, cardCount - cardsPerView);
    
    carouselPositions[type] += direction;
    
    // Loop carousel
    if (carouselPositions[type] < 0) {
        carouselPositions[type] = maxPosition;
    } else if (carouselPositions[type] > maxPosition) {
        carouselPositions[type] = 0;
    }
    
    updateCarouselPosition(type);
}

// Update carousel position
function updateCarouselPosition(type) {
    const track = document.getElementById(`${type}Track`);
    if (!track) return;
    
    const cardWidth = window.innerWidth <= 768 ? 100 : window.innerWidth <= 1024 ? 50 : 33.333;
    const gap = window.innerWidth <= 768 ? 0 : 2;
    const position = carouselPositions[type];
    
    const translateX = -(position * (cardWidth + gap));
    track.style.transform = `translateX(${translateX}%)`;
}

// Auto-scroll carousels
setInterval(() => {
    if (document.getElementById('trendingTrack')) {
        moveCarousel('trending', 1);
    }
}, 5000);

setInterval(() => {
    if (document.getElementById('salesTrack')) {
        moveCarousel('sales', 1);
    }
}, 6000);

// Update carousel on window resize
window.addEventListener('resize', () => {
    updateCarouselPosition('trending');
    updateCarouselPosition('sales');
});

// Filter products by category
function filterByCategory(category) {
    const products = document.querySelectorAll('#categoryProducts .product-card');
    
    products.forEach(product => {
        if (category === 'all' || product.dataset.category === category) {
            product.classList.remove('hidden');
        } else {
            product.classList.add('hidden');
        }
    });
}

// Search functionality
function searchBikes(query) {
    const searchTerm = query.toLowerCase().trim();
    
    if (searchTerm === '') {
        filterByCategory('all');
        return;
    }

    const products = document.querySelectorAll('#categoryProducts .product-card');
    let foundAny = false;
    
    products.forEach(product => {
        const productId = product.dataset.id;
        const bike = bikesData.find(b => b.id == productId);
        
        const matchesSearch = 
            bike.name.toLowerCase().includes(searchTerm) ||
            bike.category.toLowerCase().includes(searchTerm) ||
            bike.description.toLowerCase().includes(searchTerm);
        
        if (matchesSearch) {
            product.classList.remove('hidden');
            foundAny = true;
        } else {
            product.classList.add('hidden');
        }
    });

    // Scroll to category section
    if (foundAny) {
        document.getElementById('category').scrollIntoView({ behavior: 'smooth' });
    }
}

// Show product modal
function showProductModal(bikeId) {
    const bike = bikesData.find(b => b.id == bikeId);
    if (!bike) return;

    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');
    
    const addToCartBtn = bike.inStock ? 
        `<button class="cta-btn" onclick="addToCart(${bike.id}); document.getElementById('productModal').style.display='none';" style="padding: 12px 30px; font-size: 1rem;">
            <i class="fas fa-cart-plus"></i> Add to Cart
        </button>` :
        `<button class="popup-btn" style="padding: 12px 30px; background: #999; cursor: not-allowed;" disabled>
            Out of Stock
        </button>`;
    
    modalBody.innerHTML = `
        <div style="display: flex; gap: 2rem; flex-wrap: wrap;">
            <div style="flex: 1; min-width: 300px;">
                <img src="${bike.image}" alt="${bike.name}" style="width: 100%; border-radius: 10px;">
            </div>
            <div style="flex: 1; min-width: 300px;">
                <div class="product-category" style="font-size: 1rem; margin-bottom: 0.5rem;">${bike.category.toUpperCase()}</div>
                <h2 style="color: var(--secondary-color); margin-bottom: 1rem;">${bike.name}</h2>
                <div style="font-size: 2rem; color: var(--primary-color); font-weight: bold; margin-bottom: 1rem;">
                    ${bike.inStock ? formatPrice(bike.price) : '<span style="color: #999;">Out of Stock</span>'}
                </div>
                <p style="font-size: 1.1rem; line-height: 1.8; margin-bottom: 2rem;">${bike.description}</p>
                <div style="display: flex; gap: 1rem;">
                    ${addToCartBtn}
                    <a href="https://www.facebook.com/drzcycleshop" target="_blank" class="popup-btn" style="padding: 12px 30px; text-decoration: none; display: inline-block;">
                        <i class="fab fa-facebook"></i> Contact Us
                    </a>
                </div>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

// Initialize page
document.addEventListener('DOMContentLoaded', setupApp);

function setupApp() {
    // Initialize cart count
    updateCartCount();
    
    // Load all products
    loadProducts();

    // Category filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active button
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter products
            const category = this.dataset.category;
            filterByCategory(category);
        });
    });

    // Dropdown category links
    const dropdownLinks = document.querySelectorAll('.dropdown-menu a');
    dropdownLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const category = this.dataset.category;
            
            // Update filter button
            filterButtons.forEach(b => {
                if (b.dataset.category === category) {
                    b.classList.add('active');
                } else {
                    b.classList.remove('active');
                }
            });
            
            // Filter and scroll to category section
            filterByCategory(category);
            document.getElementById('category').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Search functionality
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    searchBtn.addEventListener('click', function() {
        searchBikes(searchInput.value);
    });
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchBikes(searchInput.value);
        }
    });

    // Real-time search (optional)
    searchInput.addEventListener('input', function() {
        if (this.value.length >= 2 || this.value.length === 0) {
            searchBikes(this.value);
        }
    });

    // Product card click to show modal
    document.addEventListener('click', function(e) {
        if (e.target.closest('.product-card')) {
            const card = e.target.closest('.product-card');
            const bikeId = card.dataset.id;
            showProductModal(bikeId);
        }
    });

    // Modal close functionality
    const modal = document.getElementById('productModal');
    const closeBtn = document.querySelector('.close');
    const cartModal = document.getElementById('cartModal');
    const cartBtn = document.getElementById('cartBtn');
    const closeCart = document.getElementById('closeCart');
    
    // Product modal
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    // Cart modal
    cartBtn.addEventListener('click', function() {
        displayCart();
        cartModal.style.display = 'block';
    });
    
    closeCart.addEventListener('click', function() {
        cartModal.style.display = 'none';
    });
    
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#') && href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                    
                    // Update active nav link
                    document.querySelectorAll('.nav-links a').forEach(link => {
                        link.classList.remove('active');
                    });
                    if (this.closest('.nav-links')) {
                        this.classList.add('active');
                    }
                }
            }
        });
    });

    // Update active nav on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-links a').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // Hero CTA button
    document.querySelector('.cta-btn').addEventListener('click', function() {
        document.getElementById('category').scrollIntoView({ behavior: 'smooth' });
    });
}
