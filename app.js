require('dotenv').config();
const express = require('express')
const app = express()
const port = process.env.port
const mongoose = require('mongoose');
const authRoutes = require('./routes/auth')
const mainRoutes = require('./routes/mainroutes')
const PhishingRoute = require('./routes/phishing')
const MalwareRoute = require('./routes/malware');
const session = require('express-session');
const crypto = require('crypto');
const path = require('path');
const simulationModel = require('./Models/PhishingSimulation')
const sqlsimulationRoute = require('./routes/Sql_injection')
const userRoute=require("./routes/UserProfileRoutes/main")
const adminRoute=require("./routes/Admin")
const badgeRoutes = require('./Routes/badgeRoutes');
const cors = require('cors');
const jwtController = require("./middlewares/JwtVerif")


const sqlInjectionAssessmentRoutes = require('./routes/sqlInjectionAssessment');
// Generate a secure random secret key
const secretKey = crypto.randomBytes(64).toString('hex');
jwtController.updateEnvVariable('SecretKey',secretKey);


app.use(session({
  secret: secretKey,
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 12 * 60 * 60 * 1000,
    httpOnly: true,
    sameSite: 'lax', // or 'none' if secure is true
    secure: false    // true only with HTTPS
  }
}));

app.use(cors({
  origin: function (origin, callback) {
    callback(null, true); // Accept all origins, including null or file://
  },
  credentials: true
}));

app.use((req, res, next) => {
  // If a user is signed in, attach it to res.locals; otherwise, set it to null.
  res.locals.user = req.session.user || null;
  next();
});

//MiddleWare 
app.use(express.json({ limit: '10mb' }));//allow large payloads 

//serve static files 
app.use(express.static('public', {
  setHeaders: (res, path) => {
    if (path.endsWith('.js')) {
      res.set('Content-Type', 'application/javascript');
    }
  }
}));

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

//auth route 
app.use('/auth', authRoutes);

//main route
app.use('/home', mainRoutes)

//phishing simulation route 
app.use('/SimulatePhishing', PhishingRoute)

//sql simulation route 
app.use('/sqlsimulation', sqlsimulationRoute)

app.use('/sqlinjection', sqlInjectionAssessmentRoutes);
//admin route 
app.use("/admin",adminRoute)

// Badge routes
app.use('/', badgeRoutes);

const faqRoutes = require('./routes/faqRoutes');
app.use('/help', faqRoutes);

//Malware route 
app.use('/Simulatemalware', MalwareRoute);

//userRoute
app.use("/user",userRoute);


app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'views', '4042.html'));
});


main().catch(err => console.log(err));

async function main() {
  await mongoose.connect(process.env.MONGODB_URL)
    .then(() => {
      app.listen(port, () => {
        console.log(`data base connected and server is working on http://localhost:${port}/home`);
      })


    })
    .catch((err) => {
        console.log(err);
      }

    )


}