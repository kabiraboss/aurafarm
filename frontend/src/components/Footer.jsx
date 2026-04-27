import React from 'react';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div className="container" style={styles.container}>
        <div style={styles.column}>
          <h3 style={styles.brand}>Aurafarm</h3>
          <p style={styles.text}>Experience the calm of nature at our modern homestays.</p>
        </div>
        <div style={styles.column}>
          <h4 style={styles.heading}>Explore</h4>
          <ul style={styles.list}>
            <li><a href="/search" style={styles.link}>All Properties</a></li>
            <li><a href="#" style={styles.link}>Destinations</a></li>
            <li><a href="#" style={styles.link}>Offers</a></li>
          </ul>
        </div>
        <div style={styles.column}>
          <h4 style={styles.heading}>Support</h4>
          <ul style={styles.list}>
            <li><a href="#" style={styles.link}>FAQ</a></li>
            <li><a href="#" style={styles.link}>Contact Us</a></li>
            <li><a href="#" style={styles.link}>Terms of Service</a></li>
          </ul>
        </div>
      </div>
      <div style={styles.bottom}>
        <p>&copy; {new Date().getFullYear()} Aurafarm. All rights reserved.</p>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: 'var(--color-primary)',
    color: 'var(--color-surface)',
    paddingTop: '3rem',
    marginTop: 'auto',
  },
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '2rem',
    paddingBottom: '2rem',
  },
  column: {
    flex: '1 1 250px',
  },
  brand: {
    color: 'var(--color-secondary)',
    marginBottom: '1rem',
  },
  heading: {
    color: 'var(--color-secondary)',
    fontSize: '1.2rem',
    marginBottom: '1rem',
  },
  text: {
    color: 'rgba(255, 255, 255, 0.8)',
  },
  list: {
    listStyle: 'none',
    padding: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  link: {
    color: 'rgba(255, 255, 255, 0.8)',
  },
  bottom: {
    backgroundColor: 'rgba(0,0,0,0.2)',
    textAlign: 'center',
    padding: '1rem',
    fontSize: '0.9rem',
    color: 'rgba(255, 255, 255, 0.6)',
  }
};

export default Footer;
