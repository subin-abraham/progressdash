import { db } from "./config";
import { collection, query, getDocs, addDoc, updateDoc, doc } from "firebase/firestore";

export async function fetchTopics(uid: string) {
  const q = query(collection(db, `users/${uid}/topics`));
  const snapshot = await getDocs(q);
}
