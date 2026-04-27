import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import { MapPin, Wifi, Coffee, Wind } from 'lucide-react';

const Search = () => {
  const location = useLocation();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  // Parse query params
  const searchParams = new URLSearchParams(location.search);
  const locQuery = searchParams.get('location') || '';

  useEffect(() => {
    // In a real app, you would fetch from the backend:
    // fetch(`http://localhost:5000/api/properties?location=${locQuery}`)
    
    const fetchProperties = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/properties?location=${locQuery}`);
        const data = await response.json();
        setProperties(data);
      } catch (err) {
        console.error("Failed to fetch properties:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, [locQuery]);

  const renderAmenityIcon = (amenity) => {
    switch(amenity.toLowerCase()) {
      case 'wifi': return <Wifi size={16} />;
      case 'free breakfast': return <Coffee size={16} />;
      case 'heater': return <Wind size={16} />;
      default: return null;
    }
  };

  return (
    <div className="container mt-2 mb-2">
      <h2 style={{ marginBottom: '2rem' }}>
        {locQuery ? `Stays in "${locQuery}"` : 'All Stays'}
      </h2>

      {loading ? (
        <p>Loading stays...</p>
      ) : properties.length === 0 ? (
        <p>No properties found matching your criteria.</p>
      ) : (
        <div style={styles.grid}>
          {properties.map(property => (
            <Card key={property.id} style={styles.card}>
              <img 
                src={property.images[0] || 'https://via.placeholder.com/400x250'} 
                alt={property.name} 
                style={styles.image}
              />
              <div style={styles.content}>
                <div style={styles.header}>
                  <h3 style={styles.title}>{property.name}</h3>
                  <div style={styles.price}>
                    <span style={styles.amount}>₹{property.price}</span> / night
                  </div>
                </div>
                
                <div style={styles.location}>
                  <MapPin size={16} color="var(--color-primary)" />
                  <span>{property.location}</span>
                </div>

                <div style={styles.amenities}>
                  {property.amenities.slice(0, 3).map((amenity, i) => (
                    <span key={i} style={styles.amenityBadge}>
                      {renderAmenityIcon(amenity)}
                      {amenity}
                    </span>
                  ))}
                  {property.amenities.length > 3 && (
                    <span style={styles.amenityBadge}>+{property.amenities.length - 3} more</span>
                  )}
                </div>

                <Link to={`/property/${property.id}`} style={{textDecoration: 'none'}}>
                  <Button fullWidth variant="outline" style={{ marginTop: '1rem' }}>
                    View Details
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '2rem',
  },
  card: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
  },
  image: {
    width: '100%',
    height: '250px',
    objectFit: 'cover',
  },
  content: {
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '0.5rem',
  },
  title: {
    fontSize: '1.25rem',
    margin: 0,
    flex: 1,
  },
  price: {
    textAlign: 'right',
    color: 'var(--color-text-light)',
    fontSize: '0.9rem',
  },
  amount: {
    color: 'var(--color-primary)',
    fontWeight: '700',
    fontSize: '1.2rem',
  },
  location: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem',
    color: 'var(--color-text-light)',
    fontSize: '0.9rem',
    marginBottom: '1rem',
  },
  amenities: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
    marginTop: 'auto',
  },
  amenityBadge: {
    backgroundColor: 'var(--color-background)',
    padding: '0.25rem 0.5rem',
    borderRadius: 'var(--radius-sm)',
    fontSize: '0.8rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem',
    color: 'var(--color-text-light)',
  }
};

export default Search;
