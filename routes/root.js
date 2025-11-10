const express = require("express");
const router = express.Router()
const path = require("path")
//console.log(path.join(__dirname,"..","views","index.html"));// dirname ytb3lk path lirani fih 
/*router.get("/",(req,res)=>{
    res.send("narin")

}) ;*/
 router.get("/",(req,res)=>{
     res.sendFile(path.join(__dirname,"..","views","index.html"))

}) ;
 
module.exports=router;