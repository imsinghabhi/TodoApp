import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { UserProfile } from '../types/auth.types';

export const mapFirebaseUser = (user: FirebaseAuthTypes.User | null): UserProfile | null => {
  if (!user) return null;
  return {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName || user.email?.split('@')[0] || 'User',
    photoURL: user.photoURL,
    createdAt: user.metadata.creationTime ? new Date(user.metadata.creationTime).toISOString() : new Date().toISOString(),
  };
};

export const firebaseAuthService = {
  // Sign Up with Email and Password
  signUp: async (email: string, password: string, displayName?: string): Promise<UserProfile> => {
    const userCredential = await auth().createUserWithEmailAndPassword(email.trim(), password);
    if (displayName && userCredential.user) {
      await userCredential.user.updateProfile({ displayName });
    }
    return mapFirebaseUser(userCredential.user)!;
  },

  // Log In with Email and Password
  logIn: async (email: string, password: string): Promise<UserProfile> => {
    const userCredential = await auth().signInWithEmailAndPassword(email.trim(), password);
    return mapFirebaseUser(userCredential.user)!;
  },

  // Sign Out
  logOut: async (): Promise<void> => {
    await auth().signOut();
  },

  // Get Current Logged In User
  getCurrentUser: (): UserProfile | null => {
    return mapFirebaseUser(auth().currentUser);
  },

  // Auth State Listener
  onAuthStateChanged: (callback: (user: UserProfile | null) => void) => {
    return auth().onAuthStateChanged((user) => {
      callback(mapFirebaseUser(user));
    });
  },
};
