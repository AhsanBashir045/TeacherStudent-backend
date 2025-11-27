const Courses = require('../Model/Courses');

const registerCourses = async (req, res) => {
    try {
        const { courseName, courseCode, credits } = req.body;
        const studentID = req.studentID; 

        if (!courseName || !courseCode || !credits) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const existing = await Courses.findOne({ courseCode : courseCode.trim() , studentID: studentID });

        if (existing) {
            return res.status(409).json({ message: "Course with this code already registered" });
        }

        const newCourse = await Courses.create({
            courseName: courseName.trim(),
            courseCode: courseCode.trim().toUpperCase(),
            credits,
            studentID: studentID,
        });

        res.status(200).json({ message: "Course registered successfully", course: newCourse });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: "Server Error", error: err.message });
    }
}

const getCourses = async (req, res) => {
    try {
        studentID=req.studentID
        const courses = await Courses.find({ studentID: studentID });
        return res.status(200).json(courses);
    } catch (err) {

    }
}


const updateCourse = async (req, res) => {
    try {
        const courseId = req.params.id;
        const { courseName, courseCode, credits } = req.body;

        if (!courseId) {
            return res.status(400).json({ message: "Course ID is required to update the course" });
        }

        const updatedCourse = await Courses.findByIdAndUpdate(
            courseId,
            { courseName, courseCode, credits },
            { new: true }
        );

        if (updatedCourse) {
            return res.status(200).json({ message: "Course updated successfully", course: updatedCourse });
        } else {
            return res.status(404).json({ message: "Course not found for update" });
        }
    } catch (err) {
        console.error("Error updating course:", err.message);
        return res.status(500).json({ message: "Server Error", error: err.message });
    }
};

const deleteCourse = async (req, res) => {
    try {
        const courseId = req.params.id;
        const studentID = req.studentID; 

        const deletedCourse = await Courses.findOneAndDelete({
            _id: courseId,
            studentID: studentID
        });

        if (!deletedCourse) {
            return res.status(404).json({ message: "Course not found or you're not authorized to delete it" });
        }

        res.status(200).json({ message: "Course deleted successfully" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error", error: err.message });
    }
};



module.exports = {
    getCourses,
    registerCourses,
    updateCourse,
    deleteCourse
};