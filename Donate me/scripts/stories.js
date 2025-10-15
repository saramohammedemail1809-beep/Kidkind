// Stories page functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeStoriesPage();
    initializeFilters();
    initializeModals();
    initializeFollowSystem();
});

let currentStories = [];
let filteredStories = [];
let currentStoryId = null;

function initializeStoriesPage() {
    // Load stories from data
    currentStories = DataManager.getStories();
    filteredStories = [...currentStories];
    
    // Check for specific story ID in URL
    const urlParams = new URLSearchParams(window.location.search);
    const storyId = urlParams.get('id');
    
    if (storyId) {
        showStoryModal(parseInt(storyId));
    }
    
    renderStories();
}

function renderStories() {
    const storiesGrid = document.getElementById('storiesGrid');
    if (!storiesGrid) return;
    
    storiesGrid.innerHTML = filteredStories.map(story => createStoryCard(story)).join('');
}

function createStoryCard(story) {
    const progress = story.progress || 0;
    const needs = story.needs || [];
    const needsHtml = needs.map(need => `<span class="need-tag">${need}</span>`).join('');
    
    return `
        <div class="story-card" data-category="${needs.join(' ').toLowerCase()}" data-story-id="${story.id}">
            <div class="story-image">
                <img src="${story.image}" alt="${story.name}" onerror="this.src='images/placeholder.jpg'">
                <div class="story-overlay">
                    <div class="story-progress">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${progress}%"></div>
                        </div>
                        <span class="progress-text">${progress}% Complete</span>
                    </div>
                </div>
            </div>
            <div class="story-content">
                <div class="story-header">
                    <h3>${story.name}, ${story.age}</h3>
                    <p class="story-location"><i class="fas fa-map-marker-alt"></i> ${story.location}</p>
                </div>
                <p class="story-excerpt">${story.story.substring(0, 150)}...</p>
                <div class="story-needs">
                    ${needsHtml}
                </div>
                <div class="story-meta">
                    <div class="story-stats">
                        <span class="followers"><i class="fas fa-heart"></i> ${story.followers} followers</span>
                        <span class="updates"><i class="fas fa-clock"></i> ${story.updates ? story.updates.length : 0} updates</span>
                    </div>
                    <div class="story-actions">
                        <button class="btn btn-outline btn-sm" onclick="showStoryModal(${story.id})">Read Full Story</button>
                        <button class="btn btn-primary btn-sm" onclick="openFollowModal(${story.id})">
                            <i class="fas fa-bell"></i> Follow
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function initializeFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active button
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter stories
            const filter = this.getAttribute('data-filter');
            filterStories(filter);
        });
    });
}

function filterStories(filter) {
    if (filter === 'all') {
        filteredStories = [...currentStories];
    } else {
        filteredStories = currentStories.filter(story => {
            const needs = story.needs || [];
            return needs.some(need => need.toLowerCase().includes(filter));
        });
    }
    
    renderStories();
}

function initializeModals() {
    const storyModal = document.getElementById('storyModal');
    const closeModal = document.getElementById('closeModal');
    const followModal = document.getElementById('followModal');
    const closeFollowModal = document.getElementById('closeFollowModal');
    
    // Close story modal
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            storyModal.style.display = 'none';
        });
    }
    
    // Close follow modal
    if (closeFollowModal) {
        closeFollowModal.addEventListener('click', () => {
            followModal.style.display = 'none';
        });
    }
    
    // Close modals when clicking outside
    [storyModal, followModal].forEach(modal => {
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.style.display = 'none';
                }
            });
        }
    });
}

function showStoryModal(storyId) {
    const story = DataManager.getStoryById(storyId);
    if (!story) return;
    
    currentStoryId = storyId;
    const modal = document.getElementById('storyModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    if (!modal || !modalTitle || !modalBody) return;
    
    modalTitle.textContent = `${story.name}'s Story`;
    
    const needs = story.needs || [];
    const needsHtml = needs.map(need => `<span class="need-tag">${need}</span>`).join('');
    
    const updatesHtml = story.updates ? story.updates.map(update => `
        <div class="update-item">
            <div class="update-date">${formatDate(update.date)}</div>
            <h4>${update.title}</h4>
            <p>${update.content}</p>
        </div>
    `).join('') : '<p>No updates yet.</p>';
    
    modalBody.innerHTML = `
        <div class="story-modal-content">
            <div class="story-modal-image">
                <img src="${story.image}" alt="${story.name}" onerror="this.src='images/placeholder.jpg'">
            </div>
            <div class="story-modal-info">
                <div class="story-header">
                    <h3>${story.name}, ${story.age}</h3>
                    <p class="story-location"><i class="fas fa-map-marker-alt"></i> ${story.location}</p>
                </div>
                <div class="story-progress-section">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${story.progress}%"></div>
                    </div>
                    <span class="progress-text">${story.progress}% Complete</span>
                </div>
                <div class="story-needs">
                    <h4>Current Needs:</h4>
                    ${needsHtml}
                </div>
                <div class="story-full-text">
                    <h4>Full Story:</h4>
                    <p>${story.story}</p>
                </div>
                <div class="story-updates">
                    <h4>Recent Updates:</h4>
                    <div class="updates-list">
                        ${updatesHtml}
                    </div>
                </div>
                <div class="story-actions">
                    <button class="btn btn-primary" onclick="openFollowModal(${story.id})">
                        <i class="fas fa-bell"></i> Follow Updates
                    </button>
                    <button class="btn btn-outline" onclick="donateToChild(${story.id})">
                        <i class="fas fa-heart"></i> Donate to ${story.name}
                    </button>
                </div>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

function openFollowModal(storyId) {
    currentStoryId = storyId;
    const modal = document.getElementById('followModal');
    if (modal) {
        modal.style.display = 'block';
    }
}

function initializeFollowSystem() {
    const followForm = document.getElementById('followForm');
    if (!followForm) return;
    
    followForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(followForm);
        const data = Object.fromEntries(formData);
        
        // Simulate follow request
        const submitBtn = followForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Following...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            // Update followers count
            DataManager.updateStoryFollowers(currentStoryId, 1);
            
            // Update the story card
            const storyCard = document.querySelector(`[data-story-id="${currentStoryId}"]`);
            if (storyCard) {
                const followersSpan = storyCard.querySelector('.followers');
                if (followersSpan) {
                    const currentFollowers = parseInt(followersSpan.textContent.match(/\d+/)[0]);
                    followersSpan.innerHTML = `<i class="fas fa-heart"></i> ${currentFollowers + 1} followers`;
                }
            }
            
            alert('You are now following this child\'s updates! You will receive email notifications about their progress.');
            
            // Close modal
            const modal = document.getElementById('followModal');
            if (modal) {
                modal.style.display = 'none';
            }
            
            followForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

function donateToChild(storyId) {
    // Redirect to donate page with child ID
    window.location.href = `donate.html?child=${storyId}`;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Load more stories functionality
document.addEventListener('DOMContentLoaded', function() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            // Simulate loading more stories
            this.textContent = 'Loading...';
            this.disabled = true;
            
            setTimeout(() => {
                this.textContent = 'Load More Stories';
                this.disabled = false;
                // In a real implementation, you would load more stories from a server
            }, 1000);
        });
    }
});

// Search functionality
function initializeSearch() {
    const searchInput = document.getElementById('storySearch');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        
        filteredStories = currentStories.filter(story => 
            story.name.toLowerCase().includes(searchTerm) ||
            story.location.toLowerCase().includes(searchTerm) ||
            story.story.toLowerCase().includes(searchTerm)
        );
        
        renderStories();
    });
}

// Sort functionality
function sortStories(sortBy) {
    switch(sortBy) {
        case 'name':
            filteredStories.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'age':
            filteredStories.sort((a, b) => a.age - b.age);
            break;
        case 'progress':
            filteredStories.sort((a, b) => b.progress - a.progress);
            break;
        case 'followers':
            filteredStories.sort((a, b) => b.followers - a.followers);
            break;
        default:
            return;
    }
    
    renderStories();
}
