// Enhanced Navratri data with vibrant colors
const navdurgaData = {
  "1": {
    "name": "Shailaputri",
    "day": "Day 1",
    "color": "Golden Yellow",
    "gradientStart": "#FBBF24",
    "gradientEnd": "#F59E0B",
    "mantra": "ॐ देवी शैलपुत्र्यै नमः",
    "mantraEng": "Om Devi Shailputryai Namah",
    "story": "The first form of Goddess Durga, known as the daughter of the mountains. She represents purity, strength and courage. Born to King Himavat, she carries a trident and lotus, riding the sacred bull Nandi.",
    "significance": "Worshipping Shailaputri brings stability, spiritual strength, and courage to face life's challenges.",
    "offerings": "Pure ghee for good health and prosperity"
  },
  "2": {
    "name": "Brahmacharini",
    "day": "Day 2", 
    "color": "Emerald Green",
    "gradientStart": "#10B981",
    "gradientEnd": "#059669",
    "mantra": "ॐ देवी ब्रह्मचारिण्यै नमः",
    "mantraEng": "Om Devi Brahmacharinyai Namah",
    "story": "The goddess of penance and devotion, representing spiritual knowledge and austerity. She followed an extremely difficult path of discipline to marry Lord Shiva.",
    "significance": "Enhances wisdom, inner peace, and self-discipline. Helps devotees achieve their goals through dedication.",
    "offerings": "Sugar and fruits to improve intellect and health"
  },
  "3": {
    "name": "Chandraghanta",
    "day": "Day 3",
    "color": "Silver Grey",
    "gradientStart": "#6B7280",
    "gradientEnd": "#4B5563",
    "mantra": "ॐ देवी चन्द्रघण्टायै नमः",
    "mantraEng": "Om Devi Chandraghantayai Namah",
    "story": "The warrior goddess with a half-moon shaped like a bell on her forehead. Known as Ranachandi, she's always ready for battle against demons.",
    "significance": "Eliminates fear, negativity, and protects devotees from evil forces. Brings peace and courage.",
    "offerings": "Milk products to bring harmony and balance"
  },
  "4": {
    "name": "Kushmanda",
    "day": "Day 4",
    "color": "Vibrant Orange",
    "gradientStart": "#F97316",
    "gradientEnd": "#EA580C",
    "mantra": "ॐ देवी कूष्माण्डायै नमः",
    "mantraEng": "Om Devi Kushmandayai Namah",
    "story": "Known as the goddess of the cosmic egg, she created the universe with her divine smile. Her radiance brings light to the darkest corners of the cosmos.",
    "significance": "Grants health, wealth, and strength. Represents the creative energy of the universe.",
    "offerings": "Malpua (sweet pancakes) and red flowers"
  },
  "5": {
    "name": "Skandamata",
    "day": "Day 5",
    "color": "Pure White",
    "gradientStart": "#FFFFFF",
    "gradientEnd": "#F8FAFC",
    "mantra": "ॐ देवी स्कन्दमातायै नमः",
    "mantraEng": "Om Devi Skandamatayai Namah",
    "story": "The mother of Lord Kartikeya, goddess of motherhood and children. She holds her six-headed infant son on her lap while seated on a lion.",
    "significance": "Blesses devotees with wisdom, prosperity, and salvation. Protects children and grants motherly love.",
    "offerings": "Banana and yellow flowers"
  },
  "6": {
    "name": "Katyayani", 
    "day": "Day 6",
    "color": "Deep Red",
    "gradientStart": "#DC2626",
    "gradientEnd": "#B91C1C",
    "mantra": "ॐ देवी कात्यायन्यै नमः",
    "mantraEng": "Om Devi Katyayanyai Namah",
    "story": "The fierce warrior goddess born from the combined anger of all gods to defeat the demon Mahishasura. She represents the power to destroy evil.",
    "significance": "Removes obstacles, grants courage, and helps overcome enemies. Especially worshipped by unmarried women.",
    "offerings": "Honey and red flowers"
  },
  "7": {
    "name": "Kalaratri",
    "day": "Day 7", 
    "color": "Royal Blue",
    "gradientStart": "#1E40AF",
    "gradientEnd": "#1E3A8A",
    "mantra": "ॐ देवी कालरात्र्यै नमः",
    "mantraEng": "Om Devi Kalaratryai Namah",
    "story": "The fiercest form of Durga, destroyer of darkness and ignorance. She rides a donkey and destroys all evil forces with her fierce appearance.",
    "significance": "Eliminates fear, negative energies, and evil spirits. Grants fearlessness and protection.",
    "offerings": "Jaggery and dark sesame seeds"
  },
  "8": {
    "name": "Mahagauri",
    "day": "Day 8",
    "color": "Divine Pink",
    "gradientStart": "#EC4899",
    "gradientEnd": "#DB2777",
    "mantra": "ॐ देवी महागौर्यै नमः",
    "mantraEng": "Om Devi Mahagauryai Namah",
    "story": "The goddess of beauty, purity, and forgiveness. After intense penance, her dark complexion turned fair and radiant, symbolizing purification.",
    "significance": "Grants peace, prosperity, and fulfills desires. Removes sins and purifies the soul.",
    "offerings": "Coconut and white sweets"
  },
  "9": {
    "name": "Siddhidhatri",
    "day": "Day 9",
    "color": "Royal Purple",
    "gradientStart": "#7C3AED",
    "gradientEnd": "#6D28D9",
    "mantra": "ॐ देवी सिद्धिदात्र्यै नमः",
    "mantraEng": "Om Devi Siddhidhatryai Namah",
    "story": "The goddess of supernatural powers and achievements. Seated on a lotus, she grants all siddhis (divine powers) and represents supreme Mahashakti.",
    "significance": "Bestows wisdom, spiritual powers, and ultimate liberation. Fulfills all desires and grants moksha.",
    "offerings": "Sesame seeds and purple flowers"
  }
};

// Share platform configurations
const sharePlatforms = {
  whatsapp: {
    name: "WhatsApp",
    url: "https://wa.me/?text=",
    color: "#25D366"
  },
  facebook: {
    name: "Facebook", 
    url: "https://www.facebook.com/sharer/sharer.php?u=",
    color: "#1877F2"
  },
  twitter: {
    name: "Twitter",
    url: "https://twitter.com/intent/tweet?url=",
    color: "#1DA1F2"
  },
  email: {
    name: "Email",
    url: "mailto:?subject=Happy Navratri - Divine Celebration&body=",
    color: "#EA4335"
  }
};

// Global variables
let currentDeviId = null;
let qrCodeGenerated = false;
let canvasCache = new Map(); // Cache for generated canvases

// Initialize application
function initializeApp() {
    console.log('🪔 Initializing Enhanced Navratri App with PNG Generation...');
    
    try {
        initializeSplashScreen();
        initializeNavigation();
        initializeDeviCards();
        initializeModal();
        initializeShareFunctionality();
        initializeDownloadFunctionality();
        initializeWebsiteSharing();
        initializeScrollAnimations();
        
        // Initialize QR code after a short delay to ensure library is loaded
        setTimeout(() => {
            generateQRCode();
        }, 2000);
        
        console.log('✨ App initialized successfully with PNG generation!');
    } catch (error) {
        console.error('❌ Error initializing app:', error);
        handleError(error);
    }
}

// Canvas-based PNG card generation
function generateGoddessCard(goddessData) {
    console.log('🎨 Generating PNG card for:', goddessData.name);
    
    // Create high-resolution canvas
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext('2d');
    
    // Enable high-quality rendering
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.textRenderingOptimization = 'optimizeQuality';
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Create gradient background
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, goddessData.gradientStart);
    gradient.addColorStop(1, goddessData.gradientEnd);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add subtle pattern overlay
    ctx.globalAlpha = 0.1;
    createPatternOverlay(ctx, canvas.width, canvas.height);
    ctx.globalAlpha = 1.0;
    
    // Draw decorative border
    drawDecorativeBorder(ctx, canvas.width, canvas.height);
    
    // Draw header section
    drawHeaderSection(ctx, goddessData, canvas.width);
    
    // Draw content sections
    drawContentSections(ctx, goddessData, canvas.width, canvas.height);
    
    // Draw footer decorative elements
    drawFooterDecorations(ctx, canvas.width, canvas.height);
    
    // Add watermark
    drawWatermark(ctx, canvas.width, canvas.height);
    
    return canvas;
}

function createPatternOverlay(ctx, width, height) {
    // Create mandala-inspired pattern
    const patternSize = 60;
    for (let x = 0; x < width; x += patternSize) {
        for (let y = 0; y < height; y += patternSize) {
            ctx.save();
            ctx.translate(x + patternSize/2, y + patternSize/2);
            
            // Draw lotus pattern
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 1;
            ctx.beginPath();
            for (let i = 0; i < 8; i++) {
                ctx.rotate(Math.PI / 4);
                ctx.moveTo(0, 0);
                ctx.lineTo(15, 0);
                ctx.stroke();
            }
            ctx.restore();
        }
    }
}

function drawDecorativeBorder(ctx, width, height) {
    const borderWidth = 12;
    const margin = 30;
    
    // Outer border
    const borderGradient = ctx.createLinearGradient(0, 0, width, height);
    borderGradient.addColorStop(0, '#FFD700');
    borderGradient.addColorStop(0.5, '#FF8C00');
    borderGradient.addColorStop(1, '#FFD700');
    
    ctx.strokeStyle = borderGradient;
    ctx.lineWidth = borderWidth;
    ctx.strokeRect(margin, margin, width - 2*margin, height - 2*margin);
    
    // Inner decorative line
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.strokeRect(margin + borderWidth + 5, margin + borderWidth + 5, 
                  width - 2*(margin + borderWidth + 5), height - 2*(margin + borderWidth + 5));
    
    // Corner decorations
    drawCornerDecorations(ctx, margin, borderWidth);
}

function drawCornerDecorations(ctx, margin, borderWidth) {
    const cornerSize = 40;
    const corners = [
        {x: margin + borderWidth + 20, y: margin + borderWidth + 20},
        {x: 1080 - margin - borderWidth - 20, y: margin + borderWidth + 20},
        {x: margin + borderWidth + 20, y: 1350 - margin - borderWidth - 20},
        {x: 1080 - margin - borderWidth - 20, y: 1350 - margin - borderWidth - 20}
    ];
    
    corners.forEach(corner => {
        ctx.save();
        ctx.translate(corner.x, corner.y);
        
        // Draw lotus symbol
        ctx.fillStyle = '#FFD700';
        ctx.font = `${cornerSize}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🪷', 0, 0);
        
        ctx.restore();
    });
}

function drawHeaderSection(ctx, goddessData, width) {
    const headerY = 120;
    const headerHeight = 200;
    
    // Header background with transparency
    ctx.save();
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.fillRect(60, headerY, width - 120, headerHeight);
    ctx.restore();
    
    // Goddess name
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 72px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.strokeText(goddessData.name, width/2, headerY + 60);
    ctx.fillText(goddessData.name, width/2, headerY + 60);
    
    // Day badge
    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 36px sans-serif';
    ctx.fillText(goddessData.day, width/2, headerY + 120);
    
    // Color theme
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '28px sans-serif';
    ctx.fillText(`Sacred Color: ${goddessData.color}`, width/2, headerY + 160);
    
    // Decorative divider
    const dividerY = headerY + headerHeight + 20;
    ctx.strokeStyle = '#FFD700';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(width/2 - 100, dividerY);
    ctx.lineTo(width/2 + 100, dividerY);
    ctx.stroke();
}

function drawContentSections(ctx, goddessData, width, height) {
    const startY = 380;
    const sectionSpacing = 180;
    const margin = 80;
    
    // Section configurations
    const sections = [
        {
            title: '🕉️ Sacred Mantra',
            content: goddessData.mantra,
            englishContent: goddessData.mantraEng,
            y: startY,
            titleSize: 32,
            contentSize: 36,
            englishSize: 24
        },
        {
            title: '📖 Divine Story',
            content: goddessData.story,
            y: startY + sectionSpacing,
            titleSize: 32,
            contentSize: 22,
            maxWidth: width - 160
        },
        {
            title: '🌟 Spiritual Significance',
            content: goddessData.significance,
            y: startY + sectionSpacing * 2,
            titleSize: 32,
            contentSize: 22,
            maxWidth: width - 160
        },
        {
            title: '🙏 Traditional Offerings',
            content: goddessData.offerings,
            y: startY + sectionSpacing * 3,
            titleSize: 32,
            contentSize: 24,
            maxWidth: width - 160
        }
    ];
    
    sections.forEach(section => {
        drawSection(ctx, section, margin, width);
    });
}

function drawSection(ctx, section, margin, width) {
    // Section title
    ctx.fillStyle = '#FFD700';
    ctx.font = `bold ${section.titleSize}px sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(section.title, margin, section.y);
    
    // Section content
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `${section.contentSize}px sans-serif`;
    
    if (section.maxWidth) {
        // Multi-line text wrapping
        wrapText(ctx, section.content, margin, section.y + 50, section.maxWidth, section.contentSize + 8);
    } else {
        // Single line text
        ctx.textAlign = 'center';
        ctx.fillText(section.content, width/2, section.y + 50);
        
        // English translation if available
        if (section.englishContent) {
            ctx.font = `${section.englishSize}px sans-serif`;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            ctx.fillText(section.englishContent, width/2, section.y + 95);
        }
    }
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';
    let currentY = y;
    
    for (let i = 0; i < words.length; i++) {
        const testLine = line + words[i] + ' ';
        const metrics = ctx.measureText(testLine);
        const testWidth = metrics.width;
        
        if (testWidth > maxWidth && i > 0) {
            ctx.fillText(line, x, currentY);
            line = words[i] + ' ';
            currentY += lineHeight;
        } else {
            line = testLine;
        }
    }
    ctx.fillText(line, x, currentY);
}

function drawFooterDecorations(ctx, width, height) {
    const footerY = height - 150;
    
    // Decorative symbols
    const symbols = ['🪔', '🌺', '🕉️', '🌺', '🪔'];
    const symbolSpacing = (width - 160) / (symbols.length - 1);
    
    ctx.font = '48px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    symbols.forEach((symbol, index) => {
        const x = 80 + (index * symbolSpacing);
        
        // Glow effect
        ctx.save();
        ctx.shadowColor = '#FFD700';
        ctx.shadowBlur = 10;
        ctx.fillStyle = '#FFD700';
        ctx.fillText(symbol, x, footerY);
        ctx.restore();
    });
    
    // Bottom decorative line
    ctx.strokeStyle = '#FFD700';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(80, footerY + 40);
    ctx.lineTo(width - 80, footerY + 40);
    ctx.stroke();
}

function drawWatermark(ctx, width, height) {
    ctx.save();
    ctx.globalAlpha = 0.3;
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 24px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✨ Happy Navratri ✨', width/2, height - 50);
    ctx.restore();
}

// Enhanced splash screen
function initializeSplashScreen() {
    const splashScreen = document.getElementById('splashScreen');
    if (splashScreen) {
        console.log('🌟 Setting up enhanced splash screen...');
        
        // Add particle animation
        createParticleAnimation();
        
        setTimeout(() => {
            splashScreen.style.display = 'none';
            document.body.style.overflow = 'auto';
            showFloatingNav();
        }, 4000);
    }
}

function createParticleAnimation() {
    const particles = document.querySelectorAll('.particle');
    particles.forEach((particle, index) => {
        particle.style.animationDelay = `${index * 0.6}s`;
        particle.style.left = `${10 + index * 20}%`;
    });
}

// Enhanced navigation
function initializeNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    console.log('🧭 Setting up enhanced navigation...');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const isHidden = navMenu.classList.contains('nav-menu-hidden');
            if (isHidden) {
                navMenu.classList.remove('nav-menu-hidden');
                navToggle.style.transform = 'scale(1.1) rotate(180deg)';
            } else {
                navMenu.classList.add('nav-menu-hidden');
                navToggle.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    }
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetSection = link.getAttribute('data-section');
            scrollToSection(targetSection);
            
            if (navMenu) {
                navMenu.classList.add('nav-menu-hidden');
                if (navToggle) {
                    navToggle.style.transform = 'scale(1) rotate(0deg)';
                }
            }
        });
    });

    document.addEventListener('click', (e) => {
        const floatingNav = document.getElementById('floatingNav');
        if (floatingNav && navMenu && !floatingNav.contains(e.target)) {
            navMenu.classList.add('nav-menu-hidden');
            if (navToggle) {
                navToggle.style.transform = 'scale(1) rotate(0deg)';
            }
        }
    });
}

function showFloatingNav() {
    const floatingNav = document.getElementById('floatingNav');
    if (floatingNav) {
        setTimeout(() => {
            floatingNav.classList.add('visible');
        }, 1000);
    }
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Enhanced devi cards with proper event handling
function initializeDeviCards() {
    const deviCards = document.querySelectorAll('.devi-card');
    console.log('🕉️ Setting up enhanced devi cards...', deviCards.length);
    
    deviCards.forEach((card, index) => {
        const deviId = card.getAttribute('data-devi');
        console.log(`Setting up card ${index + 1} with devi ID: ${deviId}`);
        
        if (!deviId) {
            console.error(`❌ Missing data-devi attribute for card ${index + 1}`);
            return;
        }
        
        // Verify goddess data exists
        if (!navdurgaData[deviId]) {
            console.error(`❌ No data found for goddess ID: ${deviId}`);
            return;
        }
        
        // Main card click handler - use proper event delegation
        card.addEventListener('click', function(e) {
            // Don't open modal if download button was clicked
            if (e.target.closest('.download-btn')) {
                e.stopPropagation();
                return;
            }
            
            console.log(`🔍 Clicked devi card ${deviId}`);
            openDeviModal(deviId);
        });

        // Enhanced hover effects
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-15px) scale(1.02)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
}

function openDeviModal(deviId) {
    console.log(`🔍 Opening modal for devi ${deviId}`);
    const deviModal = document.getElementById('deviModal');
    currentDeviId = deviId;
    const deviData = navdurgaData[deviId];
    
    if (!deviData) {
        console.error('❌ Devi data not found for ID:', deviId);
        showNotification('❌ Goddess information not found!');
        return;
    }
    
    if (!deviModal) {
        console.error('❌ Modal element not found');
        showNotification('❌ Modal not available!');
        return;
    }

    console.log('📝 Populating modal with data for:', deviData.name);

    // Populate modal content safely with error checking
    try {
        const modalTitle = document.getElementById('modalTitle');
        const modalDay = document.getElementById('modalDay');
        const modalColor = document.getElementById('modalColor');
        const modalMantra = document.getElementById('modalMantra');
        const modalStory = document.getElementById('modalStory');
        const modalSignificance = document.getElementById('modalSignificance');
        const modalOfferings = document.getElementById('modalOfferings');

        if (modalTitle) modalTitle.textContent = deviData.name;
        if (modalDay) modalDay.textContent = deviData.day;
        if (modalColor) modalColor.textContent = deviData.color;
        if (modalMantra) modalMantra.textContent = deviData.mantra;
        if (modalStory) modalStory.textContent = deviData.story;
        if (modalSignificance) modalSignificance.textContent = deviData.significance;
        if (modalOfferings) modalOfferings.textContent = deviData.offerings;

        // Set modal header background based on goddess colors
        const modalHeader = deviModal.querySelector('.modal-header');
        if (modalHeader && deviData.gradientStart) {
            modalHeader.style.background = `linear-gradient(135deg, ${deviData.gradientStart}, ${deviData.gradientEnd})`;
            modalHeader.style.opacity = '0.9';
        }

        // Show modal
        console.log('👁️ Showing modal...');
        deviModal.classList.remove('modal-hidden');
        document.body.style.overflow = 'hidden';
        
        showNotification(`✨ ${deviData.name} information opened!`);
        console.log('✅ Modal opened successfully');
        
    } catch (error) {
        console.error('❌ Error populating modal:', error);
        showNotification('❌ Error opening goddess information!');
    }
}

// Enhanced modal functionality
function initializeModal() {
    const deviModal = document.getElementById('deviModal');
    const modalClose = document.getElementById('modalClose');
    const modalOverlay = document.getElementById('modalOverlay');
    const shareCardBtn = document.getElementById('shareCard');
    const downloadCardBtn = document.getElementById('downloadCard');
    
    console.log('📱 Setting up enhanced modal...', {
        deviModal: !!deviModal,
        modalClose: !!modalClose,
        modalOverlay: !!modalOverlay,
        shareCardBtn: !!shareCardBtn,
        downloadCardBtn: !!downloadCardBtn
    });

    if (modalClose) {
        modalClose.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('❌ Close button clicked');
            closeModal();
        });
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('🔳 Overlay clicked');
            closeModal();
        });
    }
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && deviModal && !deviModal.classList.contains('modal-hidden')) {
            console.log('⌨️ Escape key pressed');
            closeModal();
        }
    });

    if (shareCardBtn) {
        shareCardBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('📤 Share card clicked');
            shareDeviCard();
        });
    }

    if (downloadCardBtn) {
        downloadCardBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('📥 Download card clicked');
            if (currentDeviId) {
                downloadDeviCard(currentDeviId);
            } else {
                showNotification('❌ No goddess selected for download!');
            }
        });
    }
}

function closeModal() {
    const deviModal = document.getElementById('deviModal');
    if (deviModal) {
        console.log('🚪 Closing modal');
        deviModal.classList.add('modal-hidden');
        document.body.style.overflow = 'auto';
        currentDeviId = null;
    }
}

function shareDeviCard() {
    if (!currentDeviId) {
        console.warn('⚠️ No current devi selected');
        showNotification('❌ No goddess selected to share!');
        return;
    }
    
    const deviData = navdurgaData[currentDeviId];
    const shareText = `🕉️ ${deviData.name} - ${deviData.day} of Navratri\n\n` +
                     `Mantra: ${deviData.mantra}\n\n` +
                     `${deviData.significance}\n\n` +
                     `Happy Navratri! 🪔\n\n${window.location.href}`;
    
    if (navigator.share) {
        navigator.share({
            title: `${deviData.name} - Navratri`,
            text: shareText,
            url: window.location.href
        }).catch(console.error);
    } else {
        copyToClipboard(shareText);
        showNotification('📋 Card content copied to clipboard!');
    }
}

// PNG Download functionality with better error handling
function initializeDownloadFunctionality() {
    console.log('📥 Setting up PNG download functionality...');
    
    // Individual goddess download buttons
    const downloadBtns = document.querySelectorAll('.download-btn');
    console.log(`Found ${downloadBtns.length} download buttons`);
    
    downloadBtns.forEach((btn, index) => {
        const deviId = btn.getAttribute('data-devi');
        console.log(`Setting up PNG download button ${index + 1} for devi ${deviId}`);
        
        if (!deviId) {
            console.error(`❌ Missing data-devi attribute for download button ${index + 1}`);
            return;
        }
        
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log(`📥 PNG Download button clicked for devi ${deviId}`);
            downloadDeviCard(deviId);
        });
    });

    // Download all button
    const downloadAllBtn = document.getElementById('downloadAllBtn');
    if (downloadAllBtn) {
        downloadAllBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('📥 Download all PNG images clicked');
            downloadAllImages();
        });
    } else {
        console.error('❌ Download All button not found');
    }
}

function downloadDeviCard(deviId) {
    console.log(`🎨 Generating PNG card for Devi ${deviId}`);
    
    // Show loading state on the specific button
    const btn = document.querySelector(`[data-devi="${deviId}"] .download-btn`);
    const modalBtn = document.getElementById('downloadCard');
    
    if (btn) {
        btn.classList.add('loading');
        btn.textContent = '⏳';
    }
    
    if (modalBtn && currentDeviId === deviId) {
        modalBtn.classList.add('loading');
        modalBtn.textContent = '🎨 Creating PNG...';
    }
    
    showNotification(`🎨 Creating beautiful PNG card for ${navdurgaData[deviId]?.name || 'goddess'}...`);
    
    const deviData = navdurgaData[deviId];
    if (!deviData) {
        console.error('❌ Devi data not found for download');
        showNotification('❌ Error: Goddess data not found');
        resetButtons(btn, modalBtn);
        return;
    }

    // Generate PNG card using canvas with delay for UI feedback
    setTimeout(() => {
        try {
            const canvas = generateGoddessCard(deviData);
            
            // Convert canvas to blob and download
            canvas.toBlob((blob) => {
                if (blob) {
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `${deviData.name}-Navratri-Card.png`;
                    a.style.display = 'none';
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    URL.revokeObjectURL(url);
                    
                    showNotification(`✅ ${deviData.name} PNG card downloaded successfully!`);
                    console.log(`✅ PNG downloaded for ${deviData.name}`);
                } else {
                    console.error('❌ Failed to create blob from canvas');
                    showNotification('❌ Failed to generate PNG. Please try again.');
                }
                
                resetButtons(btn, modalBtn);
            }, 'image/png', 0.95);
            
        } catch (error) {
            console.error('❌ PNG generation failed:', error);
            showNotification('❌ PNG generation failed. Please try again.');
            resetButtons(btn, modalBtn);
        }
    }, 100);
}

function resetButtons(btn, modalBtn) {
    if (btn) {
        btn.classList.remove('loading');
        btn.textContent = '📥';
    }
    
    if (modalBtn) {
        modalBtn.classList.remove('loading');
        modalBtn.textContent = '🎨 Download PNG Card';
    }
}

function downloadAllImages() {
    console.log('📥 Downloading all goddess PNG cards...');
    
    const downloadAllBtn = document.getElementById('downloadAllBtn');
    if (downloadAllBtn) {
        downloadAllBtn.classList.add('loading');
        downloadAllBtn.textContent = '🎨 Creating All PNGs...';
    }
    
    showNotification('🎨 Creating all PNG cards... This may take a moment...');
    
    let completed = 0;
    const total = Object.keys(navdurgaData).length;
    
    // Generate all cards with staggered timing to prevent browser overload
    Object.keys(navdurgaData).forEach((id, index) => {
        setTimeout(() => {
            const deviData = navdurgaData[id];
            try {
                const canvas = generateGoddessCard(deviData);
                
                canvas.toBlob((blob) => {
                    if (blob) {
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `${deviData.name}-Navratri-Card.png`;
                        a.style.display = 'none';
                        document.body.appendChild(a);
                        a.click();
                        document.body.removeChild(a);
                        URL.revokeObjectURL(url);
                        
                        console.log(`✅ Downloaded PNG for ${deviData.name}`);
                    }
                    
                    completed++;
                    if (completed === total) {
                        showNotification(`✅ All ${total} PNG cards downloaded successfully!`);
                        if (downloadAllBtn) {
                            downloadAllBtn.classList.remove('loading');
                            downloadAllBtn.textContent = '🎨 Download All PNG Cards';
                        }
                        console.log('✅ All PNG cards completed');
                    } else {
                        showNotification(`📥 Downloaded ${completed}/${total} PNG cards...`);
                    }
                }, 'image/png', 0.95);
                
            } catch (error) {
                console.error(`❌ Failed to generate PNG for ${deviData.name}:`, error);
                completed++;
                if (completed === total && downloadAllBtn) {
                    downloadAllBtn.classList.remove('loading');
                    downloadAllBtn.textContent = '🎨 Download All PNG Cards';
                    showNotification(`⚠️ Completed with ${total - completed} errors`);
                }
            }
        }, index * 800); // Increased delay to prevent browser overload
    });
}

// Enhanced share functionality
function initializeShareFunctionality() {
    const generateGreetingBtn = document.getElementById('generateGreeting');
    const downloadGreetingCardBtn = document.getElementById('downloadGreetingCard');
    const shareGreetingWhatsAppBtn = document.getElementById('shareGreetingWhatsApp');
    const userNameInput = document.getElementById('userName');
    
    console.log('🎉 Setting up enhanced share functionality...');

    if (userNameInput) {
        userNameInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                generatePersonalGreeting();
            }
        });
    }

    if (generateGreetingBtn) {
        generateGreetingBtn.addEventListener('click', function(e) {
            e.preventDefault();
            generatePersonalGreeting();
        });
    }

    if (downloadGreetingCardBtn) {
        downloadGreetingCardBtn.addEventListener('click', function(e) {
            e.preventDefault();
            downloadPersonalGreeting();
        });
    }

    if (shareGreetingWhatsAppBtn) {
        shareGreetingWhatsAppBtn.addEventListener('click', function(e) {
            e.preventDefault();
            shareGreetingOnWhatsApp();
        });
    }
}

function generatePersonalGreeting() {
    const userNameInput = document.getElementById('userName');
    const greetingPreview = document.getElementById('greetingPreview');
    const greetingNameElement = document.getElementById('greetingName');
    
    if (!userNameInput) {
        showNotification('❌ Input field error. Please refresh the page.');
        return;
    }
    
    const userName = userNameInput.value.trim();
    
    if (!userName) {
        showNotification('Please enter your name first! 📝');
        userNameInput.focus();
        return;
    }

    if (greetingNameElement) {
        greetingNameElement.textContent = userName;
    }

    if (greetingPreview) {
        greetingPreview.classList.remove('greeting-hidden');
        
        setTimeout(() => {
            greetingPreview.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }, 300);
    }

    showNotification(`✨ Greeting created for ${userName}!`);
}

function downloadPersonalGreeting() {
    const greetingNameElement = document.getElementById('greetingName');
    const userName = greetingNameElement ? greetingNameElement.textContent : 'Friend';
    
    if (userName === 'Your Name') {
        showNotification('Please generate a greeting first! 🎨');
        return;
    }
    
    const downloadBtn = document.getElementById('downloadGreetingCard');
    if (downloadBtn) {
        downloadBtn.classList.add('loading');
        downloadBtn.textContent = '🎨 Creating PNG...';
    }
    
    showNotification('🎨 Creating personalized greeting PNG...');
    
    // Create greeting card canvas
    setTimeout(() => {
        try {
            const canvas = document.createElement('canvas');
            canvas.width = 1080;
            canvas.height = 1080;
            const ctx = canvas.getContext('2d');
            
            // Background gradient
            const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
            gradient.addColorStop(0, '#FF6B35');
            gradient.addColorStop(0.3, '#F7931E');
            gradient.addColorStop(0.6, '#FBBF24');
            gradient.addColorStop(1, '#7C3AED');
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            // Decorative border
            ctx.strokeStyle = '#FFD700';
            ctx.lineWidth = 12;
            ctx.strokeRect(30, 30, canvas.width - 60, canvas.height - 60);
            
            // Title
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 84px serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.strokeStyle = '#000000';
            ctx.lineWidth = 3;
            ctx.strokeText('🪔 Happy Navratri 🪔', canvas.width/2, 200);
            ctx.fillText('🪔 Happy Navratri 🪔', canvas.width/2, 200);
            
            // Decorative elements
            ctx.font = '48px Arial';
            ctx.fillText('✨ 🌺 ✨', canvas.width/2, 300);
            
            // Main message
            ctx.font = '32px sans-serif';
            ctx.fillStyle = '#FFFFFF';
            const message = 'May Goddess Durga bless you with health,\nhappiness, and prosperity during\nthese divine nine nights.';
            const lines = message.split('\n');
            lines.forEach((line, index) => {
                ctx.fillText(line, canvas.width/2, 450 + (index * 50));
            });
            
            // Decorative divider
            ctx.fillText('✨ 🌺 ✨', canvas.width/2, 650);
            
            // Personal message
            ctx.font = '36px sans-serif';
            ctx.fillText('With warm wishes,', canvas.width/2, 750);
            
            ctx.font = 'bold 42px serif';
            ctx.fillText(userName, canvas.width/2, 820);
            
            // Footer
            ctx.font = 'bold 48px serif';
            ctx.fillText('🕉️ Jai Mata Di! 🕉️', canvas.width/2, 920);
            
            // Convert to blob and download
            canvas.toBlob((blob) => {
                if (blob) {
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `Navratri-Greeting-${userName.replace(/\s+/g, '-')}.png`;
                    a.style.display = 'none';
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    URL.revokeObjectURL(url);
                    
                    showNotification('🎉 Personalized greeting PNG downloaded!');
                } else {
                    showNotification('❌ Failed to create greeting PNG');
                }
                
                if (downloadBtn) {
                    downloadBtn.classList.remove('loading');
                    downloadBtn.textContent = '🎨 Download PNG Card';
                }
            }, 'image/png', 0.95);
            
        } catch (error) {
            console.error('❌ Greeting PNG generation failed:', error);
            showNotification('❌ Failed to create greeting PNG');
            if (downloadBtn) {
                downloadBtn.classList.remove('loading');
                downloadBtn.textContent = '🎨 Download PNG Card';
            }
        }
    }, 100);
}

function shareGreetingOnWhatsApp() {
    const greetingNameElement = document.getElementById('greetingName');
    const userName = greetingNameElement ? greetingNameElement.textContent : 'Friend';
    
    if (userName === 'Your Name') {
        showNotification('Please generate a greeting first! 🎨');
        return;
    }
    
    const message = `🪔 Happy Navratri! 🪔\n\n` +
                   `May Goddess Durga bless you with health, happiness, and prosperity during these divine nine nights.\n\n` +
                   `✨ 🌺 ✨\n\n` +
                   `With warm wishes,\n${userName}\n\n` +
                   `🕉️ Jai Mata Di! 🕉️\n\n` +
                   `Celebrate with us: ${window.location.href}`;
    
    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Website sharing functionality
function initializeWebsiteSharing() {
    console.log('🌐 Setting up website sharing...');
    
    const shareOptions = document.querySelectorAll('.share-option[data-platform]');
    shareOptions.forEach((button) => {
        const platform = button.getAttribute('data-platform');
        button.addEventListener('click', function(e) {
            e.preventDefault();
            shareWebsite(platform);
        });
    });

    const copyLinkBtn = document.getElementById('copyLinkBtn');
    if (copyLinkBtn) {
        copyLinkBtn.addEventListener('click', function(e) {
            e.preventDefault();
            copyWebsiteLink();
        });
    }
}

function shareWebsite(platform) {
    const url = window.location.href;
    const title = 'Happy Navratri - May Goddess Durga Bless You With All Happiness And Make You And Your Family Healthy🪔';
    const description = '🪔 Download beautiful PNG cards of the nine divine forms of Goddess Durga with mantras, stories, and festival information. Experience the vibrant spirit of Navratri! ✨';
    
    let shareUrl = '';
    
    switch (platform) {
        case 'whatsapp':
            shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(`${title}\n\n${description}\n\n${url}`)}`;
            break;
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
            break;
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(`${title} - ${description}`)}`;
            break;
        case 'email':
            shareUrl = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${description}\n\nVisit: ${url}`)}`;
            break;
        default:
            showNotification('❌ Unknown sharing platform');
            return;
    }
    
    if (shareUrl) {
        window.open(shareUrl, '_blank');
        showNotification(`✅ Sharing on ${platform}!`);
    }
}

function copyWebsiteLink() {
    const url = window.location.href;
    copyToClipboard(url).then(() => {
        showNotification('🔗 Website link copied to clipboard!');
    }).catch(() => {
        showNotification('❌ Failed to copy link. Please copy manually.');
    });
}

function copyToClipboard(text) {
    return new Promise((resolve, reject) => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(resolve).catch(reject);
        } else {
            const textArea = document.createElement('textarea');
            textArea.value = text;
            textArea.style.position = 'fixed';
            textArea.style.left = '-999999px';
            textArea.style.top = '-999999px';
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            
            try {
                const successful = document.execCommand('copy');
                document.body.removeChild(textArea);
                if (successful) {
                    resolve();
                } else {
                    reject(new Error('Copy command failed'));
                }
            } catch (err) {
                document.body.removeChild(textArea);
                reject(err);
            }
        }
    });
}


// QR Code generation
function generateQRCode() {
    if (qrCodeGenerated) {
        return;
    }

    console.log('📱 Attempting to generate QR code...');
    
    const canvas = document.getElementById('qrCode');
    if (!canvas) {
        console.error('❌ QR Code canvas not found');
        return;
    }

    if (typeof QRCode === 'undefined') {
        console.warn('⚠️ QRCode library not loaded, creating fallback');
        createQRCodeFallback(canvas);
        return;
    }

    try {
        QRCode.toCanvas(canvas, window.location.href, {
            width: 150,
            height: 150,
            colorDark: '#FF6B35',
            colorLight: '#FFFFFF',
            margin: 2,
            errorCorrectionLevel: 'M'
        }, function(error) {
            if (error) {
                console.error('❌ QR Code generation failed:', error);
                createQRCodeFallback(canvas);
            } else {
                console.log('✅ QR Code generated successfully!');
                qrCodeGenerated = true;
            }
        });
    } catch (error) {
        console.error('❌ QR Code generation error:', error);
        createQRCodeFallback(canvas);
    }
}

function createQRCodeFallback(canvas) {
    console.log('🎨 Creating QR code fallback');
    const ctx = canvas.getContext('2d');
    
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 150, 150);
    
    ctx.fillStyle = '#FF6B35';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('QR CODE', 75, 50);
    ctx.fillText('PLACEHOLDER', 75, 70);
    ctx.font = '10px Arial';
    ctx.fillText('Scan to visit', 75, 90);
    ctx.fillText('this webpage', 75, 105);
    
    ctx.strokeStyle = '#FF6B35';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, 148, 148);
    
    qrCodeGenerated = true;
}

// Enhanced scroll animations
function initializeScrollAnimations() {
    console.log('🎬 Setting up scroll animations...');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                if (entry.target.classList.contains('devi-card') || 
                    entry.target.classList.contains('ritual-card')) {
                    const siblings = Array.from(entry.target.parentElement.children);
                    const index = siblings.indexOf(entry.target);
                    entry.target.style.animationDelay = `${index * 0.1}s`;
                }
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll(
        '.devi-card, .info-card, .ritual-card, .section-title, .section-subtitle, .share-card, .website-share-card'
    );
    
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// Enhanced notification system with better visibility
function showNotification(message) {
    console.log('📢 Notification:', message);
    
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => {
        if (document.body.contains(notification)) {
            document.body.removeChild(notification);
        }
    });
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.transform = 'translateX(100%)';
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Auto-hide after 4 seconds for better visibility
    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }
    }, 4000);
}

// Error handling
function handleError(error) {
    console.error('🚨 Application error:', error);
    showNotification('⚠️ An error occurred. Please refresh if issues persist.');
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}

// Event listeners
window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    const floatingNav = document.getElementById('floatingNav');
    
    if (floatingNav && currentScrollY > 100) {
        if (currentScrollY > (window.lastScrollY || 0) + 10) {
            floatingNav.style.transform = 'translateY(-100%)';
        } else if (currentScrollY < (window.lastScrollY || 0) - 10) {
            floatingNav.style.transform = 'translateY(0)';
        }
    }
    
    window.lastScrollY = currentScrollY;
});

window.addEventListener('error', handleError);
window.addEventListener('load', () => {
    setTimeout(() => {
        generateQRCode();
    }, 2000);
});

console.log('🪔 Enhanced Navratri JavaScript with PNG Generation loaded successfully! ✨');