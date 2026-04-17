// Product Data with Generated Images
const products = [
    {
        id: 1,
        name: 'Apex Titan',
        category: 'Gaming',
        price: 185000,
        description: 'Flagship gaming powerhouse with RTX 4090 and i9-14900K',
        image: 'https://raw.createusercontent.com/ca4c7f73-64c1-42d7-bc98-2a201fd67937/',
        specs: ['Intel i9-14900K', 'RTX 4090 24GB', '64GB DDR5', '2TB NVMe Gen5']
    },
    {
        id: 2,
        name: 'Zenith Pro',
        category: 'Workstation',
        price: 165000,
        description: 'Professional workstation for rendering and creative work',
        image: 'https://raw.createusercontent.com/824c7855-fe77-4888-a3ab-59cef17e8941/',
        specs: ['AMD Ryzen 9 7950X', 'RTX 4080 16GB', '128GB DDR5', '4TB NVMe']
    },
    {
        id: 3,
        name: 'Nova Compact',
        category: 'Mini-ITX',
        price: 95000,
        description: 'Small form factor gaming rig with full-size performance',
        image: 'https://raw.createusercontent.com/05335757-5e87-4b72-9499-d229027a6ccf/',
        specs: ['AMD Ryzen 7 7800X3D', 'RTX 4070 Ti 12GB', '32GB DDR5', '1TB NVMe']
    },
    {
        id: 4,
        name: 'Aurora Elite',
        category: 'Premium',
        price: 125000,
        description: 'Elegant white build with premium aesthetics',
        image: 'https://raw.createusercontent.com/579113fc-2722-49d2-adf7-e1aed65e89a4/',
        specs: ['Intel i7-14700K', 'RTX 4070 Super', '32GB DDR5', '2TB NVMe']
    }
];

// Shopping Cart State
let cart = [];

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    setupEventListeners();
    updateCartUI();
});

// Render Products
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <span class="product-category">${product.category}</span>
            </div>
            <div class="product-content">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-specs">
                    ${product.specs.map(spec => `<div class="spec-item">⚡ ${spec}</div>`).join('')}
                </div>
                <div class="product-footer">
                    <span class="product-price">₱${product.price.toLocaleString()}</span>
                    <button class="add-to-cart-btn" data-product-id="${product.id}">
                        + Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Setup Event Listeners
function setupEventListeners() {
    // Add to Cart Buttons
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart-btn') || e.target.closest('.add-to-cart-btn')) {
            const btn = e.target.classList.contains('add-to-cart-btn') ? e.target : e.target.closest('.add-to-cart-btn');
            const productId = parseInt(btn.dataset.productId);
            addToCart(productId);
        }
    });

    // Cart Button
    document.getElementById('cartBtn').addEventListener('click', openCart);
    
    // Close Cart
    document.getElementById('closeCartBtn').addEventListener('click', closeCart);
    document.getElementById('cartOverlay').addEventListener('click', closeCart);
    
    // Proceed Button
    document.getElementById('proceedBtn').addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        const total = calculateTotal();
        alert(`Thank you for your interest!\n\nTotal: ₱${total.toLocaleString()}\n\nOur team will contact you shortly to finalize your custom build.`);
        closeCart();
    });

    // Contact Form
    document.getElementById('contactForm').addEventListener('submit', handleContactSubmit);
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartUI();
    showAddedNotification(product.name);
}

// Update Cart UI
function updateCartUI() {
    const cartBadge = document.getElementById('cartBadge');
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;
    cartCount.textContent = totalItems;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart"><p>Your cart is empty</p></div>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item" data-item-id="${item.id}">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-content">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">₱${item.price.toLocaleString()}</div>
                    <div class="quantity-control">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span class="qty-display">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `).join('');
    }
    
    cartTotal.textContent = `₱${calculateTotal().toLocaleString()}`;
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

// Calculate Total
function calculateTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// Open/Close Cart
function openCart() {
    document.getElementById('cartModal').classList.add('active');
}

function closeCart() {
    document.getElementById('cartModal').classList.remove('active');
}

// Show Added Notification
function showAddedNotification(productName) {
    // Simple alert - you can enhance this with a toast notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 24px;
        background: linear-gradient(135deg, #9333ea, #7e22ce);
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        box-shadow: 0 8px 20px rgba(147, 51, 234, 0.4);
        z-index: 9999;
        font-weight: 600;
        animation: slideIn 0.3s ease;
    `;
    notification.innerHTML = `✓ ${productName} added to cart!`;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Handle Contact Form
function handleContactSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Hide form, show success
    document.getElementById('contactForm').style.display = 'none';
    document.getElementById('successMessage').style.display = 'block';
    
    console.log('Contact Form Submitted:', { name, email, message });
    
    // Reset form after 3 seconds
    setTimeout(() => {
        document.getElementById('contactForm').reset();
        document.getElementById('contactForm').style.display = 'block';
        document.getElementById('successMessage').style.display = 'none';
    }, 3000);
}

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);