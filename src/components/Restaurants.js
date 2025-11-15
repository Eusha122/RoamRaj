import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Star, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Restaurants.css';

const Restaurants = () => {
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  const restaurants = [
    {
      id: 1,
      name: 'Padma Garden Restaurant',
      cuisine: 'Traditional Bangladeshi',
      rating: 4.5,
      phone: '+880 721-761234',
      address: 'Kadirganj, Rajshahi',
      hours: '10:00 AM - 10:00 PM',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop',
      description: 'Authentic Bangladeshi cuisine in a beautiful garden setting',
      specialties: ['Biryani', 'Bhuna Khichuri', 'Fish Curry', 'Kebabs']
    },
    {
      id: 2,
      name: 'Rajshahi Spice Lounge',
      cuisine: 'Indian & Bangladeshi',
      rating: 4.3,
      phone: '+880 721-762345',
      address: 'Shaheb Bazar, Rajshahi',
      hours: '11:00 AM - 11:00 PM',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop',
      description: 'Modern restaurant offering Indian and Bangladeshi fusion',
      specialties: ['Butter Chicken', 'Tandoori', 'Naan', 'Curry']
    },
    {
      id: 3,
      name: 'City View Restaurant',
      cuisine: 'Multi-cuisine',
      rating: 4.2,
      phone: '+880 721-763456',
      address: 'Rail Station Road, Rajshahi',
      hours: '7:00 AM - 11:00 PM',
      image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400&h=300&fit=crop',
      description: 'Rooftop restaurant with city views and diverse menu',
      specialties: ['Chinese', 'Thai', 'Continental', 'Local']
    },
    {
      id: 4,
      name: 'Shadhin Bangla',
      cuisine: 'Traditional',
      rating: 4.4,
      phone: '+880 721-764567',
      address: 'Kazihata, Rajshahi',
      hours: '9:00 AM - 9:00 PM',
      image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400&h=300&fit=crop',
      description: 'Traditional Bangladeshi food with local ingredients',
      specialties: ['Hilsa Fish', 'Rice Plates', 'Dal', 'Vegetables']
    },
    {
      id: 5,
      name: 'Café Raj',
      cuisine: 'Cafe & Fast Food',
      rating: 4.1,
      phone: '+880 721-765678',
      address: 'Rajshahi University Area',
      hours: '8:00 AM - 12:00 AM',
      image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=300&fit=crop',
      description: 'Modern café perfect for students and families',
      specialties: ['Coffee', 'Sandwiches', 'Pasta', 'Desserts']
    },
    {
      id: 6,
      name: 'Royal Biryani House',
      cuisine: 'Biryani & Rice',
      rating: 4.6,
      phone: '+880 721-766789',
      address: 'Ghoramara, Rajshahi',
      hours: '11:00 AM - 11:00 PM',
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop',
      description: 'Specialized in various types of biryani and rice dishes',
      specialties: ['Chicken Biryani', 'Mutton Biryani', 'Tehari', 'Pulao']
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        className={i < Math.floor(rating) ? 'star-filled' : 'star-empty'}
      />
    ));
  };

  return (
    <div className="restaurants-container">
      <motion.div
        className="hero-section"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="hero-content">
          <Link to="/tourist-places/rajshahi" className="back-button">
            <ArrowLeft size={20} />
            Back to Tourist Places
          </Link>
          <h1>Restaurants in Rajshahi</h1>
          <p>Discover the best dining experiences in the city</p>
        </div>
      </motion.div>

      <div className="restaurants-section">
        <div className="container">
          <motion.div
            className="restaurants-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {restaurants.map((restaurant, index) => (
              <motion.div
                key={restaurant.id}
                className="restaurant-card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                onClick={() => setSelectedRestaurant(restaurant)}
              >
                <div className="restaurant-image">
                  <img src={restaurant.image} alt={restaurant.name} />
                  <div className="restaurant-overlay">
                    <span className="view-details">View Details</span>
                  </div>
                </div>
                <div className="restaurant-content">
                  <div className="restaurant-header">
                    <h3>{restaurant.name}</h3>
                    <div className="rating">
                      {renderStars(restaurant.rating)}
                      <span className="rating-number">{restaurant.rating}</span>
                    </div>
                  </div>
                  <p className="cuisine-type">{restaurant.cuisine}</p>
                  <p className="restaurant-description">{restaurant.description}</p>
                  <div className="restaurant-info">
                    <div className="info-item">
                      <MapPin size={16} />
                      <span>{restaurant.address}</span>
                    </div>
                    <div className="info-item">
                      <Clock size={16} />
                      <span>{restaurant.hours}</span>
                    </div>
                    <div className="info-item">
                      <Phone size={16} />
                      <span>{restaurant.phone}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {selectedRestaurant && (
        <div className="modal-overlay" onClick={() => setSelectedRestaurant(null)}>
          <motion.div
            className="modal-content"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedRestaurant(null)}
            >
              ×
            </button>
            <div className="modal-image">
              <img src={selectedRestaurant.image} alt={selectedRestaurant.name} />
            </div>
            <div className="modal-body">
              <h2>{selectedRestaurant.name}</h2>
              <div className="modal-rating">
                {renderStars(selectedRestaurant.rating)}
                <span>{selectedRestaurant.rating}</span>
              </div>
              <p className="modal-cuisine">{selectedRestaurant.cuisine}</p>
              <p className="modal-description">{selectedRestaurant.description}</p>
              
              <div className="modal-details">
                <div className="detail-item">
                  <MapPin size={18} />
                  <span>{selectedRestaurant.address}</span>
                </div>
                <div className="detail-item">
                  <Clock size={18} />
                  <span>{selectedRestaurant.hours}</span>
                </div>
                <div className="detail-item">
                  <Phone size={18} />
                  <span>{selectedRestaurant.phone}</span>
                </div>
              </div>

              <div className="specialties">
                <h4>Specialties</h4>
                <div className="specialty-tags">
                  {selectedRestaurant.specialties.map((specialty, index) => (
                    <span key={index} className="specialty-tag">
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Restaurants;