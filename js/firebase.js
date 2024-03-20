
class FirebaseConstants {
    constructor() {
        this.appSettings = {
            apiKey: "AIzaSyBZKV4NNRfleED2DDCebVbS1obklsSEla8",
            authDomain: "taranto-dev.firebaseapp.com",
            databaseURL: "https://taranto-dev-default-rtdb.firebaseio.com",
            projectId: "taranto-dev",
            storageBucket: "taranto-dev.appspot.com",
            messagingSenderId: "209211170885",
            appId: "1:209211170885:web:173c75a7af74d563d6c32c"
        };
    }

    getAppSettings() {
        return this.appSettings;
    }
}

class StringConstants {
    noFileSelected = 'No hay archivos seleccionados';
    noTextSelected = 'No se pueden dejar campos vacíos';
    errorMsg = 'Ocurrió un error';
    areYouSureDelete = '¿Estás seguro que quieres eliminarlo?';
}

class Helpers {

    getUrlId() {
        // Get the query string from the URL
        const queryString = window.location.search;

        // Create a URLSearchParams object to extract query parameters
        const urlParams = new URLSearchParams(queryString);

        // Get the value of the 'myString' parameter
        const id = urlParams.get('id');

        return id;
    }

    getUrlType() {
        // Get the query string from the URL
        const queryString = window.location.search;

        // Create a URLSearchParams object to extract query parameters
        const urlParams = new URLSearchParams(queryString);

        // Get the value of the 'myString' parameter
        const type = urlParams.get('type');

        return type;
    }

    randomId() {
        const min = 100000; // Minimum 6-digit number
        const max = 999999; // Maximum 6-digit number
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    getTodayDateString() {
        const today = new Date();

        const year = today.getFullYear();
        let month = (today.getMonth() + 1).toString().padStart(2, '0');
        let day = today.getDate().toString().padStart(2, '0');

        let hours = today.getHours().toString().padStart(2, '0');
        let minutes = today.getMinutes().toString().padStart(2, '0');
        let seconds = today.getSeconds().toString().padStart(2, '0');

        return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    }

    // const sortedArrayDescending = arrayOfObjects.sort((a, b) => {
    //     const dateA = new Date(a.date);
    //     const dateB = new Date(b.date);
    //     return dateB - dateA;
    //   });

}

class BlogModel {
    constructor(id, type, title, date, text, description, slider1ImageUrl, slider2ImageUrl, slider3ImageUrl, slider4ImageUrl, videoUrl) {
        this.id = id;
        this.type = type;
        this.title = title;
        this.date = date;
        this.text = text;
        this.description = description;
        this.slider1ImageUrl = slider1ImageUrl;
        this.slider2ImageUrl = slider2ImageUrl;
        this.slider3ImageUrl = slider3ImageUrl;
        this.slider4ImageUrl = slider4ImageUrl;
        this.videoUrl = videoUrl;
    }

    castSnapshotToClass(item) {

        let id = item.id;
        let type = item.type;
        let title = item.title;
        let date = item.date;
        let text = item.text;
        let description = item.description;
        let slider1ImageUrl = item.slider1ImageUrl;
        let slider2ImageUrl = item.slider2ImageUrl;
        let slider3ImageUrl = item.slider3ImageUrl;
        let slider4ImageUrl = item.slider4ImageUrl;
        let videoUrl = item.videoUrl;

        const instance = new BlogModel(id, type, title, date, text, description, slider1ImageUrl, slider2ImageUrl, slider3ImageUrl, slider4ImageUrl, videoUrl);

        return instance;
    }
}

export { FirebaseConstants, StringConstants, Helpers, BlogModel };