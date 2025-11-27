const student = require('../Model/Students.js');
const nodemailer = require("nodemailer");
const generator = require('generate-password');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken')

const signup = async (req, res) => {
    try {
        const data = req.body;

        teacherID = req.teacherID
        if (!data.dob || !data.name || !data.email || !data.course || !teacherID) {
            return res.status(400).json({ status: "error", message: "Name, Email, Password, and Age are required" });
        }

        const existingUser = await student.findOne({ email: data.email.toLowerCase().trim() });
        if (existingUser) {
            return res.status(409).json({ message: "Student already exists" });
        }


        const password = generator.generate({
            length: 8,
            numbers: true,
            uppercase: true,
            symbols: true,
            strict: true
        });

        console.log(password);
        const saltRounds = 10;
        const salt = await bcrypt.genSalt(saltRounds);
        const hashedPassword = await bcrypt.hash(password, salt);

        await student.create({
            name: data.name.trim(),
            email: data.email.toLowerCase().trim(),
            password: hashedPassword,
            course: data.course,
            dob: data.dob,
            teacherID: teacherID
        });

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: 'ahsan.65jun25gpt@gmail.com',
                pass: 'rwev srxo ylyu ykbu'
            }
        });

        const mailOptions = {
            from: 'ahsan.65jun25gpt@gmail.com',
            to: data.email,
            subject: 'Your Student Account Password',
            text: `Hi ${data.name},\n\nYour student account has been created.\nHere is your password: ${password}\n\nPlease keep it secure.\n\nRegards,\nTeam`
        };

        transporter.sendMail(mailOptions);

        return res.status(201).json({ message: "Student added " });
    } catch (err) {
        console.error("Signup error:", err.message);
        return res.status(500).json({ message: "Server Error", error: err.message });
    }
};

const updateStudent = async (req, res) => {
    try {
        const { email, name, course, dob } = req.body;

        if (!email) {
            return res.status(400).json({ message: "Email is required to update user" });
        }

        const updatedStud = await student.findOneAndUpdate(
            { email: email.toLowerCase().trim() },
            { name, course, dob },
            { new: true }
        );

        if (updatedStud) {
            return res.status(200).json({ message: "Student updated successfully", student: updatedStud });
        } else {
            return res.status(404).json({ message: "Student not found for update." });
        }
    } catch (err) {
        console.error(err.message);
        return res.status(500).json({ message: "Server Error", error: err.message });
    }
};

const deleteStudent = async (req, res) => {
    try {
        const email = req.params.email;

        if (!email) {
            return res.status(400).json({ message: "Email is required" });
        }

        const result = await student.findOneAndDelete({ email: email.toLowerCase().trim() });

        if (result) {
            return res.status(200).json({ message: "Student deleted successfully", student: result });
        } else {
            return res.status(404).json({ message: "Student not found" });
        }

    } catch (err) {
        console.error(err.message);
        return res.status(500).json({ message: "Server Error", error: err.message });
    }
};
const studentData = async (req, res) => {
    try {
        const teacherID = req.teacherID

        let page = parseInt(req.query.page) || 1;
        let size = parseInt(req.query.size) || 5;

        if (page < 1) page = 1;
        if (size < 1) size = 5;

        const skip = (page - 1) * size;

        const total = await student.countDocuments({ teacherID });
        const students = await student
            .find({ teacherID })
            .sort({ _id: -1 })
            .skip(skip)
            .limit(size);


        // const students = await student.find({ teacherID });
         return res.status(200).json({
            students,
            total,   
        });
    } catch (err) {
        console.error(err.message);
        return res.status(500).json({ message: "Error fetching users", error: err.message });
    }
};

const StudentSignin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and Password are required" });
        }

        const existingStudent = await student.findOne({ email: email.toLowerCase().trim() });

        if (!existingStudent) {
            return res.status(404).json({ message: "Student not found" });
        }

        const isMatch = await bcrypt.compare(password, existingStudent.password);

        if (!isMatch) {
             return res.status(401).json({ message: "Incorrect credentials" });
        }

        const secretKey = 'your_student_secret_key';
        const token = jwt.sign({ studentID: existingStudent._id }, secretKey, { expiresIn: '1h' });

        return res.status(200).json({ message: "Student signed in successfully", token: token });

    } catch (err) {
        console.error(err.message);
        return res.status(500).json({ message: "Server Error", error: err.message });
    }
};

module.exports = {
    signup,
    studentData,
    updateStudent,
    deleteStudent,
    StudentSignin
};