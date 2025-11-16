import Link from 'next/link';
import Image from 'next/image';
import type { FC } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Match, Team } from '@/lib/types';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';

type MatchCardProps = {
  match: Match;
  team1: Team;
  team2: Team;
};

export const MatchCard: FC<MatchCardProps> = ({ match, team1, team2 }) => {
  const getStatusBadge = () => {
    switch (match.status) {
      case 'live':
        return <Badge variant="destructive" className="animate-pulse">Live</Badge>;
      case 'completed':
        return <Badge variant="secondary">Completed</Badge>;
      case 'upcoming':
        return <Badge variant="outline">Upcoming</Badge>;
    }
  };

  return (
    <Card className="flex flex-col transition-all hover:shadow-lg hover:-translate-y-1">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg truncate pr-2">
            {team1.name} vs {team2.name}
          </CardTitle>
          {getStatusBadge()}
        </div>
        <div className="text-sm text-muted-foreground flex flex-wrap items-center gap-x-4 gap-y-1 pt-2">
            <div className="flex items-center gap-1.5">
                <Calendar className="size-4" />
                <span>{new Date(match.date).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-1.5">
                <MapPin className="size-4" />
                <span>{match.venue}</span>
            </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex justify-around items-center">
          <div className="flex flex-col items-center gap-2 text-center w-2/5">
            <Image src={team1.logoUrl} alt={team1.name} width={64} height={64} className="rounded-full border" data-ai-hint="shield logo" />
            <span className="font-semibold truncate">{team1.name}</span>
            {match.score && <span className="text-2xl font-bold">{match.score.team1.runs}/{match.score.team1.wickets}</span>}
          </div>
          <span className="text-2xl font-light text-muted-foreground">vs</span>
          <div className="flex flex-col items-center gap-2 text-center w-2/5">
            <Image src={team2.logoUrl} alt={team2.name} width={64} height={64} className="rounded-full border" data-ai-hint="lightning logo" />
            <span className="font-semibold truncate">{team2.name}</span>
            {match.score && <span className="text-2xl font-bold">{match.score.team2.runs}/{match.score.team2.wickets}</span>}
          </div>
        </div>
        {match.status === 'completed' && match.result && (
            <p className="text-center mt-4 font-medium text-primary">{match.result}</p>
        )}
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href={`/matches/${match.id}`}>
            View Match Details <ArrowRight className="ml-2" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};
