import React from 'react';
import { useNavigate } from 'react-router-dom';
import './DivisionsGrid.css';

const divisions = [
  {
    name: 'Dhaka',
    image: '/dhaka.jpg',
    description: 'Jatiya Sangsad Bhaban or National Parliament House',
  },
  {
    name: 'Rajshahi',
    image: '/rajshahi.jpg',
    description: 'A rainy day in Rajshahi',
  },
  {
    name: 'Sylhet',
    image: '/sylhet.jpg',
    description: 'Jaflong, a beautiful tourist spot in Sylhet',
  },
  {
    name: 'Chattogram',
    image: '/chattogram.jpg',
    description: 'The port city of Bangladesh',
  },
  {
    name: 'Khulna',
    image: '/khulna.jpg',
    description: 'Khulna University of Engineering & Technology (KUET)',
  },
  {
    name: 'Barishal',
    image: '/barishal.jpg',
    description: 'Kirtankhola River in Barishal',
  },
  {
    name: 'Rangpur',
    image: '/rangpur.jpg',
    description: 'Tajhat Palace, a historical palace in Rangpur',
  },
  {
    name: 'Mymensingh',
    image: '/mymensingh.jpg',
    description: 'Shashi Lodge, a historical place in Mymensingh',
  },
];

const DivisionsGrid = () => {
  const navigate = useNavigate();
  const handleExploreClick = (divisionName) => {
    if (divisionName === 'Rajshahi') {
      navigate('/tourist-places/rajshahi');
      return;
    }
    alert('Coming Soon');
  };

  return (
    <div className="divisions-grid-container">
      <h2 className="divisions-grid-title">Divisions of Bangladesh</h2>
      <div className="divisions-grid">
        {divisions.map((division) => (
          <div key={division.name} className="division-card">
            <img src={division.image} alt={division.name} className="division-image" />
            <div className="division-info">
              <h3>{division.name}</h3>
              <p>{division.description}</p>
              <button
                className={`explore-button ${division.name === 'Rajshahi' ? 'active' : ''}`}
                onClick={() => handleExploreClick(division.name)}
              >
                {division.name === 'Rajshahi' ? 'Explore' : 'Coming Soon'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DivisionsGrid;