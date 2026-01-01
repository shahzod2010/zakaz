const slider = document.getElementById('reviewSlider');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let counter = 0;

nextBtn.addEventListener('click', () => {
    const cardWidth = document.querySelector('.review-card').offsetWidth + 20;
    const maxScroll = slider.scrollWidth - slider.clientWidth;
    
    if (Math.abs(counter) < maxScroll) {
        counter -= cardWidth;
        slider.style.transform = `translateX(${counter}px)`;
    }
});

prevBtn.addEventListener('click', () => {
    const cardWidth = document.querySelector('.review-card').offsetWidth + 20;
    
    if (counter < 0) {
        counter += cardWidth;
        slider.style.transform = `translateX(${counter}px)`;
    }
});