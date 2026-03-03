import { NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16' as any,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { restaurantName, phone } = body;

    // 🚀 الحل الجذري: نأخذ رابط الموقع من الـ Headers أو من متغير بيئة
    // إذا كنت بالـ Local رح يكون localhost، وإذا على Vercel رح يأخذ رابط الموقع الحقيقي
    const origin = req.headers.get('origin') || process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'subscription',
      line_items: [
        {
          price_data: {
            currency: 'ils',
            product_data: {
              name: 'MenuBuilder Pro',
              description: `اشتراك شهري لمنيو مطعم: ${restaurantName}`,
            },
            unit_amount: 4990,
            recurring: {
              interval: 'month',
            },
          },
          quantity: 1,
        },
      ],
      // 🚀 استبدلنا الهارد كود بمتغير الـ origin
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/builder`,
      
      metadata: {
        restaurantName,
        phone,
      }
    });

    return NextResponse.json({ url: session.url });

  } catch (error: any) {
    console.error('Stripe Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}