import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true
    },
    room : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Room",
        required : true
    },
    checkIn : {
        type : Date,
        required : true
    },
    checkOut : {
        type : Date,
        required : true
    },
    totalPrice : {
        type : Number,
        required : true
    },
    nights : {
        type : Number,
        required : true
    },
    guests : {
        type : Number ,
        required : true,
        min : 1
    },
    status : {
        type : String,
        enum : ["pending" , "confirmed" , "cancelled" , "completed"],
        default : "pending"
    }
} , { timestamps : true})

export default mongoose.model("Booking" , bookingSchema)