import React, { useRef, useEffect, useState, useMemo } from 'react'
import canvasImages from './canvasimages'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap';
import './index.css';

const Canvas = ({ details }) => {
  const { startIndex, numImages, duration, size, top, left, zIndex } = details;
  const [index, setIndex] = useState({ value: startIndex })
  const [imageError, setImageError] = useState(false);
  const canvasRef = useRef(null);
  const imagesRef = useRef(new Map());
  const currentImageRef = useRef(null);
  const isInitializedRef = useRef(false);
  
  // Preload images for this canvas instance
  useMemo(() => {
    const images = new Map();
    const startIdx = startIndex;
    const endIdx = startIndex + numImages;
    
    for (let i = startIdx; i < endIdx; i++) {
      const img = new window.Image();
      img.src = canvasImages[i];
      images.set(i, img);
    }
    
    imagesRef.current = images;
  }, [startIndex, numImages]);
  
  useGSAP(() => {
    gsap.to(index, {
      value: startIndex + numImages,
      duration: duration,
      ease: "linear",
      repeat: -1,
      // yoyo: true,
      onUpdate: () => {
        setIndex({ value: Math.round(index.value) })
      }
    });

    gsap.from(canvasRef.current, {
      duration: 0.5,
      opacity: 0,
      ease: "power1.inOut",
  })
  })

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Set canvas dimensions once and keep them consistent
    if (!isInitializedRef.current) {
      canvas.width = size * 1.4;
      canvas.height = size * 1.4;
      isInitializedRef.current = true;
      
      // Set initial background to transparent
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    const currentIndex = Math.round(index.value);
    const img = imagesRef.current.get(currentIndex);
    
    if (img && img.complete && img.naturalWidth > 0) {
      // Image is already loaded - draw immediately
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      currentImageRef.current = img;
    } else if (img) {
      // Image is still loading
      const handleLoad = () => {
        if (canvasRef.current && canvasRef.current === canvas) {
          const ctx = canvasRef.current.getContext('2d');
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          currentImageRef.current = img;
        }
      };
      
      const handleError = () => {
        console.warn(`Failed to load image: ${canvasImages[currentIndex]}`);
        setImageError(true);
        
        if (canvasRef.current && canvasRef.current === canvas) {
          const ctx = canvasRef.current.getContext('2d');
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          
          // Draw a subtle placeholder pattern
          ctx.fillStyle = 'rgba(240, 240, 240, 0.8)';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          
          ctx.strokeStyle = 'rgba(221, 221, 221, 0.6)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(canvas.width, canvas.height);
          ctx.moveTo(canvas.width, 0);
          ctx.lineTo(0, canvas.height);
          ctx.stroke();
        }
      };
      
      // Remove previous event listeners to prevent memory leaks
      img.onload = null;
      img.onerror = null;
      
      // Add new event listeners
      img.onload = handleLoad;
      img.onerror = handleError;
      
      // If image is already loaded, trigger the load handler
      if (img.complete && img.naturalWidth > 0) {
        handleLoad();
      }
    }
  }, [index, size, startIndex, numImages]);

  return (
    <canvas
      data-scroll
      data-scroll-speed={Math.random().toFixed(1)}
      ref={canvasRef}
      id="canvas"
      style={{
        position: 'absolute',
        top: top + '%',
        left: left + '%',
        width: size * 1.4 + 'px',
        height: size * 1.4 + 'px',
        zIndex: zIndex,
        backgroundColor: 'transparent',
        background: 'transparent'
      }}
    ></canvas>
  );
}

export default Canvas;
