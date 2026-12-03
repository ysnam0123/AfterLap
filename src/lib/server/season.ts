import { MeetingWithStatusAndPodium } from '@/types/meeting';
import { ensureMeetings } from './meetings';
import { getMeetingsWithStatusAndPodium } from './meetingsWithPodium';

export async function getSeasonMeetingsWithPodium(
  year: number,
): Promise<MeetingWithStatusAndPodium[]> {
  await ensureMeetings(year);
  return getMeetingsWithStatusAndPodium(year);
}
