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

const usListInDB = ref_database(database, "us");
let image = '';

// ------------------------------------
//       UI Elements
// ------------------------------------

const saveChangesEl = document.getElementById("save-changes");
const titleEl = document.getElementById("title");
const subtitleEl = document.getElementById("subtitle");
const textAreaEl = document.getElementById("textArea");
const uploadFileInputEl = document.getElementById("upload");
const videoLinkEl = document.getElementById("videoLink");
const imageDivEl = document.getElementById("div-image");
const imageEl = document.getElementById("image");

// ------------------------------------
//       Actions
// ------------------------------------

saveChangesEl.addEventListener("click", function (event) {
    event.preventDefault();

    if (uploadFileInputEl.files.length == 0) {

        if (image == '') {
            setItemToDatabase('');
        } else {
            setItemToDatabase(image);
        }

    } else {
        uploadLogo();
    }

});


// ------------------------------------
//      Loader
// ------------------------------------

document.addEventListener("DOMContentLoaded", function () {
    stopLoader();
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

        onInit(usListInDB, function (snapshot) {

            if (snapshot.exists()) {

                let array = snapshot.val();

                let title = array['title'] ?? '';
                let subtitle = array['subtitle'] ?? '';
                let textArea = array['textArea'] ?? '';
                let videoLink = array['videoLink'] ?? '';
                image = array['imageUrl'] ?? '';

                if (image != '') {
                    imageEl.src = image;
                } else {
                    imageDivEl.style.display = "none";
                }

                titleEl.value = title;
                subtitleEl.value = subtitle;
                textAreaEl.value = textArea;
                videoLinkEl.value = videoLink;

            }
            stopLoader();

        })

    } else {
        // No user is signed in
        window.location.href = 'index.html';
    }
});


async function setItemToDatabase(url) {

    let title = titleEl.value;
    let subtitle = subtitleEl.value;
    let textArea = textAreaEl.value;
    let videoLink = videoLinkEl.value;

    let us = {
        "title": title,
        "subtitle": subtitle,
        "textArea": textArea,
        "videoLink": videoLink,
        "imageUrl": url,
    }

    startLoader();
    await set(usListInDB, us);
    stopLoader();
    mostrarPopUp();

}

async function uploadLogo() {

    const file = uploadFileInputEl.files[0]

    // Crea una referencia al lugar donde se guardará el archivo en Firebase Storage
    const storageRef = await ref_storage(storage, 'us/' + 'us'); // Reemplaza con la ruta donde quieres guardar el archivo y el nombre del archivo

    // startLoader();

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
            //stopLoader();
        })
        .catch((error) => {
            // stopLoader();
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