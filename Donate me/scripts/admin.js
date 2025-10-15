// Admin panel functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeAdminPanel();
    initializeNavigation();
    initializeForms();
    initializeMediaUpload();
    loadDashboardData();
});

function initializeAdminPanel() {
    // Load initial data
    loadStoriesList();
    loadCausesList();
    loadDonationsList();
}

function initializeNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.admin-section');
    
    navButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetSection = this.getAttribute('data-section');
            
            // Update active nav button
            navButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Show target section
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === targetSection) {
                    section.classList.add('active');
                }
            });
        });
    });
}

function initializeForms() {
    // Story form
    const storyForm = document.getElementById('storyForm');
    if (storyForm) {
        storyForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addNewStory();
        });
    }
    
    // Cause form
    const causeForm = document.getElementById('causeForm');
    if (causeForm) {
        causeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addNewCause();
        });
    }
    
    // Settings form
    const settingsForm = document.getElementById('settingsForm');
    if (settingsForm) {
        settingsForm.addEventListener('submit', function(e) {
            e.preventDefault();
            saveSettings();
        });
    }
    
    // Social form
    const socialForm = document.getElementById('socialForm');
    if (socialForm) {
        socialForm.addEventListener('submit', function(e) {
            e.preventDefault();
            saveSocialLinks();
        });
    }
}

function addNewStory() {
    const form = document.getElementById('storyForm');
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Process needs string into array
    data.needs = data.needs ? data.needs.split(',').map(need => need.trim()) : [];
    data.progress = parseInt(data.progress) || 0;
    data.age = parseInt(data.age);
    data.followers = 0;
    data.updates = [];
    
    // Add to data
    const newStory = DataManager.addStory(data);
    
    // Show success message
    alert('Story added successfully!');
    
    // Reset form
    form.reset();
    
    // Reload stories list
    loadStoriesList();
    loadDashboardData();
}

function addNewCause() {
    const form = document.getElementById('causeForm');
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Process form data
    data.goal = parseInt(data.goal);
    data.raised = parseInt(data.raised) || 0;
    data.donors = 0;
    data.urgent = data.urgent === 'on';
    
    // Add to data
    const newCause = DataManager.addCause(data);
    
    // Show success message
    alert('Cause added successfully!');
    
    // Reset form
    form.reset();
    
    // Reload causes list
    loadCausesList();
    loadDashboardData();
}

function loadStoriesList() {
    const container = document.getElementById('storiesList');
    if (!container) return;
    
    const stories = DataManager.getStories();
    
    container.innerHTML = stories.map(story => `
        <div class="story-item" style="padding: 15px; border: 1px solid #dee2e6; border-radius: 5px; margin-bottom: 10px;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <h4 style="margin: 0 0 5px 0;">${story.name}, ${story.age}</h4>
                    <p style="margin: 0; color: #666; font-size: 14px;">${story.location} • ${story.progress}% complete</p>
                </div>
                <div>
                    <button onclick="editStory(${story.id})" class="btn btn-outline btn-sm" style="margin-right: 5px;">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button onclick="deleteStory(${story.id})" class="btn btn-outline btn-sm" style="color: #dc3545; border-color: #dc3545;">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function loadCausesList() {
    const container = document.getElementById('causesList');
    if (!container) return;
    
    const causes = DataManager.getCauses();
    
    container.innerHTML = causes.map(cause => {
        const progress = DataManager.calculateProgress(cause.raised, cause.goal);
        return `
            <div class="cause-item" style="padding: 15px; border: 1px solid #dee2e6; border-radius: 5px; margin-bottom: 10px;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <h4 style="margin: 0 0 5px 0;">${cause.title}</h4>
                        <p style="margin: 0; color: #666; font-size: 14px;">${cause.category} • ${progress}% complete</p>
                        <p style="margin: 5px 0 0 0; color: #666; font-size: 12px;">
                            ${DataManager.formatCurrency(cause.raised)} of ${DataManager.formatCurrency(cause.goal)}
                        </p>
                    </div>
                    <div>
                        <button onclick="editCause(${cause.id})" class="btn btn-outline btn-sm" style="margin-right: 5px;">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button onclick="deleteCause(${cause.id})" class="btn btn-outline btn-sm" style="color: #dc3545; border-color: #dc3545;">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function loadDonationsList() {
    const container = document.getElementById('donationsList');
    if (!container) return;
    
    // Simulate donation data
    const donations = [
        { id: 1, donor: 'John Smith', amount: 100, type: 'Monetary', date: '2024-01-20', status: 'Completed' },
        { id: 2, donor: 'Sarah Johnson', amount: 50, type: 'Material', date: '2024-01-19', status: 'In Transit' },
        { id: 3, donor: 'Mike Chen', amount: 250, type: 'Monetary', date: '2024-01-18', status: 'Completed' },
        { id: 4, donor: 'Lisa Brown', amount: 75, type: 'Material', date: '2024-01-17', status: 'Received' }
    ];
    
    container.innerHTML = donations.map(donation => `
        <div class="donation-item" style="padding: 15px; border: 1px solid #dee2e6; border-radius: 5px; margin-bottom: 10px;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <h4 style="margin: 0 0 5px 0;">${donation.donor}</h4>
                    <p style="margin: 0; color: #666; font-size: 14px;">
                        ${donation.type} • ${DataManager.formatCurrency(donation.amount)} • ${donation.date}
                    </p>
                </div>
                <div>
                    <span class="status-badge" style="padding: 4px 8px; border-radius: 10px; font-size: 12px; background-color: #d4edda; color: #155724;">
                        ${donation.status}
                    </span>
                </div>
            </div>
        </div>
    `).join('');
}

function loadDashboardData() {
    const stories = DataManager.getStories();
    const causes = DataManager.getCauses();
    
    // Update dashboard stats
    const totalStories = document.getElementById('totalStories');
    const totalCauses = document.getElementById('totalCauses');
    const totalDonations = document.getElementById('totalDonations');
    const totalMedia = document.getElementById('totalMedia');
    
    if (totalStories) totalStories.textContent = stories.length;
    if (totalCauses) totalCauses.textContent = causes.length;
    if (totalDonations) totalDonations.textContent = '1,250'; // Simulated
    if (totalMedia) totalMedia.textContent = '45'; // Simulated
}

function initializeMediaUpload() {
    const mediaUpload = document.getElementById('mediaUpload');
    const fileInput = document.getElementById('fileInput');
    const mediaPreview = document.getElementById('mediaPreview');
    
    if (!mediaUpload || !fileInput || !mediaPreview) return;
    
    // Click to upload
    mediaUpload.addEventListener('click', () => {
        fileInput.click();
    });
    
    // Drag and drop
    mediaUpload.addEventListener('dragover', (e) => {
        e.preventDefault();
        mediaUpload.classList.add('dragover');
    });
    
    mediaUpload.addEventListener('dragleave', () => {
        mediaUpload.classList.remove('dragover');
    });
    
    mediaUpload.addEventListener('drop', (e) => {
        e.preventDefault();
        mediaUpload.classList.remove('dragover');
        handleFiles(e.dataTransfer.files);
    });
    
    // File input change
    fileInput.addEventListener('change', (e) => {
        handleFiles(e.target.files);
    });
    
    function handleFiles(files) {
        Array.from(files).forEach(file => {
            if (file.type.startsWith('image/') || file.type.startsWith('video/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    addMediaPreview(file, e.target.result);
                };
                reader.readAsDataURL(file);
            }
        });
    }
    
    function addMediaPreview(file, dataUrl) {
        const mediaItem = document.createElement('div');
        mediaItem.className = 'media-item';
        
        const isVideo = file.type.startsWith('video/');
        const mediaElement = isVideo ? 
            `<video controls><source src="${dataUrl}" type="${file.type}"></video>` :
            `<img src="${dataUrl}" alt="${file.name}">`;
        
        mediaItem.innerHTML = `
            ${mediaElement}
            <div class="media-actions">
                <button onclick="deleteMedia(this)" title="Delete">
                    <i class="fas fa-trash"></i>
                </button>
                <button onclick="copyMediaUrl('${dataUrl}')" title="Copy URL">
                    <i class="fas fa-copy"></i>
                </button>
            </div>
        `;
        
        mediaPreview.appendChild(mediaItem);
    }
}

function deleteMedia(button) {
    const mediaItem = button.closest('.media-item');
    mediaItem.remove();
}

function copyMediaUrl(url) {
    navigator.clipboard.writeText(url).then(() => {
        alert('Media URL copied to clipboard!');
    });
}

function editStory(storyId) {
    const story = DataManager.getStoryById(storyId);
    if (!story) return;
    
    // Pre-fill form with story data
    const form = document.getElementById('storyForm');
    form.name.value = story.name;
    form.age.value = story.age;
    form.location.value = story.location;
    form.story.value = story.story;
    form.needs.value = story.needs.join(', ');
    form.progress.value = story.progress;
    form.image.value = story.image;
    
    // Scroll to form
    form.scrollIntoView({ behavior: 'smooth' });
    
    // Switch to stories tab
    document.querySelector('[data-section="stories"]').click();
}

function deleteStory(storyId) {
    if (confirm('Are you sure you want to delete this story?')) {
        // In a real implementation, this would remove from data
        alert('Story deleted successfully!');
        loadStoriesList();
        loadDashboardData();
    }
}

function editCause(causeId) {
    const cause = DataManager.getCauseById(causeId);
    if (!cause) return;
    
    // Pre-fill form with cause data
    const form = document.getElementById('causeForm');
    form.title.value = cause.title;
    form.description.value = cause.description;
    form.category.value = cause.category;
    form.goal.value = cause.goal;
    form.raised.value = cause.raised;
    form.image.value = cause.image;
    form.urgent.checked = cause.urgent;
    
    // Scroll to form
    form.scrollIntoView({ behavior: 'smooth' });
    
    // Switch to causes tab
    document.querySelector('[data-section="causes"]').click();
}

function deleteCause(causeId) {
    if (confirm('Are you sure you want to delete this cause?')) {
        // In a real implementation, this would remove from data
        alert('Cause deleted successfully!');
        loadCausesList();
        loadDashboardData();
    }
}

function saveSettings() {
    const form = document.getElementById('settingsForm');
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // In a real implementation, this would save to a backend
    alert('Settings saved successfully!');
}

function saveSocialLinks() {
    const form = document.getElementById('socialForm');
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // In a real implementation, this would save to a backend
    alert('Social media links saved successfully!');
}

// Export functions for global access
window.editStory = editStory;
window.deleteStory = deleteStory;
window.editCause = editCause;
window.deleteCause = deleteCause;
window.deleteMedia = deleteMedia;
window.copyMediaUrl = copyMediaUrl;
