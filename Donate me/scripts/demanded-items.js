// Most Demanded Items functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeDemandedItems();
});

function initializeDemandedItems() {
    loadDemandedItems();
}

function loadDemandedItems() {
    const container = document.getElementById('demandedItemsGrid');
    if (!container) return;
    
    // Template for most demanded items - empty for manual filling
    const demandedItems = [
        {
            id: 1,
            name: "Item Name 1",
            image: "images/demanded-item-1.jpg",
            reason: "Reason for this item will be added manually",
            priority: "High",
            category: "Education"
        },
        {
            id: 2,
            name: "Item Name 2", 
            image: "images/demanded-item-2.jpg",
            reason: "Reason for this item will be added manually",
            priority: "High",
            category: "Medical"
        },
        {
            id: 3,
            name: "Item Name 3",
            image: "images/demanded-item-3.jpg", 
            reason: "Reason for this item will be added manually",
            priority: "Medium",
            category: "Nutrition"
        },
        {
            id: 4,
            name: "Item Name 4",
            image: "images/demanded-item-4.jpg",
            reason: "Reason for this item will be added manually", 
            priority: "High",
            category: "Clothing"
        },
        {
            id: 5,
            name: "Item Name 5",
            image: "images/demanded-item-5.jpg",
            reason: "Reason for this item will be added manually",
            priority: "Medium", 
            category: "Hygiene"
        },
        {
            id: 6,
            name: "Item Name 6",
            image: "images/demanded-item-6.jpg",
            reason: "Reason for this item will be added manually",
            priority: "High",
            category: "Education"
        }
    ];
    
    container.innerHTML = demandedItems.map(item => createDemandedItemCard(item)).join('');
}

function createDemandedItemCard(item) {
    const priorityClass = item.priority.toLowerCase();
    const priorityColor = priorityClass === 'high' ? '#ff6b35' : priorityClass === 'medium' ? '#ffc107' : '#28a745';
    
    return `
        <div class="demanded-item-card ${priorityClass}" data-item-id="${item.id}">
            <div class="item-image">
                <img src="${item.image}" alt="${item.name}" onerror="this.src='images/placeholder.jpg'">
                <div class="priority-badge" style="background-color: ${priorityColor}">
                    ${item.priority}
                </div>
                <div class="category-badge">
                    ${item.category}
                </div>
            </div>
            <div class="item-content">
                <h3 class="item-name">${item.name}</h3>
                <p class="item-reason">${item.reason}</p>
                <div class="item-actions">
                    <button class="btn btn-primary btn-sm" onclick="donateItem(${item.id})">
                        <i class="fas fa-heart"></i> Donate This Item
                    </button>
                </div>
            </div>
        </div>
    `;
}

function donateItem(itemId) {
    // Redirect to donation page with item pre-selected
    window.location.href = `donate.html?item=${itemId}`;
}

// Export for global access
window.donateItem = donateItem;
