'use client';

import { useEffect } from 'react';

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const getBackgroundColor = () => {
    switch (type) {
      case 'success': return '#28a745';
      case 'error': return '#dc3545';
      case 'warning': return '#ffc107';
      default: return '#28a745';
    }
  };

  return (
    <div className="toast" style={{ backgroundColor: getBackgroundColor() }}>
      <div className="toast-content">
        {type === 'success' && <i className="fa fa-check-circle"></i>}
        {type === 'error' && <i className="fa fa-times-circle"></i>}
        {type === 'warning' && <i className="fa fa-exclamation-circle"></i>}
        <span>{message}</span>
      </div>
      <button className="toast-close" onClick={onClose}>&times;</button>
    </div>
  );
}
