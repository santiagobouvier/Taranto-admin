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
//       UI Elements
// ------------------------------------

const introductionSubtitleEl = document.getElementById("introductionSubtitle");
const introductionTextEl = document.getElementById("introductionText");
const introductionSaveChangesEl = document.getElementById("introduction-save-changes");

const brand1ImageDivEl = document.getElementById("brand-1-div-image");
const brand1ImageEl = document.getElementById("brand-1-image");
const brand1UploadFileEl = document.getElementById("brand-1-upload");
const brand1SaveChangesEl = document.getElementById("brand-1-save-changes");

const brand2ImageDivEl = document.getElementById("brand-2-div-image");
const brand2ImageEl = document.getElementById("brand-2-image");
const brand2UploadFileEl = document.getElementById("brand-2-upload");
const brand2SaveChangesEl = document.getElementById("brand-2-save-changes");

const brand3ImageDivEl = document.getElementById("brand-3-div-image");
const brand3ImageEl = document.getElementById("brand-3-image");
const brand3UploadFileEl = document.getElementById("brand-3-upload");
const brand3SaveChangesEl = document.getElementById("brand-3-save-changes");

const brand4ImageDivEl = document.getElementById("brand-4-div-image");
const brand4ImageEl = document.getElementById("brand-4-image");
const brand4UploadFileEl = document.getElementById("brand-4-upload");
const brand4SaveChangesEl = document.getElementById("brand-4-save-changes");

const brand5ImageDivEl = document.getElementById("brand-5-div-image");
const brand5ImageEl = document.getElementById("brand-5-image");
const brand5UploadFileEl = document.getElementById("brand-5-upload");
const brand5SaveChangesEl = document.getElementById("brand-5-save-changes");

const brand6ImageDivEl = document.getElementById("brand-6-div-image");
const brand6ImageEl = document.getElementById("brand-6-image");
const brand6UploadFileEl = document.getElementById("brand-6-upload");
const brand6SaveChangesEl = document.getElementById("brand-6-save-changes");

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
//       Actions
// ------------------------------------

brand1SaveChangesEl.addEventListener("click", function (event) {
    event.preventDefault();

    if (brand1UploadFileEl.files.length == 0) {
        alert(strings.noFileSelected);
        return;
    }

    const brandNumber = '1'
    const file = brand1UploadFileEl.files[0]

    uploadLogo(file, brandNumber);
});

brand2SaveChangesEl.addEventListener("click", function (event) {
    event.preventDefault();

    if (brand2UploadFileEl.files.length == 0) {
        alert(strings.noFileSelected);
        return;
    }

    const brandNumber = '2'
    const file = brand2UploadFileEl.files[0]

    uploadLogo(file, brandNumber);
});

brand3SaveChangesEl.addEventListener("click", function (event) {
    event.preventDefault();

    if (brand3UploadFileEl.files.length == 0) {
        alert(strings.noFileSelected);
        return;
    }

    const brandNumber = '3'
    const file = brand3UploadFileEl.files[0]

    uploadLogo(file, brandNumber);
});

brand4SaveChangesEl.addEventListener("click", function (event) {
    event.preventDefault();

    if (brand4UploadFileEl.files.length == 0) {
        alert(strings.noFileSelected);
        return;
    }

    const brandNumber = '4'
    const file = brand4UploadFileEl.files[0]

    uploadLogo(file, brandNumber);
});

brand5SaveChangesEl.addEventListener("click", function (event) {
    event.preventDefault();

    if (brand5UploadFileEl.files.length == 0) {
        alert(strings.noFileSelected);
        return;
    }

    const brandNumber = '5'
    const file = brand5UploadFileEl.files[0]

    uploadLogo(file, brandNumber);
});

brand6SaveChangesEl.addEventListener("click", function (event) {
    event.preventDefault();

    if (brand6UploadFileEl.files.length == 0) {
        alert(strings.noFileSelected);
        return;
    }

    const brandNumber = '6'
    const file = brand6UploadFileEl.files[0]

    uploadLogo(file, brandNumber);
});

introductionSaveChangesEl.addEventListener("click", function (event) {
    event.preventDefault();

    uploadIntroduction();
});


// ------------------------------------
//      Loader
// ------------------------------------

document.addEventListener("DOMContentLoaded", function () {

});

function startLoader() {
    document.getElementById("loader").style.display = "block";
    document.getElementById("content-container").style.display = "";
    document.getElementById("body-content").style.display = "none";
}

function stopLoader() {
    document.getElementById("loader").style.display = "none";
    document.getElementById("content-container").style.display = "none";
    document.getElementById("body-content").style.display = "block";
}

function reloadPage() {
    location.reload();
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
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
                introductionSubtitle = item['introductionSubtitle'] ?? '';
                introductionText = item['introductionText'] ?? '';
                brand1ImageUrl = item['brand1ImageUrl'] ?? '';
                brand2ImageUrl = item['brand2ImageUrl'] ?? '';
                brand3ImageUrl = item['brand3ImageUrl'] ?? '';
                brand4ImageUrl = item['brand4ImageUrl'] ?? '';
                brand5ImageUrl = item['brand5Im`ageUrl'] ?? '';
                brand6ImageUrl = item['brand6ImageUrl'] ?? '';
                slider1ID = item['slider1ID'] ?? '';
                slider2ID = item['slider2ID'] ?? '';
                slider3ID = item['slider3ID'] ?? '';
                slider4ID = item['slider4ID'] ?? '';
                seccionText = item['seccionText'] ?? '';
                seccionImage = item['seccionImage'] ?? '';

                if (brand1ImageUrl != '') {
                    brand1ImageEl.src = brand1ImageUrl;
                } else {
                    brand1ImageDivEl.style.display = "none";
                }

                if (brand2ImageUrl != '') {
                    brand2ImageEl.src = brand2ImageUrl;
                } else {
                    brand2ImageDivEl.style.display = "none";
                }

                if (brand3ImageUrl != '') {
                    brand3ImageEl.src = brand3ImageUrl;
                } else {
                    brand3ImageDivEl.style.display = "none";
                }

                if (brand4ImageUrl != '') {
                    brand4ImageEl.src = brand4ImageUrl;
                } else {
                    brand4ImageDivEl.style.display = "none";
                }

                if (brand5ImageUrl != '') {
                    brand5ImageEl.src = brand5ImageUrl;
                } else {
                    brand5ImageDivEl.style.display = "none";
                }

                if (brand6ImageUrl != '') {
                    brand6ImageEl.src = brand6ImageUrl;
                } else {
                    brand6ImageDivEl.style.display = "none";
                }

                introductionSubtitleEl.value = introductionSubtitle;
                introductionTextEl.value = introductionText;

            }
            stopLoader();
        })

    } else {
        // No user is signed in
        window.location.href = 'index.html';
    }
});

async function setItemToDatabase(index, url) {

    switch (index) {
        case '1':
            brand1ImageUrl = url;
            break;

        case '2':
            brand2ImageUrl = url;
            break;

        case '3':
            brand3ImageUrl = url;
            break;

        case '4':
            brand4ImageUrl = url;
            break;

        case '5':
            brand5ImageUrl = url;
            break;

        case '6':
            brand6ImageUrl = url;
            break;
    }

    let homeData = {
        "slider1Title": slider1Title,
        "slider1ImageUrl": slider1ImageUrl,
        "slider2Title": slider2Title,
        "slider2ImageUrl": slider2ImageUrl,
        "slider3Title": slider3Title,
        "slider3ImageUrl": slider3ImageUrl,
        "slider4Title": slider4Title,
        "slider4ImageUrl": slider4ImageUrl,
        "logoUrl": logoUrl,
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

    startLoader();
    await set(homeListInDB, homeData);
    stopLoader();
    mostrarPopUp();

}


async function uploadIntroduction() {

    introductionSubtitle = introductionSubtitleEl.value;
    introductionText = introductionTextEl.value;

    let homeData = {
        "slider1Title": slider1Title,
        "slider1ImageUrl": slider1ImageUrl,
        "slider2Title": slider2Title,
        "slider2ImageUrl": slider2ImageUrl,
        "slider3Title": slider3Title,
        "slider3ImageUrl": slider3ImageUrl,
        "slider4Title": slider4Title,
        "slider4ImageUrl": slider4ImageUrl,
        "logoUrl": logoUrl,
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

    startLoader();
    await set(homeListInDB, homeData);
    stopLoader();
    mostrarPopUp();
}

async function uploadLogo(file, index) {

    // Crea una referencia al lugar donde se guardará el archivo en Firebase Storage
    const storageRef = await ref_storage(storage, 'brand/' + index); // Reemplaza con la ruta donde quieres guardar el archivo y el nombre del archivo

    startLoader();

    // Sube el archivo a Firebase Storage
    await uploadBytes(storageRef, file)
        .then((snapshot) => {

            getDownloadURL(storageRef)
                .then((url) => {

                    setItemToDatabase(index, url);
                })
                .catch((error) => {
                    alert(strings.errorMsg);
                    console.error('Error al obtener la URL de descarga:', error);
                });
            stopLoader();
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
    //funcionCallback();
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