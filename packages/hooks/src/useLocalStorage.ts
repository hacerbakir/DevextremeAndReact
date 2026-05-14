import { useState, useEffect } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === 'undefined') return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      console.warn(`useLocalStorage: "${key}" yazılamadı`);
    }
  }, [key, value]);

  const remove = () => {
    window.localStorage.removeItem(key);
    setValue(initialValue);
  };

  return [value, setValue, remove] as const;
}