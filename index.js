import express from 'express'

const backend = express()

backend.get("/", (req,res)=>{
    res.status(404).send("Hello")
})

backend.listen(4321, ()=>{
    console.log('Server is running on http://localhost:4321')
})