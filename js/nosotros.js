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

const usListInDB = ref_database(database, "us");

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
        alert(strings.noFileSelected);
        return;
    }

    uploadLogo();
});


// ------------------------------------
//      Loader
// ------------------------------------

/* document.addEventListener("DOMContentLoaded", function () {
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
} */

// ------------------------------------
//       Firebase Functions
// ------------------------------------

onInit(usListInDB, function (snapshot) {

    if (snapshot.exists()) {

        let array = snapshot.val();

        let title = array['title'] ?? '';
        let subtitle = array['subtitle'] ?? '';
        let textArea = array['textArea'] ?? '';
        let videoLink = array['videoLink'] ?? '';
        let image = array['imageUrl'] ?? '';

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
    // stopLoader();

})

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

    await set(usListInDB, us);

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

