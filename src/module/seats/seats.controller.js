import * as seatsService from "./seats.service.js";
import ApiResponse from "../../common/utils/api_response.js";

const getAllSeats = async (req, res) => {
    const seats = await seatsService.getAllSeats();
    ApiResponse.ok(res, "Seats fetched successfully", seats);
};

const bookSeat = async (req, res) => {
    const seatId = req.params.id;
    const userId = req.user.id; // comes from authenticate middleware (JWT)
    const result = await seatsService.bookSeat(seatId, userId);
    ApiResponse.ok(res, "Seat booked successfully", result);
};

export { getAllSeats, bookSeat };
