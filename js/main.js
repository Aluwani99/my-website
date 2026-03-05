// Product Data
const products = [
    "A2 Personalised Wall Calendar",
    "Wall Calendars Customizable A3 Monthly",
    "Fridge Calendars Customizable A5",
    "DL Tent Calendars Customizable",
    "Digital Printing",
    "Business Cards",
    "Folded Leaflets",
    "Notepads",
    "T-Shirt Sublimation",
    "Large Format Printing",
    "Alu Panel Printing",
    "Correx Boards",
    "T-Shirt Printing",
    "Name Badges",
    "Mugs & Tumblers",
    "Banners",
    "Laser Engraving",
    "3D Letter Fabrication",
    "Signage",
    "Sticker Printing",
    "Website Design"
];

// Testimonials Data
const testimonials = [
    {
        initials: "AS",
        name: "Adele Sandeman",
        text: "Fast and excellent service",
        date: "10 months ago"
    },
    {
        initials: "MM",
        name: "Marina Malan",
        text: "Ek wil baie graag vir Brandon van Web Fast Printing bedank vir die baie moeite wat hy vir my gedoen het toe ek onlangs ŉ A1 vergroting van ŉ w/app prentjie wat so baie al gedeel was wou maak. Hy het my nie laat voel dat ek die onmoontlike vra nie en my uiters professioneel behandel met hope geduld! Die resultaat het my asem weggeslaan!👏 Baie dankie Brandon.",
        date: "10 months ago"
    },
    {
        initials: "BM",
        name: "Bernard",
        text: "Great owner, friendly staff and customer focused.",
        date: "1 year ago"
    },
    {
        initials: "CD",
        name: "Carina Diedericks",
        text: "The service was quick and professional. The quality of the products was very good.",
        date: "1 year ago"
    },
    {
        initials: "CO",
        name: "Christel OLABODE",
        text: "Best service",
        date: "1 year ago"
    },
    {
        initials: "AT",
        name: "Ane Taljaard",
        text: "We recently had door signage printed for our business, and we couldn't be more pleased with the results. The quality of the signs is outstanding, and the service we received was exceptional. Our doors looks amazing!! We will definitely be using you again. Highly recommended!",
        date: "1 year ago"
    }
];

// FAQ Data
const faqs = [
    {
        question: "How can I place an order?",
        answer: "You can place an order directly with us, just follow the checkout process and your product will be with you in no time!"
    },
    {
        question: "What types of printing services does Webfast Printing offer?",
        answer: "We offer basically any printing services in George and South Africa. From custom signage to vinyl printing. Stickers, car wrapping, business cards and so much more. Visit our shop for more details."
    },
    {
        question: "What file formats do you accept for printing?",
        answer: "We prefer any vector type files but we also offer services that converts your png / jpg image into a vector file for high quality printing products."
    },
    {
        question: "Can I request a quote before placing an order?",
        answer: "Certainly! We offer custom products and others that have a starting price. We always try our best to accommodate any client specifications."
    },
    {
        question: "How can I contact customer support if I have any questions or issues?",
        answer: "You can contact our support via sales@webfastprinting.co.za or +27 78 595 2181 for urgent enquiries."
    }
];

// Blog Data
const blogs = [
    {
        category: "NCR Printing",
        title: "Delivery Note Books and Job Cards – NCR Printing with Webfast Printing",
        excerpt: "When it comes to running a business smoothly, keeping accurate and organised records is key. Whether you're managing deliveries, job assignments, or service calls, having a reliable paper trail helps"
    },
    {
        category: "NCR Printing",
        title: "Invoice Book Printing in George – Custom NCR Solutions for Businesses",
        excerpt: "When you run a business, keeping records tidy and professional is just as important as making the sale itself. That's where invoice book printing in George with Webfast Printing comes"
    },
    {
        category: "Outdoor Signs and Branding",
        title: "Signage and Outdoor Boards in George – Webfast Printing",
        excerpt: "There is always a way to catch someones attention, but with Signage and outdoor boards in George Webfast Printing has got you covered. Because when it comes to getting noticed,"
    }
];

// Cart variables
let cart = [];
let cartCount = 0;
let cartTotal = 0;
let uploadedFiles = [];

// DOM Elements (will be populated after components load)
let productsGrid = null;
let testimonialsGrid = null;
let faqContainer = null;
let blogGrid = null;
let uploadArea = null;
let fileInput = null;
let fileList = null;

// Product Categories for filtering
const productCategories = {
    "A2 Personalised Wall Calendar": "calendars",
    "Wall Calendars Customizable A3 Monthly": "calendars",
    "Fridge Calendars Customizable A5": "calendars",
    "DL Tent Calendars Customizable": "calendars",
    "Digital Printing": "printing",
    "Business Cards": "printing",
    "Folded Leaflets": "printing",
    "Notepads": "stationery",
    "T-Shirt Sublimation": "apparel",
    "Large Format Printing": "printing",
    "Alu Panel Printing": "signage",
    "Correx Boards": "signage",
    "T-Shirt Printing": "apparel",
    "Name Badges": "accessories",
    "Mugs & Tumblers": "sublimation",
    "Banners": "signage",
    "Laser Engraving": "specialty",
    "3D Letter Fabrication": "signage",
    "Signage": "signage",
    "Sticker Printing": "printing",
    "Website Design": "services"
};

// Product ratings
const productRatings = {};

// Initialize random ratings
products.forEach(product => {
    productRatings[product] = {
        rating: (Math.random() * 2 + 3).toFixed(1), // 3-5 stars
        count: Math.floor(Math.random() * 50) + 10
    };
});

let currentFilter = 'all';
let displayedProducts = 8; // Show first 8 products

// Initialize the page - Wait for components to load
function initializeApp() {
    console.log('Initializing app...');
    
    // Get DOM elements after components are loaded
    productsGrid = document.getElementById('productsGrid');
    testimonialsGrid = document.getElementById('testimonialsGrid');
    faqContainer = document.getElementById('faqContainer');
    blogGrid = document.getElementById('blogGrid');
    uploadArea = document.getElementById('uploadArea');
    fileInput = document.getElementById('fileInput');
    fileList = document.getElementById('fileList');
    
    // Render all content
    renderProducts();
    renderTestimonials();
    renderFAQs();
    renderBlogs();
    updateCart();
    setupEventListeners();
    
    // Initialize AOS if available
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100,
            easing: 'ease-in-out'
        });
    }
    
    // Add click handlers for menu items
    setTimeout(() => {
        document.querySelector('a[href="#quote"]')?.addEventListener('click', function(e) {
            e.preventDefault();
            openModal('quote');
        });
        
        document.querySelector('a[href="#my-account"]')?.addEventListener('click', function(e) {
            e.preventDefault();
            openModal('login');
        });
        
        // Mobile Menu Toggle
        document.querySelector('.mobile-menu')?.addEventListener('click', function() {
            const navLinks = document.querySelector('.nav-links');
            if (navLinks) {
                navLinks.classList.toggle('active');
            }
        });
        
        // Mobile dropdown toggle
        document.querySelectorAll('.dropdown').forEach(dropdown => {
            dropdown.addEventListener('click', function(e) {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    this.classList.toggle('active');
                }
            });
        });
        
        // Initialize price calculator listeners
        document.getElementById('paperSize')?.addEventListener('change', calculatePrice);
        document.getElementById('colorOption')?.addEventListener('change', calculatePrice);
        document.getElementById('paperType')?.addEventListener('change', calculatePrice);
        document.getElementById('quantity')?.addEventListener('input', calculatePrice);
    }, 500);
}

// Call initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Check if components are already loaded (via the loading script in index.html)
    setTimeout(() => {
        initializeApp();
    }, 1000); // Wait 1 second for components to load
});

// Also try to initialize when all resources are loaded
window.addEventListener('load', function() {
    setTimeout(() => {
        initializeApp();
    }, 500);
});



// Image mapping - manually map each product to its image file
const productImages = {
    "A2 Personalised Wall Calendar": "a2-calendar.jpg",
    "Wall Calendars Customizable A3 Monthly": "a3-calendar.jpg",
    "Fridge Calendars Customizable A5": "fridge-calendar.jpg",
    "DL Tent Calendars Customizable": "tent-calendar.jpg",
    "Digital Printing": "digital-printing.jpg",
    "Business Cards": "business-cards.jpg",
    "Folded Leaflets": "folded-leaflets.jpg",
    "Notepads": "notepads.jpg",
    "T-Shirt Sublimation": "tshirt-sublimation.jpg",
    "Large Format Printing": "large-format.jpg",
    "Alu Panel Printing": "alu-panel.jpg",
    "Correx Boards": "correx-boards.jpg",
    "T-Shirt Printing": "tshirt-printing.jpg",
    "Name Badges": "name-badges.jpg",
    "Mugs & Tumblers": "mugs-tumblers.jpg",
    "Banners": "banners.jpg",
    "Laser Engraving": "laser-engraving.jpg",
    "3D Letter Fabrication": "3d-letter.jpg",
    "Signage": "signage.jpg",
    "Sticker Printing": "sticker-printing.jpg",
    "Website Design": "website-design.jpg"
};

// Render Products in Modern Grid with Images
function renderProducts() {
    if (!productsGrid) {
        console.log('Products grid not found, retrying...');
        setTimeout(renderProducts, 500);
        return;
    }
    
    console.log('Rendering products with images...');
    productsGrid.innerHTML = '';
    
    let filteredProducts = products;
    if (currentFilter !== 'all') {
        filteredProducts = products.filter(p => productCategories[p] === currentFilter);
    }
    
    const productsToShow = filteredProducts.slice(0, displayedProducts);
    
    productsToShow.forEach((product, index) => {
        const price = Math.floor(Math.random() * 300) + 50;
        const oldPrice = Math.floor(price * 1.3);
        const rating = productRatings[product];
        const category = productCategories[product] || 'printing';
        const isNew = index < 3;
        const isHot = index > 10 && index < 14;
        
        // Get image filename from mapping
        const imageFile = productImages[product];
        
        // Icon based on category
        let icon = 'fa-print';
        if (category === 'calendars') icon = 'fa-calendar-alt';
        else if (category === 'apparel') icon = 'fa-tshirt';
        else if (category === 'signage') icon = 'fa-sign';
        else if (category === 'sublimation') icon = 'fa-mug-hot';
        else if (category === 'stationery') icon = 'fa-pen';
        else if (category === 'accessories') icon = 'fa-id-card';
        else if (category === 'specialty') icon = 'fa-fire';
        else if (category === 'services') icon = 'fa-laptop';
        
        const productCard = document.createElement('div');
        productCard.className = 'product-card-modern';
        productCard.setAttribute('data-category', category);
        productCard.setAttribute('data-aos', 'fade-up');
        productCard.setAttribute('data-aos-delay', (index * 50).toString());
        
        productCard.innerHTML = `
            <div class="product-badge ${isNew ? 'new' : ''} ${isHot ? 'hot' : ''}">
                ${isNew ? 'NEW' : isHot ? 'HOT' : 'SALE'}
            </div>
            <div class="product-image-wrapper">
                <img src="uploads/${imageFile}" 
                     alt="${product}"
                     onerror="this.style.display='none'; this.parentNode.querySelector('.product-image-fallback').style.display='flex';"
                     style="width: 100%; height: 100%; object-fit: cover; display: block;">
                <div class="product-image-fallback" style="display: none; width: 100%; height: 100%; background: linear-gradient(135deg, #f6f9fc, #e9f0f5); align-items: center; justify-content: center;">
                    <i class="fas ${icon}" style="font-size: 5rem; color: var(--primary-orange); opacity: 0.8;"></i>
                </div>
                <div class="product-overlay">
                    <button class="btn-quick-view" onclick="quickView('${product}')">
                        <i class="fas fa-eye"></i> Quick View
                    </button>
                </div>
            </div>
            <div class="product-content-modern">
                <span class="product-category">${category.charAt(0).toUpperCase() + category.slice(1)}</span>
                <h3>${product}</h3>
                <div class="product-rating">
                    <div class="stars">
                        ${'<i class="fas fa-star"></i>'.repeat(Math.floor(rating.rating))}
                        ${rating.rating % 1 !== 0 ? '<i class="fas fa-star-half-alt"></i>' : ''}
                    </div>
                    <span class="rating-count">(${rating.count} reviews)</span>
                </div>
                <div class="product-price-modern">
                    <span class="current-price">R${price}</span>
                    <span class="old-price">R${oldPrice}</span>
                    ${Math.random() > 0.7 ? '<span class="discount-badge-small">-20%</span>' : ''}
                </div>
                <div class="product-actions">
                    <button class="btn-add-to-cart" onclick="addToCart('${product}', ${price})">
                        <span>Add to Cart</span>
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                    <button class="btn-wishlist" onclick="addToWishlist('${product}', this)">
                        <i class="far fa-heart"></i>
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
    
    // Show "Load More" button if there are more products
    const loadMoreBtn = document.querySelector('.btn-load-more');
    if (loadMoreBtn) {
        if (filteredProducts.length > displayedProducts) {
            loadMoreBtn.style.display = 'inline-flex';
        } else {
            loadMoreBtn.style.display = 'none';
        }
    }
    
    // Refresh AOS
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
}

// Filter products
function filterProducts(category) {
    currentFilter = category;
    displayedProducts = 8; // Reset to first 8
    
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    renderProducts();
}

// Load more products
function loadMoreProducts() {
    displayedProducts += 4; // Load 4 more products
    
    // Animate button
    const btn = event.target.closest('.btn-load-more');
    if (btn) {
        btn.style.pointerEvents = 'none';
        const icon = btn.querySelector('i');
        if (icon) icon.classList.add('fa-spin');
        
        setTimeout(() => {
            renderProducts();
            btn.style.pointerEvents = 'auto';
            if (icon) icon.classList.remove('fa-spin');
        }, 500);
    }
}

// Add shadow to sticky header on scroll
window.addEventListener('scroll', function() {
    const stickyHeader = document.querySelector('.sticky-header');
    if (stickyHeader) {
        if (window.scrollY > 10) {
            stickyHeader.classList.add('scrolled');
        } else {
            stickyHeader.classList.remove('scrolled');
        }
    }
});

// Quick view function
function quickView(productName) {
    showNotification(`Quick view for ${productName}`, 'info');
}

// Wishlist function
function addToWishlist(productName, element) {
    showNotification(`${productName} added to wishlist!`, 'success');
    element.innerHTML = '<i class="fas fa-heart" style="color: #ff4757;"></i>';
}

// Render Testimonials
function renderTestimonials() {
    if (!testimonialsGrid) {
        console.log('Testimonials grid not found');
        return;
    }
    
    testimonialsGrid.innerHTML = '';
    testimonials.forEach(t => {
        const testimonialCard = document.createElement('div');
        testimonialCard.className = 'testimonial-card';
        testimonialCard.setAttribute('data-aos', 'fade-up');
        testimonialCard.innerHTML = `
            <div class="testimonial-header">
                <div class="testimonial-avatar">${t.initials}</div>
                <div class="testimonial-info">
                    <h4>${t.name}</h4>
                    <div class="testimonial-stars">
                        <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                    </div>
                </div>
            </div>
            <p class="testimonial-text">"${t.text}"</p>
            <div class="testimonial-date">${t.date}</div>
        `;
        testimonialsGrid.appendChild(testimonialCard);
    });
}

// Render FAQs
function renderFAQs() {
    if (!faqContainer) {
        console.log('FAQ container not found');
        return;
    }
    
    faqContainer.innerHTML = '';
    faqs.forEach((faq, index) => {
        const faqItem = document.createElement('div');
        faqItem.className = `faq-item ${index === 0 ? 'active' : ''}`;
        faqItem.setAttribute('data-aos', 'fade-up');
        faqItem.setAttribute('data-aos-delay', (index * 100).toString());
        faqItem.innerHTML = `
            <div class="faq-question" onclick="toggleFaq(this)">
                <h3>${faq.question}</h3>
                <i class="fas fa-chevron-down"></i>
            </div>
            <div class="faq-answer">
                ${faq.answer}
            </div>
        `;
        faqContainer.appendChild(faqItem);
    });
}

// ========================================
// WHATSAPP CHAT BOT FUNCTIONALITY
// ========================================

// Toggle WhatsApp panel
function toggleWhatsAppWidget() {
    const panel = document.getElementById('whatsappPanel');
    panel.classList.toggle('active');
    
    // Show options if panel is opened
    if (panel.classList.contains('active')) {
        setTimeout(() => {
            showOptions();
        }, 500);
    }
}

// Options configuration
const options = [
    {
        id: 'helpdesk',
        icon: 'fa-headset',
        text: '📞 Helpdesk Support',
        action: () => transferToHelpdesk()
    },
    {
        id: 'admin',
        icon: 'fa-user-tie',
        text: '👔 Talk to Admin',
        action: () => transferToAdmin()
    },
    {
        id: 'live',
        icon: 'fa-comments',
        text: '💬 Live Assistant',
        action: () => startLiveChat()
    },
    {
        id: 'order',
        icon: 'fa-box',
        text: '📦 Order Status',
        action: () => checkOrderStatus()
    },
    {
        id: 'quote',
        icon: 'fa-file-invoice',
        text: '💰 Request Quote',
        action: () => requestQuote()
    }
];

// Show options in the chat
function showOptions() {
    const optionsContainer = document.getElementById('optionsContainer');
    if (!optionsContainer) return;
    
    optionsContainer.innerHTML = '';
    
    options.forEach(option => {
        const button = document.createElement('button');
        button.className = 'option-button';
        button.setAttribute('onclick', option.action);
        button.innerHTML = `
            <i class="fas ${option.icon}"></i>
            <span>${option.text}</span>
        `;
        optionsContainer.appendChild(button);
    });
}

// Transfer to Helpdesk
function transferToHelpdesk() {
    showTypingIndicator();
    
    setTimeout(() => {
        hideTypingIndicator();
        addMessage('Transferring you to our helpdesk team. Please wait...', 'received');
        
        setTimeout(() => {
            addMessage('You can also reach us directly on WhatsApp: +27 68 962 7047', 'received');
            addMessage('Click here to start WhatsApp chat:', 'received');
            
            // Add WhatsApp direct link
            const waLink = document.createElement('a');
            waLink.href = 'https://wa.me/27689627047?text=Hello%20I%20need%20helpdesk%20support';
            waLink.target = '_blank';
            waLink.className = 'option-button';
            waLink.style.textDecoration = 'none';
            waLink.style.display = 'flex';
            waLink.innerHTML = `
                <i class="fab fa-whatsapp"></i>
                <span>Open WhatsApp Helpdesk</span>
            `;
            
            document.getElementById('optionsContainer').innerHTML = '';
            document.getElementById('optionsContainer').appendChild(waLink);
        }, 1500);
    }, 1000);
}

// Transfer to Admin
function transferToAdmin() {
    showTypingIndicator();
    
    setTimeout(() => {
        hideTypingIndicator();
        addMessage('Connecting you to an administrator...', 'received');
        
        setTimeout(() => {
            addMessage('Admin is currently available. Please wait a moment.', 'received');
            addMessage('You can also email admin directly: admin@webfastprinting.co.za', 'received');
            
            // Show transfer message
            const transferMsg = document.createElement('div');
            transferMsg.className = 'transfer-message';
            transferMsg.innerHTML = `
                <i class="fas fa-check-circle"></i>
                <span>Admin has been notified. They will respond shortly.</span>
            `;
            document.getElementById('whatsappMessages').appendChild(transferMsg);
            
            // Scroll to bottom
            scrollToBottom();
        }, 1500);
    }, 1000);
}

// Start Live Chat
function startLiveChat() {
    showTypingIndicator();
    
    setTimeout(() => {
        hideTypingIndicator();
        addMessage('Live assistant is ready to help you!', 'received');
        addMessage('Please tell us how we can assist you today:', 'received');
        
        // Enable input for live chat
        document.getElementById('whatsappInput').disabled = false;
        document.getElementById('whatsappInput').focus();
        document.getElementById('whatsappInput').placeholder = 'Type your message...';
        
        // Add quick replies
        showQuickReplies();
    }, 1000);
}

// Quick replies for live chat
function showQuickReplies() {
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    const quickReplies = [
        { text: '🖨️ Printing Services', action: 'getPrintingServices' },
        { text: '💰 Pricing', action: 'getPricing' },
        { text: '🚚 Delivery', action: 'getDelivery' },
        { text: '⏰ Turnaround Time', action: 'getTurnaround' }
    ];
    
    quickReplies.forEach(reply => {
        const button = document.createElement('button');
        button.className = 'option-button';
        button.setAttribute('onclick', `quickReply('${reply.text}')`);
        button.innerHTML = `<span>${reply.text}</span>`;
        optionsContainer.appendChild(button);
    });
}

// Quick reply handler
function quickReply(text) {
    addMessage(text, 'sent');
    showTypingIndicator();
    
    setTimeout(() => {
        hideTypingIndicator();
        
        // Response based on selection
        if (text.includes('Printing')) {
            addMessage('We offer various printing services including digital, offset, and large format printing. What specific service are you interested in?', 'received');
        } else if (text.includes('Pricing')) {
            addMessage('Pricing varies based on quantity and specifications. Could you provide more details about what you need?', 'received');
        } else if (text.includes('Delivery')) {
            addMessage('Free delivery on orders over R500! Standard delivery takes 2-3 business days.', 'received');
        } else if (text.includes('Turnaround')) {
            addMessage('Most orders are completed within 24-48 hours. Rush service available!', 'received');
        }
        
        // Keep quick replies visible
        showQuickReplies();
    }, 1000);
}

// Check Order Status
function checkOrderStatus() {
    addMessage('Please enter your order number:', 'received');
    
    // Change input behavior temporarily
    const input = document.getElementById('whatsappInput');
    input.placeholder = 'Enter order number...';
    input.dataset.mode = 'order';
}

// Request Quote
function requestQuote() {
    addMessage('Please tell us what you would like a quote for:', 'received');
    addMessage('(e.g., 500 business cards, A4 flyers, etc.)', 'received');
    
    const input = document.getElementById('whatsappInput');
    input.placeholder = 'Describe your quote request...';
    input.dataset.mode = 'quote';
}

// Handle input keypress
function handleInputKeypress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

// Send message function
function sendMessage() {
    const input = document.getElementById('whatsappInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message
    addMessage(message, 'sent');
    input.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    // Handle based on mode
    setTimeout(() => {
        hideTypingIndicator();
        
        const mode = input.dataset.mode || 'chat';
        
        if (mode === 'order') {
            // Order number entered
            addMessage(`Thank you! We're checking order #${message}`, 'received');
            setTimeout(() => {
                addMessage('Your order is being processed and will be ready for pickup on Friday.', 'received');
                input.dataset.mode = 'chat';
                input.placeholder = 'Type a message...';
                showOptions();
            }, 1500);
        } else if (mode === 'quote') {
            // Quote request
            addMessage('Thank you for your quote request!', 'received');
            setTimeout(() => {
                addMessage('A representative will contact you within 1 hour with a quote.', 'received');
                addMessage('You can also email your details to: sales@webfastprinting.co.za', 'received');
                input.dataset.mode = 'chat';
                input.placeholder = 'Type a message...';
                showOptions();
            }, 1500);
        } else {
            // General chat - automated responses
            setTimeout(() => {
                const responses = [
                    'Thank you for your message!',
                    'Great! Let me help you with that.',
                    'I understand. One moment please.',
                    'Thanks for reaching out to Webfast Printing!'
                ];
                const randomResponse = responses[Math.floor(Math.random() * responses.length)];
                addMessage(randomResponse, 'received');
            }, 1500);
        }
    }, 1000);
}

// Add message to chat
function addMessage(text, type) {
    const messagesContainer = document.getElementById('whatsappMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    
    const time = new Date();
    const timeString = `${time.getHours()}:${time.getMinutes().toString().padStart(2, '0')}`;
    
    messageDiv.innerHTML = `
        <div class="message-content">${text}</div>
        <span class="message-time">${timeString}</span>
    `;
    
    messagesContainer.appendChild(messageDiv);
    scrollToBottom();
}

// Show typing indicator
function showTypingIndicator() {
    document.getElementById('typingIndicator').style.display = 'flex';
    scrollToBottom();
}

// Hide typing indicator
function hideTypingIndicator() {
    document.getElementById('typingIndicator').style.display = 'none';
}

// Scroll to bottom of messages
function scrollToBottom() {
    const messagesContainer = document.getElementById('whatsappMessages');
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Initialize WhatsApp widget
function initWhatsAppWidget() {
    // Add event listener for input
    const input = document.getElementById('whatsappInput');
    if (input) {
        input.dataset.mode = 'chat';
    }
}

// Call init when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initWhatsAppWidget();
});

// Render Blogs
function renderBlogs() {
    if (!blogGrid) {
        console.log('Blog grid not found');
        return;
    }
    
    blogGrid.innerHTML = '';
    blogs.forEach((blog, index) => {
        const blogCard = document.createElement('div');
        blogCard.className = 'blog-card';
        blogCard.setAttribute('data-aos', 'fade-up');
        blogCard.setAttribute('data-aos-delay', (index * 100).toString());
        blogCard.innerHTML = `
            <div class="blog-image"></div>
            <div class="blog-content">
                <div class="blog-category">${blog.category}</div>
                <h3>${blog.title}</h3>
                <p>${blog.excerpt}</p>
                <a href="#" class="btn-read-more">Read More <i class="fas fa-arrow-right"></i></a>
            </div>
        `;
        blogGrid.appendChild(blogCard);
    });
}

// Cart Functions
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    if (cartSidebar) {
        cartSidebar.classList.toggle('open');
    }
}

function addToCart(productName, price) {
    cart.push({ name: productName, price: price });
    cartCount++;
    cartTotal += price;
    updateCart();
    showNotification(`${productName} added to cart!`, 'success');
    
    // Animate cart icon
    const cartIcon = document.querySelector('.nav-cart .cart-icon');
    if (cartIcon) {
        cartIcon.classList.add('cart-bump');
        setTimeout(() => cartIcon.classList.remove('cart-bump'), 300);
    }
}

function addToCartFromUpload() {
    if (uploadedFiles.length === 0) {
        showNotification('Please upload files first!', 'error');
        return;
    }
    
    const totalPriceElement = document.getElementById('totalPrice');
    if (!totalPriceElement) return;
    
    const totalPrice = parseFloat(totalPriceElement.textContent.replace('R', ''));
    const quantity = parseInt(document.getElementById('quantity')?.value) || 1;
    
    cart.push({ 
        name: `Print Job (${uploadedFiles.length} file${uploadedFiles.length > 1 ? 's' : ''})`, 
        price: totalPrice 
    });
    cartCount += quantity;
    cartTotal += totalPrice;
    updateCart();
    showNotification('Print job added to cart!', 'success');
}

function updateCart() {
    const cartCountElements = document.querySelectorAll('.cart-count');
    const cartTotalElements = document.querySelectorAll('.cart-total');
    const cartItems = document.getElementById('cartItems');
    const cartSubtotal = document.getElementById('cartSubtotal');
    
    cartCountElements.forEach(el => {
        if (el) el.textContent = cartCount;
    });
    
    cartTotalElements.forEach(el => {
        if (el) el.textContent = `R${cartTotal.toFixed(2)}`;
    });
    
    if (cartItems) {
        cartItems.innerHTML = '';
        if (cart.length === 0) {
            cartItems.innerHTML = '<div class="empty-cart-message"><i class="fas fa-shopping-cart"></i><p>Your cart is empty</p><button class="btn-continue-shopping" onclick="toggleCart()">Continue Shopping</button></div>';
        } else {
            cart.forEach((item, index) => {
                cartItems.innerHTML += `
                    <div class="cart-item">
                        <div class="cart-item-image">
                            <i class="fas fa-print"></i>
                        </div>
                        <div class="cart-item-details">
                            <h4>${item.name}</h4>
                            <div class="cart-item-price">R${item.price.toFixed(2)}</div>
                        </div>
                        <div class="cart-item-remove" onclick="removeFromCart(${index})">
                            <i class="fas fa-trash"></i>
                        </div>
                    </div>
                `;
            });
        }
    }
    
    if (cartSubtotal) {
        cartSubtotal.textContent = `R${cartTotal.toFixed(2)}`;
    }
}

function removeFromCart(index) {
    if (index >= 0 && index < cart.length) {
        cartTotal -= cart[index].price;
        cartCount--;
        cart.splice(index, 1);
        updateCart();
        showNotification('Item removed from cart!', 'info');
    }
}

function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    showNotification('Processing your order...', 'info');
    setTimeout(() => {
        showNotification('Order placed successfully! Thank you for shopping with Webfast Printing!', 'success');
        cart = [];
        cartCount = 0;
        cartTotal = 0;
        updateCart();
        toggleCart();
    }, 2000);
}

// File Upload Functions
function setupEventListeners() {
    if (uploadArea) {
        uploadArea.addEventListener('click', () => {
            if (fileInput) fileInput.click();
        });

        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.style.background = '#fff0e6';
            uploadArea.style.borderColor = '#ff8c2e';
        });

        uploadArea.addEventListener('dragleave', (e) => {
            e.preventDefault();
            uploadArea.style.background = '#ffffff';
            uploadArea.style.borderColor = '#ff6b00';
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.style.background = '#ffffff';
            uploadArea.style.borderColor = '#ff6b00';
            const files = e.dataTransfer.files;
            handleFiles(files);
        });
    }

    if (fileInput) {
        fileInput.addEventListener('change', (e) => {
            handleFiles(e.target.files);
        });
    }
}

function handleFiles(files) {
    if (!files) return;
    
    for (let file of files) {
        if (file.size > 100 * 1024 * 1024) {
            showNotification('File too large! Max size: 100MB', 'error');
            continue;
        }
        
        const fileExt = file.name.split('.').pop().toLowerCase();
        const allowedExts = ['pdf', 'jpg', 'jpeg', 'png', 'doc', 'docx', 'ai', 'eps', 'svg'];
        
        if (!allowedExts.includes(fileExt)) {
            showNotification('File type not supported!', 'error');
            continue;
        }
        
        uploadedFiles.push(file);
        displayFile(file);
    }
}

function displayFile(file) {
    if (!fileList) return;
    
    const fileItem = document.createElement('div');
    fileItem.className = 'file-item';
    fileItem.innerHTML = `
        <div>
            <i class="fas fa-file"></i>
            <span>${file.name}</span>
            <small>(${(file.size / 1024 / 1024).toFixed(2)} MB)</small>
        </div>
        <div>
            <button onclick="removeFile('${file.name}')" style="background:none; border:none; color:#f44336; cursor:pointer;">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;
    fileList.appendChild(fileItem);
    calculatePrice();
}

function removeFile(fileName) {
    uploadedFiles = uploadedFiles.filter(file => file.name !== fileName);
    const fileItems = document.querySelectorAll('.file-item');
    fileItems.forEach(item => {
        if (item.querySelector('span').textContent.includes(fileName)) {
            item.remove();
        }
    });
    calculatePrice();
    showNotification('File removed!', 'info');
}

// Price Calculator
function calculatePrice() {
    const paperSize = document.getElementById('paperSize')?.value || 'a4';
    const colorOption = document.getElementById('colorOption')?.value || 'bw';
    const paperType = document.getElementById('paperType')?.value || 'standard';
    const quantity = parseInt(document.getElementById('quantity')?.value) || 1;
    
    let basePrice = 0;
    switch(paperSize) {
        case 'a4': basePrice = 5; break;
        case 'a3': basePrice = 10; break;
        case 'a2': basePrice = 20; break;
        case 'a1': basePrice = 35; break;
        case 'a0': basePrice = 50; break;
        default: basePrice = 5;
    }
    
    let colorPrice = colorOption === 'bw' ? 2 : 5;
    
    let paperPrice = 0;
    switch(paperType) {
        case 'glossy': paperPrice = 3; break;
        case 'cardstock': paperPrice = 5; break;
        case 'vinyl': paperPrice = 15; break;
        default: paperPrice = 0;
    }
    
    const fileCount = uploadedFiles.length || 1;
    const total = (basePrice + colorPrice + paperPrice) * quantity * fileCount;
    const totalElement = document.getElementById('totalPrice');
    if (totalElement) {
        totalElement.textContent = `R${total.toFixed(2)}`;
    }
}

// FAQ Toggle
function toggleFaq(element) {
    const faqItem = element.closest('.faq-item');
    if (faqItem) {
        faqItem.classList.toggle('active');
    }
}

// Modal Functions
function openModal(type) {
    const modal = document.getElementById(`${type}Modal`);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(type) {
    const modal = document.getElementById(`${type}Modal`);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail')?.value;
    const password = document.getElementById('loginPassword')?.value;
    
    if (email && password) {
        showNotification(`Welcome back, ${email}!`, 'success');
        closeModal('login');
    } else {
        showNotification('Please fill in all fields', 'error');
    }
}

function handleQuote(event) {
    event.preventDefault();
    showNotification('Quote request submitted successfully! We\'ll contact you within 24 hours.', 'success');
    closeModal('quote');
}

function switchToRegister() {
    showNotification('Registration form would open here', 'info');
}

// Notification System
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Scroll Functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modals = document.getElementsByClassName('modal');
    for (let modal of modals) {
        if (event.target == modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }
}

// Active link highlighting
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionBottom = sectionTop + section.offsetHeight;
        const scroll = window.scrollY;
        
        if (scroll >= sectionTop && scroll < sectionBottom) {
            const id = section.getAttribute('id');
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const modals = document.getElementsByClassName('modal');
        for (let modal of modals) {
            modal.style.display = 'none';
        }
        document.body.style.overflow = 'auto';
        document.getElementById('cartSidebar')?.classList.remove('open');
    }
});

// Add cart bump animation
const style = document.createElement('style');
style.textContent = `
    .cart-bump {
        animation: bump 0.3s ease-out;
    }
    
    @keyframes bump {
        0% { transform: scale(1); }
        50% { transform: scale(1.2); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);