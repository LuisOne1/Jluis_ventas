const API = 'http://localhost:3000/api';

const formulario = document.getElementById('formulario');

const categoria = document.getElementById('categoria');



obtenerCategorias();



function obtenerCategorias(){

    fetch(`${API}/categorias`)
    .then(res => res.json())
    .then(data => {

        data.forEach(cat => {

            categoria.innerHTML += `
            
                <option value="${cat.id_categoria}">
                    ${cat.nombre}
                </option>
            `;
        });

    });

}



formulario.addEventListener('submit', (e) => {

    e.preventDefault();

    const producto = {

        nombre: document.getElementById('nombre').value,

        precio: document.getElementById('precio').value,

        stock: document.getElementById('stock').value,

        id_categoria: categoria.value
    };



    fetch(`${API}/productos`, {

        method: 'POST',

        headers: {

            'Content-Type': 'application/json'
        },

        body: JSON.stringify(producto)

    })
    .then(res => res.json())
    .then(data => {

        window.location.href = 'productos.html';
    });

});