const express = require('express');
const ejs = require('ejs');


const app = express();
const PORT = 3030;


//setup ejs
app.set('view engine','ejs');
app.set('views','views');


//create a static folder
app.use(express.static('public'))

const homeRoute=require('./src/router/homeroute')
app.use(homeRoute)



app.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}`);
});
