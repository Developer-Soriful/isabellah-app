import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../../firebaseConfig';

export const updateUserProfile = async (uid: string, updates: Partial<{
    profession: string;
    categories: string[];
    platforms: string[];
    bio: string;
    profileImage: string;
    coverImage: string;
    socials: Record<string, string>;
    experience: string; // 👈 lägg till detta

}>) => {
  const userRef = doc(db, 'users', uid);
  await updateDoc(userRef, updates);
};