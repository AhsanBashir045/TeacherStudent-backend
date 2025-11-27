
   const jwt = require('jsonwebtoken');
   const secretKey = 'your_super_secret_key'; // Get from environment variables

   const authenticateToken = (req, res, next) => {
       const authHeader = req.headers.authorization;
       const token = authHeader && authHeader.split(' ')[1];

       if (!token) {
           return res.status(401).json({ message: 'Authentication token required' });
       }

       jwt.verify(token, secretKey, (err,decoded) => {
           if (err) {
               return res.status(403).json({ message: 'Invalid or expired token' });
           }
           req.teacherID = decoded.teacherID;// Attach user data to the request
           next();
       });
   };

   module.exports = authenticateToken;

