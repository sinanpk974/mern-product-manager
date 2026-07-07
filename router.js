import { Router } from "express";
// import { login, Register ,addData} from "./reqhandler.js";
import * as rh from './reqhandler.js'
import {Auth} from "./middleware/auth.js"

const router = Router()
router.route('/register').post(rh.Register)
router.route('/login').post(rh.login)
router.route('/adddata').post(Auth,rh.addData)
router.route('/display').get(rh.getData)
router.route('/display/:id').get(rh.singleProduct)
router.route('/update/:id').put(rh.updateProduct)
router.route('/delete/:id').delete(rh.delProduct)

export default router