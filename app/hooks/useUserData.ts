import { useState, useEffect } from 'react';
import { getDoc, doc } from 'firebase/firestore';
import { auth, db } from '@/firebaseConfig';

export default function useUserData() {
  const [user, setUser] = useState<any>(null);
  const [authUser, setAuthUser] = useState(auth.currentUser);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      setAuthUser(auth.currentUser);
      const uid = auth.currentUser?.uid;
      if (!uid) return;

      const userDoc = await getDoc(doc(db, 'users', uid));
      if (userDoc.exists()) {
        setUser(userDoc.data());
      }
      setLoading(false);
    };

    fetchUser();
  }, []);

  return { user, authUser, loading };
}