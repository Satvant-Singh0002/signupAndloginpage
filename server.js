const express = require('express');
const app = express();

const signupRoutes=require('./routes/signupRoute');
const db = require('./utils/db.connection');
const signupModel=require('./model/signupModel');
app.use(express.json());
const cors = require('cors');
app.use(cors());
app.use('/user',signupRoutes);

db.sync({alter:true}).then(()=>{
    const port = 8080;
app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
})

}).catch((error)=>{
console.log(error);
})