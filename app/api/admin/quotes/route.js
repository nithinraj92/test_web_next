
import { cookies } from 'next/headers';
import pool from '@/lib/db';

export async function GET() {
  try {
    // Access request cookies to ensure this runs in request context.
    await cookies();

    const [quotes] = await pool.execute(
      'SELECT * FROM quote_requests ORDER BY created_at DESC'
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
