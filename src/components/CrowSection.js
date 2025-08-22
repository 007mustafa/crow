import React from 'react';
import './CrowSection.css';

const CrowSection = () => {
  return (
    <section className="crow-section">

      {/* Content Container */}
      <div className="crow-content">
        {/* Left Side Container */}
        <div className="left-container">
          <div className="content-box">
            <h2 className="section-title">The Legend of the Crow</h2>
            <p className="section-description">
              Born from the shadows of ancient legends, the Crow Man emerges as a guardian 
              of the supernatural realm. With wings that span the darkness and eyes that 
              pierce through time, he stands as the bridge between worlds.
            </p>
            <div className="feature-list">
              <div className="feature-item">
                <span className="feature-icon">✦</span>
                <span className="feature-text">Guardian of the Night</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">✦</span>
                <span className="feature-text">Master of Shadows</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">✦</span>
                <span className="feature-text">Protector of Secrets</span>
              </div>
            </div>
            <button className="learn-more-btn">Learn More</button>
          </div>
        </div>

        {/* Right Side Crow Image */}
        <div className="right-crow">
          <div className="crow-image-container">
            <img src="/images/crow.png" alt="Crow Character" className="crow-image" />
            <div className="crow-glow"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CrowSection;
