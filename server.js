const express = require('express')
const morgan = require('morgan')
const connection=require('./config/db')
const cors = require('cors')
require('dotenv').config()
const limiter = require('./middlewares/ratelimit')
const app = express();
const port = process.env.PORT || 3000

//routes
let productrouter = require('./routes/productroutes')
let userrouter = require('./routes/userroutes')

//Middleware that continuously parses incoming requests with JSON payloads and is based on body-parser.
app.use(express.json());
//Middleware that used for logging.
app.use(morgan('combined'));
//cors is a node.js package for providing a connect between the frontend and backend.
app.use(cors())
//Middleware that limits repeated requests to public APIs and/or endpoints such as password reset.
app.use(limiter)
app.use('/',productrouter)
app.use('/api',userrouter)

app.get('/',(req,res)=>{
    res.status(200).json({msg:'SERVER IS ACTIVE 🟢'});
});

const startServer = async () => {
    await connection();

    app.listen(port, () => {
        console.log(`Server is Running at ${port}`);
    });
};

startServer();