import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './HeroSlider.css';

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const [imageOrientations, setImageOrientations] = useState({});
  const [imageLoaded, setImageLoaded] = useState({});
  const [preloaded, setPreloaded] = useState(false);

  // Helper to build public asset URLs (handles non-root deployments)
  const asset = (name) => `${process.env.PUBLIC_URL || ''}/${name}`;

  // Slide images from public folder
  const slides = [
    {
      id: 1,
      image: asset('Main city.jpg'),
      title: 'Rajshahi City',
      subtitle: 'The Silk City of Bangladesh'
    },
    {
      id: 2,
      image: asset('paharpur.jpg'),
      title: 'Paharpur, Rajshahi',
      subtitle: 'Ancient Heritage Site'
    },
    {
      id: 3,
      image: asset('sundarban.jpg'),
      title: 'Sundarban, Sylhet',
      subtitle: 'The Largest Mangrove Forest'
    },
    {
      id: 4,
      image: asset('Mymensingh_Shashi Lodge.jpg'),
      title: 'Shashi Lodge, Mymensingh',
      subtitle: 'Historic Architecture'
    },
    {
      id: 5,
      image: asset('sylhet Jaflong.jpg'),
      title: 'Jaflong, Sylhet',
      subtitle: 'River and Hillscape'
    }
  ];

  useEffect(() => {
    // Preload all slide images to reduce white screen between transitions
    const preload = async () => {
      await Promise.all(
        slides.map((s, i) =>
          new Promise((resolve) => {
            const img = new Image();
            img.src = s.image;
            img.onload = () => {
              setImageLoaded((prev) => ({ ...prev, [i]: true }));
              resolve(true);
            };
            img.onerror = () => resolve(false);
          })
        )
      );
      setPreloaded(true);
    };
    preload();

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // revert to previous speed

    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      nextSlide();
    }
    if (isRightSwipe) {
      prevSlide();
    }
  };

  const handleImageLoad = (index, event) => {
    const img = event.target;
    const isPortrait = img.naturalHeight > img.naturalWidth;
    setImageOrientations(prev => ({
      ...prev,
      [index]: isPortrait ? 'portrait' : 'landscape'
    }));
  };

  return (
    <section className="hero-slider">
      <div 
        className="slider-container"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            className="slide"
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '-100%', opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <div className={`slide-image ${imageOrientations[currentSlide] || ''}`}>
              <img 
                src={slides[currentSlide].image} 
                alt={slides[currentSlide].title}
                loading="eager"
                decoding="sync"
                onLoad={(e) => handleImageLoad(currentSlide, e)}
              />
              <div className="slide-overlay"></div>
            </div>
            
            <motion.div 
              className="slide-content"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
            >
              <motion.h1 
                className="slide-title"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                {slides[currentSlide].title}
              </motion.h1>
              
              <Link
                to="/about-rajshahi"
                className="btn btn-coming-soon"
              >
                Discover More
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        <motion.button
          className="slider-arrow slider-arrow-left"
          onClick={prevSlide}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronLeft size={24} />
        </motion.button>

        <motion.button
          className="slider-arrow slider-arrow-right"
          onClick={nextSlide}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronRight size={24} />
        </motion.button>

        <div className="slider-dots">
          {slides.map((_, index) => (
            <motion.button
              key={index}
              className={`slider-dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.8 }}
              transition={{ duration: 0.2 }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;