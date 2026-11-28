export function errorHandler(err, req, res, next) {
    const status = err.status || 500;
    const kode = err.code || 'INTERNAL_SERVER_ERROR';
    const pesan = err.message || 'Terjadi kesalahan pada server';

    res.status(status).json({
        error: {
            pesan,
            kode
        }
    });
}