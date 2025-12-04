import { db } from "./firebase";
import type { Tender } from "@/types/tender";
import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
  Unsubscribe,
  query,
  where,
} from "firebase/firestore";

/**
 * Save a tender to user's saved tenders collection
 * @param uid - User ID
 * @param tender - Tender object to save
 */
export async function saveTender(uid: string, tender: Tender): Promise<void> {
  if (!db) {
    throw new Error("Firestore is not initialized. Please configure Firebase.");
  }

  const tenderRef = doc(
    db,
    `users/${uid}/savedTenders`,
    tender.noticeId
  );

  await setDoc(tenderRef, {
    ...tender,
    userSaved: true,
    savedAt: new Date().toISOString(),
  });
}

/**
 * Remove a tender from user's saved tenders collection
 * @param uid - User ID
 * @param tenderId - Notice ID of the tender to remove
 */
export async function removeTender(
  uid: string,
  tenderId: string
): Promise<void> {
  if (!db) {
    throw new Error("Firestore is not initialized. Please configure Firebase.");
  }

  const tenderRef = doc(db, `users/${uid}/savedTenders`, tenderId);
  await deleteDoc(tenderRef);
}

/**
 * Watch user's saved tenders in real-time
 * @param uid - User ID
 * @param callback - Callback function that receives the array of saved tenders
 * @returns Unsubscribe function
 */
export function watchSavedTenders(
  uid: string,
  callback: (tenders: Tender[]) => void
): Unsubscribe {
  if (!db) {
    throw new Error("Firestore is not initialized. Please configure Firebase.");
  }

  const tendersRef = collection(db, `users/${uid}/savedTenders`);

  return onSnapshot(tendersRef, (snapshot) => {
    const tenders: Tender[] = [];
    snapshot.forEach((doc) => {
      const data = doc.data();
      tenders.push({
        noticeId: data.noticeId || doc.id,
        solicitationNumber: data.solicitationNumber || "",
        title: data.title || "",
        postedDate: data.postedDate || "",
        responseDeadlineDate: data.responseDeadlineDate,
        region: data.region,
        sector: data.sector,
        uiLink: data.uiLink || "",
        summary: data.summary,
        userSaved: true,
        decision: data.decision || null,
      });
    });
    callback(tenders);
  });
}


