// Public Firebase config. It only names the project; firestore.rules decides who can do what.
import {initializeApp} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import {getFirestore} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore-lite.js';
export const app=initializeApp({
  apiKey:"AIzaSyAp06pi5PIlTUfJtij2lFIBrvxeUD6luHg",
  authDomain:"symbiote-2d8d2.firebaseapp.com",
  projectId:"symbiote-2d8d2",
  storageBucket:"symbiote-2d8d2.firebasestorage.app",
  messagingSenderId:"781834819959",
  appId:"1:781834819959:web:d3aaebed198d743ea82972"
});
export const db=getFirestore(app);
