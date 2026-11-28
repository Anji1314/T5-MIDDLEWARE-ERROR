
import { timingSafeEqual } from 'node:crypto';
import { AppError } from '../utils/AppError.js';

export function cekApiKey(req, res, next) {
    const apiKey = req.get('x-api-key');
    const expectedApiKey = process.env.API_KEY;

    if (!apiKey || !expectedApiKey) {
        return next(
            new AppError(
                401,
                'API_KEY_TIDAK_VALID',
                'API key tidak valid atau tidak disertakan'
            )
        );
    }

    const keyBuffer = Buffer.from(apiKey);
    const expectedBuffer = Buffer.from(expectedApiKey);

    if (
        keyBuffer.length !== expectedBuffer.length ||
        !timingSafeEqual(keyBuffer, expectedBuffer)
    ) {
        return next(
            new AppError(
                401,
                'API_KEY_TIDAK_VALID',
                'API key tidak valid atau tidak disertakan'
            )
        );
    }

    next();
}
