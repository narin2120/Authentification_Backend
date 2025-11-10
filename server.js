require("dotenv").config();
const express = require("express");
const app = express();
const connectDB = require("./config/dbConnect");
const mongoose = require("mongoose");
const cors =require("cors");
const cookieParser =require("cookie-parser");
const corsOptions = require("./config/corsOptions");
const PORT =  process.env.PORT || 5000
connectDB()
const path = require("path")

/*app.use(cors({
    //origine:true ===> m3naha ay windo frontend y9dr yosl llbackend sama mandirohache
    origine:["http:/localhost:3000"]// n9dro nzido cockiers fiha

}))*/
app.use(cors(corsOptions))
app.use(cookieParser())
app.use(express.json())


/*app.get("/",(req,res)=>{//fonction hiya midllewer
   res.send("hi narin -_-")
})*/
app.use('/', require('./routes/root'));
app.use('/auth', require('./routes/AuthRoutes'));
app.use('/users', require('./routes/usersRoute'));

app.use("/",express.static(path.join(__dirname,"public",'')))
app.use((req, res) => {
  res.status(404);
  if (req.accepts('html')) {
    res.sendFile(path.join(__dirname, 'views', '404.html'));
  } else if (req.accepts('json')) {
    res.json({ message: '404 Not Found' });
  } else {
    res.type('txt').send('404 Not Found');
  }
});


mongoose.connection.once("open",()=>{
   console.log("connection to MongoDB") 
})
app.listen(PORT,()=>{
    console.log('server run on 5000')
})
mongoose.connection.on("error",(err)=>{
    console.log(err);

})