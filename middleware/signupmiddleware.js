//Email
const emailValidation = (req, res, next)=> {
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


//password

const validatePassword= (req, res, next)=>{
    const RequestData = req.body;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,14}$/;
    if (!RequestData.password || !passwordRegex.test(RequestData.password)) {
        return res.status(400).json({
            success: false,
            message: "Password must be 8-14 chars, with letters, numbers & special char"
        });
    }
    next();
}


module.exports = [emailValidation,validatePassword];