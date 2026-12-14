import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { firebaseConfig } from "./config.js";
export * from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const app = initializeApp(firebaseConfig), auth = getAuth(app);
export const db = getFirestore(app);
export const $ = id => document.getElementById(id);
export const PH = [1, 2, 3, 4, 5, 6];

export function masuk(setelahMasuk) {
  let sudah = false;
  $("login").onsubmit = async e => {
    e.preventDefault();
    try { await signInWithEmailAndPassword(auth, "guru@nilai.example", $("sandi").value); $("galat").textContent = ""; }
    catch { $("galat").textContent = "Gagal masuk. Periksa sandi dan internet."; }
  };
  $("keluar").onclick = async () => { await signOut(auth); location.reload(); };
  onAuthStateChanged(auth, u => {
    $("login").hidden = !!u;
    $("isi").hidden = !u;
    if (u && !sudah) { sudah = true; setelahMasuk(); }
  });
}
