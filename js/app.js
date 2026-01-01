gsap.registerPlugin(ScrollTrigger);

// 1. KURSOR EFFEKTI
const dot = document.querySelector(".cursor-dot");
const outline = document.querySelector(".cursor-outline");

window.addEventListener("mousemove", (e) => {
    gsap.to(dot, { x: e.clientX, y: e.clientY, duration: 0.1 });
    gsap.to(outline, { x: e.clientX - 17, y: e.clientY - 17, duration: 0.25 });
});

// 2. TABS TIZIMI
const tabs = document.querySelectorAll('.tab-btn');
const contents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));
        
        tab.classList.add('active');
        document.getElementById(tab.dataset.tab).classList.add('active');
    });
});

// 3. SWIPER - XIZMATLAR
new Swiper(".servicesSwiper", {
    slidesPerView: 1,
    spaceBetween: 20,
    pagination: { el: ".swiper-pagination", clickable: true },
    breakpoints: {
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
    }
});

// 4. SWIPER - GALEREYA
new Swiper(".gallerySwiper", {
    effect: "coverflow",
    centeredSlides: true,
    slidesPerView: "auto",
    coverflowEffect: { rotate: 0, stretch: 0, depth: 100, modifier: 2.5, slideShadows: false },
    pagination: { el: ".swiper-pagination" }
});

// 5. GSAP REVEAL (Skroll qilganda chiqish)
gsap.utils.toArray(".reveal").forEach((el) => {
    gsap.to(el, {
        scrollTrigger: { trigger: el, start: "top 90%" },
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out"
    });
});

// 6. MAGNETIC EFFEKT
document.querySelectorAll('.magnetic').forEach(el => {
    el.addEventListener('mousemove', (e) => {
        const { offsetX: x, offsetY: y } = e;
        const { width, height } = el.getBoundingClientRect();
        gsap.to(el, { x: (x - width/2)/5, y: (y - height/2)/5, duration: 0.3 });
    });
    el.addEventListener('mouseleave', () => gsap.to(el, { x: 0, y: 0, duration: 0.3 }));
});

// 7. KURSOR "VIEW" TEXT
document.querySelectorAll('.view-trigger').forEach(el => {
    el.addEventListener('mouseenter', () => outline.classList.add('view-active'));
    el.addEventListener('mouseleave', () => outline.classList.remove('view-active'));
});

// ZAKAZ FUNKSIYASI
function order(service) {
    window.open(`https://t.me/dasturchi_shahzod1?text=Salom, menga ${service} xizmati kerak.`);
}
// TOP PROMO BAR SKROLL EFFEKTI
gsap.to(".top-promo-bar", {
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
    },
    y: -100,
    opacity: 0
});

// QOLGAN HAMMA LOGIKA (AVVALGI JS KODLARING...)
// Kursor, Tabs, Swiper va h.k.