import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Menu from '@/lib/models/Menu';

export async function GET(req: Request, props: { params: Promise<{ id: string }> }) {
  try {
    await dbConnect();
    const params = await props.params;
    const id = params.id;

    const encodedId = encodeURIComponent(id);
    const decodedId = decodeURIComponent(id);

    const menu = await Menu.findById(id).catch(() => null) 
      || await Menu.findOne({ slug: id }) 
      || await Menu.findOne({ slug: encodedId }) 
      || await Menu.findOne({ slug: decodedId });
    
    if (!menu) {
      return NextResponse.json({ success: false, message: 'Menu not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, menu }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function PUT(req: Request, props: { params: Promise<{ id: string }> }) {
  try {
    await dbConnect();
    const params = await props.params;
    const id = params.id;
    
    const body = await req.json();
    
    const encodedId = encodeURIComponent(id);
    const decodedId = decodeURIComponent(id);

    // 🚀 التعديل هون: استخدمنا findOneAndUpdate وبحثنا بالـ Slug أو الـ ID
    const updatedMenu = await Menu.findOneAndUpdate(
      {
        $or: [
          { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }, // يفحص إذا كان ID صالح لـ MongoDB
          { slug: id },
          { slug: encodedId },
          { slug: decodedId }
        ]
      },
      body,
      { new: true } // هذا الخيار مهم جداً عشان يرجع الداتا الجديدة بعد التحديث
    );
    
    if (!updatedMenu) {
      return NextResponse.json({ success: false, message: 'Menu not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, menu: updatedMenu }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}