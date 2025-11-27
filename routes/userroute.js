const express = require('express');
const cors = require('cors')
const router = express.Router();

const usermiddleware = require('../middleware/signupmiddleware.js');
const signinmiddleware = require('../middleware/signinmiddleware.js');
const usercontroller=require('../controller/usercontroller.js')



router.use(cors())

router.get(`/getUsers`,usercontroller.userData)

router.post(`/signup`, usermiddleware, usercontroller.signup);


router.post(`/signin`, signinmiddleware,usercontroller.signin);
router.delete(`/delete/:email`,usercontroller.deleteUser);
router.put(`/update`,usercontroller.updateUser);

module.exports = router;