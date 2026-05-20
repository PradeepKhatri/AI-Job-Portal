import cors from 'cors';
import express from 'express'
import dotenv from 'dotenv'
import connectDB from './config/db.js'

dotenv.config();

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({message: "Server Running"});
})

app.listen(process.env.PORT, () => {
    console.log(`Server is running on Port ${process.env.PORT}`);
})