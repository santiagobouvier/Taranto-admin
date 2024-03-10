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

const slider1ImageDivEl = document.getElementById("slider-1-div-image");
const slider1ImageEl = document.getElementById("slider-1-image");
const slider1UploadFileEl = document.getElementById("slider-1-upload");
const slider1TitleEl = document.getElementById("slider-1-title");
const slider1IDEl = document.getElementById("slider-1-id");
const slider1SaveChangesEl = document.getElementById("slider-1-save-changes");

const slider2ImageDivEl = document.getElementById("slider-2-div-image");
const slider2ImageEl = document.getElementById("slider-2-image");
const slider2UploadFileEl = document.getElementById("slider-2-upload");
const slider2TitleEl = document.getElementById("slider-2-title");
const slider2IDEl = document.getElementById("slider-2-id");
const slider2SaveChangesEl = document.getElementById("slider-2-save-changes");

const slider3ImageDivEl = document.getElementById("slider-3-div-image");
const slider3ImageEl = document.getElementById("slider-3-image");
const slider3UploadFileEl = document.getElementById("slider-3-upload");
const slider3TitleEl = document.getElementById("slider-3-title");
const slider3IDEl = document.getElementById("slider-3-id");
const slider3SaveChangesEl = document.getElementById("slider-3-save-changes");

const slider4ImageDivEl = document.getElementById("slider-4-div-image");
const slider4ImageEl = document.getElementById("slider-4-image");
const slider4UploadFileEl = document.getElementById("slider-4-upload");
const slider4TitleEl = document.getElementById("slider-4-title");
const slider4IDEl = document.getElementById("slider-4-id");
const slider4SaveChangesEl = document.getElementById("slider-4-save-changes");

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

slider1SaveChangesEl.addEventListener("click", function (event) {
    event.preventDefault();

    if (slider1UploadFileEl.files.length == 0 && slider1ImageUrl == '') {
        alert(strings.noFileSelected);
        return;
    }

    const sliderNumber = '1'

    if (slider1UploadFileEl.files.length == 0) {
        setItemToDatabase(sliderNumber, slider1ImageUrl);
    } else {

        const file = slider1UploadFileEl.files[0]

        uploadLogo(file, sliderNumber);
    }

});

slider2SaveChangesEl.addEventListener("click", function (event) {
    event.preventDefault();

    if (slider2UploadFileEl.files.length == 0 && slider2ImageUrl == '') {
        alert(strings.noFileSelected);
        return;
    }

    const sliderNumber = '2'

    if (slider2UploadFileEl.files.length == 0) {
        setItemToDatabase(sliderNumber, slider2ImageUrl);
    } else {

        const file = slider2UploadFileEl.files[0]

        uploadLogo(file, sliderNumber);
    }
});

slider3SaveChangesEl.addEventListener("click", function (event) {
    event.preventDefault();

    if (slider3UploadFileEl.files.length == 0 && slider3ImageUrl == '') {
        alert(strings.noFileSelected);
        return;
    }

    const sliderNumber = '3'

    if (slider3UploadFileEl.files.length == 0) {
        setItemToDatabase(sliderNumber, slider3ImageUrl);
    } else {

        const file = slider3UploadFileEl.files[0]

        uploadLogo(file, sliderNumber);
    }
});

slider4SaveChangesEl.addEventListener("click", function (event) {
    event.preventDefault();

    if (slider4UploadFileEl.files.length == 0 && slider4ImageUrl == '') {
        alert(strings.noFileSelected);
        return;
    }

    const sliderNumber = '4'

    if (slider4UploadFileEl.files.length == 0) {
        setItemToDatabase(sliderNumber, slider4ImageUrl);
    } else {

        const file = slider4UploadFileEl.files[0]

        uploadLogo(file, sliderNumber);
    }
});


// ------------------------------------
//      Loader
// ------------------------------------

document.addEventListener("DOMContentLoaded", function () {
    //stopLoader();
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


                if (slider1ImageUrl != '') {
                    slider1ImageEl.src = slider1ImageUrl;
                } else {
                    slider1ImageDivEl.style.display = "none";
                }

                if (slider2ImageUrl != '') {
                    slider2ImageEl.src = slider2ImageUrl;
                } else {
                    slider2ImageDivEl.style.display = "none";
                }

                if (slider3ImageUrl != '') {
                    slider3ImageEl.src = slider3ImageUrl;
                } else {
                    slider3ImageDivEl.style.display = "none";
                }

                if (slider4ImageUrl != '') {
                    slider4ImageEl.src = slider4ImageUrl;
                } else {
                    slider4ImageDivEl.style.display = "none";
                }

                slider1TitleEl.value = slider1Title;
                slider2TitleEl.value = slider2Title;
                slider3TitleEl.value = slider3Title;
                slider4TitleEl.value = slider4Title;
                slider1IDEl.value = slider1ID;
                slider2IDEl.value = slider2ID;
                slider3IDEl.value = slider3ID;
                slider4IDEl.value = slider4ID;

            }
            stopLoader();
        })

    } else {
        // No user is signed in
        window.location.href = 'index.html';
    }
});

async function setItemToDatabase(index, url) {

    const slider1Title = slider1TitleEl.value;
    const slider2Title = slider2TitleEl.value;
    const slider3Title = slider3TitleEl.value;
    const slider4Title = slider4TitleEl.value;
    const slider1ID = slider1IDEl.value;
    const slider2ID = slider2IDEl.value;
    const slider3ID = slider3IDEl.value;
    const slider4ID = slider4IDEl.value;

    switch (index) {
        case '1':
            slider1ImageUrl = url;
            break;

        case '2':
            slider2ImageUrl = url;
            break;

        case '3':
            slider3ImageUrl = url;
            break;

        case '4':
            slider4ImageUrl = url;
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

async function uploadLogo(file, index) {

    // Crea una referencia al lugar donde se guardará el archivo en Firebase Storage
    const storageRef = await ref_storage(storage, 'homeSlider/' + index); // Reemplaza con la ruta donde quieres guardar el archivo y el nombre del archivo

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