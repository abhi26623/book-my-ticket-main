import pool from "../../common/conf/db_conn.js";
import ApiError from "../../common/utils/api_error.js";
import bcrypt from "bcrypt";
import crypto from "crypto";
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from "../../common/utils/jwt.utils.js";



const hashToken = (token) =>
    crypto.createHash("sha256").update(token).digest("hex");




const register = async ({ name, email, password }) => {
    const existingQuery = "SELECT email FROM users WHERE email = $1";
    const existing = await pool.query(existingQuery, [email]);
    if (existing.rowCount > 0) {
        throw ApiError.conflict("User already exists")
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const create = "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email"
    const newUser = await pool.query(create, [name, email, hashedPassword])

    return newUser.rows[0]

}

const login = async ({ email, password }) => {
    const query = "select * from users where email =$1"
    const user = await pool.query(query, [email])

    if (user.rowCount === 0) {
        throw ApiError.notFound("User not found")
    }

    const validpassword = await bcrypt.compare(password, user.rows[0].password)

    if (!validpassword) {
        throw ApiError.unauthorized("Invalid password")
    }

    const accessToken = generateAccessToken({ id: user.rows[0].id })
    const refreshToken = generateRefreshToken({ id: user.rows[0].id })

    // ✅ Hash and SAVE to DB (not just assign to local object)
    const hashed = hashToken(refreshToken);
    await pool.query(
        "UPDATE users SET refresh_token = $1 WHERE id = $2",
        [hashed, user.rows[0].id]
    );

    return { accessToken, refreshToken }

}


const refresh = async (token) => {

    if (!token) throw ApiError.unauthorized("Refresh token missing");
    const decoded = verifyRefreshToken(token);
    const user = await pool.query("SELECT * FROM users WHERE id = $1", [decoded.id]);
    if (user.rowCount === 0) {
        throw ApiError.notFound("User not found")
    }
    const accessToken = generateAccessToken({ id: user.rows[0].id })
    const refreshToken = generateRefreshToken({ id: user.rows[0].id })
    const hashed = hashToken(refreshToken);
    await pool.query(
        "UPDATE users SET refresh_token = $1 WHERE id = $2",
        [hashed, user.rows[0].id]
    );
    return { accessToken, refreshToken }
}


const logout = async (userId) => {
    await pool.query("UPDATE users SET refresh_token = NULL WHERE id = $1", [userId]);
}


export { register, login, refresh, logout }
