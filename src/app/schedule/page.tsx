import { PageHeader } from '@/components/PageHeader';
import { getMatches, getTeamById } from '@/lib/data';
import type { Team } from '@/lib/types';
import { MatchCard } from '@/components/MatchCard';

export default function SchedulePage() {
  const matches = getMatches().sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const groupedMatches = matches.reduce((acc, match) => {
    const date = new Date(match.date).toDateString();
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(match);
    return acc;
  }, {} as Record<string, typeof matches>);

  return (
    <div className="container mx-auto p-4 md:p-6">
      <PageHeader
        title="Match Schedule"
        description="Upcoming, live, and completed matches."
      />
      <div className="space-y-8">
        {Object.entries(groupedMatches).map(([date, matchesOnDate]) => (
          <div key={date}>
            <h2 className="text-xl font-semibold mb-4 sticky top-0 bg-background/80 backdrop-blur-sm py-2 z-10">{new Date(date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {matchesOnDate.map((match) => {
                const team1 = getTeamById(match.team1Id) as Team;
                const team2 = getTeamById(match.team2Id) as Team;
                return <MatchCard key={match.id} match={match} team1={team1} team2={team2} />;
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
