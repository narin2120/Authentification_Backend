const alllowedOrigins =require("./AllowedOrigins")
const corsOptions ={
    origin:(origin,callback)=>
        {
            if(alllowedOrigins.indexOf(origin)!==-1||!origin ){  //!origin nahiha hadi brk bach tkhalini nkhedm b postman
callback(null,true);

            }else{
                callback(new Error("not allowed by CORS"))
            }
    },
    credentials:true,// obliger bach  server y9bl cookies wala ay banat nb3atheha m3a request
     optionsSuccessStatus:200,
};
module.exports=corsOptions;