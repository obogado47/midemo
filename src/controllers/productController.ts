import { Request, Response } from 'express';
import { ResultSetHeader, RowDataPacket } from 'mysql2';
import { pool } from '../config/db';

interface Product extends RowDataPacket {
  id: number; nombre: string; descripcion: string | null; codigo: string;
  costo: number; precio: number; stock: number;
}

const valid = (b: any) => b.nombre?.trim() && b.codigo?.trim() && Number(b.costo) >= 0 && Number(b.precio) >= 0 && Number(b.stock) >= 0;

export async function listProducts(_req: Request, res: Response) {
  const [rows] = await pool.query<Product[]>('SELECT id,nombre,descripcion,codigo,costo,precio,stock FROM productos ORDER BY id DESC');
  res.json(rows);
}
export async function getProduct(req: Request, res: Response) {
  const [rows] = await pool.query<Product[]>('SELECT id,nombre,descripcion,codigo,costo,precio,stock FROM productos WHERE id=?', [req.params.id]);
  if (!rows.length) return res.status(404).json({ message: 'Producto no encontrado' });
  res.json(rows[0]);
}
export async function createProduct(req: Request, res: Response) {
  if (!valid(req.body)) return res.status(400).json({ message: 'Complete nombre, codigo, costo, precio y stock con valores validos.' });
  try {
    const { nombre, descripcion = null, codigo, costo, precio, stock } = req.body;
    const [r] = await pool.execute<ResultSetHeader>('INSERT INTO productos(nombre,descripcion,codigo,costo,precio,stock) VALUES(?,?,?,?,?,?)', [nombre.trim(), descripcion || null, codigo.trim(), costo, precio, stock]);
    res.status(201).json({ id: r.insertId });
  } catch (e: any) {
    if (e.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: 'El codigo ya existe.' });
    throw e;
  }
}
export async function updateProduct(req: Request, res: Response) {
  if (!valid(req.body)) return res.status(400).json({ message: 'Datos invalidos.' });
  try {
    const { nombre, descripcion = null, codigo, costo, precio, stock } = req.body;
    const [r] = await pool.execute<ResultSetHeader>('UPDATE productos SET nombre=?,descripcion=?,codigo=?,costo=?,precio=?,stock=? WHERE id=?', [nombre.trim(), descripcion || null, codigo.trim(), costo, precio, stock, req.params.id]);
    if (!r.affectedRows) return res.status(404).json({ message: 'Producto no encontrado' });
    res.json({ message: 'Producto actualizado' });
  } catch (e: any) {
    if (e.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: 'El codigo ya existe.' });
    throw e;
  }
}
export async function deleteProduct(req: Request, res: Response) {
  const [r] = await pool.execute<ResultSetHeader>('DELETE FROM productos WHERE id=?', [req.params.id]);
  if (!r.affectedRows) return res.status(404).json({ message: 'Producto no encontrado' });
  res.status(204).send();
}
