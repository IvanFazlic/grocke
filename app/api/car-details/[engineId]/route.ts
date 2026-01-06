import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ engineId: string }> }
) {
  try {
    const { engineId } = await params;
    
    const result = await pool.query(`
      SELECT 
        m.name as make,
        mo.name as model,
        g.name as generation,
        e.name as engine,
        cd.name,
        cd.bhp_standard,
        cd.bhp_tuned,
        cd.bhp_difference,
        cd.torque_standard,
        cd.torque_tuned,
        cd.torque_difference,
        cd.type_of_fuel,
        cd.method,
        cd.tuningtype,
        cd.cylinder_content,
        cd.engine_ecu,
        cd.compression_ratio,
        cd.bore_x_stroke,
        cd.engine_number,
        cd.read_options,
        cd.additional_options
      FROM car_details cd
      JOIN engines e ON cd.engine_id = e.id
      JOIN generations g ON e.generation_id = g.id
      JOIN models mo ON g.model_id = mo.id
      JOIN makes m ON mo.make_id = m.id
      WHERE cd.engine_id = $1
    `, [engineId]);
    
    if (result.rows.length === 0) {
      return NextResponse.json({ error: 'Car not found' }, { status: 404 });
    }
    
    return NextResponse.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching car details:', error);
    return NextResponse.json({ error: 'Failed to fetch car details' }, { status: 500 });
  }
}

