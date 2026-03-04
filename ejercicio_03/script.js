// Ejercicio 3

// 1.1 Lista ul > li con países en el body
const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];
const ul1 = document.createElement('ul');
countries.forEach(country => {
    const li = document.createElement('li');
    li.textContent = country;
    ul1.appendChild(li);
});
document.body.appendChild(ul1);

// 1.2 Elimina el elemento con la clase .fn-remove-me
document.querySelector('.fn-remove-me').remove();

// 1.3 Lista ul > li con coches en el div con data-function="printHere"
const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];
const printHere = document.querySelector('[data-function="printHere"]');
const ul3 = document.createElement('ul');
cars.forEach(car => {
    const li = document.createElement('li');
    li.textContent = car;
    ul3.appendChild(li);
});
printHere.appendChild(ul3);

// 1.4 Divs con h4 e img por cada elemento del array
const items = [
    { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1' },
    { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2' },
    { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3' },
    { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4' },
    { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5' }
];

const container = document.createElement('div');
container.id = 'cards-container';

items.forEach(item => {
    const div = document.createElement('div');
    const h4 = document.createElement('h4');
    h4.textContent = item.title;
    const img = document.createElement('img');
    img.src = item.imgUrl;
    div.appendChild(h4);
    div.appendChild(img);
    container.appendChild(div);
});
document.body.appendChild(container);

// 1.5 Botón que elimina el último div de la serie
const btnLast = document.createElement('button');
btnLast.textContent = 'Eliminar último';
btnLast.addEventListener('click', () => {
    const cards = container.querySelectorAll('div');
    if (cards.length > 0) {
        cards[cards.length - 1].remove();
    }
});
document.body.appendChild(btnLast);

// 1.6 Botón dentro de cada div que elimina ese mismo div
container.querySelectorAll('div').forEach(div => {
    const btn = document.createElement('button');
    btn.textContent = 'Eliminar';
    btn.addEventListener('click', () => {
        div.remove();
    });
    div.appendChild(btn);
});
