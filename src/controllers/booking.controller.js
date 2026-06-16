import Booking from "../models/Booking.js";
import Room from "../models/Room.js";

export const createBooking = async (req, res) => {
  try {
    const userId = req.user.id; // access to the authenticated user
    const { roomId, checkIn, checkOut, guests, nights } = req.body;

    // Check Room
    const room = await Room.findById(roomId);

    if (!room) return res.status(404).json({ message: "Room not found" });

    if (room.status !== "available")
      return res.status(400).json({ message: "Room is not available" });

    // Check Date (checkIn / checkOut)

    const startDate = new Date(checkIn);
    const endDate = new Date(checkOut);

    if (startDate >= endDate)
      return res
        .status(400)
        .json({ message: "Check out must be after check-in" });

    const totalPrice = nights * room.pricePerNight;

    const booking = await Booking.create({
      user: userId,
      room: roomId,
      checkIn: startDate,
      checkOut: endDate,
      nights,
      totalPrice,
      guests,
    });

    res.status(201).json({success : true , message : "Booking created successfully" , booking})
  } catch (error) {
    res.status(500).json({message : "Internal server error"})
  }
};

export const getMyBookings = async (req, res) => {
  try {
    const userId = req.user.id

    const bookings = await Booking.find({ user : userId}).populate("room")

    res.status(200).json({success : true , bookings})
  } catch (error) {
    res.status(500).json({message : "Internal server error"})
  }
};

export const cancelBooking = async (req, res) => {
  try {
      const { bookingId } = req.params
        const userId = req.user.id

        const booking = await Booking.findOne({_id : bookingId , user : userId})

        if(!booking) return res.status(404).json({message : "Booking not found"})

        if(booking.status === "cancelled") return res.status(400).json({message : "Booking already cancelled"})

        booking.status = "cancelled"

        await booking.save()

        res.status(200).json({success : true , message : "Booking cancelled successfully" , booking})
  } catch (error) {
    res.status(500).json({message : "Internal server error"})
  }
};

export const getAllBookings = async (req, res) => {
  try {
     const bookings = await Booking.find()

     res.status(200).json(bookings)
  } catch (error) {
    res.status(500).json({message : "Internal server error"})
  }
};

export const updateBookingStatus = async (req, res) => {
  try {
    const { bookingId } = req.params
    const { status } = req.body

    const booking = await Booking.findById(bookingId)

    if(!booking) return res.status(404).json({message : "Booking not found"})

    booking.status = status

    await booking.save()

    res.status(200).json({success : true , booking})
  } catch (error) {
    res.status(500).json({message : "Internal server error"})
  }
};
