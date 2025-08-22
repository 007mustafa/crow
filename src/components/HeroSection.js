import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero">
      {/* Background with night sky effect */}
      <div className="hero-background">
        <div className="night-sky">
          {/* Moon */}
          <div className="moon"></div>
          
          {/* Stars */}
          <div className="stars">
            <div className="star star-1"></div>
            <div className="star star-2"></div>
            <div className="star star-3"></div>
            <div className="star star-4"></div>
            <div className="star star-5"></div>
            <div className="star star-6"></div>
            <div className="star star-7"></div>
            <div className="star star-8"></div>
            <div className="star star-9"></div>
            <div className="star star-10"></div>
            <div className="star star-11"></div>
            <div className="star star-12"></div>
            <div className="star star-13"></div>
            <div className="star star-14"></div>
            <div className="star star-15"></div>
            <div className="star star-16"></div>
            <div className="star star-17"></div>
            <div className="star star-18"></div>
            <div className="star star-19"></div>
            <div className="star star-20"></div>
          </div>
          
          {/* Falling Stars */}
          <div className="falling-stars">
            <div className="falling-star falling-star-1"></div>
            <div className="falling-star falling-star-2"></div>
            <div className="falling-star falling-star-3"></div>
            <div className="falling-star falling-star-4"></div>
            <div className="falling-star falling-star-5"></div>
          </div>
        </div>
      </div>
      
      {/* Navigation */}
      <nav className="hero-nav">
        <div className="nav-logo">
          <span className="logo-text">CROW</span>
        </div>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#powers">Powers</a></li>
          <li><a href="#story">Story</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
      
      {/* Hero Content */}
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            <span className="title-line">THE</span>
            <span className="title-main">CROW</span>
            <span className="title-subtitle">RISES</span>
          </h1>
          <p className="hero-description">
            In the shadows of the night, where darkness meets destiny, 
            a legendary figure emerges from the depths of the supernatural realm.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Discover the Legend</button>
            <button className="btn btn-secondary">Watch the Trailer</button>
          </div>
        </div>
        
        {/* Hero Visual */}
        <div className="hero-visual">
          <div className="crow-character">
            <div className="crow-silhouette-main"></div>
            <div className="glow-effect"></div>
          </div>
          <div className="gothic-architecture">
            <div className="cathedral-silhouette"></div>
            <div className="broken-window"></div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <div className="scroll-arrow"></div>
        <span className="scroll-text">Scroll to explore</span>
      </div>
    </section>
  );
};

export default HeroSection;
