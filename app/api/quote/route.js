import pool from '@/lib/db';

export async function POST(request) {
  try {
    const body = await request.json();

    const { name, email, mobile, service, message } = body;

    // Validate required fields
    if (!name || !email || !mobile || !service || !message) {
      return Response.json(
        {
          success: false,
          message: 'All fields are required',
        },
        { status: 400 }
      );
    }

    // Insert data into MySQL
    const sql = `
      INSERT INTO quote_requests
      (name, email, mobile, service, message)
      VALUES (?, ?, ?, ?, ?)
    `;

    const [result] = await pool.execute(sql, [
      name,
      email,
      mobile,
      service,
      message,
    ]);

    return Response.json(
      {
        success: true,
        message: 'Quote request saved successfully!',
        quoteId: result.insertId,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('Quote API Error:', error);

    return Response.json(
      {
        success: false,
        message: 'Unable to save quote request',
      },
      { status: 500 }
    );
  }
}