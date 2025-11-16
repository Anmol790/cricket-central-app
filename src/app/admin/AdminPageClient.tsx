'use client';
import { PageHeader } from '@/components/PageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useFirebase, useCollection, useDoc, useMemoFirebase } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { setDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase';
import type { Team, Admin, TopTeam } from '@/lib/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import Image from 'next/image';

export default function AdminPageClient() {
  const { firestore, user } = useFirebase();

  const adminRef = useMemoFirebase(() => user ? doc(firestore, 'roles_admin', user.uid) : null, [firestore, user]);
  const { data: admin, isLoading: isAdminLoading } = useDoc<Admin>(adminRef);

  const teamsRef = useMemoFirebase(() => collection(firestore, 'teams'), [firestore]);
  const { data: teams, isLoading: teamsLoading } = useCollection<Team>(teamsRef);

  const topTeamsRef = useMemoFirebase(() => collection(firestore, 'top_teams'), [firestore]);
  const { data: topTeams, isLoading: topTeamsLoading } = useCollection<TopTeam>(topTeamsRef);

  if (isAdminLoading) {
    return <div>Checking admin status...</div>;
  }

  if (!admin) {
    return (
        <div className="container mx-auto p-4 md:p-6">
            <PageHeader
                title="Access Denied"
                description="You do not have permission to view this page."
            />
        </div>
    )
  }
  
  const handlePoolChange = (teamId: string, pool: 'A' | 'B') => {
    if (!firestore) return;
    const teamDocRef = doc(firestore, 'teams', teamId);
    setDocumentNonBlocking(teamDocRef, { pool }, { merge: true });
  };

  const handleTopTeamChange = (team: Team) => {
    if (!firestore || !topTeams) return;
    const topTeamRef = doc(firestore, 'top_teams', team.id);
    const isTopTeam = topTeams.some(tt => tt.teamId === team.id);

    if (isTopTeam) {
        deleteDocumentNonBlocking(topTeamRef);
    } else {
        if (topTeams.length < 4) {
            setDocumentNonBlocking(topTeamRef, { teamId: team.id });
        } else {
            alert('You can only select 4 top teams.');
        }
    }
  }

  const getTeamById = (teamId: string) => teams?.find(t => t.id === teamId);

  return (
    <div className="container mx-auto p-4 md:p-6">
      <PageHeader
        title="Admin Panel"
        description="Manage teams, pools, and top qualifying teams."
      />

      <Tabs defaultValue="teams">
        <TabsList className="grid w-full grid-cols-2 md:w-fit">
          <TabsTrigger value="teams">Manage Teams & Pools</TabsTrigger>
          <TabsTrigger value="top-teams">Top 4 Qualifiers</TabsTrigger>
        </TabsList>
        <TabsContent value="teams" className="mt-4">
            <Card>
                <CardHeader>
                  <CardTitle>Manage Team Pools</CardTitle>
                  <CardDescription>Assign each team to either Pool A or Pool B.</CardDescription>
                </CardHeader>
                <CardContent>
                  {teamsLoading ? <p>Loading teams...</p> : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Team</TableHead>
                          <TableHead className="w-[150px]">Pool</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {teams?.map((team) => (
                          <TableRow key={team.id}>
                            <TableCell className="font-medium flex items-center gap-2">
                                <Image src={team.logoUrl} alt={team.name} width={24} height={24} className="rounded-full" />
                                {team.name}
                            </TableCell>
                            <TableCell>
                              <Select onValueChange={(value: 'A' | 'B') => handlePoolChange(team.id, value)} defaultValue={team.pool}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Assign Pool" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="A">Pool A</SelectItem>
                                  <SelectItem value="B">Pool B</SelectItem>
                                </SelectContent>
                              </Select>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="top-teams" className="mt-4">
            <Card>
                <CardHeader>
                  <CardTitle>Select Top 4 Qualifying Teams</CardTitle>
                  <CardDescription>Choose the teams that have qualified for the next stage. You can select up to 4.</CardDescription>
                </CardHeader>
                <CardContent>
                  {teamsLoading ? <p>Loading teams...</p> : (
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          {teams?.map(team => {
                              const isTopTeam = topTeams?.some(tt => tt.teamId === team.id);
                              return (
                                  <Card key={team.id} className={`p-4 flex flex-col items-center gap-2 cursor-pointer ${isTopTeam ? 'border-primary ring-2 ring-primary' : ''}`} onClick={() => handleTopTeamChange(team)}>
                                      <Image src={team.logoUrl} alt={team.name} width={48} height={48} className="rounded-full" />
                                      <p className="font-semibold text-center">{team.name}</p>
                                  </Card>
                              )
                          })}
                      </div>
                  )}
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
