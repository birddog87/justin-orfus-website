#!/bin/bash

# Define directory paths
GALLERY_DIR="public/images/gallery"
SPOTLIGHT_DIR="public/images/spotlight"
WEDDINGS_DIR="public/images/weddings"
CONTACT_DIR="public/images/contact"

# Check if directories exist
echo "Checking image directories..."
for dir in "$GALLERY_DIR" "$SPOTLIGHT_DIR" "$WEDDINGS_DIR" "$CONTACT_DIR"; do
    if [ -d "$dir" ]; then
        echo "✓ Directory $dir exists"
        echo "  Files found: $(find "$dir" -type f | wc -l)"
    else
        echo "✗ Directory $dir does not exist"
        mkdir -p "$dir"
        echo "  Created directory $dir"
    fi
done

# Create sample images for directories with no files
for dir in "$GALLERY_DIR" "$SPOTLIGHT_DIR" "$WEDDINGS_DIR" "$CONTACT_DIR"; do
    file_count=$(find "$dir" -type f | wc -l)
    if [ "$file_count" -eq 0 ]; then
        echo "No files found in $dir. Creating placeholder image..."
        echo '<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg"><rect width="800" height="600" fill="#1e293b"/><text x="50%" y="50%" font-family="Arial" font-size="30" fill="#fff" text-anchor="middle">Placeholder Image</text><text x="50%" y="58%" font-family="Arial" font-size="20" fill="#fff" text-anchor="middle">For '$(basename "$dir")'</text></svg>' > "$dir/placeholder.svg"
    fi
done

# Check some specific images that are referenced in the code
declare -a REQUIRED_IMAGES=(
    "$GALLERY_DIR/_99A4975.jpg"
    "$GALLERY_DIR/IMG_7882.jpg"
    "$SPOTLIGHT_DIR/JustinOrfus_BenAffleck.jpg"
    "$SPOTLIGHT_DIR/JustinOrfus_MichaelJFox.jpg"
    "$WEDDINGS_DIR/wedding.jpg"
)

for img in "${REQUIRED_IMAGES[@]}"; do
    if [ -f "$img" ]; then
        echo "✓ Required image $img exists"
    else
        echo "✗ Required image $img is missing"
        # Create dir if it doesn't exist
        dir=$(dirname "$img")
        mkdir -p "$dir"
        # Create a placeholder SVG
        base=$(basename "$img" | cut -d. -f1)
        echo '<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg"><rect width="800" height="600" fill="#1e293b"/><text x="50%" y="50%" font-family="Arial" font-size="30" fill="#fff" text-anchor="middle">Missing Image</text><text x="50%" y="58%" font-family="Arial" font-size="20" fill="#fff" text-anchor="middle">'$base'</text></svg>' > "$img"
        echo "  Created placeholder for $img"
    fi
done

echo "Image verification complete."
