import pool from "../../common/conf/db_conn.js";
import ApiError from "../../common/utils/api_error.js";

const getAllSeats = async () => {
    const result = await pool.query("SELECT * FROM seats ORDER BY id");
    return result.rows;
};

const bookSeat = async (seatId, userId) => {
    const conn = await pool.connect();
    try {
        await conn.query("BEGIN");

        // Check if seat exists and is not booked (FOR UPDATE locks the row)
        const checkSql = "SELECT * FROM seats WHERE id = $1 AND isbooked = 0 FOR UPDATE";
        const result = await conn.query(checkSql, [seatId]);

        if (result.rowCount === 0) {
            await conn.query("ROLLBACK");
            throw ApiError.conflict("Seat is already booked or does not exist");
        }

        // Book the seat with the authenticated user's ID
        const updateSql = "UPDATE seats SET isbooked = 1, user_id = $2 WHERE id = $1 RETURNING *";
        const updateResult = await conn.query(updateSql, [seatId, userId]);

        await conn.query("COMMIT");

        return updateResult.rows[0];
    } catch (err) {
        await conn.query("ROLLBACK");
        throw err;
    } finally {
        conn.release();
    }
};

export { getAllSeats, bookSeat };
