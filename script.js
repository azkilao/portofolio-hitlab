
// ==================================
// 1. DARK MODE TOGGLE
// ==================================

const themeButton = document.getElementById('theme-toggle');

themeButton.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        themeButton.textContent = 'Light Mode';
    } else {
        themeButton.textContent = 'Dark Mode';
    }
});

// ==================================
// 2. FORM HANDLING
// ==================================

const contactForm = document.querySelector('.contact-form');
const successMessage = document.getElementById('success-message');

contactForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const nama = document.getElementById('nama').value;

    successMessage.textContent = `Halo ${nama}, pesan Anda berhasil terkirim!`;

    successMessage.style.display = 'block';
});

// ==================================
// 3. SMOOTH SCROLL
// ==================================

const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(function(link) {
    link.addEventListener('click', function(event) {
        const target = document.querySelector(link.getAttribute('href'));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});