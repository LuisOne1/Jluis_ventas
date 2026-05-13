const db = require('../db');



exports.obtenerCategorias = (req, res) => {

    const sql = 'SELECT * FROM categorias';

    db.query(sql, (err, results) => {

        if(err){

            return res.status(500).json(err);
        }

        res.json(results);

    });

};



exports.crearCategoria = (req, res) => {

    const { nombre, descripcion } = req.body;

    const sql = `
    
        INSERT INTO categorias
        (nombre, descripcion)
        VALUES (?, ?)
    `;

    db.query(
        sql,
        [nombre, descripcion],
        (err, result) => {

            if(err){

                return res.status(500).json(err);
            }

            res.json({
                mensaje: 'Categoría creada'
            });

        }
    );

};



exports.actualizarCategoria = (req, res) => {

    const { id } = req.params;

    const { nombre, descripcion } = req.body;

    const sql = `
    
        UPDATE categorias
        SET
        nombre = ?,
        descripcion = ?
        WHERE id_categoria = ?
    `;

    db.query(
        sql,
        [nombre, descripcion, id],
        (err, result) => {

            if(err){

                return res.status(500).json(err);
            }

            res.json({
                mensaje: 'Categoría actualizada'
            });

        }
    );

};



exports.eliminarCategoria = (req, res) => {

    const { id } = req.params;

    const sql = `
    
        DELETE FROM categorias
        WHERE id_categoria = ?
    `;

    db.query(sql, [id], (err, result) => {

        if(err){

            return res.status(500).json(err);
        }

        res.json({
            mensaje: 'Categoría eliminada'
        });

    });

};