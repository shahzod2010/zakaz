document.querySelectorAll('.qty-control button').forEach(btn => {
    btn.addEventListener('click', function() {
        let display = this.parentElement.querySelector('span');
        let val = parseInt(display.innerText);
        if (this.innerText === '+') {
            display.innerText = val + 1;
        } else if (val > 1) {
            display.innerText = val - 1;
        }
    });
});

document.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        this.closest('.cart-card').style.opacity = '0';
        setTimeout(() => this.closest('.cart-card').remove(), 300);
    });
});

document.querySelector('.close-banner').onclick = () => {
    document.querySelector('.top-banner').style.display = 'none';
};