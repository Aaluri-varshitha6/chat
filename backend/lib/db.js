import mongoose from 'mongoose'

//ufunction to connect the mongodb database

export const connectDB = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDb Connected Successfully")
        
    } catch (error) {
        console.log(error);
        process.exit();
        
    }

}