# Coffee Date Invitation App ☕️💕

A playful, interactive web app to invite someone special on a coffee date! Features a mischievous "No" button that dodges the cursor and a growing "Yes" button that gets more tempting with each attempt.

## 🚀 How to Run

Simply open `index.html` in any modern web browser:

```bash
# Option 1: Double-click index.html in your file explorer

# Option 2: Open from command line
open index.html          # macOS
start index.html         # Windows
xdg-open index.html      # Linux

# Option 3: Use a local server for better performance
python -m http.server 8000   # Python 3
python -m SimpleHTTPServer 8000   # Python 2
# Then visit http://localhost:8000
```

No build tools or dependencies required! The app works entirely in the browser.

## 🎨 Customize Your Invitation

Edit these values in `index.html` and `yes.html` to personalize your invitation:

### Main Variables to Update:

1. **INVITER_NAME**: Replace "Your Name" with your actual name
2. **INVITEE_NAME**: Replace "Their Name" with the person you're inviting
3. **PLACE**: Replace "Tiong Bahru Bakery" with your desired location
4. **DATE_TEXT**: Replace "Saturday, Sep 7, 3:00 PM" with your date/time
5. **THEME_COLOR**: Change `#ff6b81` in CSS files for different color scheme
6. **GIF_MAIN_URL**: Replace with your preferred cute GIF URL
7. **GIF_YES_URL**: Replace with your celebration GIF URL

### Files to Edit:

#### `index.html`:
- Line 17: Update the headline text with INVITEE_NAME
- Line 21: Replace GIF URL for main page
- Lines 25-26: Update location and date details

#### `yes.html`:
- Line 17: Replace GIF URL for success page  
- Line 21: Update INVITEE_NAME in success message
- Line 25: Update location name
- Line 26: Update date and time
- Line 30: Update INVITER_NAME in signature

#### `styles.css` & `yes.css`:
- Replace all instances of `#ff6b81` with your THEME_COLOR
- Adjust color variants as needed for gradients

## ✨ Features

### Core Functionality
- **Interactive "No" Button**: Dodges cursor on desktop, with smart mobile fallbacks
- **Growing "Yes" Button**: Scales up with each failed "No" attempt  
- **Playful Messages**: Cycles through 12 humorous responses (including one in Chinese!)
- **Sparkle Background**: Tasteful animated background that respects motion preferences
- **Success Page**: Celebratory page with confetti effect when "Yes" is clicked

### Accessibility Features
- Full keyboard navigation support
- ARIA live regions for screen reader announcements  
- Focus-visible styles for keyboard users
- Color contrast meets WCAG AA standards
- Respects `prefers-reduced-motion` settings
- High contrast mode support

### Mobile/Touch Support
- Touch-friendly button interactions
- Button position swapping on mobile
- Jitter effects instead of precise cursor dodging
- Accessibility fallback after 5 failed attempts

## 🧪 Test Plan

### Desktop Testing

#### Chrome/Firefox/Safari/Edge:
1. **Basic Flow**:
   - [ ] Page loads with sparkle background animation
   - [ ] Hover near "No" button → should dodge to new position
   - [ ] Click "Yes" button → navigates to `yes.html`
   - [ ] Success page shows celebration with confetti

2. **"No" Button Behavior**:
   - [ ] Mouse approach within ~120px → button moves
   - [ ] Direct mouseenter → instant dodge  
   - [ ] Button stays within card boundaries
   - [ ] Doesn't overlap "Yes" button after moving
   - [ ] Cooldown prevents spam (300ms debounce)

3. **Messages & Scaling**:
   - [ ] First attempt shows "Really?"
   - [ ] Messages cycle through all 12 (including Chinese)
   - [ ] "Yes" button grows: attempts 1,3,4,6,8+ trigger scaling
   - [ ] Message announced to screen readers

4. **Keyboard Navigation**:
   - [ ] Tab cycles between buttons properly
   - [ ] Enter/Space on "Yes" → navigates to success
   - [ ] Enter/Space on "No" → shows message, brief delay, then moves
   - [ ] Focus visible on both buttons

### Mobile/Touch Testing

#### iOS Safari, Chrome Mobile, Android Browser:
1. **Touch Interactions**:
   - [ ] Touch "No" → jitters in place (1st, 3rd, 5th attempts)
   - [ ] Touch "No" → swaps with "Yes" position (2nd, 4th attempts)  
   - [ ] After 5 attempts → "No" allows tap but shows message
   - [ ] Touch "Yes" → navigates to success page

2. **Responsive Design**:
   - [ ] Card layout adapts to screen size
   - [ ] Buttons stack vertically on narrow screens
   - [ ] GIF scales appropriately
   - [ ] Text remains readable at all sizes

### Accessibility Testing

1. **Screen Readers** (NVDA, VoiceOver, JAWS):
   - [ ] Page structure announced correctly
   - [ ] Button roles and labels clear
   - [ ] Messages announced via live region
   - [ ] Navigation between pages works

2. **Keyboard Only**:
   - [ ] All interactive elements reachable
   - [ ] Focus indicators visible
   - [ ] No keyboard traps
   - [ ] Success page navigation works

3. **Motion Preferences**:
   - [ ] `prefers-reduced-motion: reduce` → animations disabled
   - [ ] Sparkle background becomes static
   - [ ] Button hover effects removed
   - [ ] Core functionality still works

### Performance Testing
- [ ] No console errors
- [ ] Sparkle animation runs smoothly (60fps)
- [ ] Button dodge calculations fast (<16ms)
- [ ] GIFs load properly from external URLs
- [ ] Memory usage stays reasonable during interaction

### Cross-Browser Compatibility
- [ ] **Chrome**: Full feature support
- [ ] **Firefox**: All animations work
- [ ] **Safari**: Touch events proper
- [ ] **Edge**: Backdrop-filter support
- [ ] **Mobile browsers**: Touch fallbacks active

## 📁 File Structure

```
coffee-date-app/
├── index.html          # Main invitation page
├── styles.css          # Main page styles & animations
├── script.js           # Interactive behavior & dodging logic
├── yes.html           # Success/celebration page  
├── yes.css            # Success page styles
├── README.md          # This documentation
└── LICENSE            # MIT License
```

## 🎯 Technical Implementation Notes

### No Button Evasion Logic
- **Desktop**: Uses `pointermove` events with distance calculation
- **Bounds checking**: Ensures button stays within container
- **Collision avoidance**: Prevents overlap with "Yes" button
- **Debouncing**: 300ms cooldown prevents excessive triggering

### Mobile Fallback Strategy
- **Touch detection**: Uses `pointerType` and `touchstart` events
- **Progressive interaction**: Jitter → swap → allow tap
- **Accessibility**: Guarantees interaction after 5 attempts

### Animation Performance
- **CSS transforms**: Hardware-accelerated positioning
- **RequestAnimationFrame**: Smooth confetti on success page
- **Reduced motion**: Graceful degradation for accessibility

## 🐛 Troubleshooting

**GIFs not loading**: Check internet connection and URL validity  
**Animations choppy**: Try disabling browser extensions  
**Button not dodging**: Ensure JavaScript is enabled  
**Mobile touch issues**: Clear browser cache and refresh  
**Success page not loading**: Check that `yes.html` is in same directory

## 💖 Credits

- Built with vanilla HTML, CSS, and JavaScript
- GIFs via Giphy (replace URLs with your preferred animations)
- Inspired by playful UX patterns and delightful interactions
- Font stack: System UI fonts for optimal performance

---

Have fun with your coffee date invitation! ☕️✨