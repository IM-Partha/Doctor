const hamburger = document.getElementById("hamburger");
const menu = document.querySelector(".menu");

hamburger.addEventListener("click", () => {

    hamburger.classList.toggle("active");
    menu.classList.toggle("active");

});

// Initialize AOS for scroll animations
AOS.init({
    once: true,
    offset: 100,
});

// Gallery Scroller Logic
const scrollLeftBtn = document.getElementById('scrollLeftBtn');
const scrollRightBtn = document.getElementById('scrollRightBtn');
const galleryScroller = document.getElementById('galleryScroller');

if (scrollLeftBtn && scrollRightBtn && galleryScroller) {
    scrollLeftBtn.addEventListener('click', () => {
        galleryScroller.scrollBy({ left: -350, behavior: 'smooth' });
    });

    scrollRightBtn.addEventListener('click', () => {
        galleryScroller.scrollBy({ left: 350, behavior: 'smooth' });
    });
}

// Navbar Shrink on Scroll Logic
const headerArea = document.querySelector('.header-area');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        headerArea.classList.add('scrolled');
    } else {
        headerArea.classList.remove('scrolled');
    }
});