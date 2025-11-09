# Creating App Icons

For the PWA to work properly, you need to create app icons.

## Quick Method (Using Online Tools)

1. **Create a simple icon design:**
   - Use a gold/silver theme
   - Size: 512x512 pixels
   - Format: PNG with transparency

2. **Use online icon generators:**
   - https://realfavicongenerator.net/
   - https://www.pwabuilder.com/imageGenerator
   - https://favicon.io/

3. **Generate icons:**
   - Upload your 512x512 image
   - Generate 192x192 and 512x512 versions
   - Download and place in `client/public/`:
     - `icon-192.png` (192x192)
     - `icon-512.png` (512x512)
     - `favicon.ico` (32x32 or 16x16)

## Simple Text-Based Icon (Temporary)

For now, the app will work without custom icons, but you'll see a default icon.

## Icon Requirements

- **icon-192.png**: 192x192 pixels (for Android)
- **icon-512.png**: 512x512 pixels (for Android and iOS)
- **favicon.ico**: 32x32 or 16x16 pixels (for browser tab)

Place all icons in the `client/public/` directory.

