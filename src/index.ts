import express, { json, NextFunction, urlencoded } from 'express'
import {Request, Response } from "express"
import cors from 'cors'
import { ConnectDB } from './config/db';
import { envConfig } from './config/env';
import { userRouter } from './routes/user.route';
import { CustomError, errorHandler } from './middlewares/errorHandler';

const app = express();

app.use(express.json())
app.use(cors())
app.use(urlencoded({ extended: true }))
app.use(json())



app.use('/api/users', userRouter)



app.use(
  (err: CustomError, req: Request, res: Response, _next: NextFunction) => {
    errorHandler(err, req, res)
  }
)



ConnectDB().then(() => {
  app.listen(envConfig.port, () => {
    console.log(`🚀🚀 Server running on http://localhost:${envConfig.port} 🚀🚀`);
  })
})