import pool from '@/lib/db';

export async function POST(request) {
  try {
    const body = await request.json();
    const email = body.email?.trim().toLowerCase();

    // Validate email
    if (!email) {
      return Response.json(
        {
          success: false,
          message: 'Email is required',
        },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return Response.json(
        {
          success: false,
          message: 'Please enter a valid email address',
        },
        { status: 400 }
      );
    }

    // Save subscriber
    await pool.execute(
      `INSERT INTO newsletter_subscribers (email) VALUES (?)`,
      [email]
    );

    return Response.json(
      {
        success: true,
        message: 'Thank you for subscribing!',
      },
      { status: 201 }
    );

  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return Response.json(
        {
          success: false,
          message: 'This email is already subscribed.',
        },
        { status: 409 }
      );
    }

    console.error('Newsletter API Error:', error);

    return Response.json(
      {
        success: false,
        message: 'Unable to process your subscription.',
      },
      { status: 500 }
    );
  }
}