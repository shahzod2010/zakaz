const products = [
    { name: "Gradient Graphic T-shirt", price: 145, rating: 3.5, img: "../img/001.png" },
    { name: "Polo with Tipping Details", price: 180, rating: 4.5, img: "../img/img (1).png" },
    { name: "Black Striped T-shirt", price: 120, oldP: 150, rating: 5.0, img: "../img/img (2).png" },
    { name: "Skinny Fit Jeans", price: 240, oldP: 260, rating: 3.5, img: "../img/img (3).png" },
    { name: "Checkered Shirt", price: 180, rating: 4.5, img: "../img/img (4).png" },
    { name: "Sleeve Striped T-shirt", price: 130, oldP: 160, rating: 4.5, img: "../img/img (5).png" },
    { name: "Vertical Striped Shirt", price: 212, oldP: 232, rating: 5.0, img: "../img/img (1).png" },
    { name: "Courage Graphic T-shirt", price: 145, rating: 4.0, img: "../img/001.png" },
    { name: "Loose Fit Bermuda Shorts", price: 80, rating: 3.0, img: "../img/img (3).png" }
];

let currentTab = 1;
const grid = document.getElementById('productGrid');
const tabs = document.querySelectorAll('.page-numbers span');

function loadProducts(page) {
    grid.innerHTML = "";
    const displayItems = [...products].sort(() => Math.random() - 0.5);
    displayItems.forEach(p => {
        grid.innerHTML += `
            <div class="p-card">
                <div class="p-img"><img src="${p.img}"></div>
                <h3>${p.name}</h3>
                <div class="p-rating">★★★★☆ <span>${p.rating}/5</span></div>
                <div class="p-price">$${p.price} ${p.oldP ? `<strike>$${p.oldP}</strike>` : ''}</div>
            </div>
        `;
    });
}

function updateActiveTab(num) {
    tabs.forEach(t => t.classList.remove('active'));
    tabs.forEach(t => { if(t.innerText == num) t.classList.add('active'); });
    loadProducts(num);
}

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        if(tab.innerText !== "...") {
            currentTab = parseInt(tab.innerText);
            updateActiveTab(currentTab);
        }
    });
});

document.getElementById('prevBtn').addEventListener('click', () => {
    if(currentTab > 1) { currentTab--; updateActiveTab(currentTab); }
});

document.getElementById('nextBtn').addEventListener('click', () => {
    if(currentTab < 10) { currentTab++; updateActiveTab(currentTab); }
});

document.getElementById('priceRange').addEventListener('input', (e) => {
    document.getElementById('vMax').innerText = `$${e.target.value}`;
});

document.querySelectorAll('.color-c').forEach(c => {
    c.addEventListener('click', () => {
        document.querySelectorAll('.color-c').forEach(el => el.classList.remove('active'));
        c.classList.add('active');
    });
});

document.querySelectorAll('.size-cloud span').forEach(s => {
    s.addEventListener('click', () => {
        document.querySelectorAll('.size-cloud span').forEach(el => el.classList.remove('active'));
        s.classList.add('active');
    });
});

loadProducts(1);

document.getElementById('subscribeBtn').addEventListener('click', function() {
    const emailInput = document.getElementById('newsletterEmail');
    const emailValue = emailInput.value;

    if (emailValue.includes('@') && emailValue.includes('.')) {
        alert("Thank you for subscribing! We'll send updates to: " + emailValue);
        emailInput.value = '';      
    } else {
        alert("Please enter a valid email address.");
    }
});

document.querySelectorAll('.footer-links a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});