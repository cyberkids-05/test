import React, { useState, useEffect } from 'react';

// Simple toast notification system
const toastStore = {
  listeners: [],
  subscribe: function(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  },
  notify: function(message, type = 'default') {
    this.listeners.forEach(listener => listener({ message, type }));
  }
};

export const toast = {
  success: (message) => toastStore.notify(message, 'success'),
  error: (message) => toastStore.notify(message, 'error'),
  info: (message) => toastStore.notify(message, 'info'),
  warning: (message) => toastStore.notify(message, 'warning'),
};

export function Toaster({ position = 'top-center', richColors = false }) {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const unsubscribe = toastStore.subscribe((toast) => {
      const id = Date.now();
      setToasts(prev => [...prev, { ...toast, id }]);
      
      // Auto remove after 3 seconds
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id));
      }, 3000);
    });

    return unsubscribe;
  }, []);

  const positionClasses = {
    'top-center': 'top-4 left-1/2 -translate-x-1/2',
    'top-left': 'top-4 left-4',
    'top-right': 'top-4 right-4',
    'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2',
    'bottom-left': 'bottom-4 left-4',
    'bottom-right': 'bottom-4 right-4',
  };

  const typeClasses = {
    success: 'bg-green-500 text-white',
    error: 'bg-red-500 text-white',
    info: 'bg-blue-500 text-white',
    warning: 'bg-yellow-500 text-white',
    default: 'bg-gray-800 text-white',
  };

  return (
    <div className={`fixed ${positionClasses[position]} z-50 flex flex-col gap-2 pointer-events-none`}>
      {toasts.map(toast => (
        <div
          key={toast.id}
          className={`${typeClasses[toast.type]} px-4 py-3 rounded-lg shadow-lg pointer-events-auto animate-in fade-in slide-in-from-top-2 duration-200`}
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
}

export { toastStore };
