import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Card from '../components/Card';
import { Calendar, MapPin, CreditCard } from 'lucide-react';

const Dashboard = () => {
  const { user, token, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchBookings = async () => {
      try {
        const endpoint = user.role === 'admin' 
          ? 'http://localhost:5000/api/bookings' 
          : 'http://localhost:5000/api/bookings/user';
          
        const response = await fetch(endpoint, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (response.status === 401 || response.status === 403) {
          logout();
          navigate('/login');
          return;
        }

        const data = await response.json();
        setBookings(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [user, token, navigate, logout]);

  if (!user) return null;

  return (
    <div className="container mt-2 mb-2">
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Welcome, {user.name}</h1>
          <p style={styles.subtitle}>{user.role === 'admin' ? 'Admin Dashboard' : 'Manage your upcoming stays'}</p>
        </div>
      </div>

      <section style={styles.section}>
        <h2>{user.role === 'admin' ? 'All Bookings' : 'Your Bookings'}</h2>
        
        {loading ? (
          <p>Loading bookings...</p>
        ) : bookings.length === 0 ? (
          <p>No bookings found. <a href="/search" style={{color: 'var(--color-primary)', textDecoration: 'underline'}}>Explore stays</a></p>
        ) : (
          <div style={styles.grid}>
            {bookings.map(booking => (
              <Card key={booking.id} hover={false} style={styles.card}>
                {booking.images && booking.images[0] && (
                  <img src={booking.images[0]} alt="Property" style={styles.image} />
                )}
                <div style={styles.content}>
                  <div style={styles.statusBadge}>
                    {booking.status.toUpperCase()}
                  </div>
                  <h3>{booking.property_name}</h3>
                  
                  {user.role === 'admin' && (
                    <div style={styles.adminInfo}>
                      <strong>Guest:</strong> {booking.user_name} ({booking.user_email})
                    </div>
                  )}

                  <div style={styles.detailsList}>
                    <div style={styles.detailItem}>
                      <Calendar size={16} />
                      <span>{new Date(booking.checkin).toLocaleDateString()} - {new Date(booking.checkout).toLocaleDateString()}</span>
                    </div>
                    <div style={styles.detailItem}>
                      <MapPin size={16} />
                      <span>{booking.guests} Guest(s)</span>
                    </div>
                    <div style={styles.detailItem}>
                      <CreditCard size={16} />
                      <span style={styles.amount}>₹{booking.total_amount}</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '3rem',
    paddingBottom: '1rem',
    borderBottom: '1px solid #eaeaea',
  },
  title: {
    fontSize: '2rem',
    margin: 0,
  },
  subtitle: {
    color: 'var(--color-text-light)',
    marginTop: '0.25rem',
  },
  section: {
    marginBottom: '3rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '2rem',
    marginTop: '1.5rem',
  },
  card: {
    display: 'flex',
    flexDirection: 'column',
  },
  image: {
    width: '100%',
    height: '150px',
    objectFit: 'cover',
  },
  content: {
    padding: '1.5rem',
    position: 'relative',
  },
  statusBadge: {
    position: 'absolute',
    top: '-12px',
    right: '1.5rem',
    backgroundColor: 'var(--color-secondary)',
    color: 'var(--color-text)',
    padding: '0.25rem 0.75rem',
    borderRadius: 'var(--radius-full)',
    fontSize: '0.75rem',
    fontWeight: '600',
    boxShadow: 'var(--shadow-sm)',
  },
  adminInfo: {
    backgroundColor: '#f5f5f5',
    padding: '0.5rem',
    borderRadius: 'var(--radius-sm)',
    fontSize: '0.85rem',
    marginBottom: '1rem',
    marginTop: '0.5rem',
  },
  detailsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    marginTop: '1rem',
  },
  detailItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: 'var(--color-text-light)',
    fontSize: '0.9rem',
  },
  amount: {
    fontWeight: '600',
    color: 'var(--color-primary)',
  }
};

export default Dashboard;
