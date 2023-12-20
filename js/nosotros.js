

import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js";
import { getDatabase, ref as ref_database, push, onValue, remove } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js";
import { getStorage, ref as ref_storage, getDownloadURL, uploadBytes } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-storage.js";
//import { getAuth, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/9.15.0/firebase-auth.js';

// -----------------------
//
// -----  FIREBASE  ------
// 
// -----------------------

const appSettings = {
    apiKey: "AIzaSyBZKV4NNRfleED2DDCebVbS1obklsSEla8",
    authDomain: "taranto-dev.firebaseapp.com",
    databaseURL: "https://taranto-dev-default-rtdb.firebaseio.com",
    projectId: "taranto-dev",
    storageBucket: "taranto-dev.appspot.com",
    messagingSenderId: "209211170885",
    appId: "1:209211170885:web:173c75a7af74d563d6c32c"
}

const app = initializeApp(appSettings)
const database = getDatabase(app)
const storage = getStorage(app);


//const storageRef = ref_storage(storage, 'Entrevista Diciembre 23.jpg');
const shoppingListInDB = ref_database(database, "shoppingList")

// -----------------------
//
// -----  UI ELEMENTS ----
// 
// -----------------------

const titleInputField = document.getElementById("title-input-field")
const messageInputField = document.getElementById("message-input-field")
const addButtonEl = document.getElementById("add-button")
const shoppingListEl = document.getElementById("shopping-list")
const imageEl = document.getElementById("image")
const fileInput = document.getElementById('fileInput');

// -----------------------
//
// -----  LOADER ----
// 
// -----------------------

document.addEventListener("DOMContentLoaded", function () {
    // Display loader when the page starts loading
    document.getElementById("loader").style.display = "block";
});

function stopLoader() {

    // Hide the loader
    document.getElementById("loader").style.display = "none";

    // Show the content once fetched
    document.getElementById("content").style.display = "block";

}

// -----------------------
//
// -----  Button Click  ------
// 
// -----------------------


addButtonEl.addEventListener("click", function (event) {
    event.preventDefault();

    pushItemToDb()
    clearInputFieldEl();
})

function clearInputFieldEl() {
    titleInputField.value = ''
    messageInputField.value = ''
}

function pushItemToDb() {
    let titleValue = titleInputField.value
    let messageValue = messageInputField.value

    if (titleValue == '' || messageValue == '') {
        alert('Faltan datos');

        return;
    }


    if (fileInput.files.length == 0) {
        alert('Falta seleccionar archivo');

        return;

    }

    let article = {
        "title": titleValue,
        "message": messageValue,
    }

    addItemHandler(article)

}


function appendItemToList(item) {

    let newEl = document.createElement("li")

    let id = item[0];
    let name = item[1]['title']

    newEl.textContent = name

    //DELETE ITEM FROM DATABASE

    newEl.addEventListener("click", function (event) {

        deleteItemToDatabase(id)
    })

    shoppingListEl.append(newEl)
}



// -----------------------
//
// -----  FIREBASE  ------
// 
// -----------------------


// Fetch On Init
onValue(shoppingListInDB, function (snapshot) {

    if (snapshot.exists()) {

        processData(snapshot);

    } else {
        shoppingListEl.innerHTML = 'No hay elementos';
    }

})

async function processData(snapshot) {

    shoppingListEl.innerHTML = '';

    let shoppingArray = Object.entries(snapshot.val())

    await appendItemsToList(shoppingArray)

    stopLoader();

}


async function appendItemsToList(shoppingArray) {

    shoppingArray.forEach((item) => {
        appendItemToList(item)
    })

}


// Delete item

async function deleteItemToDatabase(id) {

    let locationID = `shoppingList/${id}`
    let exactLocation = ref_database(database, locationID)

    await remove(exactLocation)

}


async function addItemHandler(article) {

    // pushItemToDatabase(article)

    await uploadFiles();

}


// Push item 
function pushItemToDatabase(article) {

    push(shoppingListInDB, article)

}


// -----------------------
//
// -----  STORAGE  ------
// 
// -----------------------


function getImageFromStorage(storageRef) {

    getDownloadURL(storageRef)
        .then((url) => {

            imageEl.src = url
            /* // URL de descarga obtenida con éxito
            const imgElement = document.getElementById("myImage");
            imgElement.src = url; // Establece la URL como la fuente de la imagen */
        })
        .catch((error) => {
            // Manejar errores si ocurren al obtener la URL
            console.error("Error al obtener la URL de descarga:", error);
        });
}


async function uploadFiles() {


    for (let i = 0; i < fileInput.files.length; i++) {
        const file = fileInput.files[i];

        // Crea una referencia al lugar donde se guardará el archivo en Firebase Storage
        const storageRef = await ref_storage(storage, 'ruta/donde/subir/' + file.name); // Reemplaza con la ruta donde quieres guardar el archivo y el nombre del archivo

        // Sube el archivo a Firebase Storage
        uploadBytes(storageRef, file)
            .then((snapshot) => {
                console.log('Archivo subido con éxito.');
                // Obtiene la URL de descarga del archivo subido
                getDownloadURL(storageRef)
                    .then((url) => {
                        console.log('URL de descarga:', url);
                    })
                    .catch((error) => {
                        console.error('Error al obtener la URL de descarga:', error);
                    });
            })
            .catch((error) => {
                console.error('Error al subir el archivo:', error);
            });
    }
}



