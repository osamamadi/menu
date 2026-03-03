import { NextResponse } from 'next/server';
import Stripe from 'stripe';

// تهيئة سترايب باستخدام المفتاح السري (ممنوع يوصل للمتصفح!)
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  // 🚀 استخدمنا as any عشان التايب سكريبت يقبل التاريخ بدون فلسفة
  apiVersion: '2023-10-16' as any, 
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { restaurantName, phone } = body;

    // إنشاء جلسة الدفع (Checkout Session)
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'subscription', // 🚀 نوع الدفع: اشتراك شهري
      line_items: [
        {
          price_data: {
            currency: 'ils', // شيكل
            product_data: {
              name: 'MenuBuilder Pro',
              description: `اشتراك شهري لمنيو مطعم: ${restaurantName}`,
            },
            // 💡 ملاحظة مهمة: سترايب بيتعامل بأصغر وحدة نقدية (الأغورات/القروش)
            // يعني 49.90 شيكل تنكتب 4990
            unit_amount: 4990, 
            recurring: {
              interval: 'month', // يتكرر كل شهر
            },
          },
          quantity: 1,
        },
      ],
      // 🚀 وين يروح المستخدم بعد الدفع أو الإلغاء؟
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/builder`,
      
      // 📦 بنخزن معلومات المطعم بالخلفية عشان لما يدفع نعرف لمين هاد الاشتراك
      metadata: {
        restaurantName,
        phone,
      }
    });

    // بنرجع رقم الجلسة للمتصفح
// 🚀 السحر الجديد: بنرجع الرابط المباشر لصفحة الدفع
    return NextResponse.json({ url: session.url });
    
  } catch (error: any) {
    console.error('Stripe Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}