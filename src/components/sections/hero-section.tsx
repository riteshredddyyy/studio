'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowLeft, ArrowRight, ChevronRight, Loader2 } from 'lucide-react';
import { drinkVariants } from '@/lib/drink-data';
import { Button } from '@/components/ui/button';
import LoadingScreen from '@/components/loading-screen';
import { cn } from '@/lib/utils';
import { FacebookIcon, InstagramIcon, TwitterIcon } from '../icons';

interface HeroSectionProps {
  currentVariantIndex: number;
  setCurrentVariantIndex: React.Dispatch<React.SetStateAction<number>>;
}

const SCROLL_ANIMATION_HEIGHT = 2; // in vh units, e.g., 2 means 200vh

export default function HeroSection({ currentVariantIndex, setCurrentVariantIndex }: HeroSectionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageFrames = useRef<HTMLImageElement[]>([]);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isSwitching, setIsSwitching] = useState(false);
  const [isTextVisible, setIsTextVisible] = useState(false);
  
  const currentVariant = drinkVariants[currentVariantIndex];

  const padFrame = (num: number) => num.toString().padStart(3, '0');

  const preloadImages = useCallback((onComplete: () => void) => {
    let loadedCount = 0;
    const numFrames = currentVariant.frameCount;
    imageFrames.current = [];
    
    for (let i = 0; i < numFrames; i++) {
      const img = new Image();
      const frameIndex = padFrame(i);
      img.src = currentVariant.webpBaseUrl.replace('{frame}', frameIndex);
      imageFrames.current.push(img);

      img.onload = () => {
        loadedCount++;
        setLoadingProgress((loadedCount / numFrames) * 100);
        if (loadedCount === numFrames) {
          onComplete();
        }
      };
      img.onerror = () => {
        // Handle image loading error if necessary
        console.error(`Failed to load image: ${img.src}`);
        loadedCount++;
        setLoadingProgress((loadedCount / numFrames) * 100);
        if (loadedCount === numFrames) {
          onComplete();
        }
      };
    }
  }, [currentVariant]);

  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const img = imageFrames.current[frameIndex];
    if (ctx && img && img.complete) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const hRatio = canvas.width / img.width;
      const vRatio = canvas.height / img.height;
      const ratio = Math.max(hRatio, vRatio);
      const centerShift_x = (canvas.width - img.width * ratio) / 2;
      const centerShift_y = (canvas.height - img.height * ratio) / 2;
      ctx.drawImage(img, 0, 0, img.width, img.height, centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
    }
  }, []);
  
  const handleScroll = useCallback(() => {
    const scrollFraction = Math.min(1, window.scrollY / (window.innerHeight * SCROLL_ANIMATION_HEIGHT));
    const frameIndex = Math.floor(scrollFraction * (currentVariant.frameCount - 1));
    requestAnimationFrame(() => drawFrame(frameIndex));
  }, [currentVariant.frameCount, drawFrame]);

  const handleResize = useCallback(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      handleScroll();
    }
  }, [handleScroll]);

  useEffect(() => {
    if (!isLoaded) {
      preloadImages(() => {
        setIsLoaded(true);
        setTimeout(() => setIsTextVisible(true), 100);
      });
    }
  }, [isLoaded, preloadImages]);

  useEffect(() => {
    if (isLoaded) {
      window.addEventListener('scroll', handleScroll);
      window.addEventListener('resize', handleResize);
      handleResize();
      return () => {
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('resize', handleResize);
      };
    }
  }, [isLoaded, handleScroll, handleResize]);
  
  const switchVariant = useCallback((newIndex: number) => {
    setIsTextVisible(false);
    setIsSwitching(true);
    setCurrentVariantIndex(newIndex);
    
    // This effect will be triggered by change in currentVariantIndex
    // We pre-load new images in a separate effect
    // We can show a loading spinner here
  }, [setCurrentVariantIndex]);

  useEffect(() => {
    // This effect runs when the variant changes
    if (isLoaded) { // Only run for subsequent loads, not the initial one
        const newVariant = drinkVariants[currentVariantIndex];
        let loadedCount = 0;
        const numFrames = newVariant.frameCount;
        const newFrames: HTMLImageElement[] = [];

        for (let i = 0; i < numFrames; i++) {
            const img = new Image();
            const frameIndex = padFrame(i);
            img.src = newVariant.webpBaseUrl.replace('{frame}', frameIndex);
            newFrames.push(img);
            img.onload = () => {
                loadedCount++;
                if (loadedCount === numFrames) {
                    imageFrames.current = newFrames;
                    setIsSwitching(false);
                    handleScroll(); // Draw first frame of new sequence
                    setTimeout(() => setIsTextVisible(true), 100);
                }
            };
        }
    }
  }, [currentVariantIndex, isLoaded, handleScroll]);

  const handlePrev = () => {
    const newIndex = (currentVariantIndex - 1 + drinkVariants.length) % drinkVariants.length;
    switchVariant(newIndex);
  };

  const handleNext = () => {
    const newIndex = (currentVariantIndex + 1) % drinkVariants.length;
    switchVariant(newIndex);
  };

  if (!isLoaded) {
    return <LoadingScreen progress={loadingProgress} />;
  }

  return (
    <section id="hero" className="relative h-[calc(100vh+200px)] p-0" style={{ height: `${(SCROLL_ANIMATION_HEIGHT + 1) * 100}vh` }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="absolute top-0 left-0 h-full w-full" />
        <div className="absolute inset-0 bg-black/30" />

        <div className="absolute top-0 left-0 container mx-auto h-full w-full p-4 md:p-6">
          <div className="relative flex h-full items-center">
            {/* Left Side Content */}
            <div className={cn("w-full max-w-md space-y-6 text-left text-white transition-opacity duration-700", isTextVisible ? 'opacity-100' : 'opacity-0')}>
              <h1 className="font-headline text-6xl font-bold uppercase tracking-tighter md:text-8xl lg:text-9xl" style={{color: 'hsl(var(--primary))'}}>
                {currentVariant.name}
              </h1>
              <h2 className="font-sans text-2xl font-light text-white/80 md:text-3xl">
                {currentVariant.subtitle}
              </h2>
              <p className="max-w-prose text-base text-white/90 md:text-lg">
                {currentVariant.description}
              </p>
              <div className="flex items-center gap-4">
                <Button size="lg" variant="outline" className="rounded-full border-2 border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground">
                  ADD TO CART
                </Button>
                <Button size="lg" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                  FIND A STORE <ChevronRight className="ml-2 h-4 w-4"/>
                </Button>
              </div>
            </div>

            {/* Right Side Navigation */}
            <div className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 flex items-center gap-4 text-white">
               <div className="relative flex items-center gap-4">
                 {isSwitching && <Loader2 className="absolute -left-10 h-6 w-6 animate-spin text-primary" />}
                 <div className="flex flex-col items-center gap-2">
                    <button onClick={handlePrev} disabled={isSwitching} className="group flex items-center gap-1 text-sm uppercase tracking-widest disabled:opacity-50">
                        <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-1" /> Prev
                    </button>
                    <div className="h-10 w-px bg-white/30" />
                    <button onClick={handleNext} disabled={isSwitching} className="group flex items-center gap-1 text-sm uppercase tracking-widest disabled:opacity-50">
                        Next <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                    </button>
                 </div>
                 <span className="font-headline text-7xl font-bold md:text-8xl lg:text-9xl text-white/50">
                    {String(currentVariantIndex + 1).padStart(2, '0')}
                 </span>
               </div>
            </div>

            {/* Bottom Socials */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 text-white">
                <a href="#" aria-label="Twitter"><TwitterIcon className="h-5 w-5 opacity-70 transition-opacity hover:opacity-100" /></a>
                <a href="#" aria-label="Instagram"><InstagramIcon className="h-5 w-5 opacity-70 transition-opacity hover:opacity-100" /></a>
                <a href="#" aria-label="Facebook"><FacebookIcon className="h-5 w-5 opacity-70 transition-opacity hover:opacity-100" /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
