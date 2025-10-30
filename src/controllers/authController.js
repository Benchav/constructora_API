import { login } from '../services/authService.js';

export const postLogin = (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: 'Se requieren usuario y contraseña' });
    }

    const user = login(username, password);

    if (user) {
        // En un API real se generaría un JWT o sesión. Aquí solo devolvemos el usuario.
        return res.status(200).json(user);
    } else {
        return res.status(401).json({ message: 'Credenciales inválidas' });
    }
};