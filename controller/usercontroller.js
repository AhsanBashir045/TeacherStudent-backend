// const fs = require('fs');
// const path = require('path')
// const user = require('../Model/Users.js')

// const filePath = path.resolve(__dirname, '../users.json')

// function readDataFromFile() {
//     try {
//         const data = fs.readFileSync(filePath, 'utf-8');
//         return JSON.parse(data);
//     } catch (err) {
//         console.error(err.message);
//         return false;
//     }
// }

// function writeDataToFile(data) {
//     try {
//         fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
//         return true;
//     } catch (err) {
//         console.error(err.message);
//         return false;
//     }
// }
// function userDelete(data, email) {
//     try {
//         const Mydata = data.filter((user => user.Email !== email))
//         return Mydata;
//     }
//     catch (err) {
//         console.error(err.message);
//         return "error";
//     }
// }


// const signup = async (req, res) => {
//     // try {
//     //     const data = req.body;
//     //     console.log(data);
//     //     if (!data) {
//     //         return res.status(400).json({ status: "error", message: "All fields are required" });
//     //     }
//     //     await user.create({
//     //         Name: data.Name,
//     //         Password:data.Password,
//     //         Email:data.Email,
//     //         Age:data.Age
//     //     })
//     //     return res.send("User Created Successfully")
//     // }
//     // catch (err) {
//     //     console.log(err.message)
//     //     return res.status(500).send(err.message)
//     // }
//     // try {
//     //     let Mydata = [];
//     //     const RequestData = req.body;
//     //     Mydata = await readDataFromFile();
//     //     const existingUser = Mydata.find((user) => user.Email === RequestData.Email)
//     //     if (existingUser) {
//     //         return res.status(200).json("User already exist");
//     //     }
//     //     else {
//     //         Mydata.push(RequestData);
//     //         const writeSuccess = await writeDataToFile(Mydata);
//     //         if (writeSuccess) {
//     //             return res.status(200).json(Mydata);
//     //         } else {
//     //             return res.status(404).json("User not Signup");
//     //         }
//     //     }
//     // }
//     // catch (err) {
//     //     console.error(err.message);
//     //     return res.status(404).json(err.message);
//     // }



//       try {
//         const RequestData = req.body;
//         console.log(RequestData);
//         const existingUser = await user.findOne({ email: RequestData.email})
//         console.log(existingUser);
//         if (existingUser) {
//             console.log("if")
//             return res.status(200).json("User already exist");
//         }else{
//             await user.create({
//             name: RequestData.name,
//             password:RequestData.password,
//             email:RequestData.email,
//             age:RequestData.age
//         })
//            return res.status(200).json("User Signup Successfully")
//         }
//     }
//     catch (err) {
//         console.error(err.message);
//         return res.status(404).json("Server Error");
//     }
// }
// const signin = async (req, res) => {
//     try {
//         const RequestData = req.body;
//         let Mydata = await readDataFromFile();
//         const existingUser = Mydata.find((user) => user.Email === RequestData.Email && user.Password === RequestData.Password);
//         if (existingUser) {
//             return res.status(200).send("User Signin Successfully")
//         }
//         else {
//             return res.status(404).send("Please Signup first OR Enter Correct Email and Password");
//         }
//     }
//     catch (err) {
//         console.error(err.message);
//         return res.status(404).send(err.message);
//     }
// }

// const deleteUser = async (req, res) => {
//     try {
//         let Mydata = [];
//         const emailId = req.params.email;
//         Mydata = await readDataFromFile()
//         Mydata = await userDelete(Mydata, emailId);
//         if (Mydata === "error") {
//             console.log("User not deleted Successfully");
//             return res.status(404).send("User not deleted Successfully");
//         } else {
//             const writeSuccess = await writeDataToFile(Mydata);
//             if (writeSuccess) {
//                 return res.status(200).json(Mydata);

//             } else {
//                 return res.status(404).json("User not Deleted");
//             }
//         }

//     }
//     catch (err) {
//         console.error(err.message);
//         return res.status(404).json(err.message);
//     }
// }
// const updateUser = async (req, res) => {
//     try {
//         const RequestData = req.body;
//         let Mydata = await readDataFromFile();
//         const existingId = Mydata.findIndex(user => user.Email === RequestData.Email);
//         if (existingId >= 0) {
//             Mydata[existingId] = RequestData;
//             const writeSuccess = await writeDataToFile(Mydata);
//             if (writeSuccess) {
//                 return res.status(200).send(`User Updated Successfully : ${JSON.stringify(Mydata)}`);
//             } else {
//                 return res.status(404).send("User not Updated");
//             }
//         } else {
//             return res.status(404).send("No user Exist of this Email.")
//         }


//     }
//     catch (err) {
//         console.error(err.message);
//         return res.status(404).send(err.message);
//     }
// }

// const userData = async (req, res) => {
//     try {
//         let Mydata = await readDataFromFile();
//         return res.status(200).json(Mydata);
//     }
//     catch (err) {
//         console.error(err.message)
//         return res.status(404).send(`User Get is not working: ${err.message}`)
//     }
// }

// module.exports = {
//     signup,
//     signin,
//     deleteUser,
//     updateUser,
//     userData
// } 

// =========================================================================================================================


const jwt = require('jsonwebtoken');
const user = require('../Model/Users.js');
const bcrypt=require('bcryptjs')

// ✅ Signup
const signup = async (req, res) => {
    try {
        const data = req.body;
        if (!data.age || !data.name || !data.email || !data.password) {
            return res.status(400).json({ status: "error", message: "Name, Email, and Password are required" });
        }

        const saltRounds = 10;
        const salt = await bcrypt.genSalt(saltRounds);
        const hashedPassword = await bcrypt.hash(data.password, salt);

        const existingUser = await user.findOne({ email: data.email.toLowerCase().trim() });
        if (existingUser) {
            return res.status(409).json({ message: "User already exists" });
        }

        await user.create({
            name: data.name.trim(),
            email: data.email.toLowerCase().trim(),
            password: hashedPassword,
            age: data.age
        });
        // const newUser=new user({data.name, data.email, data.password, data.age})
        // await user.save()

        return res.status(201).json({ message: "User created successfully" });
    } catch (err) {
        console.error(err.message);
        return res.status(500).json({ message: "Server Error", error: err.message });
    }
};

// ✅ Signin
const signin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and Password are required" });
        }

        // 1. Find user by email only
        const existingUser = await user.findOne({ email: email.toLowerCase().trim() });

        if (!existingUser) {
            return res.status(404).json({ message: "Teacher not found" });
        }

        // 2. Compare entered password with hashed password
        const isMatch = await bcrypt.compare(password, existingUser.password);

        if (!isMatch) {
             return res.status(401).json({ message: "Incorrect credentials" });
        }

        // 3. Generate JWT token
        const secret = 'your_super_secret_key';
        const token = jwt.sign({ teacherID: existingUser._id }, secret, { expiresIn: '1h' });

        return res.status(200).json({ message: "Teacher signed in successfully", token: token });

    } catch (err) {
        console.error(err.message);
        return res.status(500).json({ message: "Server Error", error: err.message });
    }
};


// ✅ Delete User
const deleteUser = async (req, res) => {
    try {
        const email = req.params.email;

        if (!email) {
            return res.status(400).json({ message: "Email is required" });
        }

        const result = await user.findOneAndDelete({ email: email.toLowerCase().trim() });

        if (result) {
            return res.status(200).json({ message: "User deleted successfully", user: result });
        } else {
            return res.status(404).json({ message: "User not found" });
        }

    } catch (err) {
        console.error(err.message);
        return res.status(500).json({ message: "Server Error", error: err.message });
    }
};

// ✅ Update User
const updateUser = async (req, res) => {
    try {
        const { email, name, password, age } = req.body;

        if (!email) {
            return res.status(400).json({ message: "Email is required to update user" });
        }

        const updatedUser = await user.findOneAndUpdate(
            { email: email.toLowerCase().trim() },
            { name, password, age },
            { new: true }
        );

        if (updatedUser) {
            return res.status(200).json({ message: "User updated successfully", user: updatedUser });
        } else {
            return res.status(404).json({ message: "User not found" });
        }
    } catch (err) {
        console.error(err.message);
        return res.status(500).json({ message: "Server Error", error: err.message });
    }
};

// ✅ Get All Users
const userData = async (req, res) => {
    try {
        const users = await user.find({});
        return res.status(200).json(users);
    } catch (err) {
        console.error(err.message);
        return res.status(500).json({ message: "Error fetching users", error: err.message });
    }
};

module.exports = {
    signup,
    signin,
    deleteUser,
    updateUser,
    userData
};
