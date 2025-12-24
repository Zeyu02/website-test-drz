// Check if admin is logged in
if (!sessionStorage.getItem('adminLoggedIn')) {
    window.location.href = 'admin-login.html';
}

// Display admin name
document.getElementById('adminName').textContent = `Welcome, ${sessionStorage.getItem('adminUsername')}`;

// API Configuration
const API_URL = (typeof CONFIG !== 'undefined' && CONFIG.API_URL) || 'http://localhost:3000/api';

// Edit image upload global variables
let editImageUploadInitialized = false;

// Switch between URL and Upload tabs in edit modal
function switchEditImageTab(tab, event) {
    if (event) {
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        event.target.classList.add('active');
    }
    
    // Show/hide tabs
    document.getElementById('editImageUrlTab').classList.toggle('active', tab === 'url');
    document.getElementById('editImageUploadTab').classList.toggle('active', tab === 'upload');
}

// Initialize bikes data from server
async function loadBikesData() {
    try {
        const response = await fetch(`${API_URL}/bikes`);
        return await response.json();
    } catch (error) {
        console.log('Server not available, using local data');
        const stored = localStorage.getItem('bikesData');
        return stored ? JSON.parse(stored) : [];
    }
}

// Save bikes data to server
async function saveBikesData(data) {
    try {
        await fetch(`${API_URL}/bikes`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
    } catch (error) {
        console.log('Server not available, saving locally');
        localStorage.setItem('bikesData', JSON.stringify(data));
    }
}

// Get bikes data
let bikesData = [];

// Initialize admin app
async function initializeAdminApp() {
    bikesData = await loadBikesData();
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeAdminDashboard);
    } else {
        initializeAdminDashboard();
    }
}

// Start initialization
initializeAdminApp();

// Logout function
function logout() {
    sessionStorage.removeItem('adminLoggedIn');
    sessionStorage.removeItem('adminUsername');
    window.location.href = 'admin-login.html';
}

// Navigation
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', function(e) {
        if (!this.getAttribute('href') || this.getAttribute('href') === '#') {
            e.preventDefault();
            const section = this.dataset.section;
            if (section) {
                // Update active nav
                document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
                this.classList.add('active');
                
                // Show section
                document.querySelectorAll('.content-section').forEach(sec => sec.classList.remove('active'));
                document.getElementById(`${section}-section`).classList.add('active');
            }
        }
    });
});

// Update statistics
function updateStats() {
    const total = bikesData.length;
    const inStock = bikesData.filter(b => b.inStock).length;
    const outStock = bikesData.filter(b => !b.inStock).length;
    const trending = bikesData.filter(b => b.trending).length;
    
    document.getElementById('totalBikes').textContent = total;
    document.getElementById('inStockBikes').textContent = inStock;
    document.getElementById('outStockBikes').textContent = outStock;
    document.getElementById('trendingBikes').textContent = trending;
    
    // Update order count badge
    updateOrderCount();
}

// Format price
function formatPrice(price) {
    return `₱${parseFloat(price).toLocaleString('en-PH')}`;
}

// Load inventory table
function loadInventory(filter = 'all', search = '') {
    const tbody = document.getElementById('inventoryTableBody');
    let filtered = bikesData;
    
    // Filter by category
    if (filter !== 'all') {
        filtered = filtered.filter(b => b.category === filter);
    }
    
    // Filter by search
    if (search) {
        const searchLower = search.toLowerCase();
        filtered = filtered.filter(b => 
            b.name.toLowerCase().includes(searchLower) ||
            b.description.toLowerCase().includes(searchLower) ||
            b.category.toLowerCase().includes(searchLower)
        );
    }
    
    tbody.innerHTML = filtered.map(bike => `
        <tr>
            <td><img src="${bike.image}" alt="${bike.name}" class="bike-img" onerror="this.src='https://via.placeholder.com/60'"></td>
            <td><strong>${bike.name}</strong></td>
            <td>${bike.category.toUpperCase()}</td>
            <td><strong>${formatPrice(bike.price)}</strong></td>
            <td>
                <span class="status-badge ${bike.inStock ? 'status-in-stock' : 'status-out-stock'}">
                    ${bike.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
            </td>
            <td>
                ${bike.trending ? '<span class="badge-tag badge-trending">TRENDING</span>' : ''}
                ${bike.topSale ? '<span class="badge-tag badge-sale">TOP SALE</span>' : ''}
            </td>
            <td>
                <button class="action-btn btn-edit" onclick="editBike(${bike.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn btn-stock" onclick="toggleStock(${bike.id})">
                    <i class="fas fa-${bike.inStock ? 'times' : 'check'}"></i>
                </button>
                <button class="action-btn btn-delete" onclick="deleteBike(${bike.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

// Search and filter
document.getElementById('searchInventory').addEventListener('input', function() {
    const filter = document.getElementById('filterCategory').value;
    loadInventory(filter, this.value);
});

document.getElementById('filterCategory').addEventListener('change', function() {
    const search = document.getElementById('searchInventory').value;
    loadInventory(this.value, search);
});

// Add new bike
document.getElementById('addBikeForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const newId = bikesData.length > 0 ? Math.max(...bikesData.map(b => b.id)) + 1 : 1;
    
    // Get image (either uploaded or URL)
    const imageDataUrl = document.getElementById('imageDataUrl').value;
    const imageUrl = imageDataUrl || formData.get('image');
    
    if (!imageUrl) {
        alert('Please upload an image or provide an image URL');
        return;
    }
    
    const newBike = {
        id: newId,
        name: formData.get('name'),
        category: formData.get('category'),
        price: parseFloat(formData.get('price')),
        image: imageUrl,
        description: formData.get('description'),
        trending: formData.get('trending') === 'on',
        topSale: formData.get('topSale') === 'on',
        inStock: formData.get('inStock') === 'on'
    };
    
    bikesData.push(newBike);
    await saveBikesData(bikesData);
    
    // Show success modal with details
    let carouselInfo = '';
    if (newBike.trending) carouselInfo += ' Top Trending';
    if (newBike.topSale) carouselInfo += (carouselInfo ? ' &' : '') + ' Top Sales';
    if (carouselInfo) carouselInfo = `Will appear in:${carouselInfo} carousel`;
    
    showSuccessModal(
        'Bike Added Successfully!',
        `${newBike.name} has been added to inventory`,
        carouselInfo
    );
    
    this.reset();
    removeImage(); // Clear image preview
    updateStats();
    loadInventory();
});

// Edit bike
function editBike(id) {
    const bike = bikesData.find(b => b.id === id);
    if (!bike) return;
    
    document.getElementById('editBikeId').value = bike.id;
    document.getElementById('editName').value = bike.name;
    document.getElementById('editCategory').value = bike.category;
    document.getElementById('editPrice').value = bike.price;
    document.getElementById('editImage').value = bike.image;
    document.getElementById('editDescription').value = bike.description;
    document.getElementById('editTrending').checked = bike.trending;
    document.getElementById('editTopSale').checked = bike.topSale;
    document.getElementById('editInStock').checked = bike.inStock;
    
    // Show current image
    const currentImageDisplay = document.getElementById('currentEditImageDisplay');
    if (currentImageDisplay) {
        currentImageDisplay.src = bike.image;
    }
    
    // Reset upload tab
    if (document.getElementById('editImageDataUrl')) {
        document.getElementById('editImageDataUrl').value = '';
        document.getElementById('editImagePreview').innerHTML = '';
    }
    
    // Setup image upload
    setupEditImageUpload();
    
    document.getElementById('editModal').style.display = 'block';
}

// Close edit modal
function closeEditModal() {
    document.getElementById('editModal').style.display = 'none';
}

// Save edited bike
document.getElementById('editBikeForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const id = parseInt(document.getElementById('editBikeId').value);
    const index = bikesData.findIndex(b => b.id === id);
    
    if (index !== -1) {
        // Determine which image to use
        let imageUrl;
        const uploadedImage = document.getElementById('editImageDataUrl') ? document.getElementById('editImageDataUrl').value : '';
        
        if (uploadedImage) {
            imageUrl = uploadedImage;
        } else {
            imageUrl = document.getElementById('editImage').value;
        }
        
        bikesData[index] = {
            id: id,
            name: document.getElementById('editName').value,
            category: document.getElementById('editCategory').value,
            price: parseFloat(document.getElementById('editPrice').value),
            image: imageUrl,
            description: document.getElementById('editDescription').value,
            trending: document.getElementById('editTrending').checked,
            topSale: document.getElementById('editTopSale').checked,
            inStock: document.getElementById('editInStock').checked
        };
        
        await saveBikesData(bikesData);
        
        // Show success modal with details
        const bikeName = bikesData[index].name;
        let carouselInfo = '';
        if (bikesData[index].trending) carouselInfo += ' Top Trending';
        if (bikesData[index].topSale) carouselInfo += (carouselInfo ? ' &' : '') + ' Top Sales';
        if (carouselInfo) carouselInfo = `Will appear in:${carouselInfo} carousel`;
        
        showSuccessModal(
            'Bike Updated Successfully!',
            `${bikeName} has been updated`,
            carouselInfo
        );
        
        closeEditModal();
        updateStats();
        loadInventory();
    }
});

// Toggle stock status
function toggleStock(id) {
    const bike = bikesData.find(b => b.id === id);
    if (bike) {
        bike.inStock = !bike.inStock;
        saveBikesData(bikesData);
        showMessage('success', `Bike marked as ${bike.inStock ? 'IN STOCK' : 'OUT OF STOCK'}`);
        updateStats();
        loadInventory();
    }
}

// Delete bike
function deleteBike(id) {
    if (confirm('Are you sure you want to delete this bike?')) {
        bikesData = bikesData.filter(b => b.id !== id);
        saveBikesData(bikesData);
        showMessage('success', 'Bike deleted successfully!');
        updateStats();
        loadInventory();
    }
}

// Show success/error message
function showMessage(type, message) {
    const msgDiv = document.createElement('div');
    msgDiv.className = type === 'success' ? 'success-message' : 'error-message';
    msgDiv.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i> ${message}`;
    
    const mainContent = document.querySelector('.main-content');
    mainContent.insertBefore(msgDiv, mainContent.firstChild);
    
    setTimeout(() => {
        msgDiv.remove();
    }, 3000);
}

// Show success modal with better UI
function showSuccessModal(title, message, details = '') {
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'success-modal-overlay';
    modalOverlay.innerHTML = `
        <div class="success-modal-content">
            <i class="fas fa-check-circle"></i>
            <h3>${title}</h3>
            <p>${message}</p>
            ${details ? `<p style="font-size: 0.9rem; color: #999;">${details}</p>` : ''}
            <button class="success-modal-btn" onclick="this.closest('.success-modal-overlay').remove()">
                Got it!
            </button>
        </div>
    `;
    
    document.body.appendChild(modalOverlay);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
        modalOverlay.remove();
    }, 3000);
}

// Change password
document.getElementById('changePasswordForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    const storedPassword = localStorage.getItem('adminPassword') || 'drz2025';
    
    if (currentPassword !== storedPassword) {
        showMessage('error', 'Current password is incorrect!');
        return;
    }
    
    if (newPassword !== confirmPassword) {
        showMessage('error', 'New passwords do not match!');
        return;
    }
    
    if (newPassword.length < 6) {
        showMessage('error', 'Password must be at least 6 characters!');
        return;
    }
    
    localStorage.setItem('adminPassword', newPassword);
    showMessage('success', 'Password changed successfully!');
    this.reset();
});

// Export data
function exportData() {
    const dataStr = JSON.stringify(bikesData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `drz-bikes-backup-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    showMessage('success', 'Data exported successfully!');
}

// Import data
document.getElementById('importFile').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            try {
                const imported = JSON.parse(event.target.result);
                if (Array.isArray(imported)) {
                    bikesData = imported;
                    saveBikesData(bikesData);
                    showMessage('success', 'Data imported successfully!');
                    updateStats();
                    loadInventory();
                } else {
                    showMessage('error', 'Invalid data format!');
                }
            } catch (error) {
                showMessage('error', 'Error importing data!');
            }
        };
        reader.readAsText(file);
    }
});

// Close modal on outside click
window.onclick = function(event) {
    const modal = document.getElementById('editModal');
    if (event.target === modal) {
        closeEditModal();
    }
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateStats();
    loadInventory();
    loadOrders();
});

// Load and display orders
async function loadOrders() {
    let orders = [];
    
    try {
        const response = await fetch(`${API_URL}/orders`);
        orders = await response.json();
    } catch (error) {
        console.log('Server not available, using local data');
        orders = JSON.parse(localStorage.getItem('orders')) || [];
    }
    
    const ordersContainer = document.getElementById('ordersContainer');
    
    if (orders.length === 0) {
        ordersContainer.innerHTML = '<p class="no-data"><i class="fas fa-inbox"></i><br>No customer orders yet</p>';
        return;
    }
    
    // Sort orders by date (newest first)
    orders.sort((a, b) => b.id - a.id);
    
    ordersContainer.innerHTML = orders.map(order => {
        const statusClass = order.status === 'pending' ? 'status-pending' : 
                           order.status === 'processing' ? 'status-processing' : 
                           'status-completed';
        
        return `
            <div class="order-card ${order.status === 'pending' ? 'order-new' : ''}">
                <div class="order-header">
                    <div>
                        <h3>Order #${order.id}</h3>
                        <p class="order-date"><i class="fas fa-calendar"></i> ${order.date}</p>
                    </div>
                    <div class="order-status">
                        <span class="status-badge ${statusClass}">${order.status.toUpperCase()}</span>
                    </div>
                </div>
                
                <div class="order-customer">
                    <h4><i class="fas fa-user"></i> Customer Information</h4>
                    <p><strong>Name:</strong> ${order.customerName}</p>
                    <p><strong>Email:</strong> <a href="mailto:${order.customerEmail}">${order.customerEmail}</a></p>
                    <p><strong>Phone:</strong> <a href="tel:${order.customerPhone}">${order.customerPhone}</a></p>
                </div>
                
                <div class="order-items">
                    <h4><i class="fas fa-shopping-bag"></i> Items (${order.items.length})</h4>
                    ${order.items.map(item => `
                        <div class="order-item">
                            <img src="${item.image}" alt="${item.name}" class="order-item-img">
                            <div class="order-item-details">
                                <strong>${item.name}</strong>
                                <span class="order-item-category">${item.category.toUpperCase()}</span>
                            </div>
                            <div class="order-item-price">${formatPrice(item.price)}</div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="order-footer">
                    <div class="order-total">
                        <strong>Total:</strong> <span class="total-amount">${formatPrice(order.total)}</span>
                    </div>
                    <div class="order-actions">
                        ${order.status === 'pending' ? `
                            <button class="action-btn btn-edit" onclick="updateOrderStatus(${order.id}, 'processing')">
                                <i class="fas fa-hourglass-half"></i> Mark Processing
                            </button>
                        ` : ''}
                        ${order.status === 'processing' ? `
                            <button class="action-btn btn-stock" onclick="updateOrderStatus(${order.id}, 'completed')" style="background: #2ecc71;">
                                <i class="fas fa-check"></i> Mark Completed
                            </button>
                        ` : ''}
                        <button class="action-btn btn-delete" onclick="deleteOrder(${order.id})">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Update order status
async function updateOrderStatus(orderId, newStatus) {
    try {
        const response = await fetch(`${API_URL}/orders`);
        let orders = await response.json();
        
        const orderIndex = orders.findIndex(o => o.id === orderId);
        
        if (orderIndex !== -1) {
            orders[orderIndex].status = newStatus;
            
            await fetch(`${API_URL}/orders`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orders)
            });
            
            loadOrders();
            updateOrderCount();
        }
    } catch (error) {
        console.log('Server not available, using local data');
        let orders = JSON.parse(localStorage.getItem('orders')) || [];
        const orderIndex = orders.findIndex(o => o.id === orderId);
    
        if (orderIndex !== -1) {
            orders[orderIndex].status = newStatus;
            localStorage.setItem('orders', JSON.stringify(orders));
            showMessage('success', `Order #${orderId} marked as ${newStatus}!`);
            loadOrders();
            updateOrderCount();
        }
    }
}

// Delete order
async function deleteOrder(orderId) {
    if (!confirm('Are you sure you want to delete this order?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/orders`);
        let orders = await response.json();
        
        orders = orders.filter(o => o.id !== orderId);
        
        await fetch(`${API_URL}/orders`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orders)
        });
        
        loadOrders();
        updateOrderCount();
    } catch (error) {
        console.log('Server not available, using local data');
        let orders = JSON.parse(localStorage.getItem('orders')) || [];
        orders = orders.filter(o => o.id !== orderId);
        localStorage.setItem('orders', JSON.stringify(orders));
        showMessage('success', 'Order deleted successfully!');
        loadOrders();
        updateOrderCount();
    }
}

// Update order count badge
async function updateOrderCount() {
    try {
        const response = await fetch(`${API_URL}/orders`);
        const orders = await response.json();
        const pendingOrders = orders.filter(o => o.status === 'pending').length;
        
        updateOrderBadge(pendingOrders);
    } catch (error) {
        const orders = JSON.parse(localStorage.getItem('orders')) || [];
        const pendingOrders = orders.filter(o => o.status === 'pending').length;
        updateOrderBadge(pendingOrders);
    }
}

// Helper function to update order badge
function updateOrderBadge(pendingOrders) {
    const ordersNavItem = document.querySelector('[data-section="orders"]');
    
    // Remove existing badge if any
    const existingBadge = ordersNavItem.querySelector('.order-badge');
    if (existingBadge) {
        existingBadge.remove();
    }
    
    // Add new badge if there are pending orders
    if (pendingOrders > 0) {
        const badge = document.createElement('span');
        badge.className = 'order-badge';
        badge.textContent = pendingOrders;
        ordersNavItem.appendChild(badge);
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initializeAdminDashboard);

function initializeAdminDashboard() {
    updateStats();
    loadInventory();
    loadOrders();
    
    // Only setup image upload once
    if (!window.imageUploadInitialized) {
        setupImageUpload();
        window.imageUploadInitialized = true;
    }
    
    // Refresh orders every 30 seconds to check for new ones
    setInterval(() => {
        const currentSection = document.querySelector('.content-section.active').id;
        if (currentSection === 'orders-section') {
            loadOrders();
        }
        updateOrderCount();
    }, 30000);
}

// Image Upload with Drag & Drop
function setupImageUpload() {
    const dropZone = document.getElementById('imageDropZone');
    const fileInput = document.getElementById('imageFileInput');
    const imagePreview = document.getElementById('imagePreview');
    const imageDataUrl = document.getElementById('imageDataUrl');
    
    // Check if all elements exist
    if (!dropZone || !fileInput || !imagePreview || !imageDataUrl) {
        console.error('Image upload elements not found');
        return;
    }
    
    // Click to browse
    dropZone.addEventListener('click', () => {
        fileInput.click();
    });
    
    // Drag and drop events
    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('drag-over');
    });
    
    dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('drag-over');
    });
    
    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('drag-over');
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleImageFile(files[0]);
        }
    });
    
    // File input change
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleImageFile(e.target.files[0]);
        }
    });
    
    function handleImageFile(file) {
        // Validate file type
        if (!file.type.startsWith('image/')) {
            alert('Please select an image file (JPG, PNG, WebP)');
            return;
        }
        
        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            alert('Image size should be less than 5MB');
            return;
        }
        
        // Read and convert to base64
        const reader = new FileReader();
        reader.onload = (e) => {
            const base64Image = e.target.result;
            
            // Store in hidden input
            imageDataUrl.value = base64Image;
            
            // Show preview and hide drop zone
            imagePreview.style.display = 'block';
            imagePreview.querySelector('img').src = base64Image;
            dropZone.style.display = 'none';
            
            console.log('Image uploaded successfully');
        };
        reader.onerror = () => {
            alert('Error reading image file. Please try again.');
        };
        reader.readAsDataURL(file);
    }
}

// Remove uploaded image
function removeImage() {
    const dropZone = document.getElementById('imageDropZone');
    const imagePreview = document.getElementById('imagePreview');
    const imageDataUrl = document.getElementById('imageDataUrl');
    const fileInput = document.getElementById('imageFileInput');
    
    if (!dropZone || !imagePreview || !imageDataUrl || !fileInput) {
        console.error('Image elements not found');
        return;
    }
    
    imageDataUrl.value = '';
    fileInput.value = '';
    imagePreview.style.display = 'none';
    imagePreview.querySelector('img').src = '';
    dropZone.style.display = 'block';
}

// Export all data (bikes and orders)
function exportData() {
    const data = {
        bikes: bikesData,
        orders: JSON.parse(localStorage.getItem('orders') || '[]'),
        exportDate: new Date().toISOString(),
        version: '1.0'
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const downloadLink = document.createElement('a');
    downloadLink.href = URL.createObjectURL(dataBlob);
    downloadLink.download = `drz-backup-${new Date().toISOString().split('T')[0]}.json`;
    downloadLink.click();
    
    alert('✅ Data exported successfully!\n\nSave this file in a safe place as a backup.');
}

// Import data from backup file
document.getElementById('importFile').addEventListener('change', async function(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = async function(event) {
        try {
            const data = JSON.parse(event.target.result);
            
            // Validate data structure
            if (!data.bikes || !Array.isArray(data.bikes)) {
                throw new Error('Invalid backup file format');
            }
            
            // Confirm before importing
            const confirm = window.confirm(
                `⚠️ IMPORT DATA?\n\n` +
                `This will replace your current data with:\n` +
                `• ${data.bikes.length} bikes\n` +
                `• ${(data.orders || []).length} orders\n\n` +
                `Your current data will be overwritten!\n\n` +
                `Continue?`
            );
            
            if (confirm) {
                // Import bikes
                bikesData = data.bikes;
                await saveBikesData(bikesData);
                
                // Import orders if available
                if (data.orders) {
                    try {
                        await fetch(`${API_URL}/orders`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(data.orders)
                        });
                    } catch (error) {
                        localStorage.setItem('orders', JSON.stringify(data.orders));
                    }
                }
                
                // Refresh displays
                loadInventory();
                loadOrders();
                updateStats();
                
                alert('✅ Data imported successfully!\n\nAll data has been restored from backup.');
            }
        } catch (error) {
            alert('❌ Error importing data!\n\n' + error.message + '\n\nPlease make sure you selected a valid backup file.');
        }
    };
    reader.readAsText(file);
    
    // Reset file input
    e.target.value = '';
});

function setupEditImageUpload() {
    if (window.editImageUploadInitialized) return;
    window.editImageUploadInitialized = true;
    
    const dropZone = document.getElementById('editImageDropZone');
    const fileInput = document.getElementById('editImageFileInput');
    const preview = document.getElementById('editImagePreview');
    
    if (!dropZone || !fileInput) return;
    
    // Click to upload
    dropZone.addEventListener('click', () => fileInput.click());
    
    // File input change
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) handleEditImageFile(file);
    });
    
    // Drag and drop
    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('drag-over');
    });
    
    dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('drag-over');
    });
    
    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('drag-over');
        
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            handleEditImageFile(file);
        } else {
            alert('Please drop an image file');
        }
    });
}

function handleEditImageFile(file) {
    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
        alert('Image size must be less than 5MB');
        return;
    }
    
    // Validate file type
    if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file');
        return;
    }
    
    const reader = new FileReader();
    
    reader.onload = (e) => {
        const imageDataUrl = e.target.result;
        
        // Store in hidden field
        document.getElementById('editImageDataUrl').value = imageDataUrl;
        
        // Show preview
        const preview = document.getElementById('editImagePreview');
        preview.innerHTML = `
            <img src="${imageDataUrl}" alt="Preview">
            <p style="margin-top: 1rem; color: #666;">New image selected</p>
        `;
    };
    
    reader.onerror = () => {
        alert('Error reading file. Please try again.');
    };
    
    reader.readAsDataURL(file);
}

// Initialize edit image upload when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupEditImageUpload);
} else {
    setupEditImageUpload();
}
