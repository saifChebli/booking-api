import mongoose from "mongoose";



const roomSchema = new mongoose.Schema({
    name : {
        type : String ,
        required : true
    },
    description : {
        type : String ,
        required : true
    },
    roomNumber : {
        type : Number,
        required : true,
        min : 1
    },
    pricePerNight : {
        type : Number,
        required : true,
        min : 0
    },
    status : {
        type : String,
        enum : ["available" , "inactive" , "maintenance"],
        default : "available"
    }
    
},{timestamps : true})

export default mongoose.model("Room" , roomSchema)