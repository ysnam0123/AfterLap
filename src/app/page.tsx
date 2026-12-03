import { getLiveSession } from '@/lib/server/liveSession';
import { getNextMeeting } from '@/lib/server/nextMeeting';
import { ensureSessions } from '@/lib/server/sessions';
import FavoritesSync from './components/home/FavoritesSync';
import NextSession from './components/home/NextSession/NextSession';
import TeamList from './components/home/List/TeamList';
import DriverList from './components/home/List/DriverList';
import { getSessionStatus } from '@/utils/time';
import { Suspense } from 'react';
import CircuitGridSkeleton from './components/home/skeleton/CircuitGridSkeleton';
import CircuitGrid from './components/home/homeCircuit/CircuitGrid';
import RankingSection from './components/home/RankingSection/RankingSection';
import RankingSkeleton from './components/home/skeleton/RankingSkeleton';
import TeamListSkeleton from './components/home/skeleton/TeamListSkeleton';
import PredictionCTA from './components/home/PredictionCTA';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const nextMeeting = await getNextMeeting();
  const [liveSession, initialSessions] = await Promise.all([
    getLiveSession(),
    nextMeeting?.meeting_key
      ? ensureSessions(nextMeeting.meeting_key)
      : Promise.resolve([]),
  ]);

  const upcomingSession = initialSessions?.find(
    (session) =>
      getSessionStatus(session.date_start, session.date_end) === 'upcoming',
  );

  return (
    <section className="page-container flex flex-col gap-5 px-5 pt-4 select-none sm:gap-8">
      <div className="min-h-48">
        <NextSession
          data={nextMeeting}
          liveSession={liveSession}
          initialSessions={initialSessions}
          upcomingSession={upcomingSession}
          upcomingSessionKey={upcomingSession?.session_key}
        />
      </div>
      <PredictionCTA nextMeeting={nextMeeting} />
      <Suspense fallback={<RankingSkeleton />}>
        <RankingSection />
      </Suspense>

      <Suspense fallback={<TeamListSkeleton />}>
        <TeamList />
      </Suspense>
      <Suspense fallback={<TeamListSkeleton />}>
        <DriverList />
      </Suspense>
      <Suspense fallback={<CircuitGridSkeleton />}>
        <CircuitGrid />
      </Suspense>
      <FavoritesSync />
    </section>
  );
}
