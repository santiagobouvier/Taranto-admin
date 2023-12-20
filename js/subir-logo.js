

import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js";
import { getDatabase, set, ref as ref_database, onValue as onInit } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js";
import { getStorage, ref as ref_storage, getDownloadURL, uploadBytes } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-storage.js";
import { FirebaseConstants, StringConstants } from './index.js';

const firebaseConstants = new FirebaseConstants();
const strings = new StringConstants();
const app = initializeApp(firebaseConstants.getAppSettings());
const database = getDatabase(app);
const storage = getStorage(app);


// ------------------------------------
//       Database References
// ------------------------------------

const logoListInDB = ref_database(database, "logoUrl");

// ------------------------------------
//       UI Elements
// ------------------------------------

const saveChangesEl = document.getElementById("save-changes");
const uploadFileInputEl = document.getElementById("upload");
const imageEl = document.getElementById("uploadedAvatar")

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
    stopLoader();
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

/* onInit(logoListInDB, function (snapshot) {
    if (snapshot.exists()) {
        imageEl.src = snapshot.val()
    }
}) */

async function setItemToDatabase(logoUrl) {
    await set(logoListInDB, logoUrl);
}

async function uploadLogo() {

    const file = uploadFileInputEl.files[0]

    // Crea una referencia al lugar donde se guardará el archivo en Firebase Storage
    const storageRef = await ref_storage(storage, 'logo/' + file.name); // Reemplaza con la ruta donde quieres guardar el archivo y el nombre del archivo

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
        })
        .catch((error) => {
            stopLoader();
            alert(strings.errorMsg);
        });

}