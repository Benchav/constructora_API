import express from 'express';
import * as userController from '../controllers/userController.js';

const router = express.Router();

router.route('/')
    .get(userController.getUsers)
    .post(userController.postUser);

router.route('/:id')
    .put(userController.putUser)
    .delete(userController.deleteUser);

export default router;