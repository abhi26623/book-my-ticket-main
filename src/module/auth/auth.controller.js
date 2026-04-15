import * as authService from "./auth.service.js"
import ApiResponse from "../../common/utils/api_response.js"


const register = async (req, res) => {
    const user = await authService.register(req.body);
    ApiResponse.created(res, "User registered successfully", user)
}

const login = async (req, res) => {
    const tokens = await authService.login(req.body);
    ApiResponse.ok(res, "User logged in successfully", tokens)
}

const refresh = async (req, res) => {
    const { refreshToken } = req.body;
    const tokens = await authService.refresh(refreshToken);
    ApiResponse.ok(res, "Tokens refreshed successfully", tokens)
}

const logout = async (req, res) => {
    await authService.logout(req.user.id);
    ApiResponse.noContent(res)
}


export { register, login, refresh, logout }