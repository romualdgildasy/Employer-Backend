import mongoose from "mongoose";

export const connectDB =(uri:string) => {
    mongoose.connection.on("connect", () =>{
        console.log("Successfully connected to DB")
    } );
    return mongoose.connect(uri)
}