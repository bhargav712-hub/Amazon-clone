document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.product button');
    buttons.forEach(btn => {
        btn.addEventListener('click', function() {
            alert('Added to cart! (Demo only)');
        });
    });
    // Carousel functionality
    const carouselImgs = document.querySelectorAll('.carousel-img');
    const leftBtn = document.querySelector('.carousel-btn.left');
    const rightBtn = document.querySelector('.carousel-btn.right');
    let currentSlide = 0;

    function showSlide(idx) {
        carouselImgs.forEach((img, i) => {
            img.classList.toggle('active', i === idx);
        });
    }

    leftBtn.addEventListener('click', function() {
        currentSlide = (currentSlide - 1 + carouselImgs.length) % carouselImgs.length;
        showSlide(currentSlide);
    });
    rightBtn.addEventListener('click', function() {
        currentSlide = (currentSlide + 1) % carouselImgs.length;
        showSlide(currentSlide);
    });

    // Auto-slide every 4 seconds
    setInterval(() => {
        currentSlide = (currentSlide + 1) % carouselImgs.length;
        showSlide(currentSlide);
    }, 4000);

    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for subscribing! (Demo only)');
            newsletterForm.reset();
        });
    }
});
