import { useEffect } from 'react';
import Navigation from './components/Navigation';
import AuroraBackground from './components/AuroraBackground';
import HeroVideo from './components/HeroVideo';
import TransitionSection from './components/TransitionSection';
import Philosophy from './components/Philosophy';
import Products from './components/Products';
import Technology from './components/Technology';
import Scenarios from './components/Scenarios';
import Details from './components/Details';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    let isAnimating = false;

    const handleWheel = (e: WheelEvent) => {
      if (isAnimating) return;
      if (window.scrollY >= window.innerHeight) return;
      
      if (e.deltaY > 0) {
        e.preventDefault();
        isAnimating = true;
        
        const targetElement = document.getElementById('philosophy');
        if (targetElement) {
          const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY + 60;
          smoothScrollTo(targetPosition, 800);
        }
        
        // 动画完成后立即解锁
        setTimeout(() => {
          isAnimating = false;
        }, 800);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    
    return () => {
      window.removeEventListener('wheel', handleWheel);
    };
  }, []);

  return (
    <div className="min-h-screen bg-brand-ice">
      {/* Fixed Aurora Background - Persists across entire page */}
      <AuroraBackground />

      {/* Navigation */}
      <Navigation />

      {/* Hero Section with Cinematic Video */}
      <HeroVideo />

      {/* Transition Section - Natural Flow Animation */}
      <TransitionSection />

      {/* Philosophy Section */}
      <Philosophy />

      {/* Products Section */}
      <Products />

      {/* Technology Section */}
      <Technology />

      {/* Scenarios Section */}
      <Scenarios />

      {/* Details Section */}
      <Details />

      {/* Contact Section */}
      <Contact />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;

// Custom smooth scroll with easing
function smoothScrollTo(targetPosition: number, duration: number) {
  const startPosition = window.scrollY;
  const distance = targetPosition - startPosition;
  const startTime = performance.now();

  function easeInOutCubic(t: number): number {
    return t < 0.5
      ? 4 * t * t * t
      : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function animation(currentTime: number) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeProgress = easeInOutCubic(progress);
    
    window.scrollTo(0, startPosition + distance * easeProgress);
    
    if (progress < 1) {
      requestAnimationFrame(animation);
    }
  }

  requestAnimationFrame(animation);
}