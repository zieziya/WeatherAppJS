import { 
  collection, 
  addDoc, 
  getDocs, 
  updateDoc, 
  deleteDoc, 
  doc 
} from "firebase/firestore";
import { db } from "../firebase/config";
import { query, where } from "firebase/firestore";
import { auth } from "../firebase/config";

const COLLECTION = "notes";

// CREATE
export const addNote = async (data) => {
  return await addDoc(collection(db, COLLECTION), data);
};

// READ
export const getNotes = async () => {
  const user = auth.currentUser;

  const q = query(
    collection(db, COLLECTION),
    where("userId", "==", user.uid)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};

// UPDATE
export const updateNote = async (id, data) => {
  const ref = doc(db, COLLECTION, id);
  return await updateDoc(ref, data);
};

// DELETE
export const deleteNote = async (id) => {
  const ref = doc(db, COLLECTION, id);
  return await deleteDoc(ref);
};