// Date invitation app with playful No button dodging logic
// Handles desktop pointer events, mobile touch fallbacks, and accessibility

class DateInvitationApp {
    constructor() {
        // DOM elements
        this.yesBtn = document.getElementById('yes-btn');
        this.noBtn = document.getElementById('no-btn');
        this.container = document.getElementById('buttons-container');
        this.card = document.querySelector('.card');
        this.titleElement = document.querySelector('h1');
        
        // App state
        this.attemptCount = 0;
        this.textIndex = 0;
        this.noButtonScale = 1.0;
        this.isDodging = false;
        this.dodgeDistance = 100;
        
        // Progressive text messages
        this.messages = [
            "JB Trip On the weekend?",
            "Really?",
            "HUHHH, REALLY!?",
            "Aree YOuuuu Sureee?",
            "OI",
            "Last chance ah, you sure?",
            "你不要玩我啊，真的吗",
            "Last warning ahh",
            "FINAL WARNING",
            "YOU PRESS THIS U FOREVER SINGLE"
        ];
        
        // Rainbow of colors for the No button
        this.colors = [
            '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
            '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9',
            '#F8C471', '#82E0AA', '#F1948A', '#85C1E9', '#D7BDE2',
            '#A3E4D7', '#AED6F1', '#A9DFBF', '#F9E79F', '#D5A6BD',
            '#FF1744', '#D500F9', '#651FFF', '#3D5AFE', '#2196F3',
            '#00BCD4', '#009688', '#4CAF50', '#8BC34A', '#CDDC39',
            '#FFEB3B', '#FFC107', '#FF9800', '#FF5722', '#795548',
            '#607D8B', '#E91E63', '#9C27B0', '#673AB7', '#3F51B5',
            '#00E676', '#76FF03', '#C6FF00', '#FFFF00', '#FFD600',
            '#FF6D00', '#DD2C00', '#FF3D00', '#FF1744', '#F50057',
            '#D500F9', '#651FFF', '#3D5AFE', '#2979FF', '#00B0FF',
            '#00E5FF', '#1DE9B6', '#00E676', '#76FF03', '#C6FF00'
        ];
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        console.log('Date invitation app initialized');
    }
    
    bindEvents() {
        // Yes button - navigate to success page
        this.yesBtn.addEventListener('click', () => this.handleYesClick());
        this.yesBtn.addEventListener('keydown', (e) => this.handleYesKeydown(e));
        
        // No button events - dodging functionality
        this.noBtn.addEventListener('mouseenter', (e) => this.dodgeButton(e));
        this.noBtn.addEventListener('touchstart', (e) => this.dodgeButton(e));
        this.noBtn.addEventListener('click', (e) => this.handleNoClick(e));
        this.noBtn.addEventListener('keydown', (e) => this.handleNoKeydown(e));
        
        // Position the No button initially
        this.positionNoButton();
    }
    
    handleYesClick() {
        // Navigate to success page
        window.location.href = 'yes.html';
    }
    
    handleYesKeydown(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.handleYesClick();
        }
    }
    
    handleNoClick(e) {
        e.preventDefault();
        this.progressText();
        // No longer shrink or scale when clicked - dodging handles the scaling
    }
    
    handleNoKeydown(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.progressText();
            // No longer shrink or scale when clicked - dodging handles the scaling
        }
    }
    
    
    progressText() {
        // Move to next message
        this.textIndex++;
        if (this.textIndex < this.messages.length) {
            this.titleElement.textContent = this.messages[this.textIndex];
        }
    }
    
    shrinkNoButton() {
        // Shrink No button by 10% each time
        this.noButtonScale -= 0.1;
        if (this.noButtonScale < 0.1) {
            this.noButtonScale = 0.1; // Minimum size
        }
        this.noBtn.style.transform = `scale(${this.noButtonScale})`;
        this.noBtn.style.transformOrigin = 'center';
    }
    
    scaleYesButton() {
        // Increment attempt count and scale button massively
        this.attemptCount++;
        // Remove the limit - let it grow as large as needed
        const scale = 1 + (this.attemptCount * 0.5); // Much larger increment
        
        // Override the CSS animation and apply scaling
        this.yesBtn.style.animation = 'none';
        this.yesBtn.style.transform = `scale(${scale})`;
        this.yesBtn.style.transformOrigin = 'center';
        this.yesBtn.style.zIndex = '5'; // Keep Yes button below No button
        
        // Add a pulsing effect to emphasize the growth
        this.yesBtn.classList.add('growing');
        setTimeout(() => {
            this.yesBtn.classList.remove('growing');
        }, 200);
        
        // Log for debugging
        console.log(`Attempt ${this.attemptCount}, Yes scale: ${scale} - Can cover entire screen!`);
    }
    
    changeNoButtonColor() {
        // Pick a random color from the array
        const randomColor = this.colors[Math.floor(Math.random() * this.colors.length)];
        
        // Create gradient with the random color and a slightly darker version
        const darkerColor = this.adjustColorBrightness(randomColor, -20);
        
        // Apply the new gradient background
        this.noBtn.style.background = `linear-gradient(135deg, ${randomColor} 0%, ${darkerColor} 100%)`;
        
        // Log for debugging
        console.log(`No button changed to color: ${randomColor}`);
    }
    
    adjustColorBrightness(color, amount) {
        // Remove # if present
        const usePound = color[0] === '#';
        color = color.slice(usePound ? 1 : 0);
        
        // Convert to RGB
        const num = parseInt(color, 16);
        let r = (num >> 16) + amount;
        let g = (num >> 8 & 0x00FF) + amount;
        let b = (num & 0x0000FF) + amount;
        
        // Clamp values
        r = r > 255 ? 255 : r < 0 ? 0 : r;
        g = g > 255 ? 255 : g < 0 ? 0 : g;
        b = b > 255 ? 255 : b < 0 ? 0 : b;
        
        return (usePound ? '#' : '') + (r << 16 | g << 8 | b).toString(16).padStart(6, '0');
    }
    
    positionNoButton() {
        // Set initial position for the No button (center-right of card)
        setTimeout(() => {
            const cardRect = this.card.getBoundingClientRect();
            const containerRect = this.container.getBoundingClientRect();
            
            // Position relative to the button container, but calculate bounds from card
            const initialX = containerRect.width / 2 + 50;
            const initialY = containerRect.height / 2;
            
            this.noBtn.style.left = `${initialX}px`;
            this.noBtn.style.top = `${initialY}px`;
            this.noBtn.style.transform = 'translate(-50%, -50%)';
        }, 100);
    }
    
    dodgeButton(e) {
        if (this.isDodging) return;
        
        this.isDodging = true;
        
        // Get card bounds for movement area
        const cardRect = this.card.getBoundingClientRect();
        const containerRect = this.container.getBoundingClientRect();
        
        // Calculate random movement area within the card bounds
        const cardPadding = 60; // Keep button away from card edges
        const maxX = containerRect.width - cardPadding;
        const maxY = containerRect.height - 20; // Bottom of button area
        const minX = cardPadding;
        const minY = 20; // Top of button area
        
        // Get current position to ensure we move to a different spot
        const currentX = parseFloat(this.noBtn.style.left) || containerRect.width / 2;
        const currentY = parseFloat(this.noBtn.style.top) || containerRect.height / 2;
        
        let newX, newY;
        let attempts = 0;
        
        // Generate random position, ensuring it's significantly different from current
        do {
            newX = Math.random() * (maxX - minX) + minX;
            newY = Math.random() * (maxY - minY) + minY;
            attempts++;
        } while (attempts < 10 && (Math.abs(newX - currentX) < 60 || Math.abs(newY - currentY) < 40));
        
        // Add dodging animation class
        this.noBtn.classList.add('dodging');
        
        // Apply new random position
        this.noBtn.style.left = `${Math.round(newX)}px`;
        this.noBtn.style.top = `${Math.round(newY)}px`;
        this.noBtn.style.transform = 'translate(-50%, -50%)';
        
        // Change button color to a random color
        this.changeNoButtonColor();
        
        // Scale Yes button
        this.scaleYesButton();
        
        // Reset dodging state and remove animation class
        setTimeout(() => {
            this.isDodging = false;
            this.noBtn.classList.remove('dodging');
        }, 300);
        
        // Log for debugging
        console.log(`Randomly dodged to: X=${Math.round(newX)}, Y=${Math.round(newY)}`);
        
        // Prevent default to avoid triggering click
        e.preventDefault();
        e.stopPropagation();
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new DateInvitationApp();
});

// Add some fun console messages for developers
console.log('💕 Someone special is being invited on a coffee date! 💕');
console.log('🚀 The No button has some tricks up its sleeve...');