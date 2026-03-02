import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: Request) {
  try {
    const { imageUrl } = await req.json();

    if (!imageUrl) {
      return NextResponse.json({ success: false, message: 'رابط الصورة مطلوب' }, { status: 400 });
    }

    // 🚀 جلب الصورة من الرابط اللي انرفع على Cloudinary
    const imageResponse = await fetch(imageUrl);
    const arrayBuffer = await imageResponse.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64Data = buffer.toString('base64');

    // 🚀 استخدام الموديل اللي نجح معك بالكولاب 
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
    });

    const prompt = `You are an expert culinary and restaurant content creator. Look closely at this image and identify the food.
    Provide a catchy, appetizing name for the dish, and a short, mouth-watering description. 
    IMPORTANT: The output values must be strictly in Arabic language.
    Respond strictly with a valid JSON object ONLY. Do not use markdown blocks like \`\`\`json. Return exactly these two keys:
    {
      "name": "Arabic dish name here",
      "description": "Arabic short description here"
    }`;

    const imagePart = {
      inlineData: {
        data: base64Data,
        mimeType: "image/jpeg" 
      },
    };

    const result = await model.generateContent([prompt, imagePart]);
    const text = await result.response.text();

    const cleanText = text.replace(/```json/gi, '').replace(/```/g, '').trim();
    const parsedData = JSON.parse(cleanText);

    return NextResponse.json({ success: true, data: parsedData }, { status: 200 });

  } catch (error: any) {
    console.error('Gemini AI Error:', error);
    return NextResponse.json({ 
      success: false, 
      message: error.message || 'حدث خطأ أثناء تحليل الصورة' 
    }, { status: 500 });
  }
}