// Ejercicio 7 - Lista dinámica en contenedor específico

const places = ['Gondor', 'Mordor', 'Rivendel', 'La Comarca', 'Númenor'];

const printHere = document.querySelector('[data-function="printHere"]');
const ul = document.createElement('ul');
places.forEach(place => {
    const li = document.createElement('li');
    li.textContent = place;
    ul.appendChild(li);
});
printHere.appendChild(ul);
