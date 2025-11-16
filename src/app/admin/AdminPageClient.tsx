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
import type { Team, Admin, TopTeam, Match, Player } from '@/lib/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import Image from 'next/image';
import { getTeams as getMockTeams, getMatches as getMockMatches, getPlayers as getMockPlayers } from '@/lib/data';
import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { CalendarIcon, ArrowRight } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function AdminPageClient() {
  const { firestore, user } = useFirebase();
  const { toast } = useToast();
  const [isSeeding, setIsSeeding] = useState(false);
  const [selectedTeamId, setSelectedTeamId] = useState<string | null>(null);

  const adminRef = useMemoFirebase(() => user ? doc(firestore, 'roles_admin', user.uid) : null, [firestore, user]);
  const { data: admin, isLoading: isAdminLoading } = useDoc<Admin>(adminRef);

  const teamsRef = useMemoFirebase(() => firestore ? collection(firestore, 'teams') : null, [firestore]);
  const { data: teams, isLoading: teamsLoading } = useCollection<Team>(teamsRef);

  const matchesRef = useMemoFirebase(() => firestore ? collection(firestore, 'matches') : null, [firestore]);
  const { data: matches, isLoading: matchesLoading } = useCollection<Match>(matchesRef);

  const playersRef = useMemoFirebase(() => firestore ? collection(firestore, 'players') : null, [firestore]);
  const { data: players, isLoading: playersLoading } = useCollection<Player>(playersRef);

  const topTeamsRef = useMemoFirebase(() => firestore ? collection(firestore, 'top_teams') : null, [firestore]);
  const { data: topTeams, isLoading: topTeamsLoading } = useCollection<TopTeam>(topTeamsRef);

  useEffect(() => {
    if (teams && teams.length > 0 && !selectedTeamId) {
      setSelectedTeamId(teams[0].id);
    }
  }, [teams, selectedTeamId]);


  const seedInitialData = async () => {
    if (!firestore || !teamsRef || !matchesRef || !playersRef) return;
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

      // Seed Players
      const mockPlayers = getMockPlayers();
      const playersCollectionRef = collection(firestore, 'players');
      const existingPlayers = await getDocs(playersRef);
      if (existingPlayers.empty) {
        mockPlayers.forEach(player => {
          const playerDocRef = doc(playersCollectionRef); // Auto-generate ID
          batch.set(playerDocRef, { ...player, id: playerDocRef.id }); // Save with generated ID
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
  
  const handleAddNewPlayer = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!firestore || !selectedTeamId) return;

    const formData = new FormData(e.currentTarget);
    const newPlayer = {
      name: formData.get('playerName') as string,
      role: formData.get('playerRole') as Player['role'],
      gender: formData.get('playerGender') as Player['gender'],
      teamId: selectedTeamId,
      // Default stats for a new player
      stats: { matches: 0, runs: 0, wickets: 0, average: 0, strikeRate: 0, catches: 0 },
    };

    addDocumentNonBlocking(collection(firestore, 'players'), newPlayer);
    (e.target as HTMLFormElement).reset();
    toast({ title: "Player Added", description: `${newPlayer.name} has been added to the team.` });
  };

  const handleMatchUpdate = (matchId: string, field: keyof Match, value: any) => {
    if (!firestore) return;
    const matchDocRef = doc(firestore, 'matches', matchId);
    setDocumentNonBlocking(matchDocRef, { [field]: value }, { merge: true });
  };

  const playersForSelectedTeam = players?.filter(p => p.teamId === selectedTeamId) || [];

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
        <TabsList className="grid w-full grid-cols-4 md:w-fit">
          <TabsTrigger value="teams">Manage Teams</TabsTrigger>
          <TabsTrigger value="players">Manage Players</TabsTrigger>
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
         <TabsContent value="players" className="mt-4 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Manage Players</CardTitle>
              <CardDescription>Add or edit players for each team.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="team-select">Select a Team</Label>
                <Select value={selectedTeamId || ''} onValueChange={setSelectedTeamId}>
                  <SelectTrigger id="team-select">
                    <SelectValue placeholder="Select a team to manage" />
                  </SelectTrigger>
                  <SelectContent>
                    {teams?.map(team => (
                      <SelectItem key={team.id} value={team.id}>{team.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selectedTeamId && (
                <>
                  <Card>
                    <CardHeader>
                      <CardTitle>Add New Player</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <form className="grid grid-cols-1 md:grid-cols-4 gap-4" onSubmit={handleAddNewPlayer}>
                        <Input name="playerName" placeholder="Player Name" required className="md:col-span-2" />
                        <Select name="playerRole" required defaultValue="Batsman">
                          <SelectTrigger>
                            <SelectValue placeholder="Select a role" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Batsman">Batsman</SelectItem>
                            <SelectItem value="Bowler">Bowler</SelectItem>
                            <SelectItem value="All-rounder">All-rounder</SelectItem>
                            <SelectItem value="Wicket-keeper">Wicket-keeper</SelectItem>
                          </SelectContent>
                        </Select>
                        <div className="flex flex-col space-y-2">
                           <Label>Gender</Label>
                            <RadioGroup name="playerGender" defaultValue="male" className="flex gap-4">
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="male" id="male" />
                                    <Label htmlFor="male">Male</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="female" id="female" />
                                    <Label htmlFor="female">Female</Label>
                                </div>
                            </RadioGroup>
                        </div>

                        <Button type="submit" className="md:col-span-4">Add Player</Button>
                      </form>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Player Roster</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {playersLoading ? <p>Loading players...</p> : (
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Name</TableHead>
                              <TableHead>Role</TableHead>
                              <TableHead>Gender</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {playersForSelectedTeam.length > 0 ? playersForSelectedTeam.map((player) => (
                              <TableRow key={player.id}>
                                <TableCell className="font-medium">{player.name}</TableCell>
                                <TableCell>{player.role}</TableCell>
                                <TableCell className='capitalize'>{player.gender}</TableCell>
                              </TableRow>
                            )) : (
                              <TableRow>
                                <TableCell colSpan={3} className="text-center text-muted-foreground">No players in this team yet.</TableCell>
                              </TableRow>
                            )}
                          </TableBody>
                        </Table>
                      )}
                    </CardContent>
                  </Card>
                </>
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
                    <CardDescription>Update match details, results, and provide live scoring.</CardDescription>
                </CardHeader>
                <CardContent>
                    {matchesLoading ? <p>Loading matches...</p> : (
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Match</TableHead>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Venue</TableHead>
                                        <TableHead>Winner</TableHead>
                                        <TableHead>Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {matches?.map(match => {
                                        const team1 = teams?.find(t => t.id === match.team1Id);
                                        const team2 = teams?.find(t => t.id === match.team2Id);
                                        return (
                                            <TableRow key={match.id}>
                                                <TableCell className="font-medium min-w-[200px]">{team1?.name} vs {team2?.name}</TableCell>
                                                <TableCell>
                                                    <Popover>
                                                        <PopoverTrigger asChild>
                                                            <Button
                                                                variant={"outline"}
                                                                className={cn(
                                                                "w-[200px] justify-start text-left font-normal",
                                                                !match.date && "text-muted-foreground"
                                                                )}
                                                            >
                                                                <CalendarIcon className="mr-2 h-4 w-4" />
                                                                {match.date ? format(new Date(match.date), "PPP") : <span>Pick a date</span>}
                                                            </Button>
                                                        </PopoverTrigger>
                                                        <PopoverContent className="w-auto p-0">
                                                            <Calendar
                                                                mode="single"
                                                                selected={new Date(match.date)}
                                                                onSelect={(date) => handleMatchUpdate(match.id, 'date', date?.toISOString())}
                                                                initialFocus
                                                            />
                                                        </PopoverContent>
                                                    </Popover>
                                                </TableCell>
                                                 <TableCell>
                                                    <Input 
                                                        defaultValue={match.venue}
                                                        onBlur={(e) => handleMatchUpdate(match.id, 'venue', e.target.value)}
                                                        className="w-[180px]"
                                                    />
                                                </TableCell>
                                                <TableCell>
                                                    <Select
                                                        defaultValue={match.winnerId || 'none'}
                                                        onValueChange={(value) => {
                                                            const updates: Partial<Match> = { winnerId: value === 'none' ? null : value };
                                                            if (value !== 'none') {
                                                                updates.status = 'completed';
                                                            }
                                                            if (!firestore) return;
                                                            const matchDocRef = doc(firestore, 'matches', match.id);
                                                            setDocumentNonBlocking(matchDocRef, updates, { merge: true });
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
                                                <TableCell>
                                                    <Button asChild variant="outline" size="sm">
                                                        <Link href={`/admin/matches/${match.id}/scoring`}>
                                                            Live Score <ArrowRight className="ml-2 h-4 w-4" />
                                                        </Link>
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        )
                                    })}
                                </TableBody>
                            </Table>
                        </div>
                    )}
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
