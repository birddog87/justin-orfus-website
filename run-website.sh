#!/bin/bash

# Install dependencies if they don't exist
if [ ! -d "node_modules" ]; then
  echo "Installing dependencies..."
  npm install
fi

# Set up images
echo "Setting up images..."
./setup-images.sh

# Run the development server
echo "Starting development server..."
npm run dev
