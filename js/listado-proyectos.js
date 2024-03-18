import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js";
import { getDatabase, set, ref as ref_database, onValue as onInit, remove } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js";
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
//       Database References
// ------------------------------------

const projectListInDB = ref_database(database, "projects");

// ------------------------------------
//       UI Elements
// ------------------------------------

const table = document.getElementById('project-table');

// ------------------------------------
//       Global variables
// ------------------------------------


const projectList = [];
let type = 'project';

// ------------------------------------
//       Actions
// ------------------------------------


// ------------------------------------
//      Loader
// ------------------------------------

document.addEventListener("DOMContentLoaded", function () {

    let proyectsType = helpers.getUrlType();

    if (proyectsType != null) {
        type = proyectsType;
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
    startLoader();
    location.reload();
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
    stopLoader();
}


// ------------------------------------
//       Firebase Functions
// ------------------------------------

onAuthStateChanged(auth, (user) => {
    if (user) {

        onInit(projectListInDB, function (snapshot) {

            startLoader();
            handleData(snapshot);
        });
    } else {
        // No user is signed in
        window.location.href = 'index.html';
    }
});


async function handleData(snapshot) {

    if (snapshot.exists()) {
        let blogArray = Object.entries(snapshot.val());

        blogArray.forEach((item) => {
            const blogModel = blog.castSnapshotToClass(item[1]);

            if (type == blogModel.type) {
                projectList.push(blogModel);
            }

        })
    };

    await addItemsToHtml();

    stopLoader();
}

async function addItemsToHtml() {

    projectList.forEach((item) => {
        createBlogElement(item);
    });

}

async function createBlogElement(article) {

    let image = article.slider1ImageUrl;
    let title = `${article.title} ( ${article.id} )`;

    const tbody = document.createElement('tbody');
    tbody.classList.add('table-border-bottom-0'); // Add class 'table-border-bottom-0' to tbody

    // Create a table row (tr)
    const tr = document.createElement('tr');

    // Create the first cell (td) containing icon and text
    const td1 = document.createElement('td');
    const icon = document.createElement('i');
    icon.classList.add('fab', 'fa-angular', 'fa-lg', 'text-danger', 'me-3');
    icon.textContent = ' ';
    const strong = document.createElement('strong');
    strong.textContent = title;
    td1.appendChild(icon);
    td1.appendChild(strong);
    tr.appendChild(td1);

    // Create the second cell (td) containing an image
    const td2 = document.createElement('td');
    const img = document.createElement('img'); 


    img.setAttribute('alt', '');
    img.setAttribute('width', '120');
    img.setAttribute('height', '100');
    img.style.objectFit = 'cover';

    if (image == '') {
        img.setAttribute('src', '../assets/img/empty-folder.png');
    } else {
        img.setAttribute('src', image);
    }
    td2.appendChild(img);
    tr.appendChild(td2);

    // Create the third cell (td) containing dropdown buttons
    const td3 = document.createElement('td');
    const dropdownDiv = document.createElement('div');
    dropdownDiv.classList.add('dropdown');

    const button = document.createElement('button');
    button.setAttribute('type', 'button');
    button.classList.add('btn', 'p-0', 'dropdown-toggle', 'hide-arrow');
    button.setAttribute('data-bs-toggle', 'dropdown');
    button.innerHTML = '<i class="bx bx-dots-vertical-rounded"></i>';

    const dropdownMenu = document.createElement('div');
    dropdownMenu.classList.add('dropdown-menu');

    const dropdownItems = [
        { text: 'Editar', icon: 'bx bx-edit-alt', newId: article.id },
        { text: 'Borrar', icon: 'bx bx-trash', newId: article.id }
    ];

    dropdownItems.forEach((item, index) => {

        const dropdownItem = document.createElement('a');
        dropdownItem.addEventListener('click', () => {

            if (index === 0) {
                handleEdit(item['newId']);
            } else if (index === 1) {
                handleDelete(item['newId']);
            }
        });
        dropdownItem.classList.add('dropdown-item');
        dropdownItem.setAttribute('href', 'javascript:void(0);');
        dropdownItem.innerHTML = `<i class="${item.icon} me-1"></i> ${item.text}`;
        dropdownMenu.appendChild(dropdownItem);
    });

    dropdownDiv.appendChild(button);
    dropdownDiv.appendChild(dropdownMenu);
    td3.appendChild(dropdownDiv);
    tr.appendChild(td3);

    tbody.appendChild(tr);

    table.appendChild(tbody);
}


// Event listener function for editing an item
function handleEdit(id) {
    const href = `../editar-proyecto.html?id=${id}`
    window.location.href = href;
}


async function handleDelete(id) {
    const confirmDelete = confirm(strings.areYouSureDelete);

    if (confirmDelete) {
        await deleteItem(id);
    }
}

async function deleteItem(id) {
    let locationID = `projects/${id}`
    let exactLocation = ref_database(database, locationID)

    startLoader();
    table.style.display = "none";
    await doSomething();
    await remove(exactLocation);
    stopLoader();
    reloadPage();
}

function waitTwoSeconds() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve('Waited for 2 seconds');
        }, 2000);
    });
}

async function doSomething() {
    await waitTwoSeconds();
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