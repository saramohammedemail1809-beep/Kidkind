// Donation page functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeDonationTabs();
    initializeMonetaryDonation();
    initializeMaterialDonation();
    initializeDonationTracking();
    loadTopNeededItems();
});

function initializeDonationTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabSections = document.querySelectorAll('.donation-section');
    
    tabButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Update active tab button
            tabButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Show/hide tab sections
            tabSections.forEach(section => {
                if (section.id === `${targetTab}-tab`) {
                    section.style.display = 'block';
                } else {
                    section.style.display = 'none';
                }
            });
        });
    });
}

function initializeMonetaryDonation() {
    const form = document.getElementById('monetaryDonationForm');
    const amountButtons = document.querySelectorAll('.amount-btn');
    const customAmountInput = document.getElementById('customAmount');
    const frequencySelect = document.getElementById('donationFrequency');
    const designationSelect = document.getElementById('donationDesignation');
    
    let selectedAmount = 0;
    
    // Amount selection
    amountButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            amountButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            selectedAmount = parseInt(this.getAttribute('data-amount'));
            customAmountInput.value = '';
            updateDonationSummary();
        });
    });
    
    // Custom amount input
    customAmountInput.addEventListener('input', function() {
        amountButtons.forEach(b => b.classList.remove('active'));
        selectedAmount = parseFloat(this.value) || 0;
        updateDonationSummary();
    });
    
    // Frequency change
    frequencySelect.addEventListener('change', updateDonationSummary);
    
    // Designation change
    designationSelect.addEventListener('change', updateDonationSummary);
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (selectedAmount <= 0) {
            alert('Please select or enter a donation amount.');
            return;
        }
        
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Direct PayPal redirect
        processPayPalDonation({
            amount: selectedAmount,
            frequency: data.frequency,
            designation: data.designation,
            dedication: data.dedication
        });
    });
    
    function updateDonationSummary() {
        const summaryAmount = document.getElementById('summaryAmount');
        const summaryFrequency = document.getElementById('summaryFrequency');
        const summaryDesignation = document.getElementById('summaryDesignation');
        const summaryTotal = document.getElementById('summaryTotal');
        
        if (summaryAmount) summaryAmount.textContent = `$${selectedAmount.toFixed(2)}`;
        if (summaryFrequency) summaryFrequency.textContent = frequencySelect.value.replace('-', ' ').toUpperCase();
        if (summaryDesignation) summaryDesignation.textContent = designationSelect.options[designationSelect.selectedIndex].text;
        if (summaryTotal) summaryTotal.textContent = `$${selectedAmount.toFixed(2)}`;
    }
}

function processPayPalDonation(donationData) {
    // Direct redirect to PayPal hosted button
    if (donationData && donationData.amount) {
        alert(`Redirecting to PayPal for $${donationData.amount} donation...`);
    } else {
        alert('Redirecting to PayPal donation page...');
    }
    
    // Redirect to your actual PayPal hosted button
    window.open('https://www.paypal.com/donate/?hosted_button_id=5M7FLHPHWQFEN', '_blank');
}

function initializeMaterialDonation() {
    const form = document.getElementById('materialDonationForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Submitting...';
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            const trackingId = generateTrackingId();
            
            alert(`Thank you for your material donation! Your tracking ID is: ${trackingId}\n\nPlease use this ID to track your donation status.`);
            
            // Reset form
            form.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Show tracking section
            document.querySelector('.donation-tracking').scrollIntoView({ behavior: 'smooth' });
        }, 2000);
    });
}

function generateTrackingId() {
    const prefix = 'KK';
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.random().toString(36).substr(2, 4).toUpperCase();
    return `${prefix}${timestamp}${random}`;
}

function loadTopNeededItems() {
    const container = document.getElementById('neededItems');
    if (!container) return;
    
    const items = DataManager.getTopNeededItems();
    
    container.innerHTML = items.map(item => `
        <div class="needed-item ${item.priority.toLowerCase()}">
            <div class="item-priority">${item.priority}</div>
            <h4>${item.name}</h4>
            <p>${item.description}</p>
        </div>
    `).join('');
}

function initializeDonationTracking() {
    const trackingForm = document.querySelector('.tracking-form');
    const trackingInput = document.getElementById('trackingIdInput');
    
    if (trackingForm && trackingInput) {
        trackingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            trackDonation();
        });
    }
}

function trackDonation() {
    const trackingId = document.getElementById('trackingIdInput').value.trim();
    
    if (!trackingId) {
        alert('Please enter a tracking ID.');
        return;
    }
    
    // Simulate tracking lookup
    const statuses = [
        { status: 'received', text: 'Donation Received', icon: 'fas fa-check' },
        { status: 'processing', text: 'Processing', icon: 'fas fa-cog' },
        { status: 'shipped', text: 'In Transit', icon: 'fas fa-truck' },
        { status: 'delivered', text: 'Delivered', icon: 'fas fa-home' }
    ];
    
    // Simulate random status for demo
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
    
    showTrackingModal(trackingId, randomStatus);
}

function showTrackingModal(trackingId, status) {
    const modal = document.createElement('div');
    modal.className = 'tracking-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Donation Tracking</h3>
                <button class="close-btn">&times;</button>
            </div>
            <div class="modal-body">
                <div class="tracking-info">
                    <p><strong>Tracking ID:</strong> ${trackingId}</p>
                    <p><strong>Status:</strong> ${status.text}</p>
                </div>
                <div class="tracking-timeline">
                    <div class="timeline-item ${status.status === 'received' ? 'active' : 'completed'}">
                        <i class="fas fa-check"></i>
                        <span>Donation Received</span>
                    </div>
                    <div class="timeline-item ${status.status === 'processing' ? 'active' : (status.status === 'shipped' || status.status === 'delivered' ? 'completed' : '')}">
                        <i class="fas fa-cog"></i>
                        <span>Processing</span>
                    </div>
                    <div class="timeline-item ${status.status === 'shipped' ? 'active' : (status.status === 'delivered' ? 'completed' : '')}">
                        <i class="fas fa-truck"></i>
                        <span>In Transit</span>
                    </div>
                    <div class="timeline-item ${status.status === 'delivered' ? 'active' : ''}">
                        <i class="fas fa-home"></i>
                        <span>Delivered</span>
                    </div>
                </div>
                <p class="tracking-note">Thank you for your donation! Your items are making a difference in children's lives.</p>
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

// Check for child-specific donation
document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const childId = urlParams.get('child');
    
    if (childId) {
        const story = DataManager.getStoryById(parseInt(childId));
        if (story) {
            // Show child-specific donation message
            const pageHeader = document.querySelector('.page-header');
            if (pageHeader) {
                pageHeader.innerHTML += `
                    <div class="child-donation-notice">
                        <h3>Donating to ${story.name}</h3>
                        <p>Your donation will directly support ${story.name}'s needs: ${story.needs.join(', ')}</p>
                    </div>
                `;
            }
        }
    }
});
