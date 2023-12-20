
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
    errorMsg = 'Ocurrió un error';
}

export { FirebaseConstants, StringConstants };