'use client';

import { useFirebase, useDoc, useCollection, useMemoFirebase } from '@/firebase';
import type { Match, Team, Player } from '@/lib/types';
import { notFound, useRouter } from 'next/navigation';
import { PageHeader } from '@/components/PageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { doc, collection } from 'firebase/firestore';
import { useState, useEffect } from 'react';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { useToast } from '@/hooks/use-toast';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Input } from '@/components/ui/input';

export default function LiveScoringPage({ params }: { params: { matchId: string } }) {
    const { firestore, user, isUserLoading } = useFirebase();
    const router = useRouter();
    const { toast } = useToast();

    // Player and Team State
    const [team1, setTeam1] = useState<Team | null>(null);
    const [team2, setTeam2] = useState<Team | null>(null);
    const [team1Players, setTeam1Players] = useState<Player[]>([]);
    const [team2Players, setTeam2Players] = useState<Player[]>([]);
    
    // Innings State
    const [battingTeam, setBattingTeam] = useState<Team | null>(null);
    const [bowlingTeam, setBowlingTeam] = useState<Team | null>(null);
    const [onStrikeBatsmanId, setOnStrikeBatsmanId] = useState<string>('');
    const [nonStrikeBatsmanId, setNonStrikeBatsmanId] = useState<string>('');
    const [currentBowlerId, setCurrentBowlerId] = useState<string>('');

    // Ball-by-ball entry
    const [runsScored, setRunsScored] = useState('0');
    const [isExtra, setIsExtra] = useState<'' | 'wd' | 'nb'>('');
    const [isWicket, setIsWicket] = useState(false);


    // Firebase Hooks
    const adminRef = useMemoFirebase(() => user ? doc(firestore, 'roles_admin', user.uid) : null, [firestore, user]);
    const { data: admin } = useDoc(adminRef);

    const matchRef = useMemoFirebase(() => firestore ? doc(firestore, 'matches', params.matchId) : null, [firestore, params.matchId]);
    const { data: match, isLoading: isMatchLoading } = useDoc<Match>(matchRef);

    const teamsRef = useMemoFirebase(() => firestore ? collection(firestore, 'teams') : null, [firestore]);
    const { data: teams } = useCollection<Team>(teamsRef);

    const playersRef = useMemoFirebase(() => firestore ? collection(firestore, 'players') : null, [firestore]);
    const { data: players } = useCollection<Player>(playersRef);


    useEffect(() => {
        if (!isUserLoading && !user) {
            router.push('/login');
        }
    }, [user, isUserLoading, router]);

    useEffect(() => {
        if (match && teams) {
            const t1 = teams.find(t => t.id === match.team1Id) ?? null;
            const t2 = teams.find(t => t.id === match.team2Id) ?? null;
            setTeam1(t1);
            setTeam2(t2);

            // Set initial batting/bowling teams if not set
            if (!battingTeam) setBattingTeam(t1);
            if (!bowlingTeam) setBowlingTeam(t2);
        }
    }, [match, teams, battingTeam, bowlingTeam]);
    
    useEffect(() => {
        if (players && team1 && team2) {
            setTeam1Players(players.filter(p => p.teamId === team1.id));
            setTeam2Players(players.filter(p => p.teamId === team2.id));
        }
    }, [players, team1, team2]);


    const handleAddBall = () => {
        if (!matchRef || !match || !battingTeam || !bowlingTeam) return;

        // This is a simplified logic handler. A real app would have much more complex state management
        // for overs, wickets, strike rotation, etc.
        const runs = parseInt(runsScored);
        const currentInnings = match.score?.team1.overs === 0 && match.score?.team2.overs === 0 ? 'innings1' : 'innings2';
        const currentScore = match.score ? (battingTeam.id === match.team1Id ? match.score.team1 : match.score.team2) : { runs: 0, wickets: 0, overs: 0 };
        
        const newScore = {
            ...currentScore,
            runs: currentScore.runs + runs + (isExtra ? 1 : 0),
            wickets: currentScore.wickets + (isWicket ? 1 : 0),
            // Overs logic would be more complex
        };

        const updates = {
            status: 'live',
            score: {
                ...(match.score),
                [battingTeam.id === match.team1Id ? 'team1' : 'team2']: newScore
            },
        };

        setDocumentNonBlocking(matchRef, updates, { merge: true });
        toast({
            title: "Score Updated",
            description: `${runs} run(s) added.`,
        });

        // Reset form
        setRunsScored('0');
        setIsExtra('');
        setIsWicket(false);
    };

    if (isMatchLoading || isUserLoading) {
        return <div>Loading...</div>;
    }

    if (!admin) {
        return <div className="container mx-auto p-6">Access Denied.</div>;
    }
    
    if (!match || !team1 || !team2) {
        notFound();
    }

    const battingTeamPlayers = battingTeam?.id === team1?.id ? team1Players : team2Players;
    const bowlingTeamPlayers = bowlingTeam?.id === team1?.id ? team1Players : team2Players;


    return (
        <div className="container mx-auto p-4 md:p-6 space-y-6">
            <PageHeader title={`Live Scoring: ${team1.name} vs ${team2.name}`} description={`Venue: ${match.venue}`} />

            <Card>
                <CardHeader>
                    <CardTitle>Innings Setup</CardTitle>
                    <CardDescription>Select the teams and players for the current innings.</CardDescription>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label>Batting Team</Label>
                        <Select value={battingTeam?.id} onValueChange={(id) => { setBattingTeam(teams?.find(t => t.id === id) ?? null); setBowlingTeam(teams?.find(t => t.id !== id) ?? null); }}>
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value={team1.id}>{team1.name}</SelectItem>
                                <SelectItem value={team2.id}>{team2.name}</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                        <Label>Bowling Team</Label>
                        <Select value={bowlingTeam?.id} onValueChange={(id) => { setBowlingTeam(teams?.find(t => t.id === id) ?? null); setBattingTeam(teams?.find(t => t.id !== id) ?? null); }}>
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value={team1.id}>{team1.name}</SelectItem>
                                <SelectItem value={team2.id}>{team2.name}</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Players on Pitch</CardTitle>
                </CardHeader>
                <CardContent className="grid md:grid-cols-3 gap-6">
                     <div className="space-y-2">
                        <Label>On-Strike Batsman</Label>
                        <Select value={onStrikeBatsmanId} onValueChange={setOnStrikeBatsmanId}>
                            <SelectTrigger><SelectValue placeholder="Select Batsman" /></SelectTrigger>
                            <SelectContent>
                                {battingTeamPlayers.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                            </SelectContent>
                        </Select>
                     </div>
                     <div className="space-y-2">
                        <Label>Non-Strike Batsman</Label>
                        <Select value={nonStrikeBatsmanId} onValueChange={setNonStrikeBatsmanId}>
                            <SelectTrigger><SelectValue placeholder="Select Batsman" /></SelectTrigger>
                            <SelectContent>
                                {battingTeamPlayers.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                            </SelectContent>
                        </Select>
                     </div>
                      <div className="space-y-2">
                        <Label>Current Bowler</Label>
                        <Select value={currentBowlerId} onValueChange={setCurrentBowlerId}>
                            <SelectTrigger><SelectValue placeholder="Select Bowler" /></SelectTrigger>
                            <SelectContent>
                                {bowlingTeamPlayers.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                            </SelectContent>
                        </Select>
                     </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Log a Ball</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="flex items-center gap-4">
                        <div className="flex flex-col space-y-2">
                            <Label>Runs</Label>
                            <RadioGroup value={runsScored} onValueChange={setRunsScored} className="flex gap-2">
                                {[0,1,2,3,4,6].map(r => (
                                    <Label key={r} className="flex items-center justify-center border rounded-full w-10 h-10 cursor-pointer has-[:checked]:bg-primary has-[:checked]:text-primary-foreground">
                                        <RadioGroupItem value={String(r)} className="sr-only" />
                                        {r}
                                    </Label>
                                ))}
                            </RadioGroup>
                        </div>
                        <div className="flex flex-col space-y-2">
                             <Label>Extras</Label>
                            <RadioGroup value={isExtra} onValueChange={(val:''|'wd'|'nb')=>setIsExtra(val)} className="flex gap-2">
                                 <Label className="flex items-center justify-center border rounded-md px-3 h-10 cursor-pointer has-[:checked]:bg-primary has-[:checked]:text-primary-foreground">
                                    <RadioGroupItem value="wd" className="sr-only" /> Wide (wd)
                                </Label>
                                 <Label className="flex items-center justify-center border rounded-md px-3 h-10 cursor-pointer has-[:checked]:bg-primary has-[:checked]:text-primary-foreground">
                                    <RadioGroupItem value="nb" className="sr-only" /> No-Ball (nb)
                                </Label>
                            </RadioGroup>
                        </div>
                        <div className="flex flex-col space-y-2">
                             <Label>Wicket?</Label>
                             <Label className="flex items-center justify-center border rounded-md px-3 h-10 cursor-pointer has-[:checked]:bg-destructive has-[:checked]:text-destructive-foreground">
                                <Input type="checkbox" checked={isWicket} onChange={e => setIsWicket(e.target.checked)} className="sr-only" /> Wicket
                            </Label>
                        </div>
                     </div>
                     <Button onClick={handleAddBall} disabled={!onStrikeBatsmanId || !currentBowlerId}>
                        Add Ball to Over
                     </Button>
                </CardContent>
            </Card>

        </div>
    )
}
