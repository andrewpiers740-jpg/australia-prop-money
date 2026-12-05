import { GoogleGenAI } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

function buildCurrencyImagePrompt(product: any) {
  const { currencyCode, currencyName, denomination, productName, productDescription, specs } = product;
  return `Professional commercial e-commerce studio photograph of ${productName} (${denomination} ${currencyCode}). Clean neutral dark slate surface, professional studio lighting with soft shadows. The prop banknotes are neatly fanned and banded with a currency strap. Printed on heavy matte cardstock with no metallic holograms or transparent windows. Clearly displays high-contrast bold text reading "NOT LEGAL TENDER — FOR MOTION PICTURE & PROP USE ONLY" on the top note. Realism, cinematic fidelity, high resolution.`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { product, customPrompt } = body;

    const prompt = customPrompt || buildCurrencyImagePrompt(product || {
      currencyCode: 'AUD',
      currencyName: 'Australian Dollars',
      denomination: '$100',
      productName: 'AUD $100 Prop Banknotes',
    });

    // If API key is missing or for reliable fallback if quota/mock needed
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({
        url: '/images/prop_aud_100_white_1795801732504.jpg',
        fallback: true,
      });
    }

    const response = await ai.models.generateImages({
      model: 'gemini-3.1-flash-lite-image',
      prompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
      },
    });

    const base64Bytes = response.generatedImages?.[0]?.image?.imageBytes;
    if (!base64Bytes) {
      throw new Error('Generation returned empty image bytes.');
    }

    const dataUrl = `data:image/jpeg;base64,${base64Bytes}`;
    return NextResponse.json({ url: dataUrl });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('Image generation error, returning fallback studio photo:', msg);
    return NextResponse.json({
      url: '/images/prop_aud_100_white_1795801732504.jpg',
      fallback: true,
      error: msg,
    });
  }
}
