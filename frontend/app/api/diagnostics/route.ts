import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const response = await fetch('http://127.0.0.1:8000/diagnostics', {
      method: 'GET',
    });

    if (!response.ok) {
      throw new Error('Failed to fetch diagnostics from ML API');
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error proxying diagnostics:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
