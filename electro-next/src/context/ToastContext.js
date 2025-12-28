'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

const ToastContext = createContext();

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const showToast = (message, type = 'success', duration = 3000) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    
    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }
    
    return id;
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const toastTypes = {
    success: { icon: 'fa-check-circle', color: '#28a745' },
    error: { icon: 'fa-exclamation-circle', color: '#dc3545' },
    warning: { icon: 'fa-exclamation-triangle', color: '#ffc107' },
    info: { icon: 'fa-info-circle', color: '#17a2b8' }
  };

  return (
    <ToastContext.Provider value={{ showToast, removeToast }}>
      {children}
      {mounted && createPortal(
        <div className="toast-container" style={{
          position: 'fixed',
          top: '80px',
          right: '20px',
          zIndex: '9999',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
        }}>
          {toasts.map(toast => {
            const type = toastTypes[toast.type] || toastTypes.info;
            return (
              <div
                key={toast.id}
                className="toast-item"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '16px 20px',
                  backgroundColor: '#fff',
                  borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                  minWidth: '300px',
                  maxWidth: '400px',
                  animation: 'slideIn 0.3s ease-out',
                  borderLeft: `4px solid ${type.color}`
                }}
              >
                <i className={`fa ${type.icon}`} style={{ color: type.color, fontSize: '20px' }}></i>
                <span style={{ flex: 1, fontSize: '14px', color: '#333' }}>{toast.message}</span>
                <button
                  onClick={() => removeToast(toast.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#999',
                    cursor: 'pointer',
                    fontSize: '16px',
                    padding: '0',
                    width: '20px',
                    height: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  ×
                </button>
              </div>
            );
          })}
        </div>,
        document.body
      )}
      <style jsx global>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes slideOut {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(100%);
            opacity: 0;
          }
        }
      `}</style>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}