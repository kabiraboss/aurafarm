import React, { useState, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';

const Login = () => {
  const [isRegister, setIsRegister] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  
  const from = location.state?.from || '/';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const endpoint = isRegister ? '/api/auth/register' : '/api/auth/login';
    
    try {
      const response = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Authentication failed');
      }

      if (isRegister) {
        // Auto login after register by switching to login
        alert('Registration successful! Please login.');
        setIsRegister(false);
        setFormData({...formData, password: ''});
      } else {
        login(data.token, data.user);
        navigate(from, { replace: true });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={styles.container}>
      <Card hover={false} style={styles.card}>
        <h2 style={styles.title}>{isRegister ? 'Create an Account' : 'Welcome Back'}</h2>
        <p style={styles.subtitle}>
          {isRegister ? 'Join Aurafarm to book your next retreat.' : 'Log in to manage your bookings.'}
        </p>

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <>
              <Input 
                label="Full Name" 
                required 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
              <Input 
                label="Phone Number" 
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
            </>
          )}
          <Input 
            label="Email Address" 
            type="email" 
            required 
            value={formData.email}
            onChange={e => setFormData({...formData, email: e.target.value})}
          />
          <Input 
            label="Password" 
            type="password" 
            required 
            value={formData.password}
            onChange={e => setFormData({...formData, password: e.target.value})}
          />

          {error && <p style={styles.error}>{error}</p>}

          <Button fullWidth type="submit" disabled={loading} style={{ marginTop: '1rem' }}>
            {loading ? 'Please wait...' : (isRegister ? 'Sign Up' : 'Log In')}
          </Button>
        </form>

        <div style={styles.switch}>
          <p>
            {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button 
              type="button" 
              onClick={() => { setIsRegister(!isRegister); setError(''); }}
              style={styles.switchBtn}
            >
              {isRegister ? 'Log In' : 'Sign Up'}
            </button>
          </p>
        </div>
      </Card>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '80vh',
    padding: '2rem 1rem',
  },
  card: {
    width: '100%',
    maxWidth: '450px',
    padding: '2.5rem',
  },
  title: {
    textAlign: 'center',
    marginBottom: '0.5rem',
  },
  subtitle: {
    textAlign: 'center',
    color: 'var(--color-text-light)',
    marginBottom: '2rem',
  },
  error: {
    color: 'var(--color-error)',
    fontSize: '0.9rem',
    marginTop: '0.5rem',
    textAlign: 'center',
  },
  switch: {
    marginTop: '2rem',
    textAlign: 'center',
    fontSize: '0.9rem',
    color: 'var(--color-text-light)',
  },
  switchBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--color-primary)',
    fontWeight: '600',
    cursor: 'pointer',
    padding: 0,
  }
};

export default Login;
