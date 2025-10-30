import { db, generateNextId } from '../data/mockDB.js';

const USERS_COLLECTION = 'usuarios';

// Lógica de filtrado simple (replicando GestionUsuarios.tsx)
export const getAllUsers = (searchTerm) => {
    let users = db[USERS_COLLECTION];

    if (searchTerm) {
        const term = searchTerm.toLowerCase();
        users = users.filter(u =>
            (u.nombre && u.nombre.toLowerCase().includes(term)) ||
            (u.username && u.username.toLowerCase().includes(term))
        );
    }

    // Retornar usuarios sin la contraseña
    return users.map(u => {
        const { password, ...safeUser } = u;
        return safeUser;
    });
};

export const createUser = (userData) => {
    const newUser = {
        id: generateNextId(USERS_COLLECTION),
        ...userData,
        proyectoAsignadoId: userData.proyectoAsignadoId ? parseInt(userData.proyectoAsignadoId) : undefined,
    };
    db[USERS_COLLECTION].push(newUser);
    
    const { password, ...safeNewUser } = newUser;
    return safeNewUser;
};

export const updateUser = (id, userData) => {
    const index = db[USERS_COLLECTION].findIndex(u => u.id === parseInt(id));

    if (index === -1) {
        return null;
    }

    // Preservar la contraseña si no se provee una nueva
    const existingUser = db[USERS_COLLECTION][index];
    const newPassword = userData.password || existingUser.password;

    const updatedUser = {
        ...existingUser,
        ...userData,
        id: parseInt(id),
        password: newPassword,
        proyectoAsignadoId: userData.proyectoAsignadoId !== undefined ? parseInt(userData.proyectoAsignadoId) : existingUser.proyectoAsignadoId,
    };

    db[USERS_COLLECTION][index] = updatedUser;

    const { password, ...safeUpdatedUser } = updatedUser;
    return safeUpdatedUser;
};

export const deleteUser = (id) => {
    const initialLength = db[USERS_COLLECTION].length;
    db[USERS_COLLECTION] = db[USERS_COLLECTION].filter(u => u.id !== parseInt(id));
    return db[USERS_COLLECTION].length < initialLength; // True si se eliminó
};