import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import ComingSoon from './components/ComingSoon';
import TouristPlaces from './components/TouristPlaces';
import Restaurants from './components/Restaurants';
import AboutUs from './components/AboutUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;
    const segments = path.split('/').filter(Boolean);

    const formatSegment = (s) => s.toLowerCase().replace(/-/g, '_');

    let pagePart = 'home';
    if (segments.length === 0) {
      pagePart = 'home';
    } else if (segments[0] === 'tourist-places') {
      pagePart = segments[1] ? formatSegment(segments[1]) : 'tourist_places';
    } else {
      pagePart = formatSegment(segments[0]);
    }

    document.title = `GhuroBD-${pagePart}`;
  }, [location.pathname]);

  const comingSoonPages = [
    { path: '/tourist-places', name: 'Tourist Places' },
    { path: '/events', name: 'Events' },
    { path: '/hire-guide', name: 'Hire a Guide' },
    { path: '/reviews', name: 'Reviews' },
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
          <Route path="/tourist-places/rajshahi" element={<TouristPlaces />} />
          <Route path="/restaurants" element={<Restaurants />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/contact" element={<Contact />} />
          {comingSoonPages
            .filter(page => !['/tourist-places','/tourist-places/rajshahi','/restaurants'].includes(page.path))
            .map((page) => (
              <Route
                key={page.path}
                path={page.path}
                element={<ComingSoon pageName={page.name} />}
              />
            ))}
        </Routes>
      </AnimatePresence>
      <Footer />
    </div>
  );
}

export default App;