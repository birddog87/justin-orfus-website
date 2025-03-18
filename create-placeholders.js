const fs = require('fs');
const path = require('path');

// Function to create directories if they don't exist
function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

// Base64 encoded 1x1 pixel transparent PNG
const transparentPixel = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';

// Directories to create placeholders for
const directories = [
  'public/images/spotlight',
  'public/images/gallery',
  'public/images/weddings',
  'public/images/contact'
];

// Specific image names needed
const specificImages = [
  'hero-bg.jpg',
  'justin-profile.jpg',
  'justin-full.jpg',
  'justin-stage.jpg',
  'justin-mic.jpg',
  'justin-brands.jpg',
  'corporate-service.jpg',
  'charity-service.jpg',
  'gameshow-service.jpg',
  'teambuilding-service.jpg',
  'voiceover-service.jpg',
  'roast-service.jpg',
  'conference-service.jpg',
  'wedding-service.jpg',
  'wedding-hero.jpg',
  'wedding-featured.jpg',
  'elegant-wedding-magazine.jpg',
  'ctv-logo.jpg',
  'gusto-tv.jpg',
  'dj-partner.jpg',
  'contact-hero.jpg'
];

// Generic placeholders
directories.forEach(dir => {
  ensureDir(dir);
  
  // Create numbered placeholders
  for (let i = 1; i <= 16; i++) {
    const filename = path.join(dir, `justin-gallery-${i}.jpg`);
    fs.writeFileSync(filename, Buffer.from(transparentPixel, 'base64'));
    console.log(`Created: ${filename}`);
  }
  
  // Create specific placeholders
  specificImages.forEach(imageName => {
    const filename = path.join(dir, imageName);
    fs.writeFileSync(filename, Buffer.from(transparentPixel, 'base64'));
    console.log(`Created: ${filename}`);
  });
});

console.log('All placeholder images created successfully!');
