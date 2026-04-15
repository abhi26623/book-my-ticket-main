import Joi from "joi";
import BaseDto from "../../../common/Dto/base_dto.js";

class LoginDto extends BaseDto{
    static schema = Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().required().min(8).message("Password must be at least 8 characters long"),
    })
    }

export default LoginDto;