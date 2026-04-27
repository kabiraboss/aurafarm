import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import { MapPin, Check, Calendar } from 'lucide-react';

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, token } = useContext(AuthContext);
  
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const [checkin, setCheckin] = useState('');
  const [checkout, setCheckout] = useState('');
  const [guests, setGuests] = useState(1);
  const [bookingError, setBookingError] = useState('');
  const [isBooking, setIsBooking] = useState(false);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/properties/${id}`);
        if (!response.ok) throw new Error('Property not found');
        const data = await response.json();
        setProperty(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  const handleBooking = async (e) => {
    e.preventDefault();
    setBookingError('');
    
    if (!user) {
      navigate('/login', { state: { from: `/property/${id}` } });
      return;
    }

    if (!checkin || !checkout) {
      setBookingError('Please select check-in and check-out dates.');
      return;
    }

    setIsBooking(true);
    try {
      const response = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          property_id: id,
          checkin,
          checkout,
          guests
        })
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to book');
      }

      // Success
      alert('Booking Successful!');
      navigate('/dashboard');
    } catch (err) {
      setBookingError(err.message);
    } finally {
      setIsBooking(false);
    }
  };

  if (loading) return <div className="container mt-2">Loading...</div>;
  if (!property) return <div className="container mt-2">Property not found.</div>;

  return (
    <div className="container mt-2 mb-2">
      <h1 style={styles.title}>{property.name}</h1>
      <div style={styles.location}>
        <MapPin size={18} color="var(--color-primary)" />
        <span>{property.location}</span>
      </div>

      <div style={styles.imageGrid}>
        <img src={property.images[0]} alt="Main view" style={styles.mainImage} />
        {property.images[1] && (
          <img src={property.images[1]} alt="Secondary view" style={styles.secondaryImage} />
        )}
      </div>

      <div style={styles.layout}>
        <div style={styles.mainContent}>
          <section style={styles.section}>
            <h2>About this place</h2>
            <p style={styles.description}>{property.description}</p>
          </section>

          <section style={styles.section}>
            <h2>What this place offers</h2>
            <div style={styles.amenities}>
              {property.amenities.map((amenity, idx) => (
                <div key={idx} style={styles.amenityItem}>
                  <Check size={20} color="var(--color-success)" />
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div style={styles.sidebar}>
          <Card hover={false} style={styles.bookingCard}>
            <div style={styles.priceHeader}>
              <span style={styles.amount}>₹{property.price}</span> / night
            </div>
            
            <form onSubmit={handleBooking} style={styles.form}>
              <Input 
                type="date" 
                label="Check-in" 
                value={checkin}
                onChange={e => setCheckin(e.target.value)}
                required
              />
              <Input 
                type="date" 
                label="Check-out" 
                value={checkout}
                onChange={e => setCheckout(e.target.value)}
                required
              />
              <Input 
                type="number" 
                label="Guests" 
                min="1"
                value={guests}
                onChange={e => setGuests(e.target.value)}
                required
              />
              
              {bookingError && <p style={styles.error}>{bookingError}</p>}
              
              <Button fullWidth type="submit" disabled={isBooking}>
                {isBooking ? 'Processing...' : 'Reserve'}
              </Button>
            </form>
            <p style={styles.disclaimer}>You won't be charged yet.</p>
          </Card>
        </div>
      </div>
    </div>
  );
};

const styles = {
  title: {
    fontSize: '2rem',
    marginBottom: '0.5rem',
  },
  location: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: 'var(--color-text-light)',
    marginBottom: '1.5rem',
  },
  imageGrid: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '1rem',
    marginBottom: '2rem',
    height: '400px',
  },
  mainImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: 'var(--radius-lg)',
  },
  secondaryImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: 'var(--radius-lg)',
  },
  layout: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '3rem',
  },
  mainContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
  },
  section: {
    paddingBottom: '2rem',
    borderBottom: '1px solid #eaeaea',
  },
  description: {
    color: 'var(--color-text-light)',
    whiteSpace: 'pre-line',
    marginTop: '1rem',
  },
  amenities: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1rem',
    marginTop: '1rem',
  },
  amenityItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    color: 'var(--color-text)',
  },
  sidebar: {
    position: 'sticky',
    top: '100px',
  },
  bookingCard: {
    padding: '2rem',
    border: '1px solid #eaeaea',
    boxShadow: 'var(--shadow-lg)',
  },
  priceHeader: {
    fontSize: '1.25rem',
    color: 'var(--color-text-light)',
    marginBottom: '1.5rem',
  },
  amount: {
    fontSize: '2rem',
    fontWeight: '700',
    color: 'var(--color-text)',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  error: {
    color: 'var(--color-error)',
    fontSize: '0.9rem',
    marginBottom: '1rem',
    textAlign: 'center',
  },
  disclaimer: {
    textAlign: 'center',
    fontSize: '0.8rem',
    color: 'var(--color-text-light)',
    marginTop: '1rem',
  }
};

export default PropertyDetails;
