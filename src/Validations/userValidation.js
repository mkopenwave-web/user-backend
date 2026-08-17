const Joi = require("joi");

const createUserSchema = Joi.object({
    name: Joi.string()
        .min(2)
        .max(50)
        .required(),

    email: Joi.string()
        .email()
        .required(),

    age: Joi.number()
        .integer()
        .min(1)
        .required(),

    password: Joi.string()
        .min(8)
        .required()
});

module.exports = {
    createUserSchema
};