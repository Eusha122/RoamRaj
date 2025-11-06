import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import './ComingSoon.css';

const ComingSoon = ({ pageName = "Page" }) => {
  return (
    <div className="coming-soon-container">
      <div className="coming-soon-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="coming-soon-card"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="coming-soon-icon"
          >
            <Clock size={48} />
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="coming-soon-title"
          >
            {pageName} - Coming Soon
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="coming-soon-description"
          >
            We're working hard to bring you amazing content about {pageName.toLowerCase()} in Rajshahi. 
            Please check back soon for updates!
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="coming-soon-actions"
          >
            <Link to="/" className="back-home-btn">
              <ArrowLeft size={20} />
              Back to Home
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default ComingSoon;