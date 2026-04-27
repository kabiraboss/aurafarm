import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Home, User, LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={styles.nav}>
      <div className="container" style={styles.container}>
        <Link to="/" style={styles.logo}>
          <Home size={24} color="var(--color-primary)" />
          <span>Aurafarm</span>
        </Link>
        
        <div style={styles.links}>
          <Link to="/search" style={styles.link}>Explore Stays</Link>
          
          {user ? (
            <>
              <Link to="/dashboard" style={styles.link}>
                <User size={18} />
                <span>Dashboard</span>
              </Link>
              <button onClick={handleLogout} style={styles.logoutBtn}>
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <Link to="/login" style={styles.loginBtn}>Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    backgroundColor: 'var(--color-surface)',
    borderBottom: '1px solid #eaeaea',
    padding: '1rem 0',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    boxShadow: 'var(--shadow-sm)'
  },
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontFamily: 'var(--font-heading)',
    fontSize: '1.5rem',
    fontWeight: '700',
    color: 'var(--color-primary)',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
  },
  link: {
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem'
  },
  loginBtn: {
    backgroundColor: 'var(--color-primary)',
    color: 'white',
    padding: '0.5rem 1.25rem',
    borderRadius: 'var(--radius-full)',
    fontWeight: '500',
  },
  logoutBtn: {
    backgroundColor: 'transparent',
    border: 'none',
    color: 'var(--color-text-light)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem',
    fontSize: '1rem',
    fontWeight: '500',
  }
};

export default Navbar;
