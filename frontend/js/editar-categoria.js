const API = 'http://localhost:3000/api';

const formulario = document.getElementById('formulario');

const params = new URLSearchParams(window.location.search);

const id = params.get('id');



obtenerCategoria();



function obtenerCategoria(){

    fetch(`${API}/categorias`)
    .then(res => res.json())
    .then(data => {

        const categoria = data.find(c => c.id_categoria == id);

        document.getElementById('nombre').value = categoria.nombre;

        document.getElementById('descripcion').value = categoria.descripcion;

    });

}



formulario.addEventListener('submit', (e) => {

    e.preventDefault();

    const categoria = {

        nombre: document.getElementById('nombre').value,

        descripcion: document.getElementById('descripcion').value
    };



    fetch(`${API}/categorias/${id}`, {

        method: 'PUT',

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