import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/lib/models/User';
import Menu from '@/lib/models/Menu';
import bcrypt from 'bcryptjs';
import { sign } from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_key_menu_builder_2026';

export async function POST(req: Request) {
  try {
    await dbConnect();
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ success: false, message: 'الرجاء إدخال البريد الإلكتروني وكلمة المرور' }, { status: 400 });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json({ success: false, message: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' }, { status: 400 });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return NextResponse.json({ success: false, message: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' }, { status: 400 });
    }

    const menu = await Menu.findOne({ userId: user._id });
    if (!menu) {
      return NextResponse.json({ success: false, message: 'تم تسجيل الدخول، ولكن لا يوجد منيو مرتبط بهذا الحساب!' }, { status: 404 });
    }

    // إنشاء المفتاح
    const token = sign({ userId: user._id.toString() }, JWT_SECRET, { expiresIn: '7d' });

    // 🚀 تجهيز الاستجابة أولاً
    const response = NextResponse.json({ 
      success: true, 
      menuId: menu.slug || menu._id 
    }, { status: 200 });

    // 🚀 زرع الكوكي بشكل سليم لتجنب خطأ الـ set
    response.cookies.set({
      name: 'auth_token',
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 7, // 7 أيام
      path: '/',
    });

    return response;

  } catch (error: any) {
    console.error("Login Error:", error);
    return NextResponse.json({ success: false, message: 'حدث خطأ داخلي في الخادم: ' + error.message }, { status: 500 });
  }
}