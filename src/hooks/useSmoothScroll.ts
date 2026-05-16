import { useEffect, useRef } from 'react';

export function useSmoothScrollToSection(targetId: string) {
  const isScrolling = useRef(false);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      // Only hijack vertical scrolling in the first section
      if (isScrolling.current) return;
      
      // Detect if we're near the top of the page and scrolling down
      if (window.scrollY < window.innerHeight && e.deltaY > 0) {
        e.preventDefault();
        
        // Only trigger once per scroll session
        isScrolling.current = true;
        
        // Smooth scroll to target section
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
        
        // Reset after animation completes
        scrollTimeout.current = setTimeout(() => {
          isScrolling.current = false;
        }, 1000);
      }
    };

    // Add event listener with passive: false to allow preventDefault
    window.addEventListener('wheel', handleWheel, { passive: false });
    
    return () => {
      window.removeEventListener('wheel', handleWheel);
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }
    };
  }, [targetId]);
}