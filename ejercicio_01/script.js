// Ejercicio 1 - querySelector

// 1.1 Botón con la clase .showme
console.log(document.querySelector('.showme'));

// 1.2 h1 con el id #pillado
console.log(document.querySelector('#pillado'));

// 1.3 Todos los p
console.log(document.querySelectorAll("p"));

// 1.4 Todos los elementos con la clase .pokemon
console.log(document.querySelectorAll('.pokemon'));

// 1.5 Todos los elementos con el atributo data-function="testMe"
console.log(document.querySelectorAll('[data-function="testMe"]'));

// 1.6 El 3er personaje con el atributo data-function="testMe"
console.log(document.querySelectorAll('[data-function="testMe"]')[2]);
