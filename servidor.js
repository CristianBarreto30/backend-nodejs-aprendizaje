const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { probarConexion } = require('./configuracion/baseDatos.js');
const {
  obtenerTodosLosVideojuegos,
  obtenerVideojuegoPorId,
  crearVideojuego,
  actualizarVideojuego,
  eliminarVideojuego
} = require('./controllers/juegos_controllers.js');

const app = express();
const puerto = process.env.PORT || 3000;

// 🛡️ Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// 🏠 Ruta principal
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/formato.html');
});

// 🎮 Rutas de videojuegos
app.get('/api/videojuegos', obtenerTodosLosVideojuegos);
app.get('/api/videojuegos/:id', obtenerVideojuegoPorId);
app.post('/api/videojuegos', crearVideojuego);
app.put('/api/videojuegos/:id', actualizarVideojuego);
app.delete('/api/videojuegos/:id', eliminarVideojuego);

// 🚀 Inicializar servidor
const iniciarServidor = async () => {
  try {
    await probarConexion();
    app.listen(puerto, () => {
      console.log(`✅ Servidor ejecutándose en: http://localhost:${puerto}`);
    });
  } catch (error) {
    console.error('❌ Error al iniciar el servidor:', error.message);
  }
};

iniciarServidor();
