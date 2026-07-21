import React, { useState } from 'react';
import MapView from './MapView';

function RestaurantDetail({ restaurant, onBack, isDark }) {
  const [activeTab, setActiveTab] = useState('menu'); // 'menu', 'about', 'photos', 'map'
  const [selectedMenuCategory, setSelectedMenuCategory] = useState('all');

  if (!restaurant) return null;

  const hasMenu = restaurant.menu && Object.keys(restaurant.menu).length > 0;

  // Categories helper
  const categories = [
    { key: 'all', label: 'All Items' },
    { key: 'veg', label: '🥗 Veg' },
    { key: 'nonVeg', label: '🍗 Non-Veg' },
    { key: 'drinks', label: '🥤 Drinks' },
    { key: 'desserts', label: '🍰 Desserts' }
  ];

  return (
    <div className="detail-page-container">
      {/* Back button */}
      <button className="back-btn" onClick={onBack}>
        ⬅️ Back to Discovery
      </button>

      {/* Hero Cover section */}
      <div className="detail-hero">
        <img 
          src={restaurant.image} 
          alt={restaurant.name} 
          className="detail-cover-img" 
        />
        <div className="detail-hero-overlay">
          <div className="detail-header-info">
            <div className="detail-title-row">
              <h2>{restaurant.name}</h2>
              <span className="rating-badge">
                ⭐ {restaurant.rating}
              </span>
            </div>
            <div className="detail-cuisine-row">
              <span>🍳 {restaurant.specialty}</span>
              <span>•</span>
              <span>💰 {restaurant.priceRange}</span>
              <span>•</span>
              <span style={{ 
                color: restaurant.hours.toLowerCase().includes('24') ? '#34d399' : '#f59e0b',
                fontWeight: 'bold' 
              }}>
                ⏰ {restaurant.hours}
              </span>
            </div>
            <p className="detail-address">📍 {restaurant.address}</p>
          </div>
        </div>
      </div>

      {/* Tab controls */}
      <nav className="detail-tabs">
        <button 
          className={`detail-tab ${activeTab === 'menu' ? 'active' : ''}`}
          onClick={() => setActiveTab('menu')}
        >
          📖 Menu
        </button>
        <button 
          className={`detail-tab ${activeTab === 'about' ? 'active' : ''}`}
          onClick={() => setActiveTab('about')}
        >
          ℹ️ About
        </button>
        <button 
          className={`detail-tab ${activeTab === 'photos' ? 'active' : ''}`}
          onClick={() => setActiveTab('photos')}
        >
          🖼️ Photo Gallery
        </button>
        <button 
          className={`detail-tab ${activeTab === 'map' ? 'active' : ''}`}
          onClick={() => setActiveTab('map')}
        >
          🗺️ Location Map
        </button>
      </nav>

      {/* Tab contents */}
      <div className="tab-content">
        
        {/* About tab */}
        {activeTab === 'about' && (
          <div className="about-tab-grid">
            <div className="about-desc">
              <h4>About {restaurant.name}</h4>
              <p>{restaurant.about}</p>
            </div>
            <div className="quick-info-card">
              <h4>Quick Details</h4>
              <div className="quick-info-item">
                <span>Distance</span>
                <span>📍 {restaurant.distance} km from the Main Gate</span>
              </div>
              <div className="quick-info-item">
                <span>Diet Preference</span>
                <span>
                  <span style={{
                    color: restaurant.vegStatus === 'Pure Veg' ? '#22c55e' : '#ea580c',
                    fontWeight: 'bold'
                  }}>
                    {restaurant.vegStatus}
                  </span>
                </span>
              </div>
              <div className="quick-info-item">
                <span>Estimated Time</span>
                <span>⚡ {restaurant.estTime}</span>
              </div>
              <div className="quick-info-item">
                <span>Contact Number</span>
                <span>📞 <a href={`tel:${restaurant.phone}`} style={{ color: 'var(--primary)', textDecoration: 'none' }}>{restaurant.phone}</a></span>
              </div>
            </div>
          </div>
        )}

        {/* Photos tab */}
        {activeTab === 'photos' && (
          <div className="gallery-grid">
            {restaurant.gallery && restaurant.gallery.map((photo, index) => (
              <div key={index} className="gallery-img-wrapper">
                <img 
                  src={photo} 
                  alt={`${restaurant.name} gallery ${index}`} 
                  className="gallery-img" 
                />
              </div>
            ))}
          </div>
        )}

        {/* Location Map tab */}
        {activeTab === 'map' && (
          <div className="detail-map-wrapper">
            <MapView eateries={[restaurant]} isDark={isDark} />
          </div>
        )}

        {/* Menu tab */}
        {activeTab === 'menu' && hasMenu && (
          <div className="menu-layout">
            {/* Left side quick filters */}
            <aside className="menu-nav">
              <div className="menu-nav-list">
                {categories.map((cat) => {
                  // Only render category buttons if items exist in data
                  if (cat.key !== 'all' && (!restaurant.menu[cat.key] || restaurant.menu[cat.key].length === 0)) {
                    return null;
                  }
                  return (
                    <button
                      key={cat.key}
                      className={`menu-nav-item ${selectedMenuCategory === cat.key ? 'active' : ''}`}
                      onClick={() => setSelectedMenuCategory(cat.key)}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Right side items */}
            <div className="menu-list-section">
              {Object.keys(restaurant.menu).map((catKey) => {
                const items = restaurant.menu[catKey];
                if (!items || items.length === 0) return null;

                // Apply selected menu category filter
                if (selectedMenuCategory !== 'all' && selectedMenuCategory !== catKey) {
                  return null;
                }

                // Category header label
                const label = categories.find(c => c.key === catKey)?.label || catKey;

                return (
                  <div key={catKey} className="menu-category-block">
                    <h4>{label}</h4>
                    <div className="menu-items-grid">
                      {items.map((item, index) => (
                        <div key={index} className="menu-item-card">
                          <div className="menu-item-info">
                            <div className="menu-item-header">
                              <h5 className="menu-item-name">{item.name}</h5>
                              <span className="menu-item-price">₹{item.price}</span>
                            </div>
                            <p className="menu-item-desc">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default RestaurantDetail;
