const express = require('express');
const app = express();

const port = 4000;
app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
})

app.get('/apple',(req,res)=>{
    res.send({
        name:'apple',
        color:'red',
        price:100

})
})
app.get('/banana',(req,res)=>{
    res.send('this is banana path');
})
app.get('/*splat',(req,res)=>{
    res.status(404).send('you hit wrong path');
});