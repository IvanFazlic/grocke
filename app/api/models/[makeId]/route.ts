import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ makeId: string }> }
) {
  try {
    const { makeId } = await params;
    
    const result = await pool.query(`
      SELECT DISTINCT mo.id, mo.name
      FROM models mo
      JOIN generations g ON mo.id = g.model_id
      WHERE mo.make_id = $1
      ORDER BY mo.name
    `, [makeId]);
    
    return NextResponse.json(result.rows);
  } catch (error) {
    console.error('Error fetching models:', error);
    return NextResponse.json({ error: 'Failed to fetch models' }, { status: 500 });
  }
}

