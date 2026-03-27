import express from 'express'
import {changePassword, forgetPassword, login, logout, signupUser, verification, verifyOtp} from '../controler/controler.js'
import { isAuthenticated } from '../middleware/inAuthentication.js'
import { userSchema, validatorUser } from '../validator/usersValidators.js'

let route = express.Router()
route.post('/registrer', validatorUser(userSchema), signupUser)
route.post('/verification', verification)
route.post('/login', login)
route.post('/logout', isAuthenticated, logout)
route.post('/forgetPassword', forgetPassword)
route.post('/verifyOtp/:email', verifyOtp)
route.post('/changePassword/:email', changePassword)

export default route