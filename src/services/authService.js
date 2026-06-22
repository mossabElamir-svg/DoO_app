import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  PhoneAuthProvider,
  signInWithCredential,
} from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "./firebase";

export async function registerWithEmail({ email, password, fullName, role }) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  const uid = cred.user.uid;

  await setDoc(doc(db, "users", uid), {
    uid,
    fullName,
    email,
    role,
    createdAt: serverTimestamp(),
    patientProfile: role === "patient" || role === "both" ? defaultPatientProfile() : null,
    supervisorOf: [],
    supervisedBy: [],
  });

  return cred.user;
}

export async function loginWithEmail({ email, password }) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export async function logout() {
  await firebaseSignOut(auth);
}

export function subscribeToAuthChanges(callback) {
  return onAuthStateChanged(auth, callback);
}

export async function getUserProfile(uid) {
  const snap = await getDoc(doc(db, "users", uid));
  return snap.exists() ? snap.data() : null;
}

function defaultPatientProfile() {
  return {
    age: null,
    gender: null,
    chronicDiseases: [],
    allergies: [],
    medications: [],
    emergencyNotes: "",
    emergencyContacts: [],
  };
}

export async function verifyOtpCode(verificationId, code) {
  const credential = PhoneAuthProvider.credential(verificationId, code);
  const result = await signInWithCredential(auth, credential);
  return result.user;
}
