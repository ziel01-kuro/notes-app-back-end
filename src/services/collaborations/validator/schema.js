import Joi from "joi";

export const colabPayloadSchema = Joi.object({
    noteId: Joi.string().required(),
    userId: Joi.string().required(),
});

export const colabDeletePayloadSchema = Joi.object({
    noteId: Joi.string().required(),
    userId: Joi.string().required(),
})