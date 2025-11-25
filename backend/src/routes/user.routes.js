import express from 'express';
import { getUsers, CreateUser } from '../controllers/user.controller';

const router = express.Router();

router.get("/", getUsers);
router.post("/", CreateUser);

export default router;