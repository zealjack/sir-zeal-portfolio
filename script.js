// Navigation Toggle for Mobile
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
    navToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('.navbar a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Real-time stats update 
setInterval(() => {
    const commits = Math.floor(Math.random() * 200) + 150;
    const lines = Math.floor(Math.random() * 20000) + 10000;
    const statsBoard = document.querySelector('.stats-board');
    if (statsBoard) {
        const statsDivs = statsBoard.querySelectorAll('div');
        if (statsDivs[0]) statsDivs[0].innerHTML = <strong>Code Commits:</strong> ${commits}+;
        if (statsDivs[1]) statsDivs[1].innerHTML = <strong>Lines of Code:</strong> ${lines}+;
    }
}, 5000);

// Toggle between Contact Form and QR Code
const contactForm = document.querySelector('.contact-form');
const qrContainer = document.querySelector('.qr-container');
const contactBtn = document.getElementById('contactBtn');
const supportBtn = document.getElementById('supportBtn');

if (supportBtn) {
    supportBtn.addEventListener('click', function(e) {
        e.preventDefault();
        if (contactForm) contactForm.classList.remove('active');
        if (qrContainer) qrContainer.classList.add('active');
    });
}

if (contactBtn) {
    contactBtn.addEventListener('click', function() {
        if (contactForm) contactForm.classList.add('active');
        if (qrContainer) qrContainer.classList.remove('active');
    });
}

// Testimonial and Comment Handling
const testimonialForm = document.getElementById('testimonialForm');
const addTestimonialBtn = document.getElementById('addTestimonial');
const cancelTestimonialBtn = document.getElementById('cancelTestimonial');
const commentInput = document.getElementById('commentInput');
const submitCommentBtn = document.getElementById('submitComment');
const thankYouPopup = document.getElementById('thankYouPopup');
const testimonialList = document.querySelector('.testimonial-list');

// Load saved testimonials from localStorage
function loadTestimonials() {
    try {
        const savedTestimonials = JSON.parse(localStorage.getItem('testimonials') || '[]');
        savedTestimonials.forEach(testimonial => {
            addTestimonialToDOM(testimonial.name, testimonial.text);
        });
    } catch (error) {
        console.error('Error loading testimonials:', error);
    }
}

// Testimonial to DOM
function addTestimonialToDOM(name, text) {
    const div = document.createElement('div');
    div.className = 'testimonial-item';
    div.innerHTML = <img src="https://via.placeholder.com/30" alt="User"><span>${name} - ${text}</span>;
    if (testimonialList) {
        testimonialList.appendChild(div);
    }
}

// Testimonial
if (addTestimonialBtn && testimonialForm) {
    addTestimonialBtn.addEventListener('click', () => {
        const nameInput = testimonialForm.querySelector('input[placeholder="Full Name"]');
        const emailInput = testimonialForm.querySelector('input[placeholder="Email"]');
        const textInput = testimonialForm.querySelector('textarea');
        
        if (nameInput && emailInput && textInput) {
            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const text = textInput.value.trim();

            if (name && email && text.length >= 10) {
                const testimonial = { name, email, text };
                
                try {
                    const savedTestimonials = JSON.parse(localStorage.getItem('testimonials') || '[]');
                    savedTestimonials.push(testimonial);
                    localStorage.setItem('testimonials', JSON.stringify(savedTestimonials));
                    
                    addTestimonialToDOM(name, text);
                    testimonialForm.reset();
                    
                    if (thankYouPopup) {
                        thankYouPopup.classList.add('active');
                    }
                } catch (error) {
                    console.error('Error saving testimonial:', error);
                    alert('Error saving testimonial. Please try again.');
                }
            } else {
                alert('Please fill all fields and ensure testimonial is at least 10 characters.');
            }
        }
    });
}

// Cancel Testimonial
if (cancelTestimonialBtn && testimonialForm) {
    cancelTestimonialBtn.addEventListener('click', () => {
        testimonialForm.reset();
    });
}

// Submit Comment
if (submitCommentBtn && commentInput) {
    submitCommentBtn.addEventListener('click', () => {
        const comment = commentInput.value.trim();
        if (comment.length >= 1) {
            addTestimonialToDOM('Anonymous', comment);
            commentInput.value = '';
            
            if (thankYouPopup) {
                thankYouPopup.classList.add('active');
            }
        } else {
            alert('Please enter a comment.');
        }
    });
}

// Close thank you popup
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('thank-you-popup') || 
        e.target.closest('.thank-you-popup button')) {
        if (thankYouPopup) {
            thankYouPopup.classList.remove('active');
        }
    }
});

// Project card click handlers
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', function() {
        const projectName = this.textContent.trim();
        alert(Viewing details for: ${projectName});
    });
});

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', function() {
    loadTestimonials();
    
    // Set contact form as active by default
    if (contactForm && qrContainer) {
        contactForm.classList.add('active');
        qrContainer.classList.remove('active');
    }
});