import React, { useState, useEffect, useCallback } from 'react';
import './SliderSection.css';

const SliderSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "The Crow Guardian",

      image: "/images/crow.png"
    },
    {
      title: "The Dark Forest",

      image: "/images/crow2.jpeg"
    },
    {
      title: "Mystic Pathways",

      image: "/images/crow.png"
    },
    {
      title: "Eternal Night",

      image: "/images/crow2.jpeg"
    },
    {
      title: "Guardian's Domain",

      image: "/images/crow.png"
    }
  ];

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, [slides.length]);

  // Auto-advance slides every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <section className="slider-section">
      {/* Content Container */}
      <div className="slider-content">
        {/* Left Side - Trees Image */}
        <div className="left-trees">
          <div className="trees-container">
            <img src="/images/trees.png" alt="Dark Forest Trees" className="trees-image" />
            <div className="trees-overlay"></div>
          </div>
        </div>

        {/* Right Side - GSAP Slider */}
        <div className="right-slider">
          <div className="slider-container">
            <div className="slide">
              <div className="slide-content">
                <h2 className="slide-title">{slides[currentSlide].title}</h2>
                <div className="slide-image">
                  <img src={slides[currentSlide].image} alt={slides[currentSlide].title} className="slide-img" />
                </div>
              </div>
            </div>
          </div>
          
          {/* Slider Navigation */}
          <div className="slider-nav">
            <button className="nav-btn prev-btn" onClick={prevSlide}>
              <span>‹</span>
            </button>
            <div className="slide-indicators">
              {slides.map((_, index) => (
                <button
                  key={index}
                  className={`indicator ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
            <button className="nav-btn next-btn" onClick={nextSlide}>
              <span>›</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SliderSection;
