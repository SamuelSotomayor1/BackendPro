import { Types } from "mongoose";
import { envConfig } from "../config/env";
import { CustomError } from "../middlewares/errorHandler";
import { IUser, IUserDto } from "../models/interfaces/UserInterface";
import { deleteUserById, getAll, getUserByEmail, register } from "../repositories/user.repo";
import { UserValidator } from "../validators/userValidator";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const salt = 10

export const getAllUsers = async (): Promise<IUser[]> => { 
    const users = await getAll()

    if (users.length === 0) throw new CustomError('Users not found', 404, ['No se han encontrado usuarios'])
     return users
}

export const getByEmail = async (email: string): Promise<IUser | null> => { 
  const user = await getUserByEmail(email)
  return user  // Devuelve null si no lo encuentra
}

export const registerUser = async (data: IUserDto) => { 
  const existingUser = await getByEmail(data.email);

  if (existingUser) {
    throw new CustomError('Email ya registrado', 409, ['El correo ya está en uso']);
  }

  const parsedData = UserValidator.safeParse(data)
  if (!parsedData.success) throw new CustomError('Invalid form', 400, parsedData.error)

  const hashedPwd = await bcrypt.hash(parsedData.data.password, salt)

  const userData = {
    username: parsedData.data.username,
    email: parsedData.data.email,
    password: hashedPwd
  }
  const newUser = await register(userData)

  if (!newUser) throw new CustomError('Error user register', 500, ['Error al registrar usuario'])

  const token = jwt.sign({
    user: newUser
  },
  envConfig.jwtSecret as string,
  { expiresIn: '1h'}
  )
  
  return token
}

export const login = async (email: string, password: string): Promise<string> => {
  const user = await getByEmail(email)

  if (!user) {
    throw new CustomError('User not found', 404, ['Usuario no encontrado'])
  }

  const match = await bcrypt.compare(password, user.password)
  if (!match) {
    throw new CustomError('Invalid password', 401, ['Contraseña incorrecta'])
  }

  const token = jwt.sign(
    {
      id: user._id,
      email: user.email,
      username: user.username
    },
    envConfig.jwtSecret as string,
    { expiresIn: '1h' }
  )

  return token
}

export const deleteUser = async (id: string): Promise<void> => {
  if (!Types.ObjectId.isValid(id)) throw new CustomError('Invalid ID', 500, ['ID no valida'])

  const objectId = new Types.ObjectId(id)
  
  await deleteUserById(objectId)
}