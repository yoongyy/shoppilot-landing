import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json();

    // This is a placeholder for actual signup logic
    // In a real application, you would:
    // 1. Validate the input data
    // 2. Check if the email is already registered
    // 3. Hash the password
    // 4. Store the user in your database
    // 5. Optionally send a verification email

    // For demo purposes, we'll just simulate a successful signup
    // In a real app, you would check for existing users, etc.
    if (!name || !email || !password) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check if email is in a valid format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Successful signup
    return NextResponse.json(
      { 
        success: true, 
        message: 'Account created successfully',
        user: { id: '123', name, email }
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json(
      { success: false, message: 'An error occurred during signup' },
      { status: 500 }
    );
  }
}