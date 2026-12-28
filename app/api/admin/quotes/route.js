export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

import pool from '@/lib/db';

export async function GET() {
  try {
    const [quotes] = await pool.execute(
      `SELECT * FROM quote_requests ORDER BY created_at DESC`
    );

    return Response.json({
      success: true,
      data: quotes,
    });

  } catch (error) {
    console.error('Admin Quotes API Error:', error);

    return Response.json(
      {
        success: false,
        message: 'Unable to fetch quote requests',
      },
      { status: 500 }
    );
  }
}