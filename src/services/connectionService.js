import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  collection,
  query,
  where,
  getDocs,
  arrayUnion,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebase";

const CODE_TTL_MINUTES = 10;

function generateNumericCode() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

export async function createInvitation(patientUid) {
  const code = generateNumericCode();
  const inviteRef = doc(collection(db, "invitations"));

  await setDoc(inviteRef, {
    patientUid,
    code,
    status: "pending",
    createdAt: serverTimestamp(),
    expiresAt: Date.now() + CODE_TTL_MINUTES * 60 * 1000,
  });

  return { inviteId: inviteRef.id, code };
}

export async function redeemInvitation({ inviteId, code, supervisorUid }) {
  let inviteSnap;

  if (inviteId) {
    inviteSnap = await getDoc(doc(db, "invitations", inviteId));
  } else if (code) {
    const q = query(collection(db, "invitations"), where("code", "==", code), where("status", "==", "pending"));
    const results = await getDocs(q);
    if (results.empty) throw new Error("Invalid or expired code.");
    inviteSnap = results.docs[0];
  } else {
    throw new Error("Must provide inviteId or code.");
  }

  if (!inviteSnap.exists()) throw new Error("Invitation not found.");
  const invite = inviteSnap.data();

  if (invite.status !== "pending") throw new Error("This invitation was already used.");
  if (Date.now() > invite.expiresAt) throw new Error("This code has expired.");

  const requestRef = doc(collection(db, "connectionRequests"));
  await setDoc(requestRef, {
    patientUid: invite.patientUid,
    supervisorUid,
    status: "awaiting_patient_approval",
    createdAt: serverTimestamp(),
  });

  await updateDoc(inviteSnap.ref ?? doc(db, "invitations", inviteId), { status: "redeemed" });

  return { requestId: requestRef.id };
}

export async function approveConnectionRequest(requestId) {
  const requestRef = doc(db, "connectionRequests", requestId);
  const snap = await getDoc(requestRef);
  if (!snap.exists()) throw new Error("Request not found.");

  const { patientUid, supervisorUid } = snap.data();

  await updateDoc(requestRef, { status: "approved", approvedAt: serverTimestamp() });
  await updateDoc(doc(db, "users", patientUid), { supervisedBy: arrayUnion(supervisorUid) });
  await updateDoc(doc(db, "users", supervisorUid), { supervisorOf: arrayUnion(patientUid) });
}

export async function declineConnectionRequest(requestId) {
  await updateDoc(doc(db, "connectionRequests", requestId), { status: "declined" });
}
