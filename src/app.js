// app.js (Configuración de Express y Swagger)
import express from 'express';
import cors from 'cors';
import apiV1 from './routes/index.js';
// Nuevas importaciones para Swagger y manejo de rutas en ES Modules
import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';
import path from 'path';
import { fileURLToPath } from 'url';

// Helper para simular __dirname en ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');


const app = express();

// --- Configuración de Swagger ---
// Cargamos la especificación desde el archivo swagger.yaml en la raíz del proyecto
const swaggerDocument = YAML.load(path.join(projectRoot, 'swagger.yaml'));

// Middleware
app.use(cors()); // Permitir peticiones desde el frontend (Vite)
app.use(express.json()); // Parsear el body de las peticiones a JSON

// Rutas de la API
apiV1(app);

// Ruta para la documentación de Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Ruta de bienvenida
app.get('/', (req, res) => {
    res.send('API Constructora_API en Memoria Funcionando! Visite /api-docs para la documentación.');
});

export default app;