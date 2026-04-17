# Profile Photo Styling Guide

## Implementation Details

Your profile photo has been integrated into the HeroSection component with the following features:

### ✨ Features Included

#### 1. **Responsive Layout**
- **Mobile (< 768px)**: Image and text stack vertically (centered)
- **Desktop (>= 768px)**: Image on left, text on right (2-column grid)
- Dynamic sizing: 224px (mobile) → 256px (tablet) → 288px (desktop)

#### 2. **Styling & Effects**
- **Shape**: Perfectly circular (border-radius: 50%)
- **Border**: Ring with primary color (2px border + ring offset)
- **Shadow**: Box shadow for depth and dimension
- **Overlay**: Subtle gradient overlay for visual polish
- **Hover**: Ring color intensifies on hover for interactivity

#### 3. **Animations**
- **Fade-in**: Smooth 1-second fade-in on page load
- **Rotating Ring**: 360° rotation animation (20-second loop)
- **Hover Scale**: 5% scale increase on hover
- **Staggered Entry**: Text elements appear after image with delays

### 🎨 Customization Options

#### Change Image Size
Edit the width/height values in `HeroSection.tsx` (line ~70):
```tsx
// Current: 224px (mobile) → 256px (tablet) → 288px (desktop)
className="w-56 sm:w-64 md:w-72 h-56 sm:h-64 md:h-72"

// Examples:
// Smaller: w-48 sm:w-56 md:w-64
// Larger: w-64 sm:w-72 md:w-80
```

#### Modify Ring Color
Change the primary color in `tailwind.config.ts` or override in the className:
```tsx
// Current: primary color with opacity
className="ring-2 ring-primary/50 hover:ring-primary/80"

// Custom example:
className="ring-2 ring-blue-500/50 hover:ring-blue-500/80"
```

#### Adjust Animation Duration
**Rotate ring duration** (line ~81):
```tsx
// Current: 20-second rotation
transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
// Change to: duration: 10, // Faster rotation
```

**Fade-in duration** (line ~90):
```tsx
// Current: 1-second fade
transition={{ duration: 1, delay: 0.3 }}
// Change to: duration: 0.5, // Faster fade
```

**Hover scale animation** (line ~40):
```tsx
// Current: 5% scale increase
scale: 1.05,
// Change to: scale: 1.1, // More dramatic effect
```

#### Remove or Modify Effects
**Remove rotating border**:
- Delete the animated `<motion.div>` element starting at line ~76

**Remove shine overlay**:
- Delete the gradient overlay `<div>` at line ~94

**Change hover behavior**:
- Modify `imageVariants` object (lines ~29-36)

### 📱 Responsive Breakpoints

The component uses Tailwind's standard breakpoints:
- **sm**: 640px
- **md**: 768px (grid layout changes here)
- **lg**: 1024px

### 🔧 Advanced Customization

#### Add a Border Instead of Ring
```tsx
className="w-full h-full rounded-full object-cover shadow-2xl border-4 border-primary"
```

#### Add Filter Effects
```tsx
className="... filter grayscale-0 hover:grayscale-[30%] transition-all"
```

#### Change Image Fit
```tsx
// Current: object-cover (crops to fit)
className="... object-cover"

// Alternatives:
// object-contain: (shows entire image, may add padding)
// object-fill: (stretches image)
```

### 🐛 Troubleshooting

**Image not showing?**
- Ensure `profile.jpg` is in `src/assets/` folder
- Check the import path matches your filename exactly
- Try refreshing the page (Ctrl+Shift+R for hard refresh)

**Image stretched or distorted?**
- Make sure your source image is square (1:1 aspect ratio)
- Verify `object-cover` is in the className

**Animation not smooth?**
- Check browser hardware acceleration is enabled
- Reduce duration values if performance is degraded

**Mobile layout broken?**
- Verify `md:` prefix on `md:order-first` (should reorder only on desktop)
- Check grid breakpoint in Tailwind config

### 📦 Container Width & Spacing

The component uses `md:grid-cols-2 gap-8 sm:gap-12 md:gap-16` for spacing:
- **Mobile gap**: 32px (8 units)
- **Tablet gap**: 48px (12 units)  
- **Desktop gap**: 64px (16 units)

Adjust these in the grid className if needed.

## Performance Notes

- **Image optimization**: Keep image under 200KB
- **File format**: Use WebP for best compression (if supported)
- **Lazy loading**: Component loads image on page mount
- **Animation**: GPU-accelerated with `transform` and `opacity`

## Browser Support

Features used are supported in all modern browsers:
- CSS Grid & Flexbox
- CSS Transforms
- Framer Motion (JavaScript animation)
- Modern image formats (JPG, PNG, WebP)
