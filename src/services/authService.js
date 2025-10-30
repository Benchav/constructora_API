import { db } from '../data/mockDB.js';

export const login = (username, password) => {
    const user = db.usuarios.find(u => u.username === username && u.password === password);
    
    if (!user) {
        return null;
    }

    // Clonar el usuario para no exponer la password original en la respuesta
    const { password: userPassword, ...publicUser } = user;
    return publicUser;
};