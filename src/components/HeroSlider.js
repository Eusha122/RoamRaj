import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './HeroSlider.css';

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  // Rajshahi local images from public folder
  const slides = [
    {
      id: 1,
      image: '/Main city.jpg',
      title: 'Rajshahi City',
      subtitle: 'The Silk City of Bangladesh'
    },
    {
      id: 2,
      image: '/paharpur.jpg',
      title: 'Paharpur Buddhist Vihara',
      subtitle: 'Ancient Heritage Site'
    },
    {
      id: 3,
      image: '/rajshahi collage.jpg',
      title: 'Rajshahi College',
      subtitle: 'Historic Educational Institution'
    },
    {
      id: 4,
      image: '/street light.jpg',
      title: 'City Streets',
      subtitle: 'Vibrant Urban Life'
    },
    {
      id: 5,
      image: '/rainy day.jpg',
      title: 'Monsoon Beauty',
      subtitle: 'Rainy Days in Rajshahi'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 10000); // Increased to 10 seconds for better viewing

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
            transition={{ duration: 1.5, ease: "easeInOut" }}
          >
            <div className="slide-image">
              <img src={slides[currentSlide].image} alt={slides[currentSlide].title} />
              <div className="slide-overlay"></div>
            </div>
            
            <motion.div 
              className="slide-content"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 1.2, ease: "easeOut" }}
            >
              <motion.h1 
                className="slide-title"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.0, duration: 1.0 }}
              >
                {slides[currentSlide].title}
              </motion.h1>
              
              <motion.p 
                className="slide-subtitle"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.4, duration: 1.0 }}
              >
                {slides[currentSlide].subtitle}
              </motion.p>
              
              <motion.div
                className="slide-description"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.8, duration: 1.0 }}
              >
                <p>Discover the beauty and culture of Rajshahi, where history meets modern charm. From ancient temples to vibrant markets, experience the best of Bangladesh.</p>
                <Link
                  to="/about-rajshahi"
                  className="btn btn-coming-soon"
                >
                  More About Rajshahi
                </Link>
              </motion.div>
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