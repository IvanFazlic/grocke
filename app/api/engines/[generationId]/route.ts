import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ generationId: string }> }
) {
  try {
    const { generationId } = await params;
    
    const result = await pool.query(`
      SELECT DISTINCT e.id, e.name
      FROM engines e
      JOIN car_details cd ON e.id = cd.engine_id
      WHERE e.generation_id = $1
      ORDER BY e.name
    `, [generationId]);
    
    return NextResponse.json(result.rows);
  } catch (error) {
    console.error('Error fetching engines:', error);
    return NextResponse.json({ error: 'Failed to fetch engines' }, { status: 500 });
  }
}

