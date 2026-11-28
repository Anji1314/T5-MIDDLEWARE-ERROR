
import {
    daftarBuku,
    cariBuku,
    tambahBuku,
    hapusBuku,
    ubahBuku
} from '../services/buku.service.js';

// GET /buku
export async function getSemuaBuku(req, res, next) {
    try {
        const data = await daftarBuku(req.query.kategori);
        res.status(200).json({
            data,
            meta: {
                total: data.length
            }
        });
    } catch (error) {
        next(error);
    }
}

// GET /buku/:id
export async function getBukuById(req, res, next) {
    try {
        const data = await cariBuku(Number(req.params.id));
        res.status(200).json({ data });
    } catch (error) {
        next(error);
    }
}

// POST /buku
export async function postBuku(req, res, next) {
    try {
        const data = await tambahBuku(req.body);
        res.status(201).json({
            message: 'Buku berhasil ditambahkan',
            data
        });
    } catch (error) {
        next(error);
    }
}

// DELETE /buku/:id
export async function deleteBuku(req, res, next) {
    try {
        await hapusBuku(Number(req.params.id));
        res.status(204).send();
    } catch (error) {
        next(error);
    }
}

export async function putBuku(req, res, next) {
    try {
        const bukuDiperbarui = await ubahBuku(
            req.params.id,
            req.body
        );

        res.status(200).json({
            pesan: 'Buku berhasil diperbarui',
            data: bukuDiperbarui
        });
    } catch (error) {
        next(error);
    }
}