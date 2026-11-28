
import { buku } from '../data/buku.js';
import { AppError } from '../utils/AppError.js';

// Mengambil semua buku atau memfilter berdasarkan kategori
export async function daftarBuku(kategori) {
    if (!kategori) {
        return buku;
    }

    return buku.filter(
        b => b.kategori.toLowerCase() === kategori.toLowerCase()
    );
}

// Mencari buku berdasarkan ID
export async function cariBuku(id) {
    const data = buku.find(b => b.id === id);

    if (!data) {
        throw new AppError(
            404,
            'NOT_FOUND',
            `Buku dengan id ${id} tidak ditemukan`
        );
    }

    return data;
}

// Menambahkan buku baru
export async function tambahBuku(data) {
    const judulDuplikat = buku.some(
        b => b.judul.toLowerCase() === data.judul.toLowerCase()
    );

    if (judulDuplikat) {
        throw new AppError(
            409,
            'JUDUL_DUPLIKAT',
            'Judul buku sudah tersedia'
        );
    }

    const bukuBaru = {
        id: Date.now(),
        ...data
    };

    buku.push(bukuBaru);

    return bukuBaru;
}

// Menghapus buku berdasarkan ID
export async function hapusBuku(id) {
    const index = buku.findIndex(b => b.id === id);

    if (index === -1) {
        throw new AppError(
            404,
            'NOT_FOUND',
            `Buku dengan id ${id} tidak ditemukan`
        );
    }

    buku.splice(index, 1);
}

export async function ubahBuku(id, data) {
    const index = buku.findIndex(item => item.id === Number(id));

    if (index === -1) {
        throw new AppError(
            404,
            'NOT_FOUND',
            `Buku dengan ID ${id} tidak ditemukan`
        );
    }

    const judulDuplikat = buku.some(
        item =>
            item.id !== Number(id) &&
            item.judul.toLowerCase() === data.judul.toLowerCase()
    );

    if (judulDuplikat) {
        throw new AppError(
            409,
            'JUDUL_DUPLIKAT',
            'Judul buku sudah digunakan'
        );
    }

    buku[index] = {
        id: buku[index].id,
        ...data
    };

    return buku[index];
}