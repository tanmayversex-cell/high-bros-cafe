// High Bros Cafe - Core Interactive Scripts

const menuData = {
    "Noodles": [
        {name: "Maggi Masala", price: "₹60"},
        {name: "Chawamin", price: "₹70"},
        {name: "Vegetable Maggi", price: "₹80"},
        {name: "Cheese Maggi", price: "₹90"},
        {name: "Fried Rice", price: "₹120"},
        {name: "Hakka Noodle", price: "₹130"},
        {name: "Manchurian Veg", price: "₹110"},
        {name: "Schezwan Fried Rice", price: "₹140"},
        {name: "High Bros special Maggi", price: "₹110"},
        {name: "Schezwan Hakka Noodles", price: "₹150"}
    ],
    "Fries": [
        {name: "Salted Fries", price: "₹80"},
        {name: "Piri Piri", price: "₹100"},
        {name: "Creamy Onion", price: "₹100"}
    ],
    "Sandwiches": [
        {name: "Veg Sandwiches", price: "₹50"},
        {name: "Cheese Corn Sandwich", price: "₹60"},
        {name: "Cheese Mayo sandwich", price: "₹70"},
        {name: "Paneer Masala sandwich", price: "₹90"}
    ],
    "Indian Cuisine": [
        {name: "Baked Paneer Cheela", price: "₹60"},
        {name: "Potato Twisters", price: "₹80"},
        {name: "Classic Paneer Roll", price: "₹90"},
        {name: "Classic Aloo Roll", price: "₹60"},
        {name: "Cheesy Corn Roll", price: "₹80"},
        {name: "Pav Bhaji", price: "₹60"},
        {name: "Aloo Chat", price: "₹60"},
        {name: "Chhole Bhatoore", price: "₹60"},
        {name: "Paneer Pakoda", price: "₹80"},
        {name: "Indian Steamed Momos", price: "₹60"},
        {name: "Paneer Tikka", price: "₹140"},
        {name: "Honey Chilly Potato", price: "₹100"},
        {name: "Crispy Pasta Paratha Roll", price: "₹150"}
    ],
    "Pizza": [
        {name: "Garlic Bread", price: "₹90"},
        {name: "Margherita", price: "₹130"},
        {name: "Golden Corn", price: "₹130"},
        {name: "Pasta Pizza", price: "₹150"},
        {name: "Spicy Veg", price: "₹120"},
        {name: "Paneer Capsicum Onion", price: "₹110"},
        {name: "Cheese - Garlic Bread", price: "₹110"}
    ],
    "Burger": [
        {name: "Aloo Tikki", price: "₹60"},
        {name: "Veg - Classic", price: "₹70"},
        {name: "Veg - Cheese", price: "₹90"},
        {name: "Sweet Corn", price: "₹80"},
        {name: "Paneer-Ginger", price: "₹90"},
        {name: "Crispy Corn", price: "₹160"},
        {name: "Cheesy Corns", price: "₹110"}
    ],
    "Pasta": [
        {name: "Creamy Twist", price: "₹160"},
        {name: "Red sauce Pasta", price: "₹140"},
        {name: "Al Fredo Pasta(White)", price: "₹170"},
        {name: "Noodle - Pasta Fusion", price: "₹175"}
    ],
    "Cold Beverage": [
        {name: "Cold Coffee", price: "₹80"},
        {name: "Virgin Mojito", price: "₹80"},
        {name: "Pina Colada Mojito", price: "₹80"},
        {name: "Blue Lagoon", price: "₹80"},
        {name: "Ice tea", price: "₹50"},
        {name: "Mojito shots", price: "₹70"},
        {name: "Strawberry milk shake", price: "₹70"},
        {name: "Butterscotch milk shake", price: "₹70"},
        {name: "Vanilla milk shake", price: "₹70"},
        {name: "Kit-kat milk shake", price: "₹110"},
        {name: "Mix-fruit milk shakes", price: "₹100"},
        {name: "Kiwi milk shake", price: "₹120"},
        {name: "Anjeer-Badam milk shake", price: "₹120"},
        {name: "Oreo milk shake", price: "₹110"},
        {name: "Cold Coffee with Ice Cream", price: "₹110"},
        {name: "Chirpy - Charcoal", price: "₹110"}
    ],
    "Hot Beverages": [
        {name: "Hot Coffee", price: "₹40"},
        {name: "Masala Chai", price: "₹50"},
        {name: "Hot Chocolate", price: "₹70"},
        {name: "Indian Ginger tea", price: "₹40"}
    ],
    "Dessert": [
        {name: "Choco lava cake", price: "₹40"},
        {name: "Muffins", price: "₹60"},
        {name: "Brownie", price: "₹60"},
        {name: "Ice creams", price: "₹60"}
    ]
};

const imageMap = {
    "Noodles": "burger.png", // Generic fast food
    "Fries": "burger.png",
    "Sandwiches": "burger.png",
    "Indian Cuisine": "snacks.png",
    "Pizza": "pizza.png",
    "Burger": "burger.png",
    "Pasta": "pasta_dish.png",
    "Cold Beverage": "drinks.png",
    "Hot Beverages": "vibe.png",
    "Dessert": "vibe_2.png"
};

// Scroll listener for navbar
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// AOS-style Intersection Observer
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));

// Modal Core Functions
const menuModal = document.getElementById('menu-modal');
const closeBtn = document.querySelector('.close-modal');
const fullMenuBtn = document.querySelector('.view-full-menu-btn');

function openMenuModal() {
    menuModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    renderMenu('Pizza'); // Default category
}

function closeMenuModal() {
    menuModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function renderMenu(category) {
    const list = document.querySelector('.full-menu-list');
    list.innerHTML = '';
    
    // Update active tab style
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.innerText === category);
    });

    menuData[category].forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'menu-item';
        itemDiv.innerHTML = `
            <span class="item-name">${item.name}</span>
            <span class="item-price">${item.price}</span>
        `;
        itemDiv.onclick = () => showFoodPreview(item.name, category);
        list.appendChild(itemDiv);
    });
}

function showFoodPreview(name, category) {
    const overlay = document.getElementById('food-preview-overlay');
    const img = document.getElementById('preview-img');
    const title = document.getElementById('preview-title');
    
    img.src = imageMap[category] || "burger.png";
    title.innerText = name;
    overlay.style.display = 'flex';
}

function closeFoodPreview() {
    document.getElementById('food-preview-overlay').style.display = 'none';
}

// Add event listeners
// Vibe Toggle Functionality (Dark/Light Mode)
function toggleVibe() {
    const body = document.body;
    const icon = document.getElementById('vibe-icon');
    const text = document.getElementById('vibe-text');
    const logo = document.querySelector('.logo');
    
    body.classList.toggle('light-mode');
    
    // Add neon flicker effect on toggle
    logo.style.animation = 'none';
    setTimeout(() => {
        logo.style.animation = 'neonPulse 1.5s infinite alternate';
    }, 10);

    if (body.classList.contains('light-mode')) {
        icon.className = 'fas fa-sun';
        text.innerText = 'Sunny Vibe';
        logo.classList.remove('neon-pulse');
        localStorage.setItem('vibe', 'light');
    } else {
        icon.className = 'fas fa-moon';
        text.innerText = 'Midnight Vibe';
        logo.classList.add('neon-pulse');
        localStorage.setItem('vibe', 'dark');
    }
}

// Load saved vibe
window.addEventListener('DOMContentLoaded', () => {
    const savedVibe = localStorage.getItem('vibe');
    const logo = document.querySelector('.logo');
    if (savedVibe === 'dark' || !savedVibe) {
        logo.classList.add('neon-pulse');
    } else if (savedVibe === 'light') {
        toggleVibe(); // Switch to light
    }
});

if (fullMenuBtn) fullMenuBtn.onclick = openMenuModal;
if (closeBtn) closeBtn.onclick = closeMenuModal;

window.onclick = (event) => {
    if (event.target == menuModal) closeMenuModal();
    if (event.target == document.getElementById('food-preview-overlay')) closeFoodPreview();
}

console.log("High Bros Cafe Site Interactive Menu Loaded. 🍔");
