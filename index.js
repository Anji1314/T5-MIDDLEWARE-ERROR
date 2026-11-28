import 'dotenv/config';
import express from 'express';

import bukuRoutes from './src/routes/buku.routes.js';
import { logger } from './src/middleware/logger.js';
import { notFound } from './src/middleware/notFound.js';
import { errorHandler } from './src/middleware/errorHandler.js';

const app = express();

app.use(express.json());

// Logger untuk setiap request
app.use(logger);

// Routes
app.use('/buku', bukuRoutes);

app.get('/uji-error-500', (req, res, next) => {
    next(new Error('Simulasi kesalahan internal server'));
});

// Menangani URL tidak dikenal
app.use(notFound);

// Error handler paling akhir
app.use(errorHandler);



app.listen(3000, () => {
    console.log('Server berjalan di http://localhost:3000');
});