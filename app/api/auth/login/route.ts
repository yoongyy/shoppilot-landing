import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    // This is a placeholder for actual authentication logic
    // In a real application, you would:
    // 1. Validate the email and password
    // 2. Check credentials against your database
    // 3. Create a session or JWT token
    // 4. Return the token or session cookie

    // For demo purposes, we'll just check for a demo account
    if (email === 'demo@example.com' && password === 'password123') {
      // Successful login
      return NextResponse.json(
        { 
          success: true, 
          message: 'Login successful',
          user: { id: '1', email, name: 'Demo User' }
        },
        { status: 200 }
      );
    }

    // Failed login
    return NextResponse.json(
      { success: false, message: 'Invalid email or password' },
      { status: 401 }
    );
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, message: 'An error occurred during login' },
      { status: 500 }
    );
  }
}