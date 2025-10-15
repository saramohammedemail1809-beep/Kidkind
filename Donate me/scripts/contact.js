// Contact page functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeContactForm();
    initializeFAQ();
    initializeSocialLinks();
});

function initializeContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Validate form
        if (!validateForm(data)) {
            return;
        }
        
        // Simulate form submission
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            // Simulate successful submission
            showSuccessMessage(data);
            
            // Reset form
            form.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

function validateForm(data) {
    const errors = [];
    
    if (!data.name || data.name.trim().length < 2) {
        errors.push('Please enter a valid name');
    }
    
    if (!data.email || !isValidEmail(data.email)) {
        errors.push('Please enter a valid email address');
    }
    
    if (!data.subject) {
        errors.push('Please select a subject');
    }
    
    if (!data.message || data.message.trim().length < 10) {
        errors.push('Please enter a message with at least 10 characters');
    }
    
    if (errors.length > 0) {
        showErrorMessage(errors);
        return false;
    }
    
    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showSuccessMessage(data) {
    const message = `
        Thank you for your message, ${data.name}!
        
        We have received your inquiry about "${data.subject}" and will get back to you within 24 hours.
        
        ${data.follow_up === 'yes' ? 'You will receive a follow-up email with our response.' : ''}
        ${data.newsletter === 'yes' ? 'You have been subscribed to our newsletter.' : ''}
        
        Reference ID: #${generateReferenceId()}
    `;
    
    alert(message);
}

function showErrorMessage(errors) {
    const errorMessage = 'Please correct the following errors:\n\n' + errors.join('\n');
    alert(errorMessage);
}

function generateReferenceId() {
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.random().toString(36).substr(2, 4).toUpperCase();
    return `KK${timestamp}${random}`;
}

function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const chevron = question.querySelector('i');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    const otherChevron = otherItem.querySelector('.faq-question i');
                    otherAnswer.style.maxHeight = '0';
                    otherChevron.style.transform = 'rotate(0deg)';
                }
            });
            
            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
                answer.style.maxHeight = '0';
                chevron.style.transform = 'rotate(0deg)';
            } else {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
                chevron.style.transform = 'rotate(180deg)';
            }
        });
    });
}

function initializeSocialLinks() {
    const socialLinks = document.querySelectorAll('.social-item a');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const platform = this.closest('.social-item').querySelector('h3').textContent;
            
            // Simulate social media redirect
            const urls = {
                'Facebook': 'https://facebook.com/kidkind',
                'Instagram': 'https://www.instagram.com/kidkind_charity?igsh=MXZxZWYxNTh3ZXAyaA==',
                'TikTok': 'https://www.tiktok.com/@kidkind_charity?_t=ZS-90VqtHvXYkp&_r=1',
                'WhatsApp': 'https://wa.me/256756188926',
                'YouTube': 'https://youtube.com/kidkind'
            };
            
            if (urls[platform]) {
                window.open(urls[platform], '_blank');
            } else {
                alert(`Redirecting to ${platform}...`);
            }
        });
    });
}

// Form type selection
document.addEventListener('DOMContentLoaded', function() {
    const formTypes = document.querySelectorAll('.form-type');
    const subjectSelect = document.getElementById('subject');
    
    formTypes.forEach(type => {
        type.addEventListener('click', function() {
            const typeName = this.querySelector('h4').textContent;
            
            // Remove active class from all types
            formTypes.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Update subject select based on type
            if (typeName === 'General Questions') {
                subjectSelect.value = 'general';
            } else if (typeName === 'Suggestions') {
                subjectSelect.value = 'suggestion';
            } else if (typeName === 'Report Issues') {
                subjectSelect.value = 'issue';
            }
        });
    });
});

// Phone number formatting
document.addEventListener('DOMContentLoaded', function() {
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            let value = this.value.replace(/\D/g, '');
            if (value.length > 0) {
                if (value.startsWith('256')) {
                    // Uganda format
                    value = value.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3');
                } else if (value.startsWith('1')) {
                    // US format
                    value = value.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
                } else {
                    // Default format
                    value = value.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
                }
            }
            this.value = value;
        });
    }
});

// Character counter for message
document.addEventListener('DOMContentLoaded', function() {
    const messageTextarea = document.getElementById('message');
    if (messageTextarea) {
        const maxLength = 1000;
        const counter = document.createElement('div');
        counter.className = 'char-counter';
        counter.textContent = `0/${maxLength} characters`;
        
        messageTextarea.parentNode.appendChild(counter);
        
        messageTextarea.addEventListener('input', function() {
            const length = this.value.length;
            counter.textContent = `${length}/${maxLength} characters`;
            
            if (length > maxLength * 0.9) {
                counter.style.color = '#ff6b35';
            } else {
                counter.style.color = '#666';
            }
        });
    }
});

// Priority level indicator
document.addEventListener('DOMContentLoaded', function() {
    const prioritySelect = document.getElementById('priority');
    const submitBtn = document.querySelector('#contactForm button[type="submit"]');
    
    if (prioritySelect && submitBtn) {
        prioritySelect.addEventListener('change', function() {
            const priority = this.value;
            
            // Update button color based on priority
            submitBtn.classList.remove('btn-high', 'btn-medium', 'btn-low');
            
            if (priority === 'high') {
                submitBtn.classList.add('btn-high');
                submitBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Send Urgent Message';
            } else if (priority === 'medium') {
                submitBtn.classList.add('btn-medium');
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
            } else {
                submitBtn.classList.add('btn-low');
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
            }
        });
    }
});
