const API = 'http://localhost:3000/api';

const tabla = document.getElementById('tablaProductos');



obtenerProductos();



function obtenerProductos(){

    fetch(`${API}/productos`)
    .then(res => res.json())
    .then(data => {

        tabla.innerHTML = '';

        data.forEach(producto => {

            tabla.innerHTML += `
            
                <tr>

                    <td>${producto.id_producto}</td>

                    <td>${producto.nombre}</td>

                    <td>${producto.precio}</td>

                    <td>${producto.stock}</td>

                    <td>${producto.categoria}</td>

                    <td>

                        <button
                            class="btnEditar"
                            onclick="window.location.href='editar-producto.html?id=${producto.id_producto}'"
                        >
                            Editar
                        </button>

                        <button
                            class="btnEliminar"
                            onclick="eliminarProducto(${producto.id_producto})"
                        >
                            Eliminar
                        </button>

                    </td>

                </tr>
            `;
        });

    });

}



function eliminarProducto(id){

    if(confirm('¿Eliminar medicamentos?')){

        fetch(`${API}/productos/${id}`, {

            method: 'DELETE'

        })
        .then(res => res.json())
        .then(data => {

            obtenerProductos();
        });

    }

}