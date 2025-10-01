# PWA Icons

This directory should contain the following PWA icons:

- `icon-192.png` - 192x192px app icon
- `icon-512.png` - 512x512px app icon  
- `maskable-512.png` - 512x512px maskable icon (with safe zone padding)

## Creating Icons

You can use your existing `aat.svg` logo to generate these icons:

1. Use an online tool like https://realfavicongenerator.net/
2. Or use ImageMagick:
   ```bash
   convert aat.svg -resize 192x192 icon-192.png
   convert aat.svg -resize 512x512 icon-512.png
   convert aat.svg -resize 512x512 -gravity center -background "#0ea5e9" -extent 512x512 maskable-512.png
   ```

## Maskable Icons

Maskable icons need a safe zone - keep important content within the center 80% of the canvas.
The outer 20% may be cropped on different devices.
