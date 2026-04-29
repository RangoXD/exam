// src/hooks/useAuthState.js
import { useState, useEffect } from 'react';
import { auth } from '../firebase/index.js';
import { onAuthStateChanged } from 'firebase/auth';

export function useAuthState() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return { user, loading };
}
