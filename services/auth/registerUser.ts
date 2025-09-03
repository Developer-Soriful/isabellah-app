import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../../firebaseConfig';

interface RegisterUserProps {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: 'creator' | 'business';
}

export async function registerUser({
  email,
  password,
  firstName,
  lastName,
  role,
}: RegisterUserProps): Promise<void> {
  try {
    // Skapa användare i Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Skapa användardokument i Firestore
    await setDoc(doc(db, 'users', user.uid), {
      uid: user.uid,
      email: user.email,
      firstName,
      lastName,
      role,
      createdAt: serverTimestamp(),
    });

    await new Promise((resolve) => setTimeout(resolve, 1000));
  } catch (error) {
    console.error('Error registering user:', error);
    throw error;
  }
}