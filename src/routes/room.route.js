import express from 'express'
import { createRoom, deleteRoom, getRoomById, getRooms, updateRoom } from '../controllers/room.controller.js'


const router = express.Router()


// POST - CREATE ROOM
router.post('/rooms' , createRoom)

// GET - GET ALL ROOMS
router.get('/rooms' , getRooms)

// GET - GET SINGLE ROOM
router.get("/rooms/:roomId" , getRoomById)

// PUT - UPDATE ROOM
router.put("/rooms/:roomId" , updateRoom)

// DELETE - DELETE ROOM
router.delete("/rooms/:roomId" , deleteRoom)


export default router