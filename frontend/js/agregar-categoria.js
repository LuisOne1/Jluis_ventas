const API = 'http://localhost:3000/api';

const formulario = document.getElementById('formulario');



formulario.addEventListener('submit', (e) => {

    e.preventDefault();

    const categoria = {

        nombre: document.getElementById('nombre').value,

        descripcion: document.getElementById('descripcion').value
    };



    fetch(`${API}/categorias`, {

        method: 'POST',

        headers: {

            'Content-Type': 'application/json'
        },

        body: JSON.stringify(categoria)

    })
    .then(res => res.json())
    .then(data => {

        window.location.href = 'categorias.html';
    });

});