const db = require('../db');



exports.obtenerProductos = (req, res) => {

    const sql = `
    
        SELECT p.*, c.nombre AS categoria
    
        FROM productos p
    
        INNER JOIN categorias c
    
        ON p.id_categoria = c.id_categoria
    `;

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(results);

    });

};



exports.crearProducto = (req, res) => {

    const { id_categoria, nombre, precio, stock } = req.body;

    const sql = `
    
        INSERT INTO productos
        (id_categoria, nombre, precio, stock)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [id_categoria, nombre, precio, stock],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                mensaje: 'Producto creado'
            });

        }
    );

};



exports.actualizarProducto = (req, res) => {

    const { id } = req.params;

    const { id_categoria, nombre, precio, stock } = req.body;

    const sql = `
    
        UPDATE productos
        SET
        id_categoria = ?,
        nombre = ?,
        precio = ?,
        stock = ?
        WHERE id_producto = ?
    `;

    db.query(
        sql,
        [id_categoria, nombre, precio, stock, id],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                mensaje: 'Producto actualizado'
            });

        }
    );

};



exports.eliminarProducto = (req, res) => {

    const { id } = req.params;

    const sql = `
    
        DELETE FROM productos
        WHERE id_producto = ?
    `;

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            mensaje: 'Producto eliminado'
        });

    });

};