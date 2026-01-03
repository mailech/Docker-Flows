console.log("Started the server");
const express = require('express');
const app = express();

let port = 4000;

app.listen(port,()=>{
   console.log("Connected successfully to the server at porttttt "+port);
})

app.get('/',(req,res)=>{
   res.status(200).send("Perfectly sent from server.js")
})

app.get('/news',(req,res)=>{
   res.status(200).send("New Route added in server.js")
})