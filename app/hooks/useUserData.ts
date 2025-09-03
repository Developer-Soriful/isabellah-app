import { useState, useEffect } from 'react';
import { getDoc, doc } from 'firebase/firestore';
import { auth, db } from '@/firebaseConfig';

export default function useUserData() {
  const [user, setUser] = useState<any>(null);
  const [authUser, setAuthUser] = useState(auth.currentUser);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const currentUser = auth.currentUser;
        setAuthUser(currentUser);
        if (!currentUser?.uid) {
          setLoading(false);
          return;
        }

        const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
        if (userDoc.exists()) {
          setUser({
            id: userDoc.id,
            uid: currentUser.uid,
            ...userDoc.data(),
          });
        }
      } catch (error) {
        console.error("Fel vid hämtning av användardata:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  return { user, authUser, loading };
}