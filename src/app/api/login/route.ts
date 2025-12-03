import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { password } = await req.json();

  if (password === 'admin') {
    return NextResponse.json({ token: process.env.ADMIN_TOKEN });
  }

  return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
}