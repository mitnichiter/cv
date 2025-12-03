import { promises as fs } from 'fs';
import path from 'path';
import { NextRequest, NextResponse } from 'next/server';

const dataFilePath = path.join(process.cwd(), 'data/whatsapp.json');

export async function GET() {
  try {
    const fileContents = await fs.readFile(dataFilePath, 'utf8');
    const whatsappMessage = JSON.parse(fileContents);
    return NextResponse.json(whatsappMessage);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to read WhatsApp message data' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const updatedMessage = await req.json();
    await fs.writeFile(dataFilePath, JSON.stringify(updatedMessage, null, 2));
    return NextResponse.json(updatedMessage);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update WhatsApp message' }, { status: 500 });
  }
}