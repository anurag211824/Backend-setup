import express from "express"
const app = express()
const port = process.env.PORT

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get("/twitter",(req,res)=>{
    res.send("anurag211824")
})

app.get("/login",(req,res)=>{
    res.send("<h1>Hello Welcome anurag211824</h1>")
   
})

app.get("/youtube",(req,res)=>{
    res.send("chai aur youTube")
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
