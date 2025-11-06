import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import ComingSoon from './components/ComingSoon';
import TouristPlaces from './components/TouristPlaces';
import Restaurants from './components/Restaurants';
import './App.css';

function App() {
  const location = useLocation();

  const comingSoonPages = [
    { path: '/tourist-places', name: 'Tourist Places' },
    { path: '/events', name: 'Events' },
    { path: '/hire-guide', name: 'Hire a Guide' },
    { path: '/reviews', name: 'Reviews' },
    { path: '/about-rajshahi', name: 'About Rajshahi' },
    { path: '/restaurants', name: 'Restaurants' },
    { path: '/shopping', name: 'Shopping' },
    { path: '/museums', name: 'Museums' },
    { path: '/parks', name: 'Parks' },
    { path: '/attractions', name: 'Attractions' }
  ];

  return (
    <div className="App">
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/tourist-places" element={<TouristPlaces />} />
          <Route path="/restaurants" element={<Restaurants />} />
          {comingSoonPages
            .filter(page => page.path !== '/tourist-places' && page.path !== '/restaurants')
            .map((page) => (
              <Route
                key={page.path}
                path={page.path}
                element={<ComingSoon pageName={page.name} />}
              />
            ))}
        </Routes>
      </AnimatePresence>
    </div>
  );
}

export default App;