import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js";
import { getAuth, setPersistence, browserSessionPersistence, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-auth.js";
import { FirebaseConstants, StringConstants, Helpers } from './firebase.js';

const firebaseConstants = new FirebaseConstants();
const strings = new StringConstants();
const app = initializeApp(firebaseConstants.getAppSettings());
const auth = getAuth();

// ------------------------------------
//       Database References
// ------------------------------------

function signInWithEmailPassword(email, password) {
    signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {

            // Set persistence (example using 'LOCAL')
            setPersistence(auth, browserSessionPersistence)
                .then(() => {
                    // Persistence set successfully
                    console.log('Guardado');
                    // Proceed with authentication operations
                })
                .catch((error) => {
                    // Handle errors
                    console.error('Error setting persistence:', error);
                    alert('Usuario y/o contraseña incorrectos');
                });



            const user = userCredential.user;
            window.location.href = 'home.html';
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            console.error('Sign-in Error:', errorCode, errorMessage);
            alert('Usuario y/o contraseña incorrectos');
        });
}

// ------------------------------------
//       UI Elements
// ------------------------------------

const signInButton = document.getElementById("sign-in");
const emailEl = document.getElementById("email");
const passwordEl = document.getElementById("password");

// ------------------------------------
//       Actions
// ------------------------------------

signInButton.addEventListener("click", function (event) {
    event.preventDefault();

    let email = emailEl.value;
    let password = passwordEl.value;

    signInWithEmailPassword(email, password);

});


// ------------------------------------
//      Loader
// ------------------------------------

document.addEventListener("DOMContentLoaded", function () {
    stopLoader();
});

function stopLoader() {
    document.getElementById("loader").style.display = "none";
    document.getElementById("content-container").style.display = "none";
    document.getElementById("body-content").style.display = "block";
}

// ------------------------------------
//       Firebase Functions
// ------------------------------------


