// Cart and Meal State
let cart = [];
let selectedMeal = {
    id: 'salad',
    name: 'Salad',
    price: 2000,
    image: 'public/salad.jpg'
};

// DOM Elements
const qtyInput = document.getElementById('qtyInput');
const plusBtn = document.getElementById('plusBtn');
const minusBtn = document.getElementById('minusBtn');
const totalPriceDisplay = document.getElementById('totalPrice');
const buyNowBtn = document.getElementById('buyNowBtn');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartModal = document.getElementById('cartModal');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsContainer = document.getElementById('cartItems');
const cartTotalDisplay = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const productsWrapper = document.getElementById('productsWrapper');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const productCards = document.querySelectorAll('.product-card');
const mainFoodImage = document.getElementById('mainFoodImage');
const foodTagName = document.getElementById('foodTagName');

// Auth Elements
const loginNavBtn = document.getElementById('loginNavBtn');
const signupNavBtn = document.getElementById('signupNavBtn');
const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');
const closeLoginBtn = document.getElementById('closeLoginBtn');
const closeSignupBtn = document.getElementById('closeSignupBtn');
const switchToSignup = document.getElementById('switchToSignup');
const switchToLogin = document.getElementById('switchToLogin');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

// Update price display
function updatePriceDisplay() {
    const quantity = parseInt(qtyInput.value) || 1;
    const totalPrice = selectedMeal.price * quantity;
    totalPriceDisplay.textContent = `${totalPrice.toLocaleString('en-US')} XAF`;
}

// Quantity Selector
plusBtn.addEventListener('click', () => {
    let currentValue = parseInt(qtyInput.value) || 1;
    qtyInput.value = currentValue + 1;
    updatePriceDisplay();
});

minusBtn.addEventListener('click', () => {
    let currentValue = parseInt(qtyInput.value) || 1;
    if (currentValue > 1) {
        qtyInput.value = currentValue - 1;
        updatePriceDisplay();
    }
});

qtyInput.addEventListener('change', () => {
    let value = parseInt(qtyInput.value) || 1;
    if (value < 1) qtyInput.value = 1;
    if (value > 99) qtyInput.value = 99;
    updatePriceDisplay();
});

qtyInput.addEventListener('input', updatePriceDisplay);

// Product Selection from Carousel
productCards.forEach(card => {
    card.addEventListener('click', () => {
        // Remove active class from all cards
        productCards.forEach(c => c.classList.remove('active'));
        
        // Add active class to clicked card
        card.classList.add('active');
        
        // Update selected meal
        selectedMeal = {
            id: card.dataset.id,
            name: card.dataset.name,
            price: parseInt(card.dataset.price),
            image: card.dataset.image
        };
        
        // Update main food image and tag
        mainFoodImage.src = card.querySelector('img').src;
        foodTagName.textContent = selectedMeal.name;
        
        // Reset quantity and update price
        qtyInput.value = 1;
        updatePriceDisplay();
        
        console.log('[v0] Selected meal:', selectedMeal);
    });
});

// Working Carousel - Smooth Scrolling with Better Logic
nextBtn.addEventListener('click', () => {
    const cardWidth = 106; // product card width + gap
    productsWrapper.scrollBy({
        left: cardWidth * 2,
        behavior: 'smooth'
    });
});

prevBtn.addEventListener('click', () => {
    const cardWidth = 106; // product card width + gap
    productsWrapper.scrollBy({
        left: -cardWidth * 2,
        behavior: 'smooth'
    });
});

// Add to Cart Button
buyNowBtn.addEventListener('click', () => {
    const quantity = parseInt(qtyInput.value) || 1;
    const totalPrice = selectedMeal.price * quantity;
    
    // Add to cart
    const cartItem = {
        id: Date.now(),
        ...selectedMeal,
        quantity: quantity,
        totalPrice: totalPrice
    };
    
    cart.push(cartItem);
    updateCartCount();
    
    console.log('[v0] Added to cart:', cartItem);
    console.log('[v0] Current cart:', cart);
    
    // Show feedback
    showNotification(`${selectedMeal.name} added to cart!`);
    
    // Reset quantity
    qtyInput.value = 1;
    updatePriceDisplay();
});

// Cart Modal Functions
cartBtn.addEventListener('click', () => {
    cartModal.classList.add('show');
    renderCartItems();
});

closeCartBtn.addEventListener('click', () => {
    cartModal.classList.remove('show');
});

cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.classList.remove('show');
    }
});

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function renderCartItems() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartTotalDisplay.textContent = '0 XAF';
        return;
    }
    
    cartItemsContainer.innerHTML = '';
    let cartTotal = 0;
    
    cart.forEach(item => {
        cartTotal += item.totalPrice;
        const cartItemElement = document.createElement('div');
        cartItemElement.className = 'cart-item';
        cartItemElement.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-qty">Quantity: ${item.quantity}</div>
            </div>
            <div class="cart-item-price">${item.totalPrice.toLocaleString('en-US')} XAF</div>
            <button class="remove-item-btn" data-id="${item.id}">Remove</button>
        `;
        
        cartItemsContainer.appendChild(cartItemElement);
        
        // Add remove button listener
        const removeBtn = cartItemElement.querySelector('.remove-item-btn');
        removeBtn.addEventListener('click', () => {
            removeFromCart(item.id);
        });
    });
    
    cartTotalDisplay.textContent = `${cartTotal.toLocaleString('en-US')} XAF`;
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartCount();
    renderCartItems();
    console.log('[v0] Item removed from cart');
}

// Checkout
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + item.totalPrice, 0);
    alert(`Order confirmed! Total: ${total.toLocaleString('en-US')} XAF\n\nThank you for your order, Miguel!`);
    cart = [];
    updateCartCount();
    cartModal.classList.remove('show');
    renderCartItems();
});

// Hamburger Menu
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Auth Modal Functions
loginNavBtn.addEventListener('click', () => {
    loginModal.classList.add('show');
});

signupNavBtn.addEventListener('click', () => {
    signupModal.classList.add('show');
});

closeLoginBtn.addEventListener('click', () => {
    loginModal.classList.remove('show');
});

closeSignupBtn.addEventListener('click', () => {
    signupModal.classList.remove('show');
});

switchToSignup.addEventListener('click', () => {
    loginModal.classList.remove('show');
    signupModal.classList.add('show');
});

switchToLogin.addEventListener('click', () => {
    signupModal.classList.remove('show');
    loginModal.classList.add('show');
});

loginModal.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginModal.classList.remove('show');
    }
});

signupModal.addEventListener('click', (e) => {
    if (e.target === signupModal) {
        signupModal.classList.remove('show');
    }
});

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    console.log('[v0] Login attempt with email:', email);
    showNotification('Sign in successful!');
    loginModal.classList.remove('show');
    loginForm.reset();
});

signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    console.log('[v0] Signup with name:', name, 'email:', email);
    showNotification('Account created successfully!');
    signupModal.classList.remove('show');
    signupForm.reset();
});

// Search Button
const searchBtn = document.querySelector('.search-btn');
searchBtn.addEventListener('click', () => {
    showNotification('Search coming soon!');
});

// Notification Function
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #FFB800 0%, #FFA500 100%);
        color: #000;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        font-weight: 600;
        z-index: 3000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Add animation styles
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

    .nav-menu.active {
        display: flex !important;
        position: absolute;
        top: 70px;
        left: 0;
        right: 0;
        flex-direction: column;
        background-color: #FFFFFF;
        padding: 2rem;
        gap: 1rem;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    }
`;
document.head.appendChild(style);

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Initialize
updatePriceDisplay();
updateCartCount();
console.log('[v0] Miguel\'s Feast - Food ordering website loaded successfully!');
