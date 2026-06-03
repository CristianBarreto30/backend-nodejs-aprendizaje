const { pool } = require('../configuracion/baseDatos.js');

const obtenerTodosLosVideojuegos = async (req, res) => {
    try {
        const consulta = 'SELECT * FROM juegos ORDER BY id ASC';
        const resultado = await pool.query(consulta);

        res.json({
            exito: true,
            mensaje: 'Videojuegos obtenidos exitosamente',
            datos: resultado.rows,
            total: resultado.rows.length
        });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({
            exito: false,
            mensaje: `Error: ${error.message}`,
            error: error.message
        });
    }
};

const obtenerVideojuegoPorId = async (req, res) => {
    try {
        const { id } = req.params;
        const consulta = 'SELECT * FROM juegos WHERE id = $1';
        const resultado = await pool.query(consulta, [id]);

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                exito: false,
                mensaje: `Juego no encontrado con id: ${id}`
            });
        }

        res.json({
            exito: true,
            mensaje: 'Videojuego obtenido exitosamente',
            datos: resultado.rows[0]
        });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({
            exito: false,
            mensaje: `Error al obtener el videojuego`,
            error: error.message
        });
    }
};

const crearVideojuego = async (req, res) => {
    try {
        const { nombre, genero, plataforma, precio, fecha_lanzamiento, desarrollador, descripcion, img} = req.body;

        if (!nombre || !genero || !plataforma || !precio) {
            return res.status(400).json({
                exito: false,
                mensaje: 'Faltan campos obligatorios: nombre, genero, plataforma o precio'
            });
        }

        const consulta = `
            INSERT INTO juegos(nombre, genero, plataforma, precio, fecha_lanzamiento, desarrollador, descripcion, img)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
            RETURNING *`;

        const valores = [nombre, genero, plataforma, precio, fecha_lanzamiento, desarrollador, descripcion, img];
        const resultado = await pool.query(consulta, valores);

        res.status(201).json({
            exito: true,
            mensaje: 'Videojuego creado exitosamente',
            datos: resultado.rows[0]
        });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({
            exito: false,
            mensaje: `Error al crear el videojuego`,
            error: error.message
        });
    }
};

const actualizarVideojuego = async (req, res) => {
    try {
        const {id} = req.params;
        const {nombre, genero, plataforma, precio, fecha_lanzamiento, desarrollador,
             descripcion, img} = req.body;
        
        const consulta = `
            update juegos
            set nombre = $1, genero = $2, plataforma = $3, precio = $4, fecha_lanzamiento = $5,
             desarrollador = $6, descripcion = $7, img = $8
            where id = $9
            returning *
        `;

        const valores = [nombre, genero, plataforma, precio, fecha_lanzamiento, desarrollador, descripcion, img, id];
        const resultado = await pool.query(consulta, valores);

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                exito: false,
                mensaje: `Juego no encontrado con id: ${id}`
            });
        }

        res.status(201).json({
            exito: true,
            mensaje: 'Videojuego actualizado exitosamente',
            datos: resultado.rows[0]
        });

    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({
            exito: false,
            mensaje: `Error al actualizar el videojuego`,
            error: error.message
        });
    }
}
const eliminarVideojuego = async (req, res) => {
    // Lógica para eliminar un videojuego por ID

    try {
        const { id } = req.params;
        const consulta = `delete from juegos where id = $1 returning *`;
        const resultado = await pool.query(consulta, [id]);
        

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                exito: false,
                mensaje: `Juego no encontrado con id: ${id}`
            });
        }

        res.json({
            exito: true,
            mensaje: 'Videojuego eliminado exitosamente',
            datos: resultado.rows[0]
        })
    } catch (error) {
        
    }
};
module.exports = {
    obtenerTodosLosVideojuegos,
    obtenerVideojuegoPorId,
    crearVideojuego,
    actualizarVideojuego,
    eliminarVideojuego
};
