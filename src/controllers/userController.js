import * as userService from '../services/userService.js';

export const getUsers = (req, res) => {
    const searchTerm = req.query.search;
    const users = userService.getAllUsers(searchTerm);
    res.status(200).json(users);
};

export const postUser = (req, res) => {
    if (!req.body.nombre || !req.body.rol || !req.body.username || !req.body.password) {
        return res.status(400).json({ message: 'Faltan campos requeridos: nombre, rol, username, password.' });
    }
    const newUser = userService.createUser(req.body);
    res.status(201).json(newUser);
};

export const putUser = (req, res) => {
    const { id } = req.params;
    if (!req.body.nombre || !req.body.rol || !req.body.username) {
        return res.status(400).json({ message: 'Faltan campos requeridos para la actualización.' });
    }
    
    const updatedUser = userService.updateUser(id, req.body);

    if (updatedUser) {
        res.status(200).json(updatedUser);
    } else {
        res.status(404).json({ message: `Usuario con ID ${id} no encontrado.` });
    }
};

export const deleteUser = (req, res) => {
    const { id } = req.params;
    const deleted = userService.deleteUser(id);

    if (deleted) {
        res.status(204).send();
    } else {
        res.status(404).json({ message: `Usuario con ID ${id} no encontrado.` });
    }
};