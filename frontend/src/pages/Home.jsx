import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import Input from '../components/Input';
import { MapPin, Calendar, Users } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useState({
    location: '',
    checkin: '',
    checkout: '',
    guests: 1
  });

  const handleSearch = (e) => {
    e.preventDefault();
    const query = new URLSearchParams(searchParams).toString();
    navigate(`/search?${query}`);
  };

  return (
    <div>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroOverlay}></div>
        <div className="container" style={styles.heroContent}>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 style={styles.heroTitle}>Find Your Perfect Farm Retreat</h1>
            <p style={styles.heroSubtitle}>Experience nature, luxury, and peace in our exclusive homestays.</p>
          </motion.div>

          {/* Search Bar */}
          <motion.form 
            style={styles.searchForm}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            onSubmit={handleSearch}
          >
            <div style={styles.searchGroup}>
              <MapPin size={20} color="var(--color-primary)" />
              <div style={styles.inputWrapper}>
                <label style={styles.searchLabel}>Where</label>
                <input 
                  type="text" 
                  placeholder="Destinations" 
                  style={styles.searchInput}
                  value={searchParams.location}
                  onChange={e => setSearchParams({...searchParams, location: e.target.value})}
                />
              </div>
            </div>
            
            <div style={styles.divider}></div>
            
            <div style={styles.searchGroup}>
              <Calendar size={20} color="var(--color-primary)" />
              <div style={styles.inputWrapper}>
                <label style={styles.searchLabel}>Check in</label>
                <input 
                  type="date" 
                  style={styles.searchInput}
                  value={searchParams.checkin}
                  onChange={e => setSearchParams({...searchParams, checkin: e.target.value})}
                />
              </div>
            </div>

            <div style={styles.divider}></div>
            
            <div style={styles.searchGroup}>
              <Calendar size={20} color="var(--color-primary)" />
              <div style={styles.inputWrapper}>
                <label style={styles.searchLabel}>Check out</label>
                <input 
                  type="date" 
                  style={styles.searchInput}
                  value={searchParams.checkout}
                  onChange={e => setSearchParams({...searchParams, checkout: e.target.value})}
                />
              </div>
            </div>

            <div style={styles.divider}></div>

            <div style={styles.searchGroup}>
              <Users size={20} color="var(--color-primary)" />
              <div style={styles.inputWrapper}>
                <label style={styles.searchLabel}>Guests</label>
                <input 
                  type="number" 
                  min="1"
                  style={styles.searchInput}
                  value={searchParams.guests}
                  onChange={e => setSearchParams({...searchParams, guests: e.target.value})}
                />
              </div>
            </div>

            <Button type="submit" style={{ borderRadius: 'var(--radius-full)', padding: '1rem 2rem' }}>
              Explore Stays
            </Button>
          </motion.form>
        </div>
      </section>

      {/* Featured Section */}
      <section className="container mt-2 mb-2">
        <h2 className="text-center" style={{ marginBottom: '2rem' }}>Why Choose Aurafarm?</h2>
        <div style={styles.features}>
          {[
            { title: 'Nature Immersion', desc: 'Surrounded by lush greens and fresh air.' },
            { title: 'Luxury Comfort', desc: 'Premium bedding and modern amenities.' },
            { title: 'Farm-to-Table', desc: 'Enjoy organic meals sourced locally.' }
          ].map((feature, i) => (
            <motion.div 
              key={i} 
              style={styles.featureCard}
              whileHover={{ y: -10 }}
            >
              <h3 style={{ color: 'var(--color-primary)' }}>{feature.title}</h3>
              <p style={{ color: 'var(--color-text-light)' }}>{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

const styles = {
  hero: {
    position: 'relative',
    height: '80vh',
    minHeight: '600px',
    backgroundImage: 'url("https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    alignItems: 'center',
  },
  heroOverlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  heroContent: {
    position: 'relative',
    zIndex: 10,
    width: '100%',
    textAlign: 'center',
  },
  heroTitle: {
    color: 'white',
    fontSize: '4rem',
    marginBottom: '1rem',
    textShadow: '0 2px 4px rgba(0,0,0,0.3)',
  },
  heroSubtitle: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: '1.25rem',
    marginBottom: '3rem',
  },
  searchForm: {
    backgroundColor: 'white',
    borderRadius: 'var(--radius-full)',
    padding: '0.5rem 0.5rem 0.5rem 2rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    maxWidth: '1000px',
    margin: '0 auto',
    boxShadow: 'var(--shadow-lg)',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  searchGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    flex: 1,
    minWidth: '150px',
  },
  inputWrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  searchLabel: {
    fontSize: '0.75rem',
    fontWeight: '600',
    color: 'var(--color-text)',
  },
  searchInput: {
    border: 'none',
    outline: 'none',
    fontSize: '0.9rem',
    fontFamily: 'var(--font-body)',
    color: 'var(--color-text-light)',
    width: '100%',
    background: 'transparent',
  },
  divider: {
    width: '1px',
    height: '40px',
    backgroundColor: '#eaeaea',
  },
  features: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
  },
  featureCard: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-md)',
    textAlign: 'center',
  }
};

export default Home;
