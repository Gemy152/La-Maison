/**
 * LA MAISON RESTAURANT - Main JavaScript
 * Features:
 * - Mobile menu toggle
 * - Navbar scroll effects
 * - Menu category filtering
 * - Image gallery modal with navigation
 * - Contact form validation
 * - Smooth scroll for navigation links
 */

// ==========================================
// DOM ELEMENTS
// ==========================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const filterBtns = document.querySelectorAll('.filter-btn');
const menuCards = document.querySelectorAll('.menu-card');
const galleryItems = document.querySelectorAll('.gallery-item');
const modal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const modalClose = document.getElementById('modalClose');
const modalPrev = document.getElementById('modalPrev');
const modalNext = document.getElementById('modalNext');
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

// Gallery images array for modal navigation
const galleryImages = Array.from(galleryItems).map(item => item.querySelector('img').src);
let currentImageIndex = 0;

// ==========================================
// MOBILE MENU TOGGLE
// ==========================================
/**
 * Toggle mobile navigation menu
 * Handles hamburger animation and menu slide-in
 */
function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Update aria-expanded for accessibility
    const isExpanded = hamburger.classList.contains('active');
    hamburger.setAttribute('aria-expanded', isExpanded);
    
    // Prevent body scroll when menu is open
    document.body.classList.toggle('modal-open', isExpanded);
}

// Event listener for hamburger button
hamburger.addEventListener('click', toggleMobileMenu);

// Close mobile menu when clicking a nav link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            toggleMobileMenu();
        }
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active') && 
        !navMenu.contains(e.target) && 
        !hamburger.contains(e.target)) {
        toggleMobileMenu();
    }
});

// ==========================================
// NAVBAR SCROLL EFFECTS
// ==========================================
/**
 * Add/remove scrolled class to navbar based on scroll position
 * Changes navbar appearance when user scrolls down
 */
function handleNavbarScroll() {
    const scrollPosition = window.scrollY;
    
    if (scrollPosition > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// Debounce scroll event for better performance
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }
    scrollTimeout = window.requestAnimationFrame(handleNavbarScroll);
});

// ==========================================
// ACTIVE NAV LINK ON SCROLL
// ==========================================
/**
 * Highlight the current section's nav link as user scrolls
 */
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }
    scrollTimeout = window.requestAnimationFrame(() => {
        handleNavbarScroll();
        updateActiveNavLink();
    });
});

// ==========================================
// MENU CATEGORY FILTERING
// ==========================================
/**
 * Filter menu items by category
 * Shows/hides cards based on selected filter button
 */
function filterMenuItems(category) {
    menuCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (category === 'all' || cardCategory === category) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
}

// Event listeners for filter buttons
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button state
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Filter menu items
        const filter = btn.getAttribute('data-filter');
        filterMenuItems(filter);
    });
});

// ==========================================
// IMAGE GALLERY MODAL
// ==========================================
/**
 * Open modal with specified image
 * @param {number} index - Index of image in gallery
 */
function openModal(index) {
    currentImageIndex = index;
    modalImage.src = galleryImages[index];
    modal.classList.add('active');
    document.body.classList.add('modal-open');
}

/**
 * Close the modal
 */
function closeModal() {
    modal.classList.remove('active');
    document.body.classList.remove('modal-open');
}

/**
 * Navigate to previous image in gallery
 */
function showPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    modalImage.src = galleryImages[currentImageIndex];
}

/**
 * Navigate to next image in gallery
 */
function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    modalImage.src = galleryImages[currentImageIndex];
}

// Event listeners for gallery items
galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openModal(index));
});

// Event listeners for modal controls
modalClose.addEventListener('click', closeModal);
modalPrev.addEventListener('click', showPrevImage);
modalNext.addEventListener('click', showNextImage);

// Close modal on background click
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Keyboard navigation for modal
document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    
    switch (e.key) {
        case 'Escape':
            closeModal();
            break;
        case 'ArrowLeft':
            showPrevImage();
            break;
        case 'ArrowRight':
            showNextImage();
            break;
    }
});

// ==========================================
// CONTACT FORM VALIDATION
// ==========================================
/**
 * Validate email format
 * @param {string} email - Email address to validate
 * @returns {boolean} - Whether email is valid
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Show error message for a form field
 * @param {HTMLElement} input - Input element
 * @param {HTMLElement} errorElement - Error message element
 * @param {string} message - Error message to display
 */
function showError(input, errorElement, message) {
    input.classList.add('error');
    errorElement.textContent = message;
}

/**
 * Clear error message for a form field
 * @param {HTMLElement} input - Input element
 * @param {HTMLElement} errorElement - Error message element
 */
function clearError(input, errorElement) {
    input.classList.remove('error');
    errorElement.textContent = '';
}

/**
 * Validate the contact form
 * @returns {boolean} - Whether form is valid
 */
function validateForm() {
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    
    let isValid = true;
    
    // Validate name
    if (name.value.trim() === '') {
        showError(name, nameError, 'Please enter your name');
        isValid = false;
    } else if (name.value.trim().length < 2) {
        showError(name, nameError, 'Name must be at least 2 characters');
        isValid = false;
    } else {
        clearError(name, nameError);
    }
    
    // Validate email
    if (email.value.trim() === '') {
        showError(email, emailError, 'Please enter your email');
        isValid = false;
    } else if (!isValidEmail(email.value.trim())) {
        showError(email, emailError, 'Please enter a valid email address');
        isValid = false;
    } else {
        clearError(email, emailError);
    }
    
    // Validate message
    if (message.value.trim() === '') {
        showError(message, messageError, 'Please enter a message');
        isValid = false;
    } else if (message.value.trim().length < 10) {
        showError(message, messageError, 'Message must be at least 10 characters');
        isValid = false;
    } else {
        clearError(message, messageError);
    }
    
    return isValid;
}

// Real-time validation as user types
const formInputs = contactForm.querySelectorAll('input, textarea');
formInputs.forEach(input => {
    input.addEventListener('blur', () => {
        const errorElement = document.getElementById(`${input.id}Error`);
        
        if (input.value.trim() === '') {
            showError(input, errorElement, `Please enter your ${input.id}`);
        } else {
            clearError(input, errorElement);
        }
    });
    
    // Clear error on input
    input.addEventListener('input', () => {
        const errorElement = document.getElementById(`${input.id}Error`);
        if (input.classList.contains('error')) {
            clearError(input, errorElement);
        }
    });
});

// Form submission handler
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (validateForm()) {
        // Hide form and show success message
        contactForm.classList.add('hidden');
        formSuccess.classList.add('show');
        
        // Reset form for future submissions
        contactForm.reset();
        
        // In a real application, you would send the form data to a server here
        console.log('Form submitted successfully!');
    }
});

// ==========================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ==========================================
// INITIALIZATION
// ==========================================
// Run on page load
document.addEventListener('DOMContentLoaded', () => {
    // Check initial scroll position for navbar
    handleNavbarScroll();
    updateActiveNavLink();
});
