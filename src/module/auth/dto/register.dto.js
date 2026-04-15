import Joi from "joi";
import BaseDto from "../../../common/Dto/base_dto.js";

class RegisterDto extends BaseDto{
    static schema = Joi.object({
        name: Joi.string().required().min(2).message("Name must be at least 2 characters long"),
        email: Joi.string().email().required(),
        password: Joi.string().required().min(8).message("Password must be at least 8 characters long"),
    })
    }

export default RegisterDto;