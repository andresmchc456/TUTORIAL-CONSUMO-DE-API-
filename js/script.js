const apiurl ='https://jsonplaceholder.typicode.com/posts/1';

fetch(apiurl)// constante que almacena el endpoint
//promesas que se resuelve con el resultado de la consulta a la api
        .then(response => response.json())// se convierte a json
        .then(data => console.log(data))// se muestra el resultado en consola
        .catch(error => console.error('Error:', error)); // se maneja el error en caso de que ocurra


    