import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js";
import { getDatabase, set, ref as ref_database, onValue as onInit } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js";
import { getStorage, ref as ref_storage, getDownloadURL, uploadBytes } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-storage.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-auth.js";
import { FirebaseConstants, StringConstants, Helpers, BlogModel } from './firebase.js';

const firebaseConstants = new FirebaseConstants();
const strings = new StringConstants();
const helpers = new Helpers();
const blog = new BlogModel();
const app = initializeApp(firebaseConstants.getAppSettings());
const database = getDatabase(app);
const storage = getStorage(app);
const auth = getAuth();

// ------------------------------------
//       UI Elements
// ------------------------------------

const titleTextEl = document.getElementById("titleText");
const articleTextEl = document.getElementById("articleText");
const projectDescriptionEl = document.getElementById("projectDescription");
const videoUrlEl = document.getElementById("videoUrl");
const selectElement = document.getElementById('opciones');
const articleSaveChangesEl = document.getElementById("article-save-changes");

const slider1UploadFileEl = document.getElementById("slider-1-upload");
const slider2UploadFileEl = document.getElementById("slider-2-upload");
const slider3UploadFileEl = document.getElementById("slider-3-upload");
const slider4UploadFileEl = document.getElementById("slider-4-upload");

const slider1ImageDivEl = document.getElementById("slider-1-div-image");
const slider1ImageEl = document.getElementById("slider-1-image");

const slider2ImageDivEl = document.getElementById("slider-2-div-image");
const slider2ImageEl = document.getElementById("slider-2-image");

const slider3ImageDivEl = document.getElementById("slider-3-div-image");
const slider3ImageEl = document.getElementById("slider-3-image");

const slider4ImageDivEl = document.getElementById("slider-4-div-image");
const slider4ImageEl = document.getElementById("slider-4-image");


// ------------------------------------
//       Global variables
// ------------------------------------

let id = '';
let title = '';
let date = '';
let text = '';
let description = '';
let videoUrl = '';
let slider1ImageUrl = '';
let slider2ImageUrl = '';
let slider3ImageUrl = '';
let slider4ImageUrl = '';

// ------------------------------------
//       Actions
// ------------------------------------

articleSaveChangesEl.addEventListener('click', async (event) => {
    event.preventDefault();

    await handleClick();
});

async function handleClick() {

    title = titleTextEl.value;
    text = articleTextEl.value;

    if (title == '' || text == '') {
        alert(strings.noTextSelected);
        return;
    }

    startLoader();
    await setItemToDatabase();
    stopLoader();
}

// ------------------------------------
//      Loader
// ------------------------------------

document.addEventListener("DOMContentLoaded", function () {

    let articleId = helpers.getUrlId();

    if (articleId != null) {
        id = articleId;
    }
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

const articleInDB = ref_database(database, `projects/${id}/`);

onAuthStateChanged(auth, (user) => {
    if (user) {

        onInit(articleInDB, function (snapshot) {

            if (snapshot.exists()) {

                let snapshotValue = Object.entries(snapshot.val());

                snapshotValue.forEach((value) => {
                    if (value[0] == id) {

                        const item = blog.castSnapshotToClass(value[1]);

                        slider1ImageUrl = item.slider1ImageUrl ?? '';
                        slider2ImageUrl = item.slider2ImageUrl ?? '';
                        slider3ImageUrl = item.slider3ImageUrl ?? '';
                        slider4ImageUrl = item.slider4ImageUrl ?? '';
                        title = item.title ?? '';
                        text = item.text ?? '';
                        date = item.date ?? helpers.getTodayDateString();
                        videoUrl = item.videoUrl ?? '';
                        description = item.description ?? '';

                        titleTextEl.value = title;
                        articleTextEl.value = text;
                        videoUrlEl.value = videoUrl;
                        projectDescriptionEl.value = description;

                        if (item.type === 'next-project') { // Usa === para comparación, no =
                            console.log('1');
                            selectElement.value = 'opcion2';
                        } else {
                            selectElement.value = 'opcion1';
                        }
                        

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

                    }
                });

            }
            stopLoader();
        })

    } else {
        // No user is signed in
        window.location.href = 'index.html';
    }
});



async function setItemToDatabase() {

    if (slider1UploadFileEl.files.length != 0) {
        slider1ImageUrl = await slider1UploadFile(id);
    };

    if (slider2UploadFileEl.files.length != 0) {
        slider2ImageUrl = await slider2UploadFile(id);
    };

    if (slider3UploadFileEl.files.length != 0) {
        slider3ImageUrl = await slider3UploadFile(id);
    };

    if (slider4UploadFileEl.files.length != 0) {
        slider4ImageUrl = await slider4UploadFile(id);
    };


    title = titleTextEl.value;
    text = articleTextEl.value;
    videoUrl = videoUrlEl.value;
    description = projectDescriptionEl.value;
    let typeElement = selectElement.value;
    let type = '';

    if (typeElement === 'opcion1') {
        type = 'project';
    } else if (typeElement === 'opcion2') {
        type = 'next-project';

    }

    let article = {
        "id": id,
        "title": title,
        "date": date,
        "text": text,
        "description": description,
        "type": type,
        "slider1ImageUrl": slider1ImageUrl,
        "slider2ImageUrl": slider2ImageUrl,
        "slider3ImageUrl": slider3ImageUrl,
        "slider4ImageUrl": slider4ImageUrl,
        "videoUrl": videoUrl,
    };

    const blogListInDB = ref_database(database, 'projects/' + id);

    try {

        startLoader();
        await set(blogListInDB, article);
        startLoader();
        mostrarPopUp();

    } catch {
        alert(strings.errorMsg);
    }

}


async function slider1UploadFile(id) {

    if (slider1UploadFileEl.files.length == 0) {
        return;
    };

    const sliderNumber = '1';
    const file = slider1UploadFileEl.files[0];
    const resultUrl = await uploadLogo(file, id, sliderNumber);
    return resultUrl;
}

async function slider2UploadFile(id) {

    if (slider2UploadFileEl.files.length == 0) {
        return;
    };

    const sliderNumber = '2';
    const file = slider2UploadFileEl.files[0];
    const resultUrl = await uploadLogo(file, id, sliderNumber);
    return resultUrl;
}

async function slider3UploadFile(id) {

    if (slider3UploadFileEl.files.length == 0) {
        return;
    };

    const sliderNumber = '3';
    const file = slider3UploadFileEl.files[0];
    const resultUrl = await uploadLogo(file, id, sliderNumber);
    return resultUrl;
}

async function slider4UploadFile(id) {

    if (slider4UploadFileEl.files.length == 0) {
        return;
    };

    const sliderNumber = '4';
    const file = slider4UploadFileEl.files[0];
    const resultUrl = await uploadLogo(file, id, sliderNumber);
    return resultUrl;
}



async function uploadLogo(file, id, index) {
    try {
        const storageRef = ref_storage(storage, `projects/${id}/` + index);

        const snapshot = await uploadBytes(storageRef, file);
        const url = await getDownloadURL(storageRef);

        return url;
    } catch (error) {
        // Handle errors here
        alert(strings.errorMsg);
        console.error('Error:', error);
        return null; // Or handle the error in a way that fits your application
    }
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