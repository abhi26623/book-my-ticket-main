import Joi from 'joi'

class BaseDto{
    static schema =Joi.object({})

    static validate(data){
        const {value , error} =this.schema.validate(data,{
            abortEarly :false,
            stripUnknown : true
        })
        if (error){
            const errors=error.details.map((e)=>e.message)

            return {value: null , errors}
        }

        else return {value, errors: null}
    }
}


export default BaseDto