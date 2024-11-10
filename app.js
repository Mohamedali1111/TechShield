
require('dotenv').config(); 
const express = require('express')
const app = express()
const port = process.env.port
const mongoose = require('mongoose');

app.get('/', (req, res) => {
  res.send('Hello World!')
})

// app.listen(port, () => {
//   console.log(`http://localhost:${port}/`)
// })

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