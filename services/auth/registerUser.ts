import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../../firebaseConfig';

interface RegisterUserProps {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: 'creator' | 'företagare';
  profileImage?: string;
  description?: string;
}

export async function registerUser({
  email,
  password,
  firstName,
  lastName,
  role,
  profileImage,
  description,
}: RegisterUserProps): Promise<void> {
  try {
    // Create user with Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Update display name
    await updateProfile(user, {
      displayName: `${firstName} ${lastName}`,
    });

    // Create user document in Firestore
    await setDoc(doc(db, 'users', user.uid), {
      uid: user.uid,
      email,
      firstName,
      lastName,
      role,
      profileImage: profileImage || '',
      description: description || '',
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    console.error('Error registering user:', error);
    throw error;
  }
}