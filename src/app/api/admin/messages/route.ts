import { promises as fs } from 'fs';
import path from 'path';
import { NextRequest, NextResponse } from 'next/server';

const dataFilePath = path.join(process.cwd(), 'data/messages.json');

export async function GET() {
  try {
    const fileContents = await fs.readFile(dataFilePath, 'utf8');
    const messages = JSON.parse(fileContents);
    return NextResponse.json(messages);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to read messages data' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const newMessage = await req.json();
    const fileContents = await fs.readFile(dataFilePath, 'utf8');
    const messages = JSON.parse(fileContents);
    messages.push(newMessage);
    await fs.writeFile(dataFilePath, JSON.stringify(messages, null, 2));
    return NextResponse.json(newMessage, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add new message' }, { status: 500 });
  }
}