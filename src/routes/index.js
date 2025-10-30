import './server.js';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
// Importa más rutas aquí...

const apiV1 = (app) => {
    app.use('/api/auth', authRoutes);
    app.use('/api/users', userRoutes);
    // Agrega más rutas:
    // app.use('/api/inventory', inventoryRoutes);
    // app.use('/api/projects', projectRoutes);
    // etc.
};

export default apiV1;