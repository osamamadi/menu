import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import dbConnect from '../../../../lib/db';
import Menu from '../../../../lib/models/Menu';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await dbConnect();
    const { id } = await params;
    
    // فحص ذكي: هل هو ID ولا Slug؟
    const isObjectId = mongoose.Types.ObjectId.isValid(id);
    const query = isObjectId ? { _id: id } : { slug: id };

    const menu = await Menu.findOne(query);
    if (!menu) return NextResponse.json({ error: 'Menu not found' }, { status: 404 });
    return NextResponse.json({ success: true, data: menu }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch menu' }, { status: 500 });
  }
}