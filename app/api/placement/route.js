import { NextResponse } from 'next/server';
import { evaluatePlacementProfile } from '@/lib/server/placementService';

export async function POST(request) {
  try {
    const profile = await request.json();
    return NextResponse.json(evaluatePlacementProfile(profile));
  } catch (error) {
    console.error('Placement Route Error:', error);
    return NextResponse.json({ error: 'Failed to predict placement' }, { status: 500 });
  }
}
