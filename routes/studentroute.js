const express = require('express');
const cors = require('cors')
const router = express.Router();
const authmiddleware=require('../middleware/authmiddleware.js')


router.use(cors())
const studentcontroller=require('../controller/studentcontroller.js')

router.post(`/addStudent`,authmiddleware, studentcontroller.signup);
router.post(`/signin`, studentcontroller.StudentSignin);
router.get(`/getStudents`, authmiddleware,studentcontroller.studentData);
router.put(`/updateStudent`,authmiddleware, studentcontroller.updateStudent);
router.delete(`/deleteStudent/:email`,authmiddleware,studentcontroller.deleteStudent);
module.exports = router;