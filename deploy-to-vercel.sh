#!/bin/bash

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
  echo "Vercel CLI is not installed. Installing..."
  npm install -g vercel
fi

# Deploy to Vercel
echo "Deploying to Vercel..."
vercel

echo "Deployment complete!"
echo "To connect your custom domain, run: vercel domains add yourdomain.com"
