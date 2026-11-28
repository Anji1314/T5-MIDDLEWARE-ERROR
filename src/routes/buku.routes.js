import express from 'express';

import { cekApiKey } from '../middleware/cekApiKey.js';
import { validasiBuku } from '../validators/validasiBuku.js';

import {
    getSemuaBuku,
    getBukuById,
    postBuku,
    deleteBuku,
    putBuku
} from '../controllers/buku.controller.js';

const router = express.Router();

// GET /buku
router.get('/', getSemuaBuku);

// GET /buku/:id
router.get('/:id', getBukuById);

// POST /buku
router.post('/', cekApiKey, validasiBuku, postBuku);

router.put('/:id', cekApiKey, validasiBuku, putBuku);

// DELETE /buku/:id
router.delete('/:id', cekApiKey, deleteBuku);

export default router;