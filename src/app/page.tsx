import { PageHeader } from '@/components/PageHeader';
import { MatchCard } from '@/components/MatchCard';
import { getMatches, getTeamById } from '@/lib/data';
import type { Team } from '@/lib/types';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function DashboardPage() {
  const matches = getMatches();
  const liveMatches = matches.filter((m) => m.status === 'live');
  const upcomingMatches = matches.filter((m) => m.status === 'upcoming').slice(0, 3);

  return (
    <div className="container mx-auto p-4 md:p-6">
      <PageHeader
        title="Dashboard"
        description="Live scores and upcoming matches."
      />
      
      <section>
        <h2 className="text-2xl font-semibold mb-4">Live Matches</h2>
        {liveMatches.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {liveMatches.map((match) => {
              const team1 = getTeamById(match.team1Id) as Team;
              const team2 = getTeamById(match.team2Id) as Team;
              return <MatchCard key={match.id} match={match} team1={team1} team2={team2} />;
            })}
          </div>
        ) : (
          <div className="flex items-center justify-center rounded-lg border border-dashed p-12 text-center">
            <p className="text-muted-foreground">No live matches right now.</p>
          </div>
        )}
      </section>

      <section className="mt-8">
        <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold">Upcoming Matches</h2>
            <Button variant="link" asChild>
                <Link href="/schedule">View all</Link>
            </Button>
        </div>
        {upcomingMatches.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {upcomingMatches.map((match) => {
              const team1 = getTeamById(match.team1Id) as Team;
              const team2 = getTeamById(match.team2Id) as Team;
              return <MatchCard key={match.id} match={match} team1={team1} team2={team2} />;
            })}
          </div>
        ) : (
          <div className="flex items-center justify-center rounded-lg border border-dashed p-12 text-center">
             <p className="text-muted-foreground">No upcoming matches scheduled.</p>
          </div>
        )}
      </section>
    </div>
  );
}
