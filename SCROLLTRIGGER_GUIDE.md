# ScrollTrigger Guide

ScrollTrigger is now installed and ready to use in your project! Here's how to use it effectively.

## 🚀 What's Already Implemented

### 1. **Basic Setup**
- ScrollTrigger is imported and registered in `src/App.jsx`
- Proper cleanup is implemented to prevent memory leaks

### 2. **Current Animations**
- **Main Content**: Fades in from bottom when scrolled into view
- **Container 1**: Left content slides in from left, right content slides in from right
- **Container 2**: Similar slide animations for "Who We Are" section
- **Container 3**: Staggered animations for "Agile", "Innovative", "Cultured" text
- **Character Animations**: Individual letter animations for the "Agile" text

## 📖 How to Use ScrollTrigger

### Basic Syntax
```javascript
gsap.fromTo(element, 
    { fromState }, 
    {
        toState,
        duration: 1,
        scrollTrigger: {
            trigger: element,
            start: "top 80%", // Animation starts when top of element hits 80% of viewport
            end: "bottom 20%", // Animation ends when bottom of element hits 20% of viewport
            toggleActions: "play none none reverse" // play on enter, reverse on leave
        }
    }
);
```

### Common ScrollTrigger Options

#### **Trigger Points**
- `"top 80%"` - When top of element hits 80% down the viewport
- `"center center"` - When center of element hits center of viewport
- `"bottom 20%"` - When bottom of element hits 20% down the viewport

#### **Toggle Actions**
- `"play none none reverse"` - Play on enter, reverse on leave
- `"play none none none"` - Play once, don't reverse
- `"restart pause reverse pause"` - Restart on enter, pause on leave, reverse on exit

#### **Markers** (for debugging)
```javascript
scrollTrigger: {
    trigger: element,
    start: "top 80%",
    markers: true // Shows trigger points in browser
}
```

## 🎨 Animation Examples

### 1. **Fade In Animation**
```javascript
gsap.fromTo('.my-element', 
    { opacity: 0, y: 50 },
    {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
            trigger: '.my-element',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        }
    }
);
```

### 2. **Slide In Animation**
```javascript
gsap.fromTo('.slide-element', 
    { x: -100, opacity: 0 },
    {
        x: 0,
        opacity: 1,
        duration: 1,
        scrollTrigger: {
            trigger: '.slide-element',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        }
    }
);
```

### 3. **Staggered Animation**
```javascript
gsap.fromTo('.stagger-elements', 
    { y: 100, opacity: 0 },
    {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2, // 0.2 second delay between each element
        scrollTrigger: {
            trigger: '.stagger-elements',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        }
    }
);
```

### 4. **Scale Animation**
```javascript
gsap.fromTo('.scale-element', 
    { scale: 0.5, opacity: 0 },
    {
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: "back.out(1.7)",
        scrollTrigger: {
            trigger: '.scale-element',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        }
    }
);
```

## 🔧 Advanced Features

### **Pin Elements**
```javascript
gsap.to('.pin-element', {
    scrollTrigger: {
        trigger: '.pin-element',
        start: 'top top',
        end: 'bottom top',
        pin: true, // Pins the element to the viewport
        pinSpacing: false
    }
});
```

### **Parallax Effect**
```javascript
gsap.to('.parallax-element', {
    y: -200,
    scrollTrigger: {
        trigger: '.parallax-element',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1 // Smooth scrubbing effect
    }
});
```

### **Progress-Based Animation**
```javascript
gsap.fromTo('.progress-element', 
    { width: '0%' },
    {
        width: '100%',
        scrollTrigger: {
            trigger: '.progress-element',
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: 1
        }
    }
);
```

## 🧹 Cleanup

Always clean up ScrollTrigger instances when components unmount:

```javascript
useEffect(() => {
    // Your ScrollTrigger animations here
    
    return () => {
        // Cleanup
        ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
}, []);
```

## 🎯 Tips for Best Performance

1. **Use `once: true`** for one-time animations
2. **Use `markers: true`** during development to see trigger points
3. **Optimize trigger points** to avoid unnecessary animations
4. **Clean up instances** to prevent memory leaks
5. **Use `scrub`** for smooth scroll-based animations

## 🚨 Common Issues

### **Animations not triggering?**
- Check if elements exist in DOM
- Verify trigger points are correct
- Ensure ScrollTrigger is registered

### **Performance issues?**
- Reduce number of simultaneous animations
- Use `once: true` for one-time animations
- Optimize trigger points

### **Memory leaks?**
- Always clean up ScrollTrigger instances
- Use proper cleanup in useEffect return function

---

Now you're ready to create amazing scroll-based animations! 🎉
