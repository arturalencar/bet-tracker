import { useState, useEffect, useCallback } from 'react';

const STORAGE_PREFIX = '@betTracker:';

/**
 * Custom hook for persisting state to localStorage.
 * Uses a namespaced key to avoid collisions.
 */
export function useLocalStorage(key, initialValue) {
  const storageKey = `${STORAGE_PREFIX}${key}`;

  const [storedValue, setStoredValue] = useState(() => {
    const item = localStorage.getItem(storageKey);
    if (item === null) return initialValue;
    try {
      return JSON.parse(item);
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(storedValue));
    } catch {
      // Storage full or unavailable — silently degrade
    }
  }, [storageKey, storedValue]);

  const setValue = useCallback((value) => {
    setStoredValue((prev) =>
      typeof value === 'function' ? value(prev) : value,
    );
  }, []);

  return [storedValue, setValue];
}
