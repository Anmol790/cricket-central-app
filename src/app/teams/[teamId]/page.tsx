import { getTeamById, getPlayersByTeamId } from '@/lib/data';
import { PageHeader } from '@/components/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';

export default async function TeamDetailsPage({ params }: { params: { teamId: string } }) {
  const awaitedParams = await params;
  const team = getTeamById(awaitedParams.teamId);
  if (!team) {
    notFound();
  }
  const players = getPlayersByTeamId(awaitedParams.teamId);

  return (
    <div className="container mx-auto p-4 md:p-6">
      <div className="flex items-center gap-4 mb-6">
        <Image src={team.logoUrl} alt={team.name} width={64} height={64} className="rounded-full border" data-ai-hint="team logo" />
        <PageHeader title={team.name} description={`Player roster for ${team.name}`} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Squad</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Gender</TableHead>
                <TableHead className="text-right">Matches</TableHead>
                <TableHead className="text-right">Runs</TableHead>
                <TableHead className="text-right">Wickets</TableHead>
                <TableHead className="text-right">Catches</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {players.map((player) => (
                <TableRow key={player.id}>
                  <TableCell className="font-medium">{player.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{player.role}</Badge>
                  </TableCell>
                  <TableCell className="capitalize">{player.gender}</TableCell>
                  <TableCell className="text-right">{player.stats.matches}</TableCell>
                  <TableCell className="text-right">{player.stats.runs}</TableCell>
                  <TableCell className="text-right">{player.stats.wickets}</TableCell>
                  <TableCell className="text-right">{player.stats.catches}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
