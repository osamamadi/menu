import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/lib/models/User';
import Menu from '@/lib/models/Menu';
import bcrypt from 'bcryptjs';

export async function POST(req: Request) {
  try {
    await dbConnect();
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ success: false, message: 'الرجاء إدخال البريد الإلكتروني وكلمة المرور' }, { status: 400 });
    }

    // البحث عن المستخدم
    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json({ success: false, message: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' }, { status: 400 });
    }

    // التحقق من كلمة المرور المشفّرة
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return NextResponse.json({ success: false, message: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' }, { status: 400 });
    }

    // جلب المنيو الخاص بهذا المستخدم
    const menu = await Menu.findOne({ userId: user._id });
    if (!menu) {
      return NextResponse.json({ success: false, message: 'تم تسجيل الدخول، ولكن لا يوجد منيو مرتبط بهذا الحساب!' }, { status: 404 });
    }

    // إرسال رقم المنيو (ID أو Slug) عشان نوجهه لصفحة التعديل
    return NextResponse.json({ 
      success: true, 
      menuId: menu.slug || menu._id 
    }, { status: 200 });

  } catch (error: any) {
    console.error("Login Error:", error);
    return NextResponse.json({ success: false, message: 'حدث خطأ داخلي في الخادم: ' + error.message }, { status: 500 });
  }
}