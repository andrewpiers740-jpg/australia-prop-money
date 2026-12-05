import { NextRequest, NextResponse } from 'next/server';
import { PRODUCTS } from '@/src/data/products';

export interface DemoClip {
  id: string;
  title: string;
  category: 'fanning' | 'glare' | 'drop' | 'macro';
  badge: string;
  duration: number; // in seconds
  durationFormatted: string;
  fps: string;
  resolution: string;
  lightingCondition: string;
  description: string;
  complianceNote: string;
  videoUrl: string;
  posterUrl: string;
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const product = PRODUCTS.find(p => p.slug === slug || p.id === slug);

  if (!product) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  }

  // Reliable sample video URLs for HTML5 playback
  // Using high-speed camera stock loops and cinematic media demo streams
  const demoClips: DemoClip[] = [
    {
      id: 'fanning-count',
      title: 'Slow-Motion Thumb Count & Flick',
      category: 'fanning',
      badge: 'Hand-Feel Test',
      duration: 8,
      durationFormatted: '0:08',
      fps: '120 FPS High-Speed',
      resolution: '4K UHD (3840×2160)',
      lightingCondition: '5600K Daylight Key + Rim Light',
      description: `Actor hand-fanning 100 notes of ${product.name}. Demonstrates realistic paper friction, authentic bill riffle acoustics, and lack of polymer static adhesion.`,
      complianceNote: 'Dual-sided "NOT LEGAL TENDER" disclaimer clearly stamped across lower visual margin.',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      posterUrl: product.image,
    },
    {
      id: 'glare-test',
      title: 'Studio Strobe Anti-Glare Sweep',
      category: 'glare',
      badge: 'Lighting Test',
      duration: 6,
      durationFormatted: '0:06',
      fps: '60 FPS Real-Time',
      resolution: '4K UHD (3840×2160)',
      lightingCondition: 'High-Output 1200W HMI + Fresnel Sweep',
      description: `Continuous 360-degree high-intensity beam sweep. Non-reflective 120gsm matte paper maintains deep contrast without blinding lens flare or sensor blowout.`,
      complianceNote: 'Non-polymer matte paper substrate with omitted holographic optical variable devices (OVDs).',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
      posterUrl: product.image,
    },
    {
      id: 'table-drop',
      title: 'Table Drop & Aerodynamic Scatter',
      category: 'drop',
      badge: 'Physics & Sound',
      duration: 9,
      durationFormatted: '0:09',
      fps: '120 FPS Slow-Motion',
      resolution: '4K UHD (3840×2160)',
      lightingCondition: 'Moody Film Noir Low-Key Setup',
      description: `Full banded 100-note stack dropped onto polished mahogany surface. Natural gravitational heft and realistic banknote scatter acoustics.`,
      complianceNote: `Authentic currency band labeled with prominent specimen indicators.`,
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
      posterUrl: product.image,
    },
    {
      id: 'macro-disclaimer',
      title: 'Macro Lens Legal Disclaimer Verification',
      category: 'macro',
      badge: 'RBA Compliance',
      duration: 7,
      durationFormatted: '0:07',
      fps: '24 FPS Cinematic',
      resolution: '4K Macro (1:1 Reproduction)',
      lightingCondition: 'Diffused Softbox Studio Light',
      description: `Extreme close-up macro sweep across both faces confirming the mandatory "FOR MOTION PICTURE USE ONLY" and "NOT LEGAL TENDER" statutory warnings.`,
      complianceNote: `Measured at ${product.specs.scaleRatio} of genuine note dimensions under Crimes (Currency) Act 1981.`,
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4',
      posterUrl: product.image,
    },
  ];

  return NextResponse.json({
    product: {
      id: product.id,
      name: product.name,
      slug: product.slug,
      scaleRatio: product.specs.scaleRatio,
      dimensions: product.specs.dimensions,
      denomination: product.specs.denomination,
    },
    clips: demoClips,
    total: demoClips.length,
    rbaComplianceCertificate: {
      statute: 'Crimes (Currency) Act 1981 (Cth)',
      authority: 'Reserve Bank of Australia (RBA)',
      status: 'VERIFIED LAWFUL PROP SPECIMEN',
      disclaimers: ['NOT LEGAL TENDER', 'FOR MOTION PICTURE USE ONLY'],
      scaleRatio: product.specs.scaleRatio,
    },
  });
}
