import { NextFunction,Request, Response } from "express"
import { deleteUser, getAllUsers, getByEmail, login, registerUser } from "../services/user.service"
import { sendResponse } from "../utils/utils"
import { CustomError } from "../middlewares/errorHandler"

export class UserController { 
    public register = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    const data = req.body
    try {
      const user = await registerUser(data)
      sendResponse(req, res, { token: user }, 200)
    } catch (error) {
      next(new CustomError('Internal server error', 500, [error]))
    }
  }

  public login = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    const { email, password } = req.body
    try {
      const user = await login(email, password)
      sendResponse(req, res, { token: user }, 200)
    } catch (error) {
      next(new CustomError('Internal server error', 500, [error]))
    }
  }

  public getAll = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const users = await getAllUsers()
      sendResponse(req, res, users, 200)
    } catch (error) {
      next(new CustomError('Internal server error', 500, [error]))
    }
  }

  public getByEmail = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    const { email } = req.params
    try {
      const user = await getByEmail(email)
      sendResponse(req, res, user, 200)
    } catch (error) {
      next(new CustomError('Internal server error', 500, [error]))
    }
  }

  public delete = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    const { id } = req.params
    try {
      await deleteUser(id)
      sendResponse(req, res, 'Usuario borrado con exito!', 200)
    } catch (error) {
      next(new CustomError('Internal server error', 500, [error]))
    }
  }
}
