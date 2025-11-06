import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Utensils, ShoppingBag, Building, Trees, Camera } from 'lucide-react';
import './TouristPlaces.css';

const TouristPlaces = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Places', icon: <MapPin size={24} /> },
    { id: 'restaurants', name: 'Restaurants', icon: <Utensils size={24} /> },
    { id: 'shopping', name: 'Shopping', icon: <ShoppingBag size={24} /> },
    { id: 'museums', name: 'Museums', icon: <Building size={24} /> },
    { id: 'parks', name: 'Parks', icon: <Trees size={24} /> },
    { id: 'attractions', name: 'Attractions', icon: <Camera size={24} /> }
  ];

  const places = [
    {
      id: 1,
      name: 'Rajshahi Silk Emporium',
      category: 'shopping',
      description: 'Famous for traditional Rajshahi silk products',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop',
      location: 'Shaheb Bazar'
    },
    {
      id: 2,
      name: 'Puthia Temple Complex',
      category: 'attractions',
      description: 'Historic Hindu temple complex from the 16th century',
      image: 'https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?w=400&h=300&fit=crop',
      location: 'Puthia Upazila'
    },
    {
      id: 3,
      name: 'Varendra Research Museum',
      category: 'museums',
      description: 'Oldest museum in Bangladesh with archaeological artifacts',
      image: 'https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?w=400&h=300&fit=crop',
      location: 'Rajshahi University Area'
    },
    {
      id: 4,
      name: 'Shah Makhdum Shrine',
      category: 'attractions',
      description: 'Historic shrine of Shah Makhdum Rupos',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      location: 'Rajshahi City'
    },
    {
      id: 5,
      name: 'Padma Garden Restaurant',
      category: 'restaurants',
      description: 'Traditional Bangladeshi cuisine with garden view',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop',
      location: 'Kadirganj'
    },
    {
      id: 6,
      name: 'Shahid Qumruzzaman Central Park',
      category: 'parks',
      description: 'Beautiful urban park with recreational facilities',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop',
      location: 'Rajshahi City'
    }
  ];

  const filteredPlaces = activeCategory === 'all' 
    ? places 
    : places.filter(place => place.category === activeCategory);

  const handleCategoryClick = (categoryId) => {
    if (categoryId === 'restaurants') {
      // Navigate to restaurants page
      window.location.href = '/restaurants';
      return;
    }
    setActiveCategory(categoryId);
  };

  return (
    <div className="tourist-places-container">
      <motion.div
        className="hero-section"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="hero-content">
          <h1>Discover Rajshahi</h1>
          <p>Explore the best tourist places, restaurants, and attractions in Rajshahi</p>
        </div>
      </motion.div>

      <div className="categories-section">
        <div className="container">
          <motion.div
            className="categories-grid"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {categories.map((category) => (
              <button
                key={category.id}
                className={`category-card ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => handleCategoryClick(category.id)}
              >
                <div className="category-icon">{category.icon}</div>
                <h3>{category.name}</h3>
              </button>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="places-section">
        <div className="container">
          <motion.div
            className="places-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {filteredPlaces.map((place, index) => (
              <motion.div
                key={place.id}
                className="place-card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="place-image">
                  <img src={place.image} alt={place.name} />
                  <div className="place-overlay"></div>
                </div>
                <div className="place-content">
                  <h3>{place.name}</h3>
                  <p className="place-description">{place.description}</p>
                  <div className="place-location">
                    <MapPin size={16} />
                    <span>{place.location}</span>
                  </div>
                  <button className="explore-btn">Explore →</button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default TouristPlaces;