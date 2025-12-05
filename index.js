// Import stylesheets
import './style.css';

// Firebase core
import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';

// Firebase Auth & Firestore
import { getAuth, EmailAuthProvider } from 'firebase/auth';

import {
  getFirestore,
  collection,
  doc,
  setDoc,
  getDocs,
  deleteDoc,
} from 'firebase/firestore';

import * as firebaseui from 'firebaseui';

// Variabel global
let db, auth;

async function main() {
  // Firebase CONFIG
  const firebaseConfig = {
    apiKey: 'AIzaSyCMmxj-Je08pSin51bcV5KDLUUqi9pgDbg',
    authDomain: 'nosql-517ed.firebaseapp.com',
    projectId: 'nosql-517ed',
    storageBucket: 'nosql-517ed.firebasestorage.app',
    messagingSenderId: '259889257578',
    appId: '1:259889257578:web:1a28236702a05dc7e73e13',
    measurementId: 'G-7J84L3S5R3',
  };

  const app = initializeApp(firebaseConfig);
  getAnalytics(app);

  auth = getAuth(app);
  db = getFirestore(app);

  const uiConfig = {
    credentialHelper: firebaseui.auth.CredentialHelper.NONE,
    signInOptions: [EmailAuthProvider.PROVIDER_ID],
    callbacks: {
      signInSuccessWithAuthResult: () => false,
    },
  };

  const ui = new firebaseui.auth.AuthUI(auth);
  ui.start('#firebaseui-auth-container', uiConfig);

  console.log('Firebase Connected');

  muatData();
}

main();
window.tambahBuku = async function () {
  const id_buku = document.getElementById('id_buku').value;
  const judul = document.getElementById('judul_buku').value;
  const penulis = document.getElementById('penulis').value;
  const penerbit = document.getElementById('penerbit').value;
  const kategori = document.getElementById('kategori').value;
  const tahun = document.getElementById('tahun_terbit').value;
  const harga = document.getElementById('harga').value;
  const stok = document.getElementById('stok').value;

  if (!id_buku || !judul) {
    alert('ID Buku dan Judul wajib diisi!');
    return;
  }

  const docName = 'Buku' + id_buku;

  await setDoc(doc(db, 'buku', docName), {
    id_buku: id_buku,
    judul_buku: judul,
    penulis: penulis,
    penerbit: penerbit,
    kategori: kategori,
    tahun_terbit: parseInt(tahun),
    harga: parseFloat(harga),
    stok: parseInt(stok),
  });

  alert('Data buku berhasil disimpan!');
  muatData();
};

async function muatData() {
  const querySnapshot = await getDocs(collection(db, 'buku'));
  let html = '<ul>';

  querySnapshot.forEach((docu) => {
    const data = docu.data();
    html += `
      <li>
        <b>${data.judul_buku}</b><br>
        Penulis: ${data.penulis}<br>
        Penerbit: ${data.penerbit}<br>
        Kategori: ${data.kategori}<br>
        Tahun: ${data.tahun_terbit}<br>
        Harga: Rp ${data.harga}<br>
        Stok: ${data.stok}<br>
        <button onclick="hapusBuku('${docu.id}')">Hapus</button>
      </li><br>
    `;
  });

  html += '</ul>';
  document.getElementById('output').innerHTML = html;
}

window.hapusBuku = async function (id) {
  await deleteDoc(doc(db, 'buku', id));
  alert('Buku dihapus!');
  muatData();
};
