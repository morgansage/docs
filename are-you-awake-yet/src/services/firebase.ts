// src/services/firebase.ts

import { initializeApp, FirebaseApp } from 'firebase/app';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  increment,
  collection,
  addDoc,
  query,
  orderBy,
  limit,
  getDocs,
  serverTimestamp,
  Firestore,
} from 'firebase/firestore';

// Firebase configuration - replace with your own config
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || 'your-api-key',
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || 'your-project.firebaseapp.com',
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || 'are-you-awake-yet',
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || 'your-project.appspot.com',
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || 'your-sender-id',
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || 'your-app-id',
};

let app: FirebaseApp | null = null;
let db: Firestore | null = null;

export const initializeFirebase = () => {
  if (!app) {
    app = initializeApp(firebaseConfig);
    db = getFirestore(app);
  }
  return { app, db };
};

export const getDb = (): Firestore => {
  if (!db) {
    initializeFirebase();
  }
  return db!;
};

export interface KoanResults {
  leftCount: number;
  rightCount: number;
}

export interface Comment {
  id: string;
  text: string;
  vote: 'left' | 'right';
  timestamp: Date;
}

export const recordVote = async (
  koanId: string,
  vote: 'left' | 'right',
  deviceId: string
): Promise<void> => {
  const firestore = getDb();

  // Check if already voted
  const deviceRef = doc(firestore, 'devices', deviceId);
  const deviceDoc = await getDoc(deviceRef);
  const votedKoans: string[] = deviceDoc.data()?.votedKoans || [];

  if (votedKoans.includes(koanId)) {
    return; // Already voted on this koan
  }

  // Record vote
  const koanRef = doc(firestore, 'koans', koanId);
  const koanDoc = await getDoc(koanRef);

  if (koanDoc.exists()) {
    await updateDoc(koanRef, {
      [vote === 'left' ? 'leftCount' : 'rightCount']: increment(1),
    });
  } else {
    await setDoc(koanRef, {
      leftCount: vote === 'left' ? 1 : 0,
      rightCount: vote === 'right' ? 1 : 0,
    });
  }

  // Mark as voted
  await setDoc(
    deviceRef,
    {
      votedKoans: [...votedKoans, koanId],
      lastKoanId: koanId,
      lastKoanDate: new Date().toISOString(),
    },
    { merge: true }
  );
};

export const getKoanResults = async (koanId: string): Promise<KoanResults> => {
  const firestore = getDb();
  const koanRef = doc(firestore, 'koans', koanId);
  const koanDoc = await getDoc(koanRef);

  if (koanDoc.exists()) {
    return koanDoc.data() as KoanResults;
  }

  return { leftCount: 0, rightCount: 0 };
};

export const getComments = async (koanId: string): Promise<Comment[]> => {
  const firestore = getDb();
  const commentsRef = collection(firestore, 'comments', koanId, 'items');
  const q = query(commentsRef, orderBy('timestamp', 'desc'), limit(20));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    text: doc.data().text,
    vote: doc.data().vote,
    timestamp: doc.data().timestamp?.toDate() || new Date(),
  }));
};

export const addComment = async (
  koanId: string,
  text: string,
  vote: 'left' | 'right',
  deviceId: string
): Promise<void> => {
  const firestore = getDb();
  const commentsRef = collection(firestore, 'comments', koanId, 'items');

  await addDoc(commentsRef, {
    text,
    vote,
    deviceId,
    timestamp: serverTimestamp(),
  });
};

export const hasVotedOnKoan = async (
  koanId: string,
  deviceId: string
): Promise<boolean> => {
  const firestore = getDb();
  const deviceRef = doc(firestore, 'devices', deviceId);
  const deviceDoc = await getDoc(deviceRef);
  const votedKoans: string[] = deviceDoc.data()?.votedKoans || [];
  return votedKoans.includes(koanId);
};
