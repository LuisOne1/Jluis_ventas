const express = require('express');

const cors = require('cors');

const path = require('path');

const app = express();



app.use(cors());

app.use(express.json());



const categoriasRoutes = require('./routes/categorias.routes');

const productosRoutes = require('./routes/productos.routes');



app.use('/api/categorias', categoriasRoutes);

app.use('/api/productos', productosRoutes);



app.use(express.static(path.join(__dirname, '../frontend')));



app.get('/', (req, res) => {

    res.sendFile(path.join(__dirname, '../frontend/index.html'));

});



app.listen(3000, () => {

    console.log('Servidor en puerto 3000');

});