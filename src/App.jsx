import React, { useState, useEffect } from 'react';
import Papa from 'papaparse';
import { OpenLocationCode } from 'open-location-code';
import { eateriesData } from './data';
import MapView from './MapView';
import SkeletonCard from './SkeletonCard';
import RestaurantDetail from './RestaurantDetail';
import './App.css'; 

const olc = new OpenLocationCode(); 

function App() {
  // Navigation & Page State
  const [selectedRestaurantId, setSelectedRestaurantId] = useState(null);

  // Dynamic Dataset State
  const [eateries, setEateries] = useState([]);

  // Filter States
  const [selectedType, setSelectedType] = useState('All');
  const [selectedDiet, setSelectedDiet] = useState('All');
  const [maxDistance, setMaxDistance] = useState(25);
  const [searchQuery, setSearchQuery] = useState('');

  // UI Theme & Loading State
  const [isDark, setIsDark] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Dynamic fetch from live Google Sheet CSV
  useEffect(() => {
    setIsLoading(true);
    Papa.parse("https://docs.google.com/spreadsheets/d/e/2PACX-1vRcJ1HxGKVGJWG9-z8Dn4nrEin4IkwR56cLcdpaGahFqeFNZmC3-OH7Ri8TPq-Sq3WmNqC4rgmO1mTU/pub?output=csv", {
      download: true,
      header: true,
      dynamicTyping: true,
      complete: (results) => {
        const parsed = (results.data || []).map((row, index) => {
          // Dynamic key resolution for robustness against CSV schema variations
          const getRowVal = (keysList) => {
            const foundKey = Object.keys(row).find(k => 
              keysList.some(kl => k.toLowerCase().includes(kl.toLowerCase()))
            );
            return foundKey ? row[foundKey] : null;
          };

          const name = getRowVal(['name', 'restaurant']) || '';
          const phone = getRowVal(['phone', 'contact', 'number']) || 'N/A';
          const vegStatusRaw = getRowVal(['veg', 'non']) || '';
          const rateVal = getRowVal(['rate', 'price', 'thali']) || '70';
          const rawPlusCode = getRowVal(['coordinate', 'code', 'location']) || '';

          // Resolve lat and lng
          let lat = parseFloat(row.lat);
          let lng = parseFloat(row.lng);
          
          if (isNaN(lat) || isNaN(lng)) {
            // Check for coordinate pair inside a string (e.g. Coordinates column containing "23.08182700571537, 76.84419220285183")
            if (typeof rawPlusCode === 'string' && rawPlusCode.includes(',')) {
              const parts = rawPlusCode.split(',');
              if (parts.length === 2) {
                const pLat = parseFloat(parts[0]);
                const pLng = parseFloat(parts[1]);
                if (!isNaN(pLat) && !isNaN(pLng)) {
                  lat = pLat;
                  lng = pLng;
                }
              }
            }
          }

          // If still NaN, resolve using open-location-code Plus Codes!
          if (isNaN(lat) || isNaN(lng)) {
            if (typeof rawPlusCode === 'string' && rawPlusCode.trim() !== '') {
              // Extract the code portion before any space or comma (e.g. "3RJR+3F Kothri Kalan..." -> "3RJR+3F")
              const cleanPlusCode = rawPlusCode.split(/[\s,]+/)[0].trim();
              
              if (olc.isValid(cleanPlusCode)) {
                try {
                  let finalCode = cleanPlusCode;
                  // If it's a short code, recover it using VIT Bhopal campus coordinates as reference [23.0768, 76.8505]
                  if (olc.isShort(cleanPlusCode)) {
                    finalCode = olc.recoverNearest(cleanPlusCode, 23.0768, 76.8505);
                  }
                  
                  if (olc.isFull(finalCode)) {
                    const codeArea = olc.decode(finalCode);
                    lat = codeArea.latitudeCenter;
                    lng = codeArea.longitudeCenter;
                  }
                } catch (err) {
                  console.warn("Error decoding plus code:", cleanPlusCode, err);
                }
              }
            }
          }

          // Coordinate lookup dictionary fallback (if both lat/lng and plus code fail)
          if (isNaN(lat) || isNaN(lng)) {
            const nameLower = name.toLowerCase();
            if (nameLower.includes('pehalwan') || nameLower.includes('pahalwan') || nameLower.includes('riffin') || nameLower.includes('tiffin')) {
              lat = 23.0825; lng = 76.8455; // Pahalwan/Pehlwan Tiffin Center
            } else if (nameLower.includes('sawariya')) {
              lat = 23.0862; lng = 76.8432;
            } else if (nameLower.includes('cheesy') || nameLower.includes('chessay')) {
              lat = 23.0768; lng = 76.8524; // Take It Cheesy
            } else if (nameLower.includes('meal it')) {
              lat = 23.0771; lng = 76.8531;
            } else if (nameLower.includes('good meal')) {
              lat = 23.0784; lng = 76.8498;
            } else if (nameLower.includes('fern')) {
              lat = 23.0799; lng = 76.8475;
            } else if (nameLower.includes('shawastik') || nameLower.includes('swastik')) {
              lat = 23.0788; lng = 76.8493;
            } else if (nameLower.includes('swaad')) {
              lat = 23.0818; lng = 76.8442;
            } else if (nameLower.includes('naivaidyam')) {
              lat = 23.0815; lng = 76.8445;
            } else if (nameLower.includes('balaji')) {
              lat = 23.0851; lng = 76.8398;
            } else if (nameLower.includes('velora')) {
              lat = 23.0851; lng = 76.8398;
            } else if (nameLower.includes('annpurna')) {
              lat = 23.0785; lng = 76.8502;
            } else if (nameLower.includes('tuktuk')) {
              lat = 23.0787; lng = 76.8500;
            } else if (nameLower.includes('chaurasiya')) {
              lat = 23.0789; lng = 76.8495;
            } else if (nameLower.includes('mahkaal')) {
              lat = 23.0781; lng = 76.8505;
            } else if (nameLower.includes('kesariya')) {
              lat = 23.0795; lng = 76.8490;
            } else if (nameLower.includes('koffee') || nameLower.includes('coffee')) {
              lat = 23.0880; lng = 76.8420;
            } else if (nameLower.includes('mehta')) {
              lat = 23.081071; lng = 76.842962;
            } else if (nameLower.includes('mantri')) {
              lat = 23.0805; lng = 76.8480;
            } else if (nameLower.includes('pizza')) {
              lat = 23.0799; lng = 76.8475;
            } else if (nameLower.includes('midnight')) {
              lat = 23.0880; lng = 76.8420;
            } else if (nameLower.includes('nimad')) {
              lat = 23.0801; lng = 76.8472;
            } else if (nameLower.includes('upsarpanch')) {
              lat = 23.0801; lng = 76.8472;
            } else if (nameLower.includes('dessert')) {
              lat = 23.0768; lng = 76.8524;
            }
          }


          // Default fallback if coordinate remains NaN
          if (isNaN(lat) || isNaN(lng)) {
            lat = 23.0768;
            lng = 76.8505;
          }

          // Calculate distance dynamically from Main Gate center (23.0775, 76.8512)
          const R = 6371;
          const dLat = (lat - 23.0775) * Math.PI / 180;
          const dLon = (lng - 76.8512) * Math.PI / 180;
          const a = 
            Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(23.0775 * Math.PI / 180) * Math.cos(lat * Math.PI / 180) * 
            Math.sin(dLon/2) * Math.sin(dLon/2);
          const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
          const calculatedDistance = Math.round(R * c * 10) / 10;

          // Parse numeric properties
          const distance = typeof row.distance === 'number' ? row.distance : parseFloat(row.distance) || calculatedDistance || 1.0;
          const rating = typeof row.rating === 'number' ? row.rating : parseFloat(row.rating) || (4.0 + (index % 10) * 0.1);

          // Type mess vs restaurant
          const type = (name.toLowerCase().includes('mess') || name.toLowerCase().includes('centre') || name.toLowerCase().includes('tiffin') || name.toLowerCase().includes('bhojanalay')) ? 'Mess' : 'Restaurant';

          // Veg status
          const vegStatus = (vegStatusRaw.toLowerCase().includes('non') || vegStatusRaw.toLowerCase().includes('&') || vegStatusRaw.toLowerCase().includes('/'))
            ? 'Veg & Non-Veg'
            : 'Pure Veg';

          const priceRange = typeof rateVal === 'number' ? `₹${rateVal} for one` : String(rateVal).startsWith('₹') ? rateVal : `₹${rateVal}`;

          const address = row.address || (typeof rawPlusCode === 'string' && !rawPlusCode.includes(',') ? rawPlusCode : 'Indore-Bhopal Highway (NH-46), Kothri Kalan');

          return {
            id: row.id || (index + 1),
            name: name || `Eatery ${index + 1}`,
            type: type,
            vegStatus: vegStatus,
            specialty: row.specialty || (name.toLowerCase().includes('pizza') || name.toLowerCase().includes('cheesy') ? 'Pizza & Fast Food' : name.toLowerCase().includes('koffee') ? 'Italian & Beverages' : 'Homely Thali & Curry'),
            priceRange: priceRange,
            estTime: row.estTime || '15-20 mins',
            hours: row.hours || '8:00 AM - 10:00 PM',
            distance: distance,
            rating: Math.round(rating * 10) / 10,
            image: row.image || (index % 3 === 0 ? 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80' : index % 3 === 1 ? 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=600&auto=format&fit=crop&q=80' : 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=80'),
            about: row.about || `Homely dining option serving delicious and fresh food items near the campus Main Gate.`,
            phone: phone,
            address: address,
            coordinates: [lat, lng],
            gallery: [
              "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80",
              "https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=600&auto=format&fit=crop&q=80"
            ],
            menu: {
              veg: [
                { name: "Special Daily Thali", price: parseFloat(rateVal) || 70, desc: "Rice, Dal, Seasonal Curry, Roti, Salad & Pickle" },
                { name: "Aloo Paratha", price: 40, desc: "Delicious spiked potato flatbread" },
                { name: "Paneer Butter Masala", price: 120, desc: "Cottage cheese chunks cooked in creamy rich butter gravy" }
              ],
              drinks: [
                { name: "Special Milk Tea", price: 10, desc: "Traditional sweet cardamom-infused cutting chai" },
                { name: "Coffee", price: 20, desc: "Hot brewed coffee" }
              ]
            }
          };
        }).filter(item => {
          const nameLower = item.name.toLowerCase();
          // Remove Shivika and Shree Krishna Bhojanalay from dataset
          if (nameLower.includes('shivika') || nameLower.includes('krishna')) {
            return false;
          }
          return item.name.trim() !== '';
        });

        setEateries(parsed);
        setIsLoading(false);
      },
      error: (err) => {
        console.error("PapaParse CSV fetch error, falling back to static:", err);
        setEateries(eateriesData);
        setIsLoading(false);
      }
    });
  }, []);

  // Sync theme to body element class
  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark-theme');
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
    }
  }, [isDark]);

  // Simulate loader on filters / search adjustments
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 450);
    return () => clearTimeout(timer);
  }, [selectedType, selectedDiet, maxDistance, searchQuery, selectedRestaurantId]);

  // Haversine distance calculator helper for nearby sorting
  const getSortedEateries = (dataList) => {
    return [...dataList].sort((a, b) => a.distance - b.distance);
  };

  // Filtering Logic
  const filteredEateries = eateries.filter((eatery) => {
    const matchesType = selectedType === 'All' || eatery.type === selectedType;
    const matchesDiet = selectedDiet === 'All' || eatery.vegStatus === selectedDiet;
    const matchesDistance = eatery.distance <= maxDistance;
    
    // Search Query Matching
    const matchesSearch = searchQuery === '' || 
      eatery.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      eatery.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      eatery.about.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesType && matchesDiet && matchesDistance && matchesSearch;
  });

  // Trending Filter (Rating >= 4.2)
  const trendingEateries = filteredEateries.filter(e => e.rating >= 4.2);

  // Top Rated Filter (Sorted by Rating Descending)
  const topRatedEateries = [...filteredEateries].sort((a, b) => b.rating - a.rating);

  // Nearby Filter (Sorted by Distance Ascending)
  const nearbyEateries = getSortedEateries(filteredEateries);

  // Featured Restaurant Object (Underbelly or Classic)
  const featuredRestaurant = eateries.find(e => e.id === 9) || eateries[0];

  const selectedRestaurant = eateries.find(e => e.id === selectedRestaurantId);


  return (
    <div className="app-layout">
      {/* Sticky Navigation Bar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-brand" onClick={() => setSelectedRestaurantId(null)}>
            🟠 <span>BeyondTheGate</span>
          </div>
          <div className="nav-location">
            📍 Kothri Kalan, Sehore
          </div>
          <div className="nav-actions">
            <button 
              className="theme-toggle" 
              onClick={() => setIsDark(!isDark)}
              aria-label="Toggle Theme"
            >
              {isDark ? '☀️ Light' : '🌙 Dark'}
            </button>
          </div>
        </div>
      </nav>

      <div className="app-content">
        {selectedRestaurantId ? (
          /* --- Restaurant Detail Page View --- */
          <RestaurantDetail 
            restaurant={selectedRestaurant} 
            onBack={() => setSelectedRestaurantId(null)} 
            isDark={isDark}
          />
        ) : (
          /* --- Homepage View --- */
          <>
            {/* 1. Hero Section */}
            <div className="hero-section">
              <div 
                className="hero-bg" 
                style={{ backgroundImage: `url('/hero_food_banner_1784569179870.png')` }}
              ></div>
              <div className="hero-overlay">
                <div className="hero-content">
                  <h1>BeyondTheGate</h1>
                  <p>The Ultimate Off-Campus Food & Mess Engine • From the Main Gate to the Highway.</p>
                </div>
                <div className="search-container">
                  <span className="search-icon">🔍</span>
                  <input 
                    type="text" 
                    placeholder="Search for restaurants, cuisines, or dishes..." 
                    className="search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* 2. Food Preference Section */}
            <section className="pref-section">
              <div 
                className="pref-card veg"
                onClick={() => {
                  setSelectedDiet(selectedDiet === 'Pure Veg' ? 'All' : 'Pure Veg');
                }}
                style={{ 
                  border: selectedDiet === 'Pure Veg' ? '3px solid #22C55E' : 'none',
                  transform: selectedDiet === 'Pure Veg' ? 'scale(0.98)' : 'none'
                }}
              >
                <div 
                  className="pref-img" 
                  style={{ backgroundImage: `url('/veg_pref_card_1784569212676.png')` }}
                ></div>
                <div className="pref-overlay">
                  <h3>🥗 Veg</h3>
                  <p>{selectedDiet === 'Pure Veg' ? 'Showing Pure Veg' : 'Explore Veg options'}</p>
                </div>
              </div>

              <div 
                className="pref-card nonveg"
                onClick={() => {
                  setSelectedDiet(selectedDiet === 'Veg & Non-Veg' ? 'All' : 'Veg & Non-Veg');
                }}
                style={{ 
                  border: selectedDiet === 'Veg & Non-Veg' ? '3px solid #EA580C' : 'none',
                  transform: selectedDiet === 'Veg & Non-Veg' ? 'scale(0.98)' : 'none'
                }}
              >
                <div 
                  className="pref-img" 
                  style={{ backgroundImage: `url('/non_veg_pref_card_1784569227730.png')` }}
                ></div>
                <div className="pref-overlay">
                  <h3>🍗 Non-Veg</h3>
                  <p>{selectedDiet === 'Veg & Non-Veg' ? 'Showing Veg & Non-Veg' : 'Explore Non-Veg options'}</p>
                </div>
              </div>
            </section>

            {/* General Filters Panel */}
            <section className="filter-panel">
              <div className="filter-group">
                <label>Category</label>
                <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
                  <option value="All">All Categories</option>
                  <option value="Mess">Mess Options</option>
                  <option value="Restaurant">Restaurants / Dhabas</option>
                </select>
              </div>

              <div className="filter-group">
                <label>Dietary Pref</label>
                <select value={selectedDiet} onChange={(e) => setSelectedDiet(e.target.value)}>
                  <option value="All">All Options</option>
                  <option value="Pure Veg">Pure Veg</option>
                  <option value="Veg & Non-Veg">Veg & Non-Veg</option>
                </select>
              </div>

              <div className="filter-group">
                <label>Max Distance: {maxDistance} km</label>
                <input 
                  type="range" 
                  min="0" 
                  max="25" 
                  step="0.5"
                  value={maxDistance} 
                  onChange={(e) => setMaxDistance(parseFloat(e.target.value))} 
                />
              </div>
            </section>

            {/* 4. Top Rated Restaurants Grid */}
            <section className="restaurants-section">
              <div className="section-header">
                <h3>Top Rated Restaurants</h3>
              </div>
              
              <div className="restaurants-grid">
                {isLoading ? (
                  Array.from({ length: 4 }).map((_, idx) => (
                    <SkeletonCard key={idx} />
                  ))
                ) : topRatedEateries.length > 0 ? (
                  topRatedEateries.map((eatery) => (
                    <div key={eatery.id} className="restaurant-card">
                      <div className="card-img-wrapper">
                        <img 
                          src={eatery.image} 
                          alt={eatery.name} 
                          className="card-img" 
                        />
                        <div className="card-badges">
                          <span className={eatery.vegStatus === 'Pure Veg' ? 'veg-tag' : 'nonveg-tag'}>
                            {eatery.vegStatus === 'Pure Veg' ? '🟢 Veg' : '🔴 Non-Veg'}
                          </span>
                          <span className={eatery.hours.toLowerCase().includes('24') ? 'open-tag' : 'closed-tag'}>
                            {eatery.hours.toLowerCase().includes('24') ? 'Open 24/7' : 'Standard Hours'}
                          </span>
                        </div>
                      </div>
                      <div className="card-info">
                        <div className="card-title-row">
                          <h4>{eatery.name}</h4>
                          <span className="rating-badge">
                            ⭐ {eatery.rating}
                          </span>
                        </div>
                        <p className="card-cuisine">{eatery.specialty}</p>
                        
                        <div className="card-details-row">
                          <span className="card-detail-item">📍 {eatery.distance} km from the Main Gate</span>
                          <span className="card-detail-item">⚡ {eatery.estTime}</span>
                          <span className="card-detail-item">💰 {eatery.priceRange}</span>
                        </div>

                        <div className="card-actions">
                          <button 
                            className="btn-details"
                            onClick={() => setSelectedRestaurantId(eatery.id)}
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="no-results">
                    <p>No food joints match your current filters. Try expanding your search queries!</p>
                  </div>
                )}
              </div>
            </section>

            {/* 5. Trending Restaurants (Horizontal Scroll) */}
            <section className="restaurants-section">
              <div className="section-header">
                <h3>Trending Restaurants</h3>
              </div>
              <div className="trending-container">
                {isLoading ? (
                  Array.from({ length: 3 }).map((_, idx) => (
                    <div key={idx} className="trending-card">
                      <SkeletonCard />
                    </div>
                  ))
                ) : trendingEateries.length > 0 ? (
                  trendingEateries.map((eatery) => (
                    <div key={eatery.id} className="restaurant-card trending-card">
                      <div className="card-img-wrapper">
                        <img 
                          src={eatery.image} 
                          alt={eatery.name} 
                          className="card-img" 
                        />
                        <div className="card-badges">
                          <span className={eatery.vegStatus === 'Pure Veg' ? 'veg-tag' : 'nonveg-tag'}>
                            {eatery.vegStatus === 'Pure Veg' ? 'Veg' : 'Non-Veg'}
                          </span>
                        </div>
                      </div>
                      <div className="card-info">
                        <div className="card-title-row">
                          <h4>{eatery.name}</h4>
                          <span className="rating-badge">
                            ⭐ {eatery.rating}
                          </span>
                        </div>
                        <p className="card-cuisine">{eatery.specialty}</p>
                        <div className="card-actions">
                          <button 
                            className="btn-details"
                            onClick={() => setSelectedRestaurantId(eatery.id)}
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="no-results" style={{ width: '100%' }}>
                    <p>No trending joints found matching your filters.</p>
                  </div>
                )}
              </div>
            </section>



            {/* 7. Explore on Map */}
            <section className="map-section">
              <div className="section-header">
                <h3>Explore on Map</h3>
              </div>
              <MapView eateries={filteredEateries} isDark={isDark} />
            </section>

            {/* 8. Featured Restaurant Highlight */}
            {featuredRestaurant && (
              <section className="restaurants-section">
                <div className="section-header">
                  <h3>Featured Restaurant</h3>
                </div>
                <div className="featured-restaurant">
                  <div className="featured-img-wrapper">
                    <img 
                      src="/featured_dish_1784569197575.png" 
                      alt="Featured Dish" 
                      className="featured-img" 
                    />
                  </div>
                  <div className="featured-info">
                    <h4>{featuredRestaurant.name}</h4>
                    <div className="featured-meta">
                      <span className="rating-badge">⭐ {featuredRestaurant.rating}</span>
                      <span className="card-cuisine">🍲 {featuredRestaurant.specialty}</span>
                    </div>
                    <p className="featured-desc">
                      {featuredRestaurant.about}
                    </p>
                    <button 
                      className="btn-details" 
                      style={{ maxWidth: '200px' }}
                      onClick={() => setSelectedRestaurantId(featuredRestaurant.id)}
                    >
                      View Menu
                    </button>
                  </div>
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;