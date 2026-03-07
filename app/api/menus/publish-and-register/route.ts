import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/lib/models/User';
import Menu from '@/lib/models/Menu';
import bcrypt from 'bcryptjs';

export async function POST(req: Request) {
  try {
    // 1. الاتصال بقاعدة البيانات
    await dbConnect();
    
    // 2. استلام البيانات من الواجهة (الفورم)
    const body = await req.json();
    const { user, menuData } = body;

    if (!user?.email || !user?.password) {
      return NextResponse.json(
        { success: false, message: 'البريد الإلكتروني وكلمة المرور مطلوبان' }, 
        { status: 400 }
      );
    }

    // 3. فحص إذا كان الإيميل مسجل من قبل
    const existingUser = await User.findOne({ email: user.email });
    if (existingUser) {
      return NextResponse.json(
        { success: false, message: 'هذا البريد مسجل مسبقاً! الرجاء استخدام إيميل آخر أو تسجيل الدخول.' }, 
        { status: 400 }
      );
    }

    // 4. تشفير كلمة المرور لحمايتها
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(user.password, salt);

    // 5. إنشاء حساب المستخدم في الداتابيس
    const newUser = await User.create({
      email: user.email,
      password: hashedPassword
    });

    // توليد Slug فريد مستحيل يتكرر (لتجنب خطأ E11000)
    // رح نوخذ اسم المطعم، نشيل الفراغات، ونضيف عليه رقم عشوائي
    const safeName = menuData.restaurantName ? menuData.restaurantName.trim().replace(/\s+/g, '-') : 'menu';
    const uniqueSlug = `${encodeURIComponent(safeName)}-${Math.floor(10000 + Math.random() * 90000)}`;

    // 6. حفظ المنيو وربطه بـ (ID) المستخدم الجديد والـ Slug الفريد
    const newMenu = await Menu.create({
      ...menuData,
      userId: newUser._id, // 🔗 ربطنا المنيو بصاحبه
      slug: uniqueSlug,    // 🔗 ضفنا السلاج عشان الداتابيس ترضى تحفظ
      isPublic: menuData.isPublic || false // 🚀 حفظ حالة الموافقة عند الإنشاء
    });

    // 7. إرجاع رسالة نجاح مع الـ ID تبع المنيو عشان نحول المستخدم لصفحته
    return NextResponse.json({ 
      success: true, 
      menuId: newMenu._id,
      slug: newMenu.slug,
      message: 'تم إنشاء الحساب ونشر المنيو بنجاح!' 
    }, { status: 201 });

  } catch (error: any) {
    console.error("Publish and Register Error:", error);
    return NextResponse.json(
      { success: false, message: 'حدث خطأ داخلي في الخادم: ' + error.message }, 
      { status: 500 }
    );
  }
}