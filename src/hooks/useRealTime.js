import { useState, useEffect } from 'react';
import { onSnapshot, doc, query, collection, where } from 'firebase/firestore';
import { db } from '../services/firebase';
import { useAuth } from '../auth/useAuth';

// Hook to monitor user plan in real-time
export const useUserPlan = () => {
  const { user } = useAuth();
  const [plan, setPlan] = useState('free');

  useEffect(() => {
    if (!user?.uid) return;

    // Mock for development
    if (!db) {
      setPlan('free');
      return;
    }

    const unsubscribe = onSnapshot(
      doc(db, 'users', user.uid),
      (docSnap) => {
        if (docSnap.exists()) {
          setPlan(docSnap.data().plan || 'free');
        }
      }
    );

    return unsubscribe;
  }, [user?.uid]);

  return plan;
};

// Hook to check plan access in real-time
export const usePlanAccess = (requiredPlan) => {
  const plan = useUserPlan();
  const order = ['free', 'pro', 'premium'];
  return order.indexOf(plan) >= order.indexOf(requiredPlan);
};

// Hook to listen to user submissions in real-time
export const useUserSubmissions = () => {
  const { user } = useAuth();
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    if (!user?.uid || !db) return;

    const unsubscribe = onSnapshot(
      query(
        collection(db, 'submissions'),
        where('userId', '==', user.uid)
      ),
      (snapshot) => {
        const userSubmissions = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setSubmissions(userSubmissions);
      }
    );

    return unsubscribe;
  }, [user?.uid]);

  return submissions;
};

// Hook to listen to approved internships (Premium only)
export const useInternships = (eligible = false) => {
  const [internships, setInternships] = useState([]);

  useEffect(() => {
    if (!eligible || !db) return;

    const unsubscribe = onSnapshot(
      query(
        collection(db, 'internships'),
        where('approved', '==', true)
      ),
      (snapshot) => {
        const approvedInternships = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setInternships(approvedInternships);
      }
    );

    return unsubscribe;
  }, [eligible]);

  return internships;
};