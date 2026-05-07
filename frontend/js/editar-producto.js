const API = 'http://localhost:3000/api';

const formulario = document.getElementById('formulario');

const categoria = document.getElementById('categoria');

const params = new URLSearchParams(window.location.search);

const id = params.get('id');



obtenerCategorias();

obtenerProducto();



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



function obtenerProducto(){

    fetch(`${API}/productos`)
    .then(res => res.json())
    .then(data => {

        const producto = data.find(p => p.id_producto == id);

        document.getElementById('nombre').value = producto.nombre;

        document.getElementById('precio').value = producto.precio;

        document.getElementById('stock').value = producto.stock;

        categoria.value = producto.id_categoria;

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



    fetch(`${API}/productos/${id}`, {

        method: 'PUT',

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