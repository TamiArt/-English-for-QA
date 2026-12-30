import { useEffect, useState } from 'react';
import { readStorage, writeStorage } from '../lib/storage';

const accountKey = 'artami-account';

export const useAccount = () => {
  const [email, setEmail] = useState(() => readStorage(accountKey) || '');

  useEffect(() => {
    writeStorage(accountKey, email || null);
  }, [email]);

  return {
    email,
    register: (value: string) => setEmail(value.trim().toLowerCase()),
    logout: () => setEmail(''),
  };
};
