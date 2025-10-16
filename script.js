let cart = [];
let currentUser = null;

// Load data from localStorage
function loadData() {
    const savedCart = localStorage.getItem('amazonCart');
    const savedUser = localStorage.getItem('amazonUser');
    
    if (savedCart) cart = JSON.parse(savedCart);
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUserGreeting();
    }
    updateCartCount();
}

// Save data to localStorage
function saveData() {
    localStorage.setItem('amazonCart', JSON.stringify(cart));
    if (currentUser) {
        localStorage.setItem('amazonUser', JSON.stringify(currentUser));
    }
}

// Login Modal Functions
function showLoginModal() {
    document.getElementById('loginModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('loginModal').style.display = 'none';
}

function showSignup() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('signupForm').style.display = 'block';
}

function showLogin() {
    document.getElementById('signupForm').style.display = 'none';
    document.getElementById('loginForm').style.display = 'block';
}

function login() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (email && password) {
        currentUser = { email, name: email.split('@')[0] };
        updateUserGreeting();
        closeModal();
        saveData();
        alert('Login successful!');
    }
}

function signup() {
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    
    if (name && email && password) {
        currentUser = { email, name };
        updateUserGreeting();
        closeModal();
        saveData();
        alert('Account created successfully!');
    }
}

function updateUserGreeting() {
    if (currentUser) {
        document.getElementById('userGreeting').innerHTML = 
            `Hello, ${currentUser.name}<br><b class="nav-second">Account & Lists</b>`;
    }
}

// Cart Functions
function addToCart(name, price, image) {
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price, image, quantity: 1 });
    }
    
    updateCartCount();
    saveData();
    alert('Item added to cart!');
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
}

function showCart() {
    document.getElementById('cartModal').style.display = 'block';
    displayCartItems();
}

function closeCartModal() {
    document.getElementById('cartModal').style.display = 'none';
}

function displayCartItems() {
    const cartItemsDiv = document.getElementById('cartItems');
    const cartTotalDiv = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p>Your cart is empty</p>';
        cartTotalDiv.innerHTML = 'Total: ₹0';
        checkoutBtn.disabled = true;
        return;
    }
    
    let html = '';
    let total = 0;
    
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        html += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong><br>
                    ₹${item.price} x ${item.quantity} = ₹${itemTotal}
                </div>
                <button onclick="removeFromCart(${index})" style="background:#ff4444;color:white;border:none;padding:5px 10px;border-radius:3px;">Remove</button>
            </div>
        `;
    });
    
    cartItemsDiv.innerHTML = html;
    cartTotalDiv.innerHTML = `Total: ₹${total}`;
    checkoutBtn.disabled = false;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartCount();
    displayCartItems();
    saveData();
}

function buyNow(name, price) {
    if (!currentUser) {
        alert('Please login to continue');
        showLoginModal();
        return;
    }
    alert(`Proceeding to buy ${name} for ₹${price}`);
}

function checkout() {
    if (!currentUser) {
        alert('Please login to continue');
        showLoginModal();
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Order placed successfully! Total: ₹${total}`);
    cart = [];
    updateCartCount();
    closeCartModal();
    saveData();
}

// Initialize on page load
window.onload = function() {
    loadData();
};