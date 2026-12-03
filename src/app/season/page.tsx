import GrandPrixCardWithPodium from '../components/season/GrandPrixCardWithPodium';
import GrandPrixCard from '../components/season/GrandPrixCard';
import { years } from '@/data/years';
import GrandPrixCardWithProblem from '../components/season/GrandPrixCardWithProblem';
import AnimatedContent from '@/components/AnimatedContent';
import { getSeasonMeetingsWithPodium } from '@/lib/server/season';
import SeasonYearSelector from './SeasonYearSelector';

export const dynamic = 'force-dynamic';

function getSelectedYear(yearParam?: string) {
  const year = Number(yearParam);
  if (years.includes(year)) return year;

  return Math.max(...years);
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ year?: string }>;
}) {
  const { year } = await searchParams;
  const selectedYear = getSelectedYear(year);
  const meetings = await getSeasonMeetingsWithPodium(selectedYear);

  return (
    <>
      <main className="px-5">
        <section className="page-container">
          <SeasonYearSelector selectedYear={selectedYear} />
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-7">
            {meetings.map((meeting) =>
              meeting.meeting_problem === 'cancelled' ? (
                <AnimatedContent
                  key={meeting.meeting_key}
                  distance={140}
                  direction="vertical"
                  reverse={false}
                  ease="power3.out"
                  initialOpacity={0}
                  animateOpacity
                  scale={0.5}
                  threshold={0.1}
                  delay={0}
                >
                  <GrandPrixCardWithProblem meetingInfo={meeting} />
                </AnimatedContent>
              ) : meeting.race_podium ? (
                <AnimatedContent
                  key={meeting.meeting_key}
                  distance={140}
                  direction="vertical"
                  reverse={false}
                  ease="power3.out"
                  initialOpacity={0}
                  animateOpacity
                  scale={0.5}
                  threshold={0.1}
                  delay={0}
                >
                  <GrandPrixCardWithPodium meetingInfo={meeting} />
                </AnimatedContent>
              ) : (
                <AnimatedContent
                  key={meeting.meeting_key}
                  distance={140}
                  direction="vertical"
                  reverse={false}
                  ease="power3.out"
                  initialOpacity={0}
                  animateOpacity
                  scale={0.5}
                  threshold={0.1}
                  delay={0}
                >
                  <GrandPrixCard meetingInfo={meeting} />
                </AnimatedContent>
              ),
            )}
          </div>
        </section>
      </main>
    </>
  );
}
