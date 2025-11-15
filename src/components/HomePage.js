import React from 'react';
import HeroSlider from './HeroSlider';
import DivisionsGrid from './DivisionsGrid';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page">
      <HeroSlider />
      <DivisionsGrid />
    </div>
  );
};

export default HomePage;