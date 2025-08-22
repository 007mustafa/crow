import './App.css';
import HeroSection from './components/HeroSection';
import CrowSection from './components/CrowSection';
import SliderSection from './components/SliderSection';

function App() {
  return (
    <div className="App">
      {/* Global Night Sky Background */}
      <div className="global-night-sky">
        <div className="global-stars">
          <div className="global-star"></div>
          <div className="global-star"></div>
          <div className="global-star"></div>
          <div className="global-star"></div>
          <div className="global-star"></div>
          <div className="global-star"></div>
          <div className="global-star"></div>
          <div className="global-star"></div>
          <div className="global-star"></div>
          <div className="global-star"></div>
          <div className="global-star"></div>
          <div className="global-star"></div>
          <div className="global-star"></div>
          <div className="global-star"></div>
          <div className="global-star"></div>
          <div className="global-star"></div>
          <div className="global-star"></div>
          <div className="global-star"></div>
          <div className="global-star"></div>
          <div className="global-star"></div>
        </div>
        <div className="global-falling-stars">
          <div className="global-falling-star"></div>
          <div className="global-falling-star"></div>
          <div className="global-falling-star"></div>
          <div className="global-falling-star"></div>
          <div className="global-falling-star"></div>
          <div className="global-falling-star"></div>
          <div className="global-falling-star"></div>
          <div className="global-falling-star"></div>
          <div className="global-falling-star"></div>
          <div className="global-falling-star"></div>
          <div className="global-falling-star"></div>
          <div className="global-falling-star"></div>
          <div className="global-falling-star"></div>
          <div className="global-falling-star"></div>
          <div className="global-falling-star"></div>
        </div>
      </div>
      
      <HeroSection />
      <CrowSection />
      <SliderSection />
    </div>
  );
}

export default App;
