import { useState, useEffect } from 'react';

export default function useUserData() {
  type User = { uid: string; name: string; email: string };
  const [user, setUser] = useState<User | null>(null);
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        // Placeholder for fetching logged-in user from MongoDB
        const currentUser = {
          uid: 'testUid123',
          name: 'Test User',
          email: 'testuser@example.com',
        };
        setAuthUser(currentUser);
        setUser(currentUser);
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