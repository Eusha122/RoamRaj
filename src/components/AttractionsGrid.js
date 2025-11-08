import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Camera, Coffee, ShoppingBag, Trees, Building } from 'lucide-react';
import './AttractionsGrid.css';
import TouristPlaces from './TouristPlaces';

const AttractionsGrid = () => {
  const [showDivisions, setShowDivisions] = React.useState(false);
  const [comingSoonFor, setComingSoonFor] = React.useState(null);
  const [showRajshahi, setShowRajshahi] = React.useState(false);

  const attractions = [
    {
      id: 1,
      title: 'Restaurants',
      icon: <Coffee size={32} />,
      description: 'Taste authentic local cuisine',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop',
      path: '/restaurants'
    },
    {
      id: 2,
      title: 'Shopping',
      icon: <ShoppingBag size={32} />,
      description: 'Explore local markets and shops',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop',
      path: '/shopping'
    },
    {
      id: 3,
      title: 'Museums',
      icon: <Building size={32} />,
      description: 'Discover rich history and culture',
      image: 'https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?w=400&h=300&fit=crop',
      path: '/museums'
    },
    {
      id: 4,
      title: 'Parks',
      icon: <Trees size={32} />,
      description: 'Enjoy nature and outdoor activities',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop',
      path: '/parks'
    },
    {
      id: 5,
      title: 'Attractions',
      icon: <Camera size={32} />,
      description: 'Must-visit tourist spots',
      image: '/paharpur.jpg',
      path: '/attractions'
    },
    {
      id: 6,
      title: 'Tourist Places',
      icon: <MapPin size={32} />,
      description: 'Explore popular destinations',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      path: '/tourist-places'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const toggleDivisions = () => {
    setShowDivisions((v) => !v);
    setComingSoonFor(null);
  };

  const divisions = [
    'Dhaka',
    'Chattogram',
    'Khulna',
    'Rajshahi',
    'Rangpur',
    'Mymensingh',
    'Sylhet',
    'Barishal'
  ];

  const handleDivisionClick = (division) => {
    if (division === 'Rajshahi') {
      setShowRajshahi(true);
      setShowDivisions(false);
      setComingSoonFor(null);
      // Optionally scroll into view
      setTimeout(() => {
        const el = document.getElementById('rajshahi-places');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 0);
    } else {
      setShowRajshahi(false);
      setComingSoonFor(division);
    }
  };

  return (
    <section className="attractions-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Things to Do</h2>
          <p className="section-subtitle">Discover the best experiences Rajshahi has to offer</p>
        </motion.div>

        <motion.div
          className="attractions-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {attractions.map((attraction) => {
            const isTouristPlaces = attraction.title === 'Tourist Places';
            const CardInner = (
              <>
                <div className="card-image">
                  <img src={attraction.image} alt={attraction.title} />
                  <div className="card-overlay"></div>
                  <div className="card-icon">{attraction.icon}</div>
                </div>
                <div className="card-content">
                  <h3 className="card-title">{attraction.title}</h3>
                  <p className="card-description">{attraction.description}</p>
                  <span className="card-link">{isTouristPlaces ? 'Select Division' : 'Explore →'}</span>
                </div>
              </>
            );

            if (isTouristPlaces) {
              return (
                <div
                  key={attraction.id}
                  className="attraction-card"
                  onClick={toggleDivisions}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => (e.key === 'Enter' ? toggleDivisions() : null)}
                >
                  {CardInner}
                </div>
              );
            }

            return (
              <Link key={attraction.id} to={attraction.path} className="attraction-card">
                {CardInner}
              </Link>
            );
          })}
        </motion.div>

        <div className={`divisions-dropdown ${showDivisions ? 'open' : ''}`}>
          <button className="dropdown-header" onClick={toggleDivisions} aria-expanded={showDivisions}>
            Tourist Places ▼
          </button>
          {showDivisions && (
            <div className="dropdown-body">
              <div className="dropdown-subtitle">Select a Division</div>
              <ul className="division-list">
                {divisions.map((d) => (
                  <li key={d} className="division-item-row">
                    <button className="division-item" onClick={() => handleDivisionClick(d)}>{d}</button>
                    {comingSoonFor === d && d !== 'Rajshahi' && (
                      <span className="coming-soon">Coming Soon…</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
      {showRajshahi && (
        <div id="rajshahi-places">
          <TouristPlaces />
        </div>
      )}
    </section>
  );
};

export default AttractionsGrid;