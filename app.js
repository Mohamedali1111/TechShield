
require('dotenv').config(); 
const express = require('express')
const app = express()
const port = process.env.port
const mongoose = require('mongoose');
const authRoutes = require ('./routes/auth')
const mainRoutes= require('./routes/mainroutes')


//MiddleWare 
app.use(express.json()); 

//serve static files 
app.use(express.static('public'));

//auth route 
app.use('/auth', authRoutes); 

//mainroute
app.use('/home',mainRoutes)





main().catch(err => console.log(err));

async function main() {
  await mongoose.connect(process.env.MONGODB_URL)
  .then(()=>{
    app.listen(port, () => {
        console.log(`data base connected and server is working on http://localhost:${port}/`)
      })


  })
  .catch((err)=>{
    console.log(err);
  }

  )


}