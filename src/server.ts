import 'dotenv/config';
import express, { NextFunction, Request, Response } from 'express';
import path from 'path';
import products from './routes/products';
import { pool } from './config/db';

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));
app.use('/api/productos', products);
app.get('/api/health', async (_req, res) => {
  await pool.query('SELECT 1');
  res.json({ ok: true });
});
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(500).json({ message: 'Error interno del servidor' });
});
const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`Servidor iniciado en puerto ${port}`));
