#!/bin/bash

# Create directories if they don't exist
mkdir -p public/images/spotlight
mkdir -p public/images/gallery
mkdir -p public/images/weddings
mkdir -p public/images/contact

# Copy images from images1 to public/images
if [ -d "public/images1" ]; then
  echo "Copying gallery images..."
  cp -r public/images1/gallery/* public/images/gallery/ 2>/dev/null || true
  
  echo "Copying spotlight images..."
  cp -r public/images1/spotlight/* public/images/spotlight/ 2>/dev/null || true
  
  echo "Copying wedding images..."
  cp -r public/images1/weddings/* public/images/weddings/ 2>/dev/null || true
  
  echo "Copying contact images..."
  cp -r public/images1/contact/* public/images/contact/ 2>/dev/null || true
  
  # Copy root images to appropriate folders based on content
  echo "Copying additional images..."
  cp public/images1/*.jpg public/images/gallery/ 2>/dev/null || true
  cp public/images1/*.png public/images/gallery/ 2>/dev/null || true
  
  echo "Images copied successfully!"
else
  echo "Source directory public/images1 not found!"
fi
