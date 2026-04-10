const express = require("express");
const app = express();

app.get("/",(req,res)=>{
    res.end("logn feature added");
})

app.listen(3000,()=>{
    console.log(`Server running at http://localhost:3000`);
})

