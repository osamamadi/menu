import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Menu from '@/lib/models/Menu';

export async function GET() {
  try {
    // 1. الاتصال بقاعدة البيانات
    await dbConnect();
    
    // 2. 🚀 جلب جميع المطاعم التي وافق أصحابها على العرض (isPublic: true) فقط
    const menus = await Menu.find({ isPublic: true }).sort({ createdAt: -1 });
    
    // 3. إرسالها للصفحة
    return NextResponse.json({ success: true, menus }, { status: 200 });
    
  } catch (error: any) {
    console.error("Error fetching menus:", error);
    return NextResponse.json({ success: false, message: 'حدث خطأ أثناء جلب المطاعم' }, { status: 500 });
  }
}