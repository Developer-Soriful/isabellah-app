

import { doc, updateDoc } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { db } from '../../firebaseConfig';

export const updateUserProfile = async (uid: string, updates: Partial<{
    profession: string;
    categories: string[];
    platforms: string[];
    description: string;
    profileImage: string;
    coverImage: string;
    socials: Record<string, string>;
}>) => {
  const auth = getAuth();
  const user = auth.currentUser;

  if (!user) {
    throw new Error('Ingen användare är inloggad.');
  }

  const userRef = doc(db, 'users', user.uid);
  await updateDoc(userRef, updates);
};