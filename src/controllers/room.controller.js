import Room from "../models/Room.js";


export const createRoom = async (req , res) => {
    try {
        const { name , description , roomNumber , pricePerNight } = req.body

        const existingRoom = await Room.findOne({roomNumber})

        if(existingRoom) return res.status(400).json({message : "Room number already exists"})

        const room = await Room.create({ name , description , roomNumber , pricePerNight })

        res.status(201).json({success : true , message : 'Room created successfully' , room})
    } catch (error) {
        res.status(500).json({message : "Internal server error"})
    }
}

export const getRooms = async (req , res) => {
    try {
        const rooms = await Room.find()

        res.status(200).json({success :true , rooms})
    } catch (error) {
         res.status(500).json({message : "Internal server error"})
    }
}

export const getRoomById = async (req , res) => {
    try {
        const { roomId } = req.params
        
        const room = await Room.findById(roomId)

        if (!room) return res.status(404).json({message : "Room not found"})

        res.status(200).json({success : true , room})
    } catch (error) {
        res.status(500).json({message : "Internal server error"})
    }
}

export const updateRoom = async (req , res) => {
    try {
        const { name , description , roomNumber , pricePerNight } = req.body
        const { roomId } = req.params

        const room = await Room.findByIdAndUpdate(roomId , { name , description , roomNumber , pricePerNight } , { new : true })
        
        if(!room) return res.status(404).json({message : "Room not found"})

        res.status(200).json({success : true , room})
    } catch (error) {
         res.status(500).json({message : "Internal server error"})
    }
}

export const deleteRoom = async (req , res) => {
    try {
        const { roomId } = req.params

        const room = await Room.findByIdAndDelete(roomId)

        if (!room) return res.status(404).json({message : "Room not found"})

        res.status(200).json({success : true , message : "Room deleted successfully"})
    } catch (error) {
         res.status(500).json({message : "Internal server error"})
    }
}