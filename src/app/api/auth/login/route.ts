import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // Here you would validate credentials against your database
    // For demo purposes, we'll return mock data
    if (email === 'user@example.com' && password === 'password') {
      const response = NextResponse.json({
        user: {
          id: '1',
          email: 'user@example.com',
          name: 'John Doe',
        },
        accessToken: 'mock-access-token',
        refreshToken: 'mock-refresh-token',
      })

      // Set httpOnly cookies for better security
      response.cookies.set('accessToken', 'mock-access-token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 15 * 60, // 15 minutes
      })

      response.cookies.set('refreshToken', 'mock-refresh-token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60, // 7 days
      })

      return response
    }

    return NextResponse.json(
      { error: 'Invalid credentials' },
      { status: 401 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
