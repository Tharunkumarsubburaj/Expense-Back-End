const express = require('express');
const app = express();
const createDB = require('./config/db');
const useRouters = require('./routers/userRouters');
require('dotenv').config();
const  cors = require('cors');
createDB();
app.use(cors());
app.use(express.json());

app.use('/api',useRouters);

const port = process.env.port;
app.listen(port , () => {
    console.log(`Server running in https://localhost:${port}`);
    
})

