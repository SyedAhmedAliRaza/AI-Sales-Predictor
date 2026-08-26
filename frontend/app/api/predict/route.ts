import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const response = await fetch('http://127.0.0.1:8000/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        tv: body.tv || 0,
        radio: body.radio || 0,
        newspaper: body.newspaper || 0
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch prediction from ML API');
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error proxying predict:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
