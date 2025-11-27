
   const jwt = require('jsonwebtoken');
  const secretKey = 'your_student_secret_key';

   const studentAuthenticateToken = (req, res, next) => {
       const studentauthHeader = req.headers.authorization;
       const token = studentauthHeader && studentauthHeader.split(' ')[1];

       if (!token) {
           return res.status(401).json({ message: 'Student Authentication token required' });
       }

       jwt.verify(token, secretKey, (err,decoded) => {
           if (err) {
               return res.status(403).json({ message: 'Invalid or expired  Student token' });
           }
           req.studentID = decoded.studentID;
           next();
       });
   };

   module.exports = studentAuthenticateToken;

