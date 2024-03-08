

import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js";
import { getDatabase, set, ref as ref_database, onValue as onInit } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js";
import { getStorage, ref as ref_storage, getDownloadURL, uploadBytes } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-storage.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-auth.js";
import { FirebaseConstants, StringConstants, Helpers } from './firebase.js';

const firebaseConstants = new FirebaseConstants();
const strings = new StringConstants();
const helpers = new Helpers();
const app = initializeApp(firebaseConstants.getAppSettings());
const database = getDatabase(app);
const storage = getStorage(app);
const auth = getAuth();

// ------------------------------------
//       Database References
// ------------------------------------

const homeListInDB = ref_database(database, "home");

// ------------------------------------
//       Global variables
// ------------------------------------

let logoUrl = '';
let slider1ImageUrl = '';
let slider2ImageUrl = '';
let slider3ImageUrl = '';
let slider4ImageUrl = '';
let slider1Title = '';
let slider2Title = '';
let slider3Title = '';
let slider4Title = '';
let slider1ID = '';
let slider2ID = '';
let slider3ID = '';
let slider4ID = '';
let introductionSubtitle = '';
let introductionText = '';
let brand1ImageUrl = '';
let brand2ImageUrl = '';
let brand3ImageUrl = '';
let brand4ImageUrl = '';
let brand5ImageUrl = '';
let brand6ImageUrl = '';
let seccionText = '';
let seccionImage = '';

// ------------------------------------
//       UI Elements
// ------------------------------------

const saveChangesEl = document.getElementById("save-changes");
const uploadFileInputEl = document.getElementById("upload");
const imageEl = document.getElementById("uploadedAvatar");

// ------------------------------------
//       Actions
// ------------------------------------

saveChangesEl.addEventListener("click", function (event) {
    event.preventDefault();


    if (uploadFileInputEl.files.length == 0) {
        alert(strings.noFileSelected);
        return;
    }

    uploadLogo();
});


// ------------------------------------
//      Loader
// ------------------------------------

document.addEventListener("DOMContentLoaded", function () {
    // Display loader when the page starts loading
    document.getElementById("loader").style.display = "block";
});

function startLoader() {
    document.getElementById("loader").style.display = "block";
    document.getElementById("body-content").style.display = "none";
}

function stopLoader() {
    document.getElementById("loader").style.display = "none";
    document.getElementById("body-content").style.display = "block";
}


// ------------------------------------
//       Firebase Functions
// ------------------------------------


onAuthStateChanged(auth, (user) => {
    if (user) {

        onInit(homeListInDB, function (snapshot) {

            if (snapshot.exists()) {

                let item = snapshot.val();

                logoUrl = item['logoUrl'] ?? '';
                slider1ImageUrl = item['slider1ImageUrl'] ?? '';
                slider2ImageUrl = item['slider2ImageUrl'] ?? '';
                slider3ImageUrl = item['slider3ImageUrl'] ?? '';
                slider4ImageUrl = item['slider4ImageUrl'] ?? '';
                slider1Title = item['slider1Title'] ?? '';
                slider2Title = item['slider2Title'] ?? '';
                slider3Title = item['slider3Title'] ?? '';
                slider4Title = item['slider4Title'] ?? '';
                slider1ID = item['slider1ID'] ?? '';
                slider2ID = item['slider2ID'] ?? '';
                slider3ID = item['slider3ID'] ?? '';
                slider4ID = item['slider4ID'] ?? '';
                introductionSubtitle = item['introductionSubtitle'] ?? '';
                introductionText = item['introductionText'] ?? '';
                brand1ImageUrl = item['brand1ImageUrl'] ?? '';
                brand2ImageUrl = item['brand2ImageUrl'] ?? '';
                brand3ImageUrl = item['brand3ImageUrl'] ?? '';
                brand4ImageUrl = item['brand4ImageUrl'] ?? '';
                brand5ImageUrl = item['brand5ImageUrl'] ?? '';
                brand6ImageUrl = item['brand6ImageUrl'] ?? '';
                seccionText = item['seccionText'] ?? '';
                seccionImage = item['seccionImage'] ?? '';

                if (logoUrl != '') {
                    imageEl.src = logoUrl;
                }

            }
            stopLoader();

        })

    } else {
        // No user is signed in

        window.location.href = 'index.html';

    }
});

async function setItemToDatabase(logoUrl) {

    let homeData = {
        "logoUrl": logoUrl,
        "slider1Title": slider1Title,
        "slider1ImageUrl": slider1ImageUrl,
        "slider2Title": slider2Title,
        "slider2ImageUrl": slider2ImageUrl,
        "slider3Title": slider3Title,
        "slider3ImageUrl": slider3ImageUrl,
        "slider4Title": slider4Title,
        "slider4ImageUrl": slider4ImageUrl,
        "introductionSubtitle": introductionSubtitle,
        "introductionText": introductionText,
        "brand1ImageUrl": brand1ImageUrl,
        "brand2ImageUrl": brand2ImageUrl,
        "brand3ImageUrl": brand3ImageUrl,
        "brand4ImageUrl": brand4ImageUrl,
        "brand5ImageUrl": brand5ImageUrl,
        "brand6ImageUrl": brand6ImageUrl,
        "slider1ID": slider1ID,
        "slider2ID": slider2ID,
        "slider3ID": slider3ID,
        "slider4ID": slider4ID,
        "seccionText": seccionText,
        "seccionImage": seccionImage,
    }

    await set(homeListInDB, homeData);
}

async function uploadLogo() {

    const file = uploadFileInputEl.files[0]

    // Crea una referencia al lugar donde se guardará el archivo en Firebase Storage
    const storageRef = await ref_storage(storage, 'logo/' + 'logo'); // Reemplaza con la ruta donde quieres guardar el archivo y el nombre del archivo

    startLoader();

    // Sube el archivo a Firebase Storage
    await uploadBytes(storageRef, file)
        .then((snapshot) => {

            getDownloadURL(storageRef)
                .then((url) => {
                    setItemToDatabase(url);
                })
                .catch((error) => {
                    console.error('Error al obtener la URL de descarga:', error);
                });
            stopLoader();
            mostrarPopUp();
        })
        .catch((error) => {
            stopLoader();
            alert(strings.errorMsg);
        });

}

// ------------------------------------
//      Pop Up
// ------------------------------------

const confirmPopUpButton = document.getElementById("confirm-pop-up");

confirmPopUpButton.addEventListener("click", function (event) {
    event.preventDefault();
    confirmarAccion();
});

function mostrarPopUp() {
    var popup = document.getElementById("popup");
    popup.style.display = "flex";
}

function cerrarPopup() {
    var popup = document.getElementById("popup");
    popup.style.display = "none";
}

function confirmarAccion() {
    cerrarPopup();
    funcionCallback();
}

function funcionCallback() {
    window.location.href = 'home.html';
}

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