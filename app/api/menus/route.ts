import { NextResponse } from 'next/server';
import dbConnect from '../../../lib/db';
import Menu from '../../../lib/models/Menu';

export async function POST(req: Request) {
  try {
    await dbConnect();
    const body = await req.json();

    // توليد رابط (Slug) فريد للمطعم عشان الرابط يطلع أنيق
    if (!body.slug) {
      body.slug = body.restaurantName.replace(/\s+/g, '-').toLowerCase() + '-' + Date.now();
    }

    // ✨ المونجو هون رح يحفظ الـ body كامل بما فيه حقل الـ template
    const newMenu = await Menu.create(body);

    return NextResponse.json({ 
      success: true, 
      id: newMenu._id, 
      slug: newMenu.slug 
    }, { status: 201 });

  } catch (error) {
    console.error("Error saving menu:", error);
    return NextResponse.json({ success: false, error: 'Failed to publish menu' }, { status: 500 });
  }
}