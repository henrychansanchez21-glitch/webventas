/* Pega aquí la configuración de tu aplicación web de Firebase. */
const firebaseConfig = {
  apiKey: 'AIzaSyBANcLMnxNfZAUkHlYxw00znrZVFlI917U',
  authDomain: 'webventa-a8672.firebaseapp.com',
  projectId: 'webventa-a8672',
  storageBucket: 'webventa-a8672.firebasestorage.app',
  messagingSenderId: '26118255817',
  appId: '1:26118255817:web:911bef17ea1b5f5ed44918'
};

const firebaseConfigured = !firebaseConfig.apiKey.startsWith('PEGA_AQUI');
let novaDb = null;

if (firebaseConfigured) {
  firebase.initializeApp(firebaseConfig);
  novaDb = firebase.firestore();
}
