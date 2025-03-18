#!/bin/bash

# Create required directories if they don't exist
mkdir -p public/images/spotlight
mkdir -p public/images/gallery
mkdir -p public/images/weddings
mkdir -p public/images/contact

# Copy existing images from the images folder to public/images
# This is a placeholder - in reality, you'd have your own images
if [ -d "images" ]; then
  cp -r images/* public/images/
  echo "Copied existing images to public/images"
else
  echo "No images folder found. Creating placeholder images..."

  # Create placeholder images using base64 encoded transparent 1x1 pixel PNGs
  # In a real app, you would replace these with actual images
  TRANSPARENT_PNG="iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="
  
  # Create placeholder images
  for dir in public/images/spotlight public/images/gallery public/images/weddings public/images/contact; do
    for i in {1..5}; do
      echo $TRANSPARENT_PNG | base64 --decode > "$dir/placeholder-$i.png"
    done
  done
  
  # Specific named placeholders needed by the app
  echo $TRANSPARENT_PNG | base64 --decode > public/images/spotlight/hero-bg.jpg
  echo $TRANSPARENT_PNG | base64 --decode > public/images/spotlight/justin-profile.jpg
  echo $TRANSPARENT_PNG | base64 --decode > public/images/spotlight/justin-full.jpg
  echo $TRANSPARENT_PNG | base64 --decode > public/images/spotlight/justin-mic.jpg
  echo $TRANSPARENT_PNG | base64 --decode > public/images/spotlight/justin-stage.jpg
  echo $TRANSPARENT_PNG | base64 --decode > public/images/spotlight/justin-brands.jpg
  echo $TRANSPARENT_PNG | base64 --decode > public/images/spotlight/corporate-service.jpg
  echo $TRANSPARENT_PNG | base64 --decode > public/images/spotlight/charity-service.jpg
  echo $TRANSPARENT_PNG | base64 --decode > public/images/spotlight/gameshow-service.jpg
  echo $TRANSPARENT_PNG | base64 --decode > public/images/spotlight/teambuilding-service.jpg
  echo $TRANSPARENT_PNG | base64 --decode > public/images/spotlight/voiceover-service.jpg
  echo $TRANSPARENT_PNG | base64 --decode > public/images/spotlight/roast-service.jpg
  echo $TRANSPARENT_PNG | base64 --decode > public/images/spotlight/conference-service.jpg
  
  # Wedding specific images
  echo $TRANSPARENT_PNG | base64 --decode > public/images/weddings/justin-wedding.jpg
  echo $TRANSPARENT_PNG | base64 --decode > public/images/weddings/wedding-hero.jpg
  echo $TRANSPARENT_PNG | base64 --decode > public/images/weddings/wedding-service.jpg
  echo $TRANSPARENT_PNG | base64 --decode > public/images/weddings/wedding-featured.jpg
  echo $TRANSPARENT_PNG | base64 --decode > public/images/weddings/elegant-wedding-magazine.jpg
  echo $TRANSPARENT_PNG | base64 --decode > public/images/weddings/ctv-logo.jpg
  echo $TRANSPARENT_PNG | base64 --decode > public/images/weddings/gusto-tv.jpg
  echo $TRANSPARENT_PNG | base64 --decode > public/images/weddings/dj-partner.jpg
  
  # Gallery images
  for i in {1..16}; do
    echo $TRANSPARENT_PNG | base64 --decode > "public/images/gallery/justin-gallery-$i.jpg"
  done
  echo $TRANSPARENT_PNG | base64 --decode > public/images/gallery/gallery-hero.jpg
  
  # Contact images
  echo $TRANSPARENT_PNG | base64 --decode > public/images/contact/contact-hero.jpg
  
  echo "Created placeholder images. Replace these with actual images before deploying."
fi

# Create a favicon
echo $TRANSPARENT_PNG | base64 --decode > public/favicon.ico

echo "Image setup complete!"
