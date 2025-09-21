// Initialize AOS (Animate On Scroll) library
document.addEventListener('DOMContentLoaded', function() {
    // Handle preloader
    setTimeout(function() {
        const preloader = document.getElementById('preloader');
        preloader.classList.add('hidden');
    }, 2500);

    // Initialize AOS with custom settings
    AOS.init({
        duration: 800,
        easing: 'ease-out',
        once: false,
        mirror: false,
        offset: 100,
        delay: 0,
        disable: false
    });

    // Create the starry background
    createStars();

    // Add parallax effect to images on scroll
    window.addEventListener('scroll', function() {
        parallaxScroll();
    });
    
    // Initialize tilt effect on images
    VanillaTilt.init(document.querySelectorAll('.image-item'), {
        max: 15,
        speed: 400,
        glare: true,
        "max-glare": 0.5,
    });
    
    // Initialize tilt on message container
    VanillaTilt.init(document.querySelector('.message-content'), {
        max: 5,
        speed: 400,
        glare: true,
        "max-glare": 0.2,
    });
});

// Function to create stars in the background
function createStars() {
    const starsContainer = document.getElementById('stars-container');
    const numberOfStars = 150;

    for (let i = 0; i < numberOfStars; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        // Random positioning
        const left = Math.floor(Math.random() * 100);
        const top = Math.floor(Math.random() * 100);
        
        // Random sizes for variety
        const size = Math.random() * 3;
        
        // Random animation delays
        const twinkleDelay = Math.random() * 10;
        const fallDelay = Math.random() * 15;
        const fallDuration = 10 + Math.random() * 20;
        
        // Apply styles
        star.style.left = `${left}%`;
        star.style.top = `${top}%`;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.animationDelay = `${twinkleDelay}s, ${fallDelay}s`;
        star.style.animationDuration = `${3 + Math.random() * 4}s, ${fallDuration}s`;
        
        starsContainer.appendChild(star);
        
        // Remove stars after animation completes and create new ones
        setTimeout(() => {
            star.remove();
            createNewStar();
        }, fallDelay * 1000 + fallDuration * 1000);
    }
}

// Function to create new stars periodically
function createNewStar() {
    const starsContainer = document.getElementById('stars-container');
    const star = document.createElement('div');
    star.classList.add('star');
    
    // Star always starts from top but at random horizontal position
    const left = Math.floor(Math.random() * 100);
    
    // Random sizes for variety
    const size = Math.random() * 3;
    
    // Random animation delays and duration
    const twinkleDelay = Math.random() * 2;
    const fallDuration = 10 + Math.random() * 20;
    
    // Apply styles
    star.style.left = `${left}%`;
    star.style.top = '-10px';
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.animationDelay = `${twinkleDelay}s, 0s`;
    star.style.animationDuration = `${3 + Math.random() * 4}s, ${fallDuration}s`;
    
    starsContainer.appendChild(star);
    
    // Remove star after animation completes
    setTimeout(() => {
        star.remove();
        createNewStar();
    }, fallDuration * 1000);
}

// Function to add parallax effect to images
function parallaxScroll() {
    const images = document.querySelectorAll('.image-item img');
    const messageContainer = document.querySelector('.message-container');
    
    images.forEach((image, index) => {
        const scrollPosition = window.scrollY;
        const offset = scrollPosition * 0.1 * (index % 2 === 0 ? 1 : -1);
        image.style.transform = `translateY(${offset}px) scale(${1 + Math.abs(offset) / 1000})`;
    });
    
    // Check if we've scrolled to the message section
    const messagePosition = messageContainer.getBoundingClientRect().top;
    if (messagePosition < window.innerHeight) {
        const opacity = 1 - Math.max(0, messagePosition / window.innerHeight);
        messageContainer.style.opacity = opacity;
    }
}

// Function to check when all images have been viewed
function checkAllImagesViewed() {
    const images = document.querySelectorAll('.image-item');
    const message = document.getElementById('message');
    
    let allViewed = true;
    
    images.forEach(image => {
        const rect = image.getBoundingClientRect();
        if (!(rect.top < window.innerHeight && rect.bottom > 0)) {
            allViewed = false;
        }
    });
    
    if (allViewed) {
        message.classList.add('show');
    }
}