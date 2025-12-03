import { promises as fs } from 'fs';
import path from 'path';
import { NextRequest, NextResponse } from 'next/server';

const dataFilePath = path.join(process.cwd(), 'data/products.json');

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const updatedProduct = await req.json();
    const fileContents = await fs.readFile(dataFilePath, 'utf8');
    let products = JSON.parse(fileContents);
    const productIndex = products.findIndex((p: any) => p.id === parseInt(params.id));
    if (productIndex === -1) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    products[productIndex] = updatedProduct;
    await fs.writeFile(dataFilePath, JSON.stringify(products, null, 2));
    return NextResponse.json(updatedProduct);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const fileContents = await fs.readFile(dataFilePath, 'utf8');
    let products = JSON.parse(fileContents);
    const productIndex = products.findIndex((p: any) => p.id === parseInt(params.id));
    if (productIndex === -1) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    products.splice(productIndex, 1);
    await fs.writeFile(dataFilePath, JSON.stringify(products, null, 2));
    return NextResponse.json({ message: 'Product deleted successfully' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
  }
}