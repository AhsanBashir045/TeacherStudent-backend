const express=require("express");
const app=express();
app.use(express.json());
const port = 5000;

const connectDB=require('./database.js');
connectDB();

const userroute=require("./routes/userroute.js");
app.use('/user',userroute);

const Stud=require("./routes/studentroute.js");
app.use('/student', Stud);

const courses=require("./routes/courseroute.js");
app.use('/studentcourses', courses);


app.listen(port,()=>{
    console.log("server is listening at the port ",port);
});
