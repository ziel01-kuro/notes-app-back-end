import Joi from "joi";

export const noteCreateSchema = Joi.object({
    title: Joi.string().required().max(50),
    body: Joi.string().required(),
    tags: Joi.array().items(Joi.string()).required(),
});

export const noteUpdateSchema = Joi.object({
    title: Joi.string().required().max(50),
    body: Joi.string().required(),
    tags: Joi.array().items(Joi.string()).required(),
});

export const noteQuerySchema = Joi.object({
    title: Joi.string().empty()
})