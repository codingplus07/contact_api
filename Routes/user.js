import express from 'express'
import { register,login } from '../Controllers/user.js';

const router = express.Router();

//User Register
//@api dsc :- user register
//@api method :- post
//@api endPint :- /api/user/register

router.post("/register",register);

//User login
//@api dsc :- user login
//@api method :- post
//@api endPint :- /api/user/login

router.post("/login",login)

export default router