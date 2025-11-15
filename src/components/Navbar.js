import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isTouristOpen, setIsTouristOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Tourist Places', path: '/tourist-places' },
    { name: 'Events', path: '/events' },
    { name: 'Hire a Guide', path: '/hire-guide' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Contact Us', path: '/contact' }
  ];

  const divisions = [
    'Dhaka', 'Chattogram', 'Khulna', 'Rajshahi', 'Rangpur', 'Mymensingh', 'Sylhet', 'Barishal'
  ];

  const onDivisionClick = (division) => {
    if (division === 'Rajshahi') {
      setIsTouristOpen(false);
      setIsMenuOpen(false);
      navigate('/tourist-places/rajshahi');
    }
  };

  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <motion.nav 
      className={`navbar ${isScrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="logo">
            <motion.div 
              className="logo-icon"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <img
                className="logo-img"
                src={`${process.env.PUBLIC_URL || ''}/logos/LOGO (2).png`}
                alt="GhuroBD logo"
              />
            </motion.div>
          </Link>

          <div className="desktop-nav">
            {navItems.map((item) => {
              if (item.name === 'Tourist Places') {
                return (
                  <div
                    key={item.name}
                    className="nav-item dropdown"
                    onMouseEnter={() => setIsTouristOpen(true)}
                    onMouseLeave={() => { setIsTouristOpen(false); }}
                  >
                    <button
                      className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
                      onClick={() => setIsTouristOpen((v) => !v)}
                    >
                      {item.name}
                      <motion.span 
                        className="dropdown-indicator"
                        animate={{ rotate: isTouristOpen ? 180 : 0 }}
                      >
                        ▼
                      </motion.span>
                    </button>
                    {isTouristOpen && (
                      <div className="dropdown-menu">
                        <div className="dropdown-header-text">Select a Division</div>
                        <ul>
                          {divisions.map((d) => (
                            <li key={d} className="dropdown-item-row">
                              <button className="dropdown-item" onClick={() => onDivisionClick(d)}>{d}</button>
                              {d === 'Rajshahi' ? (
                                <span className="active-dot" aria-label="active" />
                              ) : (
                                <span className="coming-soon">Coming Soon…</span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          <motion.button
            className="mobile-menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={24} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={24} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="mobile-nav"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              {navItems.map((item) => {
                if (item.name === 'Tourist Places') {
                  return (
                    <div key={item.name} className="mobile-dropdown">
                      <button
                        className={`mobile-nav-link ${isActive(item.path) ? 'active' : ''}`}
                        onClick={() => setIsTouristOpen((v) => !v)}
                      >
                        {item.name}
                        <motion.span 
                          className="dropdown-indicator"
                          animate={{ rotate: isTouristOpen ? 180 : 0 }}
                        >
                          ▼
                        </motion.span>
                      </button>
                      {isTouristOpen && (
                        <div className="mobile-dropdown-menu">
                          {divisions.map((d) => (
                            <div key={d} className="mobile-dropdown-item-row">
                              <button className="mobile-dropdown-item" onClick={() => onDivisionClick(d)}>{d}</button>
                              {d === 'Rajshahi' ? (
                                <span className="active-dot" aria-label="active" />
                              ) : (
                                <span className="coming-soon">Coming Soon…</span>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`mobile-nav-link ${isActive(item.path) ? 'active' : ''}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;