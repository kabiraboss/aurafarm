import React from 'react';

const Input = ({ label, id, type = 'text', error, ...props }) => {
  return (
    <div style={styles.container}>
      {label && <label htmlFor={id} style={styles.label}>{label}</label>}
      <input
        id={id}
        type={type}
        style={{
          ...styles.input,
          borderColor: error ? 'var(--color-error)' : '#ddd'
        }}
        {...props}
      />
      {error && <span style={styles.error}>{error}</span>}
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    marginBottom: '1rem',
  },
  label: {
    fontSize: '0.9rem',
    fontWeight: '500',
    color: 'var(--color-text)',
  },
  input: {
    padding: '0.75rem',
    borderRadius: 'var(--radius-md)',
    border: '1px solid #ddd',
    fontFamily: 'var(--font-body)',
    fontSize: '1rem',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  error: {
    color: 'var(--color-error)',
    fontSize: '0.8rem',
  }
};

export default Input;
