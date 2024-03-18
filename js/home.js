import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js";
import { getDatabase, set, ref as ref_database, onValue as onInit } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-auth.js";
import { FirebaseConstants, StringConstants, Helpers, BlogModel } from './firebase.js';

const firebaseConstants = new FirebaseConstants();
const strings = new StringConstants();
const helpers = new Helpers();
const blog = new BlogModel();
const app = initializeApp(firebaseConstants.getAppSettings());
const database = getDatabase(app);
const auth = getAuth();

// ------------------------------------
//       UI Elements
// ------------------------------------


// ------------------------------------
//       Global variables
// ------------------------------------

// ------------------------------------
//       Actions
// ------------------------------------

// Listen for changes in authentication state
onAuthStateChanged(auth, (user) => {
  if (user) {
    const uid = user.uid;
  } else {

    window.location.href = 'index.html';
  }
});



// ------------------------------------
//      Loader
// ------------------------------------


// ------------------------------------
//       Firebase Functions
// ------------------------------------


/* firebase.auth().onAuthStateChanged((user) => {
    if (user) {
      // User is signed in
      console.log('User is signed in:', user);

      // Access user details (example: user's UID)
      const uid = user.uid;
      console.log('User UID:', uid);

      // You can access other user information such as email, displayName, etc.
      // For example: const userEmail = user.email;
    } else {
      // No user is signed in
      
        window.location.href = 'index.html';
    }
  }); */

// ------------------------------------
//      Pop Up
// ------------------------------------

// const confirmPopUpButton = document.getElementById("confirm-pop-up");

// confirmPopUpButton.addEventListener("click", function (event) {
//     event.preventDefault();
//     confirmarAccion();
// });

// function mostrarPopUp() {
//     var popup = document.getElementById("popup");
//     popup.style.display = "flex";
// }

// function cerrarPopup() {
//     var popup = document.getElementById("popup");
//     popup.style.display = "none";
// }

// function confirmarAccion() {
//     cerrarPopup();
//     funcionCallback();
// }

// function funcionCallback() {
//     window.location.href = 'home.html';
// }


// ------------------------------------
//      Logout
// ------------------------------------


const logoutEl = document.getElementById("logout-button");

logoutEl.addEventListener("click", function (event) {
  event.preventDefault();

  logout();

});

function logout() {
  window.location.href = 'index.html';
  signOut(auth)
    .then(() => { })
    .catch((error) => {
      console.error('Error signing out:', error);
    });
}


