import Joi from 'joi';
import { AppError } from '../utils/AppError.js';

const schemaBuku = Joi.object({
    judul: Joi.string().min(3).max(100).required(),
    penulis: Joi.string().min(3).required(),
    tahun: Joi.number().integer().min(1900).max(2026).required(),
    stok: Joi.number().integer().min(0).max(100).default(1),
    kategori: Joi.string()
        .valid('novel', 'sains', 'sejarah', 'agama')
        .required()
});

export function validasiBuku(req, res, next) {
    const { error, value } = schemaBuku.validate(req.body, {
        abortEarly: false,
        convert: true
    });

    if (error) {
        const pesan = error.details
            .map(detail => detail.message)
            .join(', ');

        return next(
            new AppError(
                422,
                'VALIDATION_ERROR',
                pesan
            )
        );
    }

    req.body = value;
    next();
}