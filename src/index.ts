import express from 'express'
import { userRouter } from './users/user.route';
import { errorHandler } from './error.middleware';
import { connectDB } from './db';


const main = async (config:{
    PORT: number,
    DB_URI:string
}) => {
    //EXTRACATION
    const {PORT,DB_URI} = config
    await connectDB(DB_URI)
    const app = express();

    app.use(express.json());

    app.use("/users", userRouter);

    app.use(errorHandler)
    app.listen(PORT, ()=>{
    console.log("Server started  and listen  on port", PORT)
    });

    }

const PORT =3000;
const DB_URI = 'mongodb://127.0.0.1:27017/test_db';
const config = {PORT,DB_URI};
//boostrap
main(config);


