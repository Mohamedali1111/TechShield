const express = require('express')
const app = express()
const port = 3000
const mongoose = require('mongoose');

app.get('/', (req, res) => {
  res.send('Hello World!')
})

// app.listen(port, () => {
//   console.log(`http://localhost:${port}/`)
// })

main().catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb+srv://MohamedAli:vWCbEcaVCWK7Efy4@techshield.35slo.mongodb.net/?retryWrites=true&w=majority&appName=TechShield')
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