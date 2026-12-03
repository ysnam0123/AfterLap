import { getSeasonMeetingsWithPodium } from '@/lib/server/season';
import { NextResponse } from 'next/server';
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const year = Number(searchParams.get('year'));

  const meetingStatus = await getSeasonMeetingsWithPodium(year);

  return NextResponse.json({ meetingStatus });
}
