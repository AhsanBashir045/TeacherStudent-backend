const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true,
        minlength: 8
    },
    course: {
        type: String,
        required: true
    },
    dob: {
        type:Date,
        required: true,
    },
    teacherID:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        unique:true
    }
},{
    timestamps:true
});

module.exports = mongoose.model('Student', studentSchema);
