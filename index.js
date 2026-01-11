require('dotenv').config()

const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

/*
syntax is like 
app.get(path, callback [, callback ...])
Docs : https://expressjs.com/en/4x/api.html#app.get.method

}) 
*/

app.get('/twitter', (req, res)=>{
    res.send("<h1>Soham Saha Twitter</h1>")
})

/*
syntax is like 
app.listen(path, [callback])
Docs : https://expressjs.com/en/4x/api.html#app.listen

}) 
*/

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
