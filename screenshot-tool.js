/**
 * Screenshot Tool for Hotel Website
 * 
 * This script will:
 * 1. Navigate to http://localhost:5174/
 * 2. Take screenshots of each section
 * 3. Click "Book Now" and capture the modal
 * 4. Navigate to /admin and capture that page
 * 
 * Install dependencies first:
 * npm install puppeteer
 * 
 * Then run:
 * node screenshot-tool.js
 */

const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

(async () => {
  // Create screenshots directory
  const screenshotsDir = path.join(__dirname, 'screenshots');
  if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir);
  }

  console.log('🚀 Launching browser...');
  const browser = await puppeteer.launch({
    headless: false, // Set to true for headless mode
    defaultViewport: {
      width: 1920,
      height: 1080
    }
  });

  const page = await browser.newPage();

  try {
    // 1. Navigate to homepage
    console.log('📍 Navigating to homepage...');
    await page.goto('http://localhost:5174/', {
      waitUntil: 'networkidle0',
      timeout: 10000
    });

    // Take full page screenshot
    console.log('📸 Taking full page screenshot...');
    await page.screenshot({
      path: path.join(screenshotsDir, '01-homepage-full.png'),
      fullPage: true
    });

    // 2. Take screenshot of hero section
    console.log('📸 Capturing Hero section...');
    await page.screenshot({
      path: path.join(screenshotsDir, '02-hero-section.png')
    });

    // 3. Scroll to About section
    console.log('📍 Scrolling to About section...');
    await page.evaluate(() => {
      document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
    });
    await page.waitForTimeout(1000);
    await page.screenshot({
      path: path.join(screenshotsDir, '03-about-section.png')
    });

    // 4. Scroll to Rooms section
    console.log('📍 Scrolling to Rooms section...');
    await page.evaluate(() => {
      document.querySelector('#rooms')?.scrollIntoView({ behavior: 'smooth' });
    });
    await page.waitForTimeout(1000);
    await page.screenshot({
      path: path.join(screenshotsDir, '04-rooms-section.png')
    });

    // 5. Scroll to Amenities section
    console.log('📍 Scrolling to Amenities section...');
    await page.evaluate(() => {
      document.querySelector('#amenities')?.scrollIntoView({ behavior: 'smooth' });
    });
    await page.waitForTimeout(1000);
    await page.screenshot({
      path: path.join(screenshotsDir, '05-amenities-section.png')
    });

    // 6. Scroll to Contact section
    console.log('📍 Scrolling to Contact section...');
    await page.evaluate(() => {
      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    });
    await page.waitForTimeout(1000);
    await page.screenshot({
      path: path.join(screenshotsDir, '06-contact-section.png')
    });

    // 7. Scroll back to top
    console.log('📍 Scrolling back to top...');
    await page.evaluate(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    await page.waitForTimeout(1000);

    // 8. Click "Book Now" button
    console.log('🖱️  Clicking Book Now button...');
    const bookNowButton = await page.waitForSelector('button:has-text("Reserve Your Stay"), button:has-text("Book Now")');
    await bookNowButton.click();
    await page.waitForTimeout(500);

    // Take screenshot of modal
    console.log('📸 Capturing Booking Modal...');
    await page.screenshot({
      path: path.join(screenshotsDir, '07-booking-modal.png')
    });

    // Close modal by clicking the X button
    console.log('🖱️  Closing modal...');
    const closeButton = await page.$('button:has-text("×"), button svg'); // X button
    if (closeButton) {
      await closeButton.click();
      await page.waitForTimeout(500);
    }

    // 9. Navigate to Admin page
    console.log('📍 Navigating to Admin page...');
    await page.goto('http://localhost:5174/admin', {
      waitUntil: 'networkidle0',
      timeout: 10000
    });
    await page.waitForTimeout(1000);

    // Take full page screenshot of admin
    console.log('📸 Capturing Admin page...');
    await page.screenshot({
      path: path.join(screenshotsDir, '08-admin-page-full.png'),
      fullPage: true
    });

    // Take viewport screenshot
    await page.screenshot({
      path: path.join(screenshotsDir, '09-admin-page-viewport.png')
    });

    console.log('✅ All screenshots captured successfully!');
    console.log(`📁 Screenshots saved to: ${screenshotsDir}`);

    // List all screenshots
    const files = fs.readdirSync(screenshotsDir);
    console.log('\n📋 Captured screenshots:');
    files.forEach(file => {
      console.log(`   - ${file}`);
    });

  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await browser.close();
    console.log('🔒 Browser closed.');
  }
})();
