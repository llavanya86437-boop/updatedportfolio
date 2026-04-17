# HeroSection.tsx - Complete Component Reference

## Full Implementation

```tsx
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";
import { getProfile } from "@/lib/firebaseUtils";
import profileImage from "@/assets/profile.jpg";

const HeroSection = () => {
  const [profile, setProfile] = useState({ name: "", role: "", about: "" });

  useEffect(() => {
    getProfile((data) => {
      setProfile(data || { name: "", role: "", about: "" });
    });
  }, []);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8 },
    },
    hover: {
      scale: 1.05,
      transition: { duration: 0.3 },
    },
  };

  return (
    <section className="relative min-h-screen md:min-h-[100vh] flex items-center justify-center overflow-visible bg-mesh pt-20 sm:pt-24 md:pt-0">
      {/* Animated gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-40 sm:w-64 md:w-72 h-40 sm:h-64 md:h-72 rounded-full bg-primary/10 blur-[80px] sm:blur-[100px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-48 sm:w-80 md:w-96 h-48 sm:h-80 md:h-96 rounded-full bg-accent/10 blur-[100px] sm:blur-[120px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />

      <div className="container mx-auto relative z-10">
        {/* Grid layout: Image on left (desktop), stacked on mobile */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 md:gap-16 items-center"
        >
          {/* Profile Image - shown first on mobile, left on desktop */}
          <motion.div
            variants={imageVariants}
            whileHover="hover"
            className="flex justify-center order-first md:order-first"
          >
            <div className="relative w-56 sm:w-64 md:w-72 h-56 sm:h-64 md:h-72">
              {/* Animated border ring */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-primary/30"
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />

              {/* Profile image with smooth fade-in */}
              <motion.img
                src={profileImage}
                alt="Profile"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.3 }}
                className="w-full h-full rounded-full object-cover shadow-2xl ring-offset-2 ring-2 ring-primary/50 hover:ring-primary/80 transition-all duration-300"
              />

              {/* Subtle glow overlay */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-transparent pointer-events-none" />
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div className="text-center md:text-left">
            <motion.p
              variants={itemVariants}
              className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4"
            >
              Welcome to my portfolio
            </motion.p>

            <motion.h1
              variants={itemVariants}
              className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4"
            >
              <span className="gradient-text">{profile.name || "Your Name"}</span>
            </motion.h1>

            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center md:justify-start gap-2 sm:gap-3 mb-6"
            >
              <span className="h-px w-4 sm:w-8 bg-primary/50" />
              <p className="text-sm sm:text-lg md:text-xl text-secondary font-display font-medium">
                {profile.role || "Developer"}
              </p>
              <span className="h-px w-4 sm:w-8 bg-accent/50" />
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base text-muted-foreground max-w-2xl mb-8 sm:mb-10 leading-relaxed"
            >
              {profile.about || "Passionate about building real-world applications and learning modern technologies."}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row flex-wrap items-center justify-center md:justify-start gap-3 sm:gap-4"
            >
              <a
                href="#projects"
                className="glow-button px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg bg-primary text-primary-foreground font-medium text-xs sm:text-sm transition-transform hover:scale-105 w-full sm:w-auto text-center"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="glow-button px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg border border-primary/30 text-foreground font-medium text-xs sm:text-sm flex items-center justify-center gap-2 transition-transform hover:scale-105 hover:border-primary/60 w-full sm:w-auto"
              >
                <Mail size={16} /> Contact Me
              </a>
              <a
                href="#"
                className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg text-muted-foreground font-medium text-xs sm:text-sm flex items-center justify-center gap-2 hover:text-foreground transition-colors w-full sm:w-auto"
              >
                <Download size={16} /> Resume
              </a>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
            <ArrowDown size={20} className="animate-float" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
```

---

## Key Sections Explained

### 1. Image Import
```tsx
import profileImage from "@/assets/profile.jpg";
```
- Imports the profile photo from the assets folder
- TypeScript path alias `@/` should resolve to `src/`
- Ensure file is named exactly `profile.jpg`

---

### 2. Responsive Grid Layout
```tsx
className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 md:gap-16 items-center"
```
- `grid-cols-1`: Single column on mobile (stacked)
- `md:grid-cols-2`: Two columns on medium screens+ (side-by-side)
- `gap-*`: Spacing increases responsively
- `items-center`: Vertically aligns content

---

### 3. Image Container
```tsx
<div className="relative w-56 sm:w-64 md:w-72 h-56 sm:h-64 md:h-72">
```
- `relative`: Required for absolute positioning of children
- `w-56 sm:w-64 md:w-72`: Width responsive sizing (224px → 256px → 288px)
- Same for height: maintains square aspect ratio
- `[16rem] sm:[16rem] md:[18rem]` in pixels

---

### 4. Rotating Border Ring
```tsx
<motion.div
  className="absolute inset-0 rounded-full border-2 border-primary/30"
  animate={{ rotate: 360 }}
  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
/>
```
- `absolute inset-0`: Fills entire parent
- `rounded-full`: Perfect circle
- `animate={{ rotate: 360 }}`: Continuous 360° rotation
- `duration: 20`: One rotation per 20 seconds
- `ease: "linear"`: Even speed throughout rotation

---

### 5. Profile Image
```tsx
<motion.img
  src={profileImage}
  alt="Profile"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 1, delay: 0.3 }}
  className="w-full h-full rounded-full object-cover shadow-2xl ring-offset-2 ring-2 ring-primary/50 hover:ring-primary/80 transition-all duration-300"
/>
```

Styling breakdown:
- `rounded-full`: Circular shape (50% border-radius)
- `object-cover`: Crops image to fit circle
- `shadow-2xl`: Deep shadow for depth
- `ring-2 ring-primary/50`: 2px inner ring with opacity
- `ring-offset-2`: Gap between image and ring
- `hover:ring-primary/80`: Intensify ring on hover

Animation:
- `initial={{ opacity: 0 }}`: Start transparent
- `animate={{ opacity: 1 }}`: Fade to visible
- `duration: 1`: 1-second fade-in
- `delay: 0.3`: Wait 0.3s before starting

---

### 6. Gradient Overlay
```tsx
<div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-transparent pointer-events-none" />
```
- Creates subtle shine effect on image
- `bg-gradient-to-br`: Diagonal gradient (top-left to bottom-right)
- `from-primary/20 to-transparent`: Fades from colored to transparent
- `pointer-events-none`: Doesn't interfere with interactions

---

### 7. Text Content with Staggered Animation
```tsx
<motion.div className="text-center md:text-left">
  <motion.p variants={itemVariants}>
    {/* Content */}
  </motion.p>
</motion.div>
```
- `variants={itemVariants}`: Uses staggered animation
- `text-center md:text-left`: Centers on mobile, left-aligns on desktop
- Each child animated with 0.6s duration
- Stagger delay creates cascade effect

---

### 8. Animation Variants
```tsx
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8 },
  },
  hover: {
    scale: 1.05,
    transition: { duration: 0.3 },
  },
};
```

Purpose:
- Reusable animation definitions
- `containerVariants`: Controls stagger timing
- `itemVariants`: Individual element animations
- `imageVariants`: Image-specific animations with hover state

---

## Tailwind Classes Reference

### Responsive Prefixes Used
- `sm:` - 640px and up
- `md:` - 768px and up
- `lg:` - 1024px and up

### Key Classes
- `grid-cols-*`: Grid column count
- `rounded-full`: 50% border-radius
- `object-cover`: Image crop behavior
- `ring-*`: CSS ring effect
- `transition-*`: Animation enablement
- `gradient-text`: Custom class (see tailwind config)

---

## Browser Compatibility

- Modern CSS Grid: ✅ All modern browsers
- Flexbox: ✅ All modern browsers  
- CSS Transforms: ✅ All modern browsers
- Framer Motion: ✅ Chrome, Firefox, Safari, Edge
- CSS Rings: ✅ All modern browsers (IE11 needs fallback)

---

## Type Safety

The component uses TypeScript. If you get type errors:

```tsx
// Profile type should match your Firebase structure
interface Profile {
  name: string;
  role: string;
  about: string;
}

const [profile, setProfile] = useState<Profile>({ 
  name: "", 
  role: "", 
  about: "" 
});
```

---

## Performance Optimization Tips

1. **Image Size**: Keep under 200KB
2. **Format**: Use WebP with JPG fallback
3. **Animation**: GPU-accelerated (uses `transform` & `opacity`)
4. **Lazy Loading**: Loads on component mount
5. **No Layout Shift**: Fixed dimensions prevent CLS
6. **Responsive Images**: Consider `srcset` for multiple resolutions

---

## Common Modifications

### Remove Ring Rotation
Delete the `<motion.div>` starting with `animate={{ rotate: 360 }}`

### Make Image Square (Not Circle)
Change `rounded-full` to `rounded-lg` or `rounded-none`

### Change Animation Speed
Modify `duration: 20` to your preference (smaller = faster)

### Add Image Caption
```tsx
<motion.div>
  {/* Image container */}
  <p className="mt-4 text-center text-sm text-muted-foreground">
    Your caption here
  </p>
</motion.div>
```

---

## Debugging

### Image Not Showing
1. Check file exists: `src/assets/profile.jpg`
2. Verify import path resolves correctly
3. Check browser console for errors
4. Hard refresh: Ctrl+Shift+R

### Layout Issues
1. Check Tailwind CSS is loaded
2. Verify responsive classes work at different breakpoints
3. Clear Next.js cache if applicable

### Animation Not Working
1. Ensure Framer Motion is installed
2. Check browser dev tools for console errors
3. Disable motion in OS settings may affect animations

