# Assets Folder

## Profile Photo

Store your profile photo in this folder as `profile.jpg`.

### Recommended specifications:
- **Format**: JPG, PNG, or WebP
- **Size**: 400x400 pixels minimum (square format recommended)
- **File size**: Optimize to under 200KB for best performance
- **Quality**: High resolution for crisp display on all devices
- **Aspect ratio**: 1:1 (square)

### How to add your photo:
1. Save your profile photo as `profile.jpg` in this directory
2. The HeroSection component will automatically display it with:
   - Circular styling (50% border-radius)
   - Responsive sizing (224px mobile, 256px tablet, 288px desktop)
   - Smooth fade-in animation
   - Hover scale effect
   - Animated rotating border ring
   - Ring shadow for depth

### Image optimization tips:
- Consider using an online image optimizer like TinyPNG or ImageOptim
- Use square images for the circular mask effect
- Ensure good lighting and contrast in your photo

**Important**: The component imports `profile.jpg`. Make sure your file is named exactly as specified or update the import path in `src/components/HeroSection.tsx`.
