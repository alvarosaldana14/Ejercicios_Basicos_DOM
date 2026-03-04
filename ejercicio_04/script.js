// Ejercicio 4 - Eventos

// 4.1 Evento click en el botón con id btnToClick
const btn = document.getElementById('btnToClick');
btn.addEventListener('click', (event) => {
    console.log(event);
});

// 4.2 Evento focus en el input con clase .focus
const focusInput = document.querySelector('.focus');
focusInput.addEventListener('focus', (event) => {
    console.log(event.target.value);
});

// 4.3 Evento input en el input con clase .value
const valueInput = document.querySelector('.value');
valueInput.addEventListener('input', (event) => {
    console.log(event.target.value);
});
