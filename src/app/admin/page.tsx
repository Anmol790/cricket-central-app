import { PageHeader } from '@/components/PageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function AdminPage() {
  return (
    <div className="container mx-auto p-4 md:p-6">
      <PageHeader
        title="Admin Panel"
        description="Manage teams, players, and match schedules. (This is a demo and does not save data)."
      />

      <Tabs defaultValue="matches">
        <TabsList className="grid w-full grid-cols-3 md:w-fit">
          <TabsTrigger value="matches">Manage Matches</TabsTrigger>
          <TabsTrigger value="teams">Manage Teams</TabsTrigger>
          <TabsTrigger value="players">Manage Players</TabsTrigger>
        </TabsList>
        <TabsContent value="matches" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Update Match Progress</CardTitle>
              <CardDescription>Select a match to update its score, status, or result.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="match-select">Select Match</Label>
                    <Input id="match-select" placeholder="Search for a match..." />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="team1-score">Team 1 Score</Label>
                        <Input id="team1-score" placeholder="e.g., 150/2" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="team2-score">Team 2 Score</Label>
                        <Input id="team2-score" placeholder="e.g., 120/5" />
                    </div>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="match-result">Match Result</Label>
                    <Input id="match-result" placeholder="e.g., Team 1 won by 30 runs" />
                </div>
                <Button>Update Match</Button>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="teams" className="mt-4">
            <Card>
                <CardHeader>
                <CardTitle>Edit Team Information</CardTitle>
                <CardDescription>Select a team to edit its name or logo.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="team-select">Select Team</Label>
                        <Input id="team-select" placeholder="Search for a team..." />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="team-name">Team Name</Label>
                        <Input id="team-name" placeholder="New team name" />
                    </div>
                    <Button>Update Team</Button>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="players" className="mt-4">
            <Card>
                <CardHeader>
                <CardTitle>Edit Player Details</CardTitle>
                <CardDescription>Select a player to edit their details or stats.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="player-select">Select Player</Label>
                        <Input id="player-select" placeholder="Search for a player..." />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="player-name">Player Name</Label>
                            <Input id="player-name" placeholder="New player name" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="player-role">Player Role</Label>
                            <Input id="player-role" placeholder="e.g., Batsman" />
                        </div>
                    </div>
                    <Button>Update Player</Button>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
