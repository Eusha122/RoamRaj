import React from 'react';
import HeroSlider from './HeroSlider';
import AttractionsGrid from './AttractionsGrid';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page">
      <HeroSlider />
      <AttractionsGrid />
    </div>
  );
};

export default HomePage;