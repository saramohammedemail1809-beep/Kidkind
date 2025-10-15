// Data management for KidKind website
const websiteData = {
    // Hero carousel data
    heroCarousel: [
        {
            id: 1,
            image: "images/hero-children-1.jpg",
            title: "Lend Your Heart To Change A Child's Story",
            subtitle: "Join our mission to support and uplift helpless children in Uganda",
            ctaText: "DONATE NOW",
            ctaLink: "donate.html"
        },
        {
            id: 2,
            image: "images/hero-children-2.jpg",
            title: "Education Changes Everything",
            subtitle: "Help us provide quality education to children who need it most",
            ctaText: "SUPPORT EDUCATION",
            ctaLink: "causes.html"
        },
        {
            id: 3,
            image: "images/hero-children-3.jpg",
            title: "Healthcare for Every Child",
            subtitle: "Ensuring every child has access to medical care and support",
            ctaText: "HELP NOW",
            ctaLink: "donate.html"
        }
    ],

    // Stories data
    stories: [
        // Stories will be added manually
    ],

    // Causes data
    causes: [
        {
            id: 1,
            title: "Education Support",
            description: "Providing quality education, school supplies, and learning resources for children in Uganda.",
            image: "images/cause-education.jpg",
            goal: 50000,
            raised: 32500,
            donors: 245,
            category: "Education",
            urgent: true
        },
        {
            id: 2,
            title: "Medical Care",
            description: "Ensuring access to healthcare, medical treatment, and preventive care for vulnerable children.",
            image: "images/cause-medical.jpg",
            goal: 75000,
            raised: 42800,
            donors: 189,
            category: "Healthcare",
            urgent: true
        },
        {
            id: 3,
            title: "Nutrition Program",
            description: "Providing nutritious meals and clean water to combat malnutrition and hunger.",
            image: "images/cause-nutrition.jpg",
            goal: 30000,
            raised: 18750,
            donors: 156,
            category: "Nutrition",
            urgent: false
        },
        {
            id: 4,
            title: "Shelter & Safety",
            description: "Building safe spaces and providing shelter for homeless and vulnerable children.",
            image: "images/cause-shelter.jpg",
            goal: 40000,
            raised: 22100,
            donors: 134,
            category: "Shelter",
            urgent: false
        }
    ],

    // Team data
    team: [
        {
            id: 1,
            name: "Sara Mohammed",
            role: "President & Managing Partner",
            description: "Sara Mohammed leads the strategic direction and daily operations of KidKind. As President and Managing Partner, She oversees key projects, manages partnerships, and ensures the organization's continued growth and success.",
            image: "images/Profile-picture.jpg?v=2",
            email: "Saramohammedemail1809@gmail.com",
            phone: "+966 549 733 183"
        },
        {
            id: 2,
            name: "Leilah Nayiga",
            role: "Founder",
            description: "Leilah Nayiga founded Kidkind and supports its mission by assisting with the children's needs and managing donated resources.",
            image: "images/leilah-profile.jpg?v=2",
            email: "Nayigaleilah71@gmail.com",
            phone: "+256 756 188 926"
        },
        {
            id: 3,
            name: "Ssail Samuel",
            role: "Content Editor",
            description: "Ssail Samuel handles video editing and graphic design, helping bring our visual content to life for social media and other platforms.",
            image: "images/samuel-profile.jpg?v=2",
            email: "", // Add email if available
            phone: "" // Add phone if available
        }
    ],

    // Services data
    services: [
        {
            id: 1,
            title: "Educational Resources",
            description: "Providing books, school supplies, and learning materials to ensure every child has access to quality education.",
            icon: "fas fa-book",
            image: "images/service-education.jpg"
        },
        {
            id: 2,
            title: "Healthcare Programs",
            description: "Medical checkups, treatment, and preventive care programs for children in need.",
            icon: "fas fa-stethoscope",
            image: "images/service-healthcare.jpg"
        },
        {
            id: 3,
            title: "Nutrition Support",
            description: "Daily meals, clean water, and nutritional supplements to combat hunger and malnutrition.",
            icon: "fas fa-utensils",
            image: "images/service-nutrition.jpg"
        },
        {
            id: 4,
            title: "Volunteer Programs",
            description: "Opportunities for volunteers to make a direct impact in children's lives through various programs.",
            icon: "fas fa-hands-helping",
            image: "images/service-volunteer.jpg"
        },
        {
            id: 5,
            title: "Emergency Relief",
            description: "Rapid response to emergency situations affecting children and their families.",
            icon: "fas fa-first-aid",
            image: "images/service-emergency.jpg"
        },
        {
            id: 6,
            title: "Community Development",
            description: "Building stronger communities through education, healthcare, and economic development programs.",
            icon: "fas fa-home",
            image: "images/service-community.jpg"
        }
    ],

    // Testimonials data
    testimonials: [
        // Testimonials will be added manually
    ],

    // Top needed items for material donations
    topNeededItems: [
        { name: "School Supplies", description: "Notebooks, pencils, pens, backpacks", priority: "High" },
        { name: "Medical Supplies", description: "First aid kits, medicines, bandages", priority: "High" },
        { name: "Clothing", description: "School uniforms, shoes, warm clothes", priority: "Medium" },
        { name: "Books", description: "Educational books, storybooks, textbooks", priority: "Medium" },
        { name: "Toys", description: "Educational toys, sports equipment", priority: "Low" },
        { name: "Hygiene Items", description: "Soap, toothbrushes, sanitary products", priority: "High" }
    ],

    // Statistics
    statistics: {
        childrenHelped: 1250,
        donationsReceived: 3500,
        activeSupporters: 850,
        communitiesServed: 45
    },

    // Contact information
    contact: {
        email: "Nayigaleilah71@gmail.com",
        email2: "Saramohammedemail1809@gmail.com",
        phone: "+256 756 188 926",
        phone2: "+966 549 733 183",
        address: "PO Box 197454, Uganda Kampala, Nayiga leilah",
        socialMedia: {
            facebook: "https://facebook.com/kidkind",
            instagram: "https://www.instagram.com/kidkind_charity?igsh=MXZxZWYxNTh3ZXAyaA==",
            tiktok: "https://www.tiktok.com/@kidkind_charity?_t=ZS-90VqtHvXYkp&_r=1",
            whatsapp: "https://wa.me/256756188926",
            twitter: "https://twitter.com/kidkind"
        },
        
        // Payment information
        payment: {
            paypal: "https://www.paypal.com/donate/?hosted_button_id=5M7FLHPHWQFEN",
            stripe: "", // Add if needed
            bankTransfer: "" // Add if needed
        }
    }
};

// Utility functions for data management
const DataManager = {
    // Get all stories
    getStories: () => websiteData.stories,
    
    // Get story by ID
    getStoryById: (id) => websiteData.stories.find(story => story.id === id),
    
    // Get all causes
    getCauses: () => websiteData.causes,
    
    // Get cause by ID
    getCauseById: (id) => websiteData.causes.find(cause => cause.id === id),
    
    // Get all services
    getServices: () => websiteData.services,
    
    // Get all team members
    getTeam: () => websiteData.team,
    
    // Get team member by ID
    getTeamMemberById: (id) => websiteData.team.find(member => member.id === id),
    
    // Get all testimonials
    getTestimonials: () => websiteData.testimonials,
    
    // Get hero carousel data
    getHeroCarousel: () => websiteData.heroCarousel,
    
    // Get top needed items
    getTopNeededItems: () => websiteData.topNeededItems,
    
    // Get statistics
    getStatistics: () => websiteData.statistics,
    
    // Get contact info
    getContactInfo: () => websiteData.contact,
    
    // Add new story (for admin panel)
    addStory: (story) => {
        story.id = websiteData.stories.length + 1;
        websiteData.stories.push(story);
        return story;
    },
    
    // Add new cause (for admin panel)
    addCause: (cause) => {
        cause.id = websiteData.causes.length + 1;
        websiteData.causes.push(cause);
        return cause;
    },
    
    // Update story followers
    updateStoryFollowers: (storyId, increment = 1) => {
        const story = websiteData.stories.find(s => s.id === storyId);
        if (story) {
            story.followers += increment;
        }
    },
    
    // Add story update
    addStoryUpdate: (storyId, update) => {
        const story = websiteData.stories.find(s => s.id === storyId);
        if (story) {
            update.date = new Date().toISOString().split('T')[0];
            story.updates.unshift(update);
        }
    },
    
    // Calculate progress percentage
    calculateProgress: (raised, goal) => {
        return Math.min(Math.round((raised / goal) * 100), 100);
    },
    
    // Format currency
    formatCurrency: (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(amount);
    },
    
    // Format number with commas
    formatNumber: (num) => {
        return new Intl.NumberFormat('en-US').format(num);
    }
};

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { websiteData, DataManager };
}
