# Screenshot Instructions

Since automated browser tools are not available in this environment, here are manual instructions to capture and review the UI:

## Option 1: Manual Screenshots (Recommended)

1. **Open your browser** and navigate to `http://localhost:5174/`
2. **Use browser DevTools** (F12) to check for:
   - Console errors (red messages)
   - Network errors (failed image loads)
   - CSS issues

3. **Take screenshots manually**:
   - Hero section (top of page)
   - Scroll down to About section
   - Scroll to Rooms section
   - Scroll to Amenities section
   - Scroll to Contact section
   - Click "Book Now" button → capture modal
   - Navigate to `http://localhost:5174/admin` → capture admin page

4. **Check for these common issues**:
   - ❌ Broken images (missing Unsplash photos)
   - ❌ Missing fonts (Playfair Display, Inter)
   - ❌ Wrong colors (gold accent should be visible)
   - ❌ Layout breaks on mobile
   - ❌ Modal not centering properly
   - ❌ Buttons not styled correctly
   - ❌ Text not readable (contrast issues)

## Option 2: Automated Screenshots with Puppeteer

If you want to automate this:

```bash
# Install Puppeteer
npm install puppeteer

# Run the screenshot tool
node screenshot-tool.js
```

This will create a `screenshots/` folder with all captures.

## Option 3: Use Browser Extensions

- **Full Page Screen Capture** (Chrome/Edge)
- **Awesome Screenshot** (Chrome/Firefox)
- **Fireshot** (Multiple browsers)

## What to Look For

### ✅ Expected UI Elements:

1. **Hero Section**:
   - Large background image (hotel exterior)
   - "Experience Timeless Elegance" heading
   - Gold-colored accent text
   - Two buttons: "Reserve Your Stay" (gold) and "Explore Rooms" (outlined)
   - Animated down arrow at bottom

2. **About Section**:
   - White background
   - Hotel room image on left
   - Text content on right
   - 4 stat cards (25+ Years, 50K+ Guests, etc.)
   - Gold badge overlay on image (desktop only)

3. **Rooms Section**:
   - Light gray background
   - 3 room cards with images
   - Price badges on images
   - Feature icons below description
   - "Book This Room" buttons

4. **Amenities Section**:
   - White background
   - 8 amenity cards in grid
   - Icons with gold backgrounds
   - Hover effects

5. **Contact Section**:
   - Dark navy background
   - White text
   - 4 contact info cards
   - Gold accents

6. **Booking Modal**:
   - Centered on screen
   - White background
   - Form with multiple fields
   - Gold "Confirm Reservation" button
   - X button to close

7. **Admin Page**:
   - Light background
   - 3 stat cards at top
   - Search bar
   - Empty state OR list of reservations
   - Expandable reservation rows

### ❌ Common Issues to Report:

- Images not loading (broken image icons)
- Fonts not loading (fallback to system fonts)
- Colors wrong (no gold accent, wrong blues)
- Layout broken (overlapping elements)
- Text not readable (poor contrast)
- Buttons not styled
- Modal not appearing
- Responsive issues on mobile

## Quick Browser Console Check

Open DevTools Console (F12) and run:

```javascript
// Check if Tailwind is loaded
console.log('Tailwind:', getComputedStyle(document.body).fontFamily);

// Check for errors
console.log('Errors:', performance.getEntriesByType('resource').filter(r => r.responseStatus >= 400));

// Check images
document.querySelectorAll('img').forEach(img => {
  if (!img.complete || img.naturalHeight === 0) {
    console.error('Broken image:', img.src);
  }
});
```

---

**After reviewing, please report back:**
1. Any visual issues you see
2. Console errors
3. Network errors
4. Specific sections with problems
