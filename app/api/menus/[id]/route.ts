import { NextResponse, NextRequest } from 'next/server'; 
import dbConnect from '@/lib/db';
import Menu from '@/lib/models/Menu';

import { verify } from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_key_menu_builder_2026';

export async function GET(req: NextRequest, props: { params: Promise<{ id: string }> }) {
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

export async function PUT(req: NextRequest, props: { params: Promise<{ id: string }> }) {
  try {
    await dbConnect();

    const token = req.cookies.get('auth_token')?.value;

    if (!token) {
      return NextResponse.json({ success: false, message: 'غير مصرح لك بالتعديل. الرجاء تسجيل الدخول.' }, { status: 401 });
    }

    let decoded;
    try {
      decoded = verify(token, JWT_SECRET) as { userId: string };
    } catch (err) {
      return NextResponse.json({ success: false, message: 'جلستك انتهت أو غير صالحة. الرجاء تسجيل الدخول مجدداً.' }, { status: 401 });
    }

    const userId = decoded.userId;

    const params = await props.params;
    const id = params.id;
    const body = await req.json();
    
    // 🚀 تنظيف البيانات قبل التحديث: مسح أي حقل قديم غير مستخدم كـ isPublic أو location
    if (body.isPublic !== undefined) delete body.isPublic;
    if (body.location !== undefined) delete body.location;
    
    const encodedId = encodeURIComponent(id);
    const decodedId = decodeURIComponent(id);

    const updatedMenu = await Menu.findOneAndUpdate(
      {
        userId: userId, 
        $or: [
          { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }, 
          { slug: id },
          { slug: encodedId },
          { slug: decodedId }
        ]
      },
      { $set: body }, // 🚀 استخدام $set لضمان تحديث الحقول الجديدة (city, address, socials, إلخ) بسلاسة
      { new: true, runValidators: true } 
    );
    
    if (!updatedMenu) {
      return NextResponse.json({ success: false, message: 'لا تملك صلاحية التعديل على هذا المنيو، أو أنه غير موجود!' }, { status: 403 });
    }
    
    return NextResponse.json({ success: true, menu: updatedMenu }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}