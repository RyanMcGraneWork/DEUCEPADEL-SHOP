'use client';

import { useEffect, useState } from 'react';
import clsx from 'clsx';

export interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info' | 'warning';
  duration?: number;
  onClose?: () => void;
}

export default function Toast({ message, type = 'info', duration = 3000, onClose }: ToastProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onClose?.();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!visible) return null;

  const typeStyles = {
    success: 'bg-brand-mint text-brand-slate-dark border-brand-mint-dark',
    error: 'bg-brand-pink text-white border-brand-pink-dark',
    info: 'bg-brand-lavender text-brand-slate-dark border-brand-lavender-dark',
    warning: 'bg-brand-orange text-white border-brand-orange-dark',
  };

  return (
    <div
      className={clsx(
        'fixed bottom-4 right-4 z-50 px-6 py-4 rounded-lg shadow-lg border-l-4 animate-slide-up max-w-md',
        typeStyles[type]
      )}
    >
      <div className="flex items-center justify-between">
        <p className="font-medium">{message}</p>
        <button
          onClick={() => {
            setVisible(false);
            onClose?.();
          }}
          className="ml-4 text-current hover:opacity-70 transition-opacity"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>
    </div>
  );
}

// Toast Container Hook
export function useToast() {
  const [toasts, setToasts] = useState<ToastProps[]>([]);
  const [idCounter, setIdCounter] = useState(0);

  const showToast = (toast: Omit<ToastProps, 'onClose'>) => {
    const id = idCounter + 1;
    setIdCounter(id);
    setToasts(prev => [...prev, { ...toast, onClose: () => removeToast(id) }]);
  };

  const removeToast = (id: number) => {
    setToasts(prev => prev.filter((_, index) => index !== id));
  };

  return { toasts, showToast };
}
