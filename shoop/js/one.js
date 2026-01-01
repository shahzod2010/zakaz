document.addEventListener('DOMContentLoaded', () => {
    const mainImg = document.getElementById('mainImage');
    const thumbs = document.querySelectorAll('.thumb-img');
    const colorBtns = document.querySelectorAll('.color-btn');
    const sizeBtns = document.querySelectorAll('.size-btn');
    const qtyText = document.getElementById('qty');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    let count = 1;

    thumbs.forEach(thumb => {
        thumb.addEventListener('click', () => {
            thumbs.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            mainImg.src = thumb.querySelector('img').src;
        });
    });

    colorBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            colorBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    sizeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            sizeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    document.getElementById('plus').onclick = () => { count++; qtyText.innerText = count; };
    document.getElementById('minus').onclick = () => { if(count > 1) { count--; qtyText.innerText = count; } };

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-target');
            tabBtns.forEach(b => b.classList.remove('active', 'border-black', 'text-black', 'font-bold'));
            btn.classList.add('active', 'border-black', 'text-black', 'font-bold');
            tabPanels.forEach(p => p.classList.add('hidden'));
            document.getElementById(target).classList.remove('hidden');
        });
    });

    const reviewsData = [
        { name: "Samantha D.", text: "I absolutely love this t-shirt! The design is unique.", date: "August 14, 2023" },
        { name: "Alex M.", text: "The t-shirt exceeded my expectations! Top-notch quality.", date: "August 15, 2023" },
        { name: "Ethan R.", text: "Perfect fit and very breathable fabric.", date: "August 16, 2023" },
        { name: "Olivia P.", text: "Simple and functional design. Worth it!", date: "August 17, 2023" }
    ];

    const grid = document.getElementById('reviews-grid');
    reviewsData.forEach(r => {
        const card = document.createElement('div');
        card.className = "border rounded-2xl p-7 flex flex-col gap-3";
        card.innerHTML = `
            <div class="text-yellow-400">★★★★★</div>
            <h4 class="font-bold flex items-center gap-2">${r.name} <i class="fa-solid fa-circle-check text-green-500"></i></h4>
            <p class="text-gray-600 italic">"${r.text}"</p>
            <p class="text-gray-400 text-sm mt-2">Posted on ${r.date}</p>`;
        grid.appendChild(card);
    });
});