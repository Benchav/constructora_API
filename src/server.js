// server.js (Inicialización del servidor)
import app from './app.js';
import 'dotenv/config';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Servidor API Constructora_API en Memoria corriendo en http://localhost:${PORT}`);
});