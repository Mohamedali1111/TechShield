const jwt = require('jsonwebtoken');
require('dotenv').config({ path: __dirname + '/../.env' });

const path=require("path")
const fs=require("fs")




// Middleware to verify JWT and pass the user data to the next function
function verifyToken(req, res, next) {
    const secretKey =process.env.SecretKey;
  const token = req.headers['authorization']?.split(' ')[1]; 

  
  if (!token) {
    return res.status(403).json({ message: 'No token provided' });
  }


  jwt.verify(token, secretKey, (err, decoded) => {
    if (err) {
   console.log(`${err.name} - ${err.message}`)
      return res.status(401).json({ message: 'Invalid or expired token' });
    }

    
    req.user = decoded;

    
    next();
  });
}

function updateEnvVariable(key, value) {
    const envPath = path.resolve(__dirname+'/../.env');
    let envFile = fs.readFileSync(envPath, 'utf-8');
  
    const regex = new RegExp(`^${key}=.*`, 'm');
  
    if (envFile.match(regex)) {
      // Replace existing key
      envFile = envFile.replace(regex, `${key}=${value}`);
      
    } else {
      // Add new key
      envFile += `\n${key}=${value}`;
     
    }
  
    fs.writeFileSync(envPath, envFile);
  }
module.exports={
    verifyToken,
    updateEnvVariable
}