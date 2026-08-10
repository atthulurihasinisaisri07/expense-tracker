import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  onSnapshot, 
  orderBy, 
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../config/firebase';
import type { Transaction } from '../types';

const TRANSACTIONS_COLLECTION = 'transactions';

export const subscribeToTransactions = (
  userId: string,
  onUpdate: (transactions: Transaction[]) => void
) => {
  if (!db) return () => {};

  const q = query(
    collection(db, `users/${userId}/${TRANSACTIONS_COLLECTION}`),
    orderBy('createdAt', 'desc')
  );

  return onSnapshot(q, (snapshot) => {
    const transactions: Transaction[] = snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        title: data.title || '',
        amount: Number(data.amount) || 0,
        type: data.type || 'expense',
        categoryId: data.categoryId || 'cat_other_income',
        date: data.date || new Date().toISOString().split('T')[0],
        paymentMethod: data.paymentMethod || 'card',
        note: data.note || '',
        status: data.status || 'completed',
        createdAt: data.createdAt?.toMillis() || Date.now(),
      };
    });
    onUpdate(transactions);
  });
};

export const addTransactionToFirestore = async (userId: string, transaction: Omit<Transaction, 'id'>) => {
  if (!db) return;
  await addDoc(collection(db, `users/${userId}/${TRANSACTIONS_COLLECTION}`), {
    ...transaction,
    createdAt: serverTimestamp(),
  });
};

export const updateTransactionInFirestore = async (userId: string, transactionId: string, updates: Partial<Transaction>) => {
  if (!db) return;
  const docRef = doc(db, `users/${userId}/${TRANSACTIONS_COLLECTION}`, transactionId);
  await updateDoc(docRef, updates);
};

export const deleteTransactionFromFirestore = async (userId: string, transactionId: string) => {
  if (!db) return;
  const docRef = doc(db, `users/${userId}/${TRANSACTIONS_COLLECTION}`, transactionId);
  await deleteDoc(docRef);
};
