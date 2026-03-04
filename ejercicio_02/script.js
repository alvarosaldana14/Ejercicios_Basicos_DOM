// Ejercicio 2 - Manipulación del DOM

// 2.1 Inserta dinámicamente un div vacío
const div1 = document.createElement('div');
document.body.appendChild(div1);


// 2.2 Inserta dinámicamente un div que contenga una p
const div2 = document.createElement('div');
const p2 = document.createElement('p');
p2.textContent = 'Párrafo dentro de un div';
div2.appendChild(p2);
document.body.appendChild(div2);

// 2.3 Inserta dinámicamente un div que contenga 6 p con un loop
const div3 = document.createElement('div');
for (let i = 1; i <= 6; i++) {
    const p3 = document.createElement('p');
    p3.textContent = `Párrafo ${i}`;
    div3.appendChild(p3);
}
document.body.appendChild(div3);

// 2.4 Inserta una p con el texto 'Soy dinámico!'
const p4 = document.createElement('p');
p4.textContent = 'Soy dinámico!';
document.body.appendChild(p4);

// 2.5 Inserta en el h2 con la clase .fn-insert-here el texto 'Wubba Lubba dub dub'
const h2 = document.querySelector('h2.fn-insert-here');
h2.textContent = 'Wubba Lubba dub dub';

// 2.6 Crea una lista ul > li con los textos del array
const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];
const ul6 = document.createElement('ul');
apps.forEach(app => {
    const li = document.createElement('li');
    li.textContent = app;
    ul6.appendChild(li);
});
document.body.appendChild(ul6);


// 2.7 Elimina todos los elementos con la clase .fn-remove-me
document.querySelectorAll('.fn-remove-me').forEach(el => el.remove());

// 2.8 Inserta una p con el texto 'Voy en medio!' entre los dos div.fn-insert-here
const divs = document.querySelectorAll('div.fn-insert-here');
const pMiddle = document.createElement('p');
pMiddle.textContent = 'Voy en medio!';
divs[1].before(pMiddle);

    