const express = require('express');
const cors = require('cors')
const router = express.Router();
const studentAuthMiddleware=require('../middleware/studentAuthmiddleware.js')


router.use(cors())
const coursesController=require('../controller/coursesController.js')

router.get(`/getcourses`, studentAuthMiddleware,coursesController.getCourses);
router.post(`/register-course`, studentAuthMiddleware,coursesController.registerCourses);
router.put(`/updatecourse/:id`,studentAuthMiddleware, coursesController.updateCourse);
router.delete( '/deletecourse/:id',studentAuthMiddleware,coursesController.deleteCourse
);

module.exports = router;