// src/pages/Explore.jsx
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Heart, Star, Clock, MapPin, DollarSign } from 'lucide-react'; // Removed Search
import './Explore.css';

const Explore = () => {
  const [favorites, setFavorites] = useState(new Set());

  const toggleFavorite = (id) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(id)) {
      newFavorites.delete(id);
    } else {
      newFavorites.add(id);
    }
    setFavorites(newFavorites);
  };

  return (
    <>
      <Navbar />

      <main className="explore-page">
        {/* Job Section — Search bar is now handled by Navbar */}
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">Popular sideline jobs in Metro Manila</h2>
            <a href="#" className="section-link">Show all</a>
          </div>

          <div className="job-grid">
            <div className="job-card">
              <div className="job-image-container">
                <img src="https://via.placeholder.com/400x224" alt="Job" className="job-image" />
                <button className="favorite-btn" onClick={() => toggleFavorite(1)}>
                  <Heart
                    size={16}
                    className={`favorite-icon ${favorites.has(1) ? 'active' : 'inactive'}`}
                  />
                </button>
                <span className="featured-badge">Featured</span>
              </div>
              <div className="job-content">
                <div className="job-header">
                  <h3 className="job-title">Freelance Graphic Designer</h3>
                  <div className="job-rating">
                    <Star size={16} className="star-icon" />
                    <span className="rating-text">4.8</span>
                  </div>
                </div>
                <p className="job-company">Creative Studio Inc.</p>
                <div className="job-details">
                  <div className="job-detail">
                    <MapPin size={16} className="detail-icon" />
                    <span className="detail-text">Metro Manila</span>
                  </div>
                  <div className="job-detail">
                    <Clock size={16} className="detail-icon" />
                    <span className="detail-text">Part-time</span>
                  </div>
                  <div className="job-detail">
                    <DollarSign size={16} className="detail-icon" />
                    <span className="detail-text salary">₱15,000/month</span>
                  </div>
                </div>
                <div className="job-tags">
                  <span className="job-tag">Design</span>
                  <span className="job-tag">Remote</span>
                  <span className="job-tag">Freelance</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Explore;