import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
  try {
    const result = await pool.query(`
      SELECT DISTINCT m.id, m.name
      FROM makes m
      JOIN models mo ON m.id = mo.make_id
      ORDER BY m.name
    `);
    
    return NextResponse.json(result.rows);
  } catch (error) {
    console.error('Error fetching makes:', error);
    return NextResponse.json({ error: 'Failed to fetch makes' }, { status: 500 });
  }
}

