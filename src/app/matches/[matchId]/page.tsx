import { getMatchById, getTeamById, getPlayersByTeamId } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { PageHeader } from '@/components/PageHeader';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MatchSummary } from '@/components/MatchSummary';
import { AiInsights } from '@/components/AiInsights';
import { Calendar, MapPin, Users } from 'lucide-react';
import type { Team, Player } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { FullScorecard } from '@/components/FullScorecard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const SquadsTab = ({ team1, team2 }: { team1: Team; team2: Team }) => {
  const team1Players = getPlayersByTeamId(team1.id);
  const team2Players = getPlayersByTeamId(team2.id);

  const renderSquadTable = (players: Player[], teamName: string) => (
    <Card>
      <CardHeader>
        <CardTitle>{teamName} Squad</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Role</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {players.map(player => (
              <TableRow key={player.id}>
                <TableCell className="font-medium">{player.name}</TableCell>
                <TableCell>
                  <Badge variant="outline">{player.role}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {renderSquadTable(team1Players, team1.name)}
      {renderSquadTable(team2Players, team2.name)}
    </div>
  )
}


export default function MatchPage({ params }: { params: { matchId: string } }) {
  const match = getMatchById(params.matchId);

  if (!match) {
    notFound();
  }

  const team1 = getTeamById(match.team1Id) as Team;
  const team2 = getTeamById(match.team2Id) as Team;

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
    <div className="container mx-auto p-4 md:p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-4">
          <Image src={team1.logoUrl} alt={team1.name} width={40} height={40} className="rounded-full hidden sm:block border" />
          <h1 className="text-2xl md:text-3xl font-bold">{team1.name} vs {team2.name}</h1>
          <Image src={team2.logoUrl} alt={team2.name} width={40} height={40} className="rounded-full hidden sm:block border" />
        </div>
        <div>{getStatusBadge()}</div>
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-muted-foreground mb-6">
          <div className="flex items-center gap-1.5">
              <Calendar className="size-4" />
              <span>{new Date(match.date).toDateString()}</span>
          </div>
          <div className="flex items-center gap-1.5">
              <MapPin className="size-4" />
              <span>{match.venue}</span>
          </div>
      </div>
      
      <Tabs defaultValue="scorecard" className="mt-8">
        <TabsList className="grid w-full grid-cols-4 md:w-fit">
          <TabsTrigger value="scorecard">Scorecard</TabsTrigger>
          <TabsTrigger value="squads">Squads</TabsTrigger>
          <TabsTrigger value="summary">Match Summary</TabsTrigger>
          <TabsTrigger value="insights">AI Insights</TabsTrigger>
        </TabsList>
        <TabsContent value="scorecard" className="mt-4">
          <FullScorecard match={match} team1={team1} team2={team2} />
        </TabsContent>
        <TabsContent value="squads" className="mt-4">
          <SquadsTab team1={team1} team2={team2} />
        </TabsContent>
        <TabsContent value="summary" className="mt-4">
          <MatchSummary match={match} team1={team1} team2={team2} />
        </TabsContent>
        <TabsContent value="insights" className="mt-4">
          <AiInsights match={match} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
