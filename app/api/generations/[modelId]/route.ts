import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ modelId: string }> }
) {
  try {
    const { modelId } = await params;
    
    const result = await pool.query(`
      SELECT DISTINCT g.id, g.name
      FROM generations g
      JOIN engines e ON g.id = e.generation_id
      WHERE g.model_id = $1
      ORDER BY g.name
    `, [modelId]);
    
    return NextResponse.json(result.rows);
  } catch (error) {
    console.error('Error fetching generations:', error);
    return NextResponse.json({ error: 'Failed to fetch generations' }, { status: 500 });
  }
}

