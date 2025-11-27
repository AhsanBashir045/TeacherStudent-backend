// function signinMiddleware(req, res, next) {
//     let RequestData = req.body;

//     const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
//     const isValidemail=regex.test(RequestData.Email);
//     if(isValidemail){
//         next();
//     }
//     else{
//         return res.send("Invalid Email")
//     }
// }

const signinMiddleware = (req, res, next)=> {
    const RequestData = req.body;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!RequestData.email || !emailRegex.test(RequestData.email)) {
        return res.status(400).json({
            success: false,
            message: "Invalid or missing email address"
        });
    }
    next();
}


module.exports = signinMiddleware;