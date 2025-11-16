'use client';
import { PageHeader } from '@/components/PageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useFirebase, useCollection, useDoc, useMemoFirebase } from '@/firebase';
import { collection, doc, writeBatch, getDocs } from 'firebase/firestore';
import { setDocumentNonBlocking, deleteDocumentNonBlocking, addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import type { Team, Admin, TopTeam, Match } from '@/lib/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import Image from 'next/image';
import { getTeams as getMockTeams, getMatches as getMockMatches } from '@/lib/data';
import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function AdminPageClient() {
  const { firestore, user } = useFirebase();
  const { toast } = useToast();
  const [isSeeding, setIsSeeding] = useState(false);

  const adminRef = useMemoFirebase(() => user ? doc(firestore, 'roles_admin', user.uid) : null, [firestore, user]);
  const { data: admin, isLoading: isAdminLoading } = useDoc<Admin>(adminRef);

  const teamsRef = useMemoFirebase(() => firestore ? collection(firestore, 'teams') : null, [firestore]);
  const { data: teams, isLoading: teamsLoading } = useCollection<Team>(teamsRef);

  const matchesRef = useMemoFirebase(() => firestore ? collection(firestore, 'matches') : null, [firestore]);
  const { data: matches, isLoading: matchesLoading } = useCollection<Match>(matchesRef);

  const topTeamsRef = useMemoFirebase(() => firestore ? collection(firestore, 'top_teams') : null, [firestore]);
  const { data: topTeams, isLoading: topTeamsLoading } = useCollection<TopTeam>(topTeamsRef);

  const seedInitialData = async () => {
    if (!firestore || !teamsRef || !matchesRef) return;
    setIsSeeding(true);
    toast({ title: "Setting up initial data...", description: "Please wait." });
    try {
      const batch = writeBatch(firestore);

      // Seed Teams
      const mockTeams = getMockTeams();
      const teamsCollectionRef = collection(firestore, 'teams');
      const existingTeams = await getDocs(teamsRef);
      if (existingTeams.empty) {
        mockTeams.forEach(team => {
          const teamDocRef = doc(teamsCollectionRef, team.id);
          batch.set(teamDocRef, team);
        });
      }

      // Seed Matches
      const mockMatches = getMockMatches();
      const matchesCollectionRef = collection(firestore, 'matches');
      const existingMatches = await getDocs(matchesRef);
       if (existingMatches.empty) {
        mockMatches.forEach(match => {
          const matchDocRef = doc(matchesCollectionRef, match.id);
          batch.set(matchDocRef, match);
        });
      }
      
      await batch.commit();
      toast({ title: "Initial data seeded successfully!", variant: "default" });

    } catch (error) {
      console.error("Error seeding data:", error);
      toast({ title: "Error", description: "Could not seed initial data.", variant: "destructive" });
    } finally {
      setIsSeeding(false);
    }
  };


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
    );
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
        setDocumentNonBlocking(topTeamRef, { teamId: team.id }, { merge: false });
      } else {
        toast({
          title: "Limit Reached",
          description: "You can only select 4 top teams.",
          variant: "destructive"
        });
      }
    }
  };

  const handleAddNewTeam = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!firestore) return;
    const formData = new FormData(e.currentTarget);
    const newTeam = {
      name: formData.get('name') as string,
      logoUrl: `https://picsum.photos/seed/${(formData.get('name') as string).toLowerCase().replace(/\s/g, '-')}/100/100`,
      pool: formData.get('pool') as 'A' | 'B',
    };
    addDocumentNonBlocking(collection(firestore, 'teams'), newTeam);
    (e.target as HTMLFormElement).reset();
     toast({ title: "Team Added", description: `${newTeam.name} has been added.` });
  };


  return (
    <div className="container mx-auto p-4 md:p-6">
      <PageHeader
        title="Admin Panel"
        description="Manage teams, pools, matches, and top qualifying teams."
      />

      {teams && teams.length === 0 && !teamsLoading && (
         <Card className="mb-6">
          <CardHeader>
            <CardTitle>Welcome, Admin!</CardTitle>
            <CardDescription>It looks like there's no team data yet. Click the button to load the initial mock teams and matches into the database.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={seedInitialData} disabled={isSeeding}>
              {isSeeding ? 'Seeding Data...' : 'Seed Initial Data'}
            </Button>
          </CardContent>
        </Card>
      )}


      <Tabs defaultValue="teams">
        <TabsList className="grid w-full grid-cols-3 md:w-fit">
          <TabsTrigger value="teams">Manage Teams</TabsTrigger>
          <TabsTrigger value="top-teams">Top 4 Qualifiers</TabsTrigger>
          <TabsTrigger value="matches">Manage Matches</TabsTrigger>
        </TabsList>
        <TabsContent value="teams" className="mt-4 space-y-6">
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
           <Card>
            <CardHeader>
              <CardTitle>Add New Team</CardTitle>
              <CardDescription>Add a new team to the league.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="flex flex-col md:flex-row gap-4" onSubmit={handleAddNewTeam}>
                <Input name="name" placeholder="Team Name" required />
                 <Select name="pool" defaultValue="A" required>
                    <SelectTrigger className="w-full md:w-[180px]">
                      <SelectValue placeholder="Select a pool" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A">Pool A</SelectItem>
                      <SelectItem value="B">Pool B</SelectItem>
                    </SelectContent>
                  </Select>
                <Button type="submit">Add Team</Button>
              </form>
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
                      <Card key={team.id} className={`p-4 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${isTopTeam ? 'border-primary ring-2 ring-primary' : 'hover:shadow-md'}`} onClick={() => handleTopTeamChange(team)}>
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
        <TabsContent value="matches" className="mt-4">
           <Card>
                <CardHeader>
                    <CardTitle>Manage Matches</CardTitle>
                    <CardDescription>Update match details and results.</CardDescription>
                </CardHeader>
                <CardContent>
                    {matchesLoading ? <p>Loading matches...</p> : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Match</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Winner</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {matches?.map(match => {
                                    const team1 = teams?.find(t => t.id === match.team1Id);
                                    const team2 = teams?.find(t => t.id === match.team2Id);
                                    return (
                                        <TableRow key={match.id}>
                                            <TableCell className="font-medium">{team1?.name} vs {team2?.name}</TableCell>
                                            <TableCell>{match.status}</TableCell>
                                            <TableCell>
                                                <Select
                                                    defaultValue={match.winnerId || 'none'}
                                                    onValueChange={(value) => {
                                                        if (!firestore) return;
                                                        const matchDocRef = doc(firestore, 'matches', match.id);
                                                        setDocumentNonBlocking(matchDocRef, { winnerId: value === 'none' ? null : value }, { merge: true });
                                                    }}
                                                >
                                                    <SelectTrigger className="w-[180px]">
                                                        <SelectValue placeholder="Select Winner" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="none">None</SelectItem>
                                                        <SelectItem value={match.team1Id}>{team1?.name}</SelectItem>
                                                        <SelectItem value={match.team2Id}>{team2?.name}</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </TableCell>
                                        </TableRow>
                                    )
                                })}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
