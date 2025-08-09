import { Router } from "express";
import { UserController } from "../controllers/user.controller";

const userController = new UserController()
export const userRouter = Router()

userRouter.get('/', userController.getAll)
userRouter.get('/:email', userController.getByEmail)
userRouter.post('/register', userController.register)
userRouter.post('/login', userController.login)
userRouter.delete('/:id', userController.delete)