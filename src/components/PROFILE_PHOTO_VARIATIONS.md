# Profile Photo - Code Variations & Examples

## Current Implementation Breakdown

### Image Container Structure
```tsx
<motion.div
  variants={imageVariants}
  whileHover="hover"
  className="flex justify-center order-first md:order-first"
>
  <div className="relative w-56 sm:w-64 md:w-72 h-56 sm:h-64 md:h-72">
    {/* Rotating border ring */}
    <motion.div className="absolute inset-0 rounded-full border-2 border-primary/30" />
    
    {/* Profile image */}
    <motion.img className="w-full h-full rounded-full object-cover shadow-2xl ..." />
    
    {/* Gradient overlay */}
    <div className="absolute inset-0 rounded-full bg-gradient-to-br ..." />
  </div>
</motion.div>
```

---

## 🎨 Styling Variations

### Variation 1: Minimal Style (No Ring)
Remove the decorative ring for a clean, modern look:

```tsx
{/* Rotating border ring - REMOVE THIS BLOCK */}
<motion.div
  className="absolute inset-0 rounded-full border-2 border-primary/30"
  animate={{ rotate: 360 }}
  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
/>
```

Result: Clean circular image with just shadow

---

### Variation 2: Badge/Frame Border
Replace ring with a solid colored frame:

```tsx
// Instead of motion div with rotating border:
<div className="absolute inset-0 rounded-full border-4 border-primary bg-gradient-to-br from-primary/10 to-transparent" />
```

---

### Variation 3: Gradient Ring
Use a gradient for the rotating border:

```tsx
<motion.div
  className="absolute inset-0 rounded-full border-2 bg-gradient-to-r from-primary via-accent to-primary bg-clip-border opacity-50"
  animate={{ rotate: 360 }}
  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
/>
```

---

### Variation 4: Larger/Smaller Sizes
Adjust responsive sizing:

```tsx
// Smaller
className="w-48 sm:w-56 md:w-64 h-48 sm:h-56 md:h-64"

// Medium-Large
className="w-60 sm:w-72 md:w-80 h-60 sm:h-72 md:h-80"

// Extra Large
className="w-72 sm:w-80 md:h-96 h-72 sm:h-80 md:h-96"
```

---

## ⚡ Animation Variations

### Variation 1: Slower Rotation
```tsx
// Current: 20 seconds
transition={{ duration: 20, repeat: Infinity, ease: "linear" }}

// Slower (30 seconds)
transition={{ duration: 30, repeat: Infinity, ease: "linear" }}

// Very Slow (60 seconds)
transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
```

---

### Variation 2: Faster Hover Scale
```tsx
// Current
scale: 1.05,
transition: { duration: 0.3 }

// More dramatic
scale: 1.15,
transition: { duration: 0.4 }

// Subtle
scale: 1.02,
transition: { duration: 0.2 }
```

---

### Variation 3: Add Rotation on Hover
```tsx
const imageVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8 },
  },
  hover: {
    scale: 1.05,
    rotate: 5,  // Add rotation
    transition: { duration: 0.3 },
  },
};
```

---

### Variation 4: Pulse Effect Instead of Rotation
```tsx
// Replace the motion.div with rotating border:
<motion.div
  className="absolute inset-0 rounded-full border-2 border-primary/30"
  animate={{
    boxShadow: [
      "0 0 0 0 rgba(var(--primary-rgb), 0.7)",
      "0 0 0 10px rgba(var(--primary-rgb), 0)",
    ],
  }}
  transition={{ duration: 2, repeat: Infinity }}
/>
```

---

## 🎯 Filter Effects

### Grayscale Hover
```tsx
<motion.img
  className="... grayscale-[100%] hover:grayscale-0 transition-all duration-500"
/>
```

### Brightness/Contrast
```tsx
<motion.img
  className="... brightness-100 hover:brightness-110 transition-all"
/>
```

### Dark Overlay Hover
```tsx
<motion.img
  className="... hover:brightness-75 transition-all duration-300"
/>
```

---

## 📐 Layout Variations

### Variation 1: Image on Right (Desktop)
Change the order:
```tsx
// Current (image left on desktop)
className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"

// Image right on desktop
className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center md:flex-row-reverse"

// In image div, change:
// From: className="order-first md:order-first"
// To: className="order-first md:order-last"
```

Result: Text on left, image on right (desktop only)

---

### Variation 2: Smaller Gap on Mobile
```tsx
// Current
className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 md:gap-16"

// Tighter on mobile
className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 md:gap-16"
```

---

### Variation 3: Never Stack (Always Side-by-Side)
```tsx
// Change grid-cols-1 to grid-cols-2
className="grid grid-cols-2 md:grid-cols-2 gap-8 sm:gap-12 md:gap-16 items-center"

// May need to adjust image size for small screens
className="w-32 sm:w-48 md:w-72 h-32 sm:h-48 md:h-72"
```

---

## 🔌 Integration Examples

### Add Caption Below Image
```tsx
<motion.div className="flex flex-col items-center">
  <div className="relative w-56 sm:w-64 md:w-72 h-56 sm:h-64 md:h-72">
    {/* Image container */}
  </div>
  <p className="mt-4 text-center text-sm text-muted-foreground">
    Your Caption Here
  </p>
</motion.div>
```

---

### Add Social Links Below Image
```tsx
<motion.div className="flex flex-col items-center">
  <div className="relative w-56 sm:w-64 md:w-72 h-56 sm:h-64 md:h-72">
    {/* Image container */}
  </div>
  <div className="flex gap-3 mt-4">
    <a href="#">
      <Github size={20} className="text-muted-foreground hover:text-primary" />
    </a>
    <a href="#">
      <Linkedin size={20} className="text-muted-foreground hover:text-primary" />
    </a>
  </div>
</motion.div>
```

---

### Make Image Clickable (Open Modal)
```tsx
import { useState } from "react";

const [isOpen, setIsOpen] = useState(false);

// In JSX:
<motion.img
  onClick={() => setIsOpen(true)}
  className="... cursor-pointer"
/>

// Add modal component
{isOpen && (
  <dialog open className="fixed inset-0 z-50 flex items-center justify-center">
    <img src={profileImage} alt="Profile" className="max-w-2xl" />
    <button onClick={() => setIsOpen(false)}>Close</button>
  </dialog>
)}
```

---

## 🎬 Advanced Animation Ideas

### Wave Animation
```tsx
<motion.div
  animate={{ y: [0, -5, 0] }}
  transition={{ duration: 3, repeat: Infinity }}
>
  {/* Image */}
</motion.div>
```

### Bounce on Load
```tsx
initial={{ scale: 0, rotate: -180 }}
animate={{ scale: 1, rotate: 0 }}
transition={{ type: "spring", stiffness: 100, damping: 15 }}
```

### Parallax Scroll Effect
```tsx
import { useScroll, useTransform } from "framer-motion";

const { scrollY } = useScroll();
const y = useTransform(scrollY, [0, 500], [0, 100]);

<motion.div style={{ y }}>
  {/* Image */}
</motion.div>
```

---

## 💾 Copy-Paste Ready Blocks

### Minimal Dark Mode Version
```tsx
<motion.div className="flex justify-center">
  <div className="relative w-64 h-64">
    <motion.img
      src={profileImage}
      alt="Profile"
      className="w-full h-full rounded-full object-cover shadow-xl ring-4 ring-slate-800 dark:ring-slate-200"
    />
  </div>
</motion.div>
```

### Professional Glassmorphism Effect
```tsx
<div className="relative w-64 h-64 backdrop-blur-xl bg-white/10 rounded-full p-2">
  <img
    src={profileImage}
    alt="Profile"
    className="w-full h-full rounded-full object-cover"
  />
</div>
```

---

## 🧪 Testing Different Look & Feel

Try these combinations:

| Style | Animation | Size | Ring |
|-------|-----------|------|------|
| Modern | Fade + Scale | md | Subtle |
| Professional | Rotate | lg | Bold |
| Playful | Bounce | md | Animated |
| Minimal | Fade | sm | None |
| Elegant | Float | lg | Gradient |

---

## 📝 Notes

- All variations use existing Tailwind classes
- No additional CSS needed
- Framer Motion required (already in project)
- Test on mobile & desktop viewports
- Optimize images before deployment
- Keep animations < 30MB total for performance
