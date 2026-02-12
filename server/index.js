const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
dotenv.config();

const app = express();
app.use(cors(
    {
        origin: ["http://localhost:5173"]
    }
))

const MONGO_URL = process.env.MONGO_URL;



app.get('/', (req, res) => {
    res.json(
        {
            msg: "Hello Everyone",
            status: 1
        }
    )
})

mongoose.connect(MONGO_URL).then(
    () => {
        console.log("Mongodb is connected")
    }
).catch(
    (err) => {
        console.log("Error: ", err);
    }
)

app.listen(3000, () => {
    console.log("Server is connected")
})