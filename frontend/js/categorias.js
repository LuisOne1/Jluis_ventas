const API = 'http://localhost:3000/api';

const tabla = document.getElementById('tablaCategorias');



obtenerCategorias();



function obtenerCategorias(){

    fetch(`${API}/categorias`)
    .then(res => res.json())
    .then(data => {

        tabla.innerHTML = '';

        data.forEach(categoria => {

            tabla.innerHTML += `
            
                <tr>

                    <td>${categoria.id_categoria}</td>

                    <td>${categoria.nombre}</td>

                    <td>${categoria.descripcion}</td>

                    <td>

                        <button
                            class="btnEditar"
                            onclick="window.location.href='editar-categoria.html?id=${categoria.id_categoria}'"
                        >
                            Editar
                        </button>

                        <button
                            class="btnEliminar"
                            onclick="eliminarCategoria(${categoria.id_categoria})"
                        >
                            Eliminar
                        </button>

                    </td>

                </tr>
            `;
        });

    });

}



function eliminarCategoria(id){

    if(confirm('¿Eliminar categoría?')){

        fetch(`${API}/categorias/${id}`, {

            method: 'DELETE'

        })
        .then(res => res.json())
        .then(data => {

            obtenerCategorias();
        });

    }

}