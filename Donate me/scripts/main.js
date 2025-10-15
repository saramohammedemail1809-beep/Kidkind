// Main JavaScript for KidKind website
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeNavigation();
    initializeHeroCarousel();
    initializeImpactCarousel();
    initializeStatistics();
    initializeStoriesPreview();
    initializeCausesPreview();
    initializeServices();
    initializeTestimonials();
    initializeAnimations();
    initializeContactForm();
    initializeButtonClicks();
    initializeDonationTracking();
    initializeDonationTabs();
});

// Navigation functionality
function initializeNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
        
        // Close menu when clicking on links
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }
}

// Hero carousel functionality
function initializeHeroCarousel() {
    const carousel = document.getElementById('heroCarousel');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('carouselDots');
    
    if (!carousel) return;
    
    const carouselData = DataManager.getHeroCarousel();
    let currentSlide = 0;
    
    // Create carousel items
    function createCarouselItems() {
        carousel.innerHTML = '';
        carouselData.forEach((item, index) => {
            const slide = document.createElement('div');
            slide.className = `carousel-slide ${index === 0 ? 'active' : ''}`;
            slide.innerHTML = `
                <div class="hero-content">
                    <div class="hero-text">
                        <div class="hero-badge">HELP MAKE A DIFFERENCE</div>
                        <h1 class="hero-title">${item.title}</h1>
                        <p class="hero-description">${item.subtitle}</p>
                        <div class="hero-buttons">
                            <a href="${item.ctaLink}" class="btn btn-primary">
                                <i class="fas fa-heart"></i> ${item.ctaText}
                            </a>
                            <a href="about.html" class="btn btn-outline">
                                <i class="fas fa-hands-helping"></i> BE A VOLUNTEER
                            </a>
                        </div>
                    </div>
                    <div class="hero-image">
                        <img src="${item.image}" alt="Children in Uganda" onerror="this.src='images/placeholder.jpg'">
                    </div>
                </div>
            `;
            carousel.appendChild(slide);
        });
    }
    
    // Create dots
    function createDots() {
        if (!dotsContainer) return;
        dotsContainer.innerHTML = '';
        carouselData.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.className = `dot ${index === 0 ? 'active' : ''}`;
            dot.addEventListener('click', () => goToSlide(index));
            dotsContainer.appendChild(dot);
        });
    }
    
    // Go to specific slide
    function goToSlide(index) {
        const slides = carousel.querySelectorAll('.carousel-slide');
        const dots = dotsContainer.querySelectorAll('.dot');
        
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }
    
    // Next slide
    function nextSlide() {
        const next = (currentSlide + 1) % carouselData.length;
        goToSlide(next);
    }
    
    // Previous slide
    function prevSlide() {
        const prev = (currentSlide - 1 + carouselData.length) % carouselData.length;
        goToSlide(prev);
    }
    
    // Event listeners
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    
    // Auto-advance carousel
    setInterval(nextSlide, 5000);
    
    // Initialize
    createCarouselItems();
    createDots();
}

// Animated statistics counter
function initializeStatistics() {
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');
    
    const animateCounter = (element) => {
        const target = parseInt(element.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current).toLocaleString();
        }, 16);
    };
    
    // Intersection Observer for animation trigger
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    });
    
    statNumbers.forEach(stat => observer.observe(stat));
}

// Stories preview
function initializeStoriesPreview() {
    const storiesContainer = document.getElementById('storiesPreview');
    if (!storiesContainer) return;
    
    const stories = DataManager.getStories().slice(0, 3); // Show first 3 stories
    
    storiesContainer.innerHTML = stories.map(story => `
        <div class="story-card">
            <div class="story-image">
                <img src="${story.image}" alt="${story.name}" onerror="this.src='images/placeholder.jpg'">
                <div class="story-overlay">
                    <div class="story-progress">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${story.progress}%"></div>
                        </div>
                        <span class="progress-text">${story.progress}% Complete</span>
                    </div>
                </div>
            </div>
            <div class="story-content">
                <h3>${story.name}, ${story.age}</h3>
                <p class="story-location">${story.location}</p>
                <p class="story-excerpt">${story.story.substring(0, 120)}...</p>
                <div class="story-meta">
                    <span class="followers"><i class="fas fa-heart"></i> ${story.followers} followers</span>
                    <a href="stories.html?id=${story.id}" class="btn btn-outline btn-sm">Read More</a>
                </div>
            </div>
        </div>
    `).join('');
}

// Causes preview
function initializeCausesPreview() {
    const causesContainer = document.getElementById('causesPreview');
    if (!causesContainer) return;
    
    const causes = DataManager.getCauses().slice(0, 3); // Show first 3 causes
    
    causesContainer.innerHTML = causes.map(cause => {
        const progress = DataManager.calculateProgress(cause.raised, cause.goal);
        return `
            <div class="cause-card">
                <div class="cause-image">
                    <img src="${cause.image}" alt="${cause.title}" onerror="this.src='images/placeholder.jpg'">
                    ${cause.urgent ? '<div class="urgent-badge">URGENT</div>' : ''}
                </div>
                <div class="cause-content">
                    <h3>${cause.title}</h3>
                    <p>${cause.description}</p>
                    <div class="cause-progress">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${progress}%"></div>
                        </div>
                        <div class="progress-info">
                            <span class="raised">${DataManager.formatCurrency(cause.raised)} raised</span>
                            <span class="goal">of ${DataManager.formatCurrency(cause.goal)}</span>
                        </div>
                    </div>
                    <div class="cause-meta">
                        <span class="donors"><i class="fas fa-users"></i> ${cause.donors} donors</span>
                        <a href="causes.html?id=${cause.id}" class="btn btn-primary btn-sm">Support Now</a>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Services grid
function initializeServices() {
    const servicesContainer = document.getElementById('servicesGrid');
    if (!servicesContainer) return;
    
    const services = DataManager.getServices();
    
    servicesContainer.innerHTML = services.map(service => `
        <div class="service-item">
            <div class="service-icon">
                <i class="${service.icon}"></i>
            </div>
            <h3>${service.title}</h3>
            <p>${service.description}</p>
            <a href="causes.html" class="btn btn-primary btn-sm">Learn More</a>
        </div>
    `).join('');
}

// Testimonials
function initializeTestimonials() {
    const testimonialsContainer = document.getElementById('testimonialsGrid');
    if (!testimonialsContainer) return;
    
    const testimonials = DataManager.getTestimonials();
    
    testimonialsContainer.innerHTML = testimonials.map(testimonial => `
        <div class="testimonial-card">
            <div class="testimonial-content">
                <div class="stars">
                    ${'★'.repeat(testimonial.rating)}
                </div>
                <p class="testimonial-quote">"${testimonial.quote}"</p>
                <div class="testimonial-author">
                    <img src="${testimonial.image}" alt="${testimonial.name}" onerror="this.src='images/placeholder.jpg'">
                    <div class="author-info">
                        <h4>${testimonial.name}</h4>
                        <p>${testimonial.role}</p>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Scroll animations
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Add fade-in class to elements
    const animatedElements = document.querySelectorAll('.service-item, .support-card, .story-card, .cause-card, .testimonial-card');
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// Contact form handling
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Simulate form submission
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// Donation tracking system
function initializeDonationTracking() {
    // Check for tracking ID in URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const trackingId = urlParams.get('tracking');
    
    if (trackingId) {
        showTrackingModal(trackingId);
    }
}

function showTrackingModal(trackingId) {
    // Create modal for tracking
    const modal = document.createElement('div');
    modal.className = 'tracking-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Donation Tracking</h3>
                <button class="close-btn">&times;</button>
            </div>
            <div class="modal-body">
                <p>Tracking ID: <strong>${trackingId}</strong></p>
                <div class="tracking-status">
                    <div class="status-item completed">
                        <i class="fas fa-check"></i>
                        <span>Donation Received</span>
                    </div>
                    <div class="status-item completed">
                        <i class="fas fa-check"></i>
                        <span>Processing</span>
                    </div>
                    <div class="status-item active">
                        <i class="fas fa-truck"></i>
                        <span>In Transit</span>
                    </div>
                    <div class="status-item">
                        <i class="fas fa-home"></i>
                        <span>Delivered</span>
                    </div>
                </div>
                <p class="tracking-note">Your donation is currently being processed and will be delivered to children in need. Thank you for your support!</p>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    modal.querySelector('.close-btn').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

// Utility functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

function formatNumber(num) {
    return new Intl.NumberFormat('en-US').format(num);
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Initialize button click behavior
function initializeButtonClicks() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Remove 'clicked' class from all buttons
            buttons.forEach(btn => btn.classList.remove('clicked'));
            
            // Add 'clicked' class to the clicked button
            this.classList.add('clicked');
            
            // Optional: Add a small delay to show the click effect
            setTimeout(() => {
                // You can add additional functionality here if needed
                console.log('Button clicked:', this.textContent);
            }, 100);
        });
    });
}


// Impact Carousel functionality
function initializeImpactCarousel() {
    const carousel = document.getElementById('impactCarousel');
    if (!carousel) return;
    
    const slides = carousel.querySelectorAll('.carousel-slide');
    const dots = carousel.querySelectorAll('.carousel-dot');
    let currentSlideIndex = 0;
    
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        if (slides[index]) {
            slides[index].classList.add('active');
        }
        if (dots[index]) {
            dots[index].classList.add('active');
        }
    }
    
    function nextSlide() {
        currentSlideIndex = (currentSlideIndex + 1) % slides.length;
        showSlide(currentSlideIndex);
    }
    
    // Auto-advance carousel
    setInterval(nextSlide, 5000);
    
    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlideIndex = index;
            showSlide(currentSlideIndex);
        });
    });
}

// Global function for dot navigation
function currentSlide(index) {
    const carousel = document.getElementById('impactCarousel');
    if (!carousel) return;
    
    const slides = carousel.querySelectorAll('.carousel-slide');
    const dots = carousel.querySelectorAll('.carousel-dot');
    
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    if (slides[index - 1]) {
        slides[index - 1].classList.add('active');
    }
    if (dots[index - 1]) {
        dots[index - 1].classList.add('active');
    }
}

// Donation tabs functionality
function initializeDonationTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabSections = document.querySelectorAll('.donation-section');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            // Hide all sections
            tabSections.forEach(section => {
                section.style.display = 'none';
            });
            
            // Show target section
            const targetSection = document.getElementById(targetTab + '-tab');
            if (targetSection) {
                targetSection.style.display = 'block';
            }
        });
    });
}

// Remove loading states to prevent blinking
