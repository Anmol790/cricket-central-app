import type { Team, Player, Match, Standing } from './types';

const TEAMS: Team[] = [
  { id: '1', name: 'AI Avengers', logoUrl: 'https://picsum.photos/seed/ai-avengers/100/100', pool: 'A' },
  { id: '2', name: 'Insight Strikers', logoUrl: 'https://picsum.photos/seed/insight-strikers/100/100', pool: 'A' },
  { id: '3', name: 'Bit Stream Blazzers', logoUrl: 'https://picsum.photos/seed/bit-stream-blazzers/100/100', pool: 'A' },
  { id: '4', name: 'Pixel Predators', logoUrl: 'https://picsum.photos/seed/pixel-predators/100/100', pool: 'B' },
  { id: '5', name: 'Cloud Crusaders', logoUrl: 'https://picsum.photos/seed/cloud-crusaders/100/100', pool: 'B' },
  { id: '6', name: 'Neural Ninjas', logoUrl: 'https://picsum.photos/seed/neural-ninjas/100/100', pool: 'B' },
];

const PLAYERS: Player[] = [
  // AI Avengers
  { id: 'p1', name: 'Captain Code', teamId: '1', role: 'All-rounder', gender: 'male', stats: { matches: 5, runs: 250, wickets: 5, average: 50, strikeRate: 150, catches: 3 } },
  { id: 'p2', name: 'Vector Volt', teamId: '1', role: 'Batsman', gender: 'male', stats: { matches: 5, runs: 300, wickets: 0, average: 60, strikeRate: 130, catches: 1 } },
  { id: 'p3', name: 'Kernel Knight', teamId: '1', role: 'Bowler', gender: 'female', stats: { matches: 5, runs: 50, wickets: 10, average: 15, strikeRate: 80, catches: 4 } },

  // Insight Strikers
  { id: 'p4', name: 'Data Driver', teamId: '2', role: 'Batsman', gender: 'female', stats: { matches: 5, runs: 280, wickets: 1, average: 56, strikeRate: 140, catches: 2 } },
  { id: 'p5', name: 'Sparky Socket', teamId: '2', role: 'Bowler', gender: 'male', stats: { matches: 5, runs: 40, wickets: 12, average: 10, strikeRate: 90, catches: 5 } },

  // Bit Stream Blazzers
  { id: 'p6', name: 'Firewall Finn', teamId: '3', role: 'All-rounder', gender: 'male', stats: { matches: 5, runs: 200, wickets: 7, average: 40, strikeRate: 160, catches: 6 } },
  
  // Pixel Predators
  { id: 'p7', name: 'Render Rex', teamId: '4', role: 'Wicket-keeper', gender: 'female', stats: { matches: 5, runs: 180, wickets: 0, average: 36, strikeRate: 120, catches: 8 } },

  // Cloud Crusaders
  { id: 'p8', name: 'API Arthur', teamId: '5', role: 'Batsman', gender: 'male', stats: { matches: 5, runs: 320, wickets: 0, average: 80, strikeRate: 145, catches: 1 } },

  // Neural Ninjas
  { id: 'p9', name: 'Synapse Shadow', teamId: '6', role: 'Bowler', gender: 'female', stats: { matches: 5, runs: 30, wickets: 15, average: 8, strikeRate: 70, catches: 7 } },
];

const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
const yesterday = new Date();
yesterday.setDate(yesterday.getDate() - 1);
const twoDaysAgo = new Date();
twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);


const MATCHES: Match[] = [
  { 
    id: 'm1', 
    team1Id: '1', 
    team2Id: '2', 
    date: new Date().toISOString(), 
    venue: 'Silicon Valley Stadium', 
    status: 'live',
    stage: 'pool',
    score: {
      team1: { runs: 180, wickets: 4, overs: 18.2 },
      team2: { runs: 0, wickets: 0, overs: 0 },
    },
    highlights: "Vector Volt scored a quick 50. AI Avengers are on track for a big total."
  },
  { 
    id: 'm2', 
    team1Id: '4', 
    team2Id: '5', 
    date: tomorrow.toISOString(), 
    venue: 'Binary Park', 
    status: 'upcoming',
    stage: 'pool',
  },
  { 
    id: 'm3', 
    team1Id: '5', 
    team2Id: '6', 
    date: yesterday.toISOString(), 
    venue: 'The Cloud Arena', 
    status: 'completed',
    stage: 'pool',
    score: {
      team1: { runs: 165, wickets: 8, overs: 20 },
      team2: { runs: 169, wickets: 5, overs: 19.1 },
    },
    result: 'Neural Ninjas won by 5 wickets',
    winnerId: '6',
    highlights: 'A thrilling chase by Neural Ninjas, with Synapse Shadow hitting the winning runs. API Arthur scored a valiant 85 for the Crusaders.'
  },
  { 
    id: 'm4', 
    team1Id: '1', 
    team2Id: '3', 
    date: twoDaysAgo.toISOString(), 
    venue: 'Silicon Valley Stadium', 
    status: 'completed',
    stage: 'pool',
    score: {
      team1: { runs: 205, wickets: 5, overs: 20 },
      team2: { runs: 180, wickets: 9, overs: 20 },
    },
    result: 'AI Avengers won by 25 runs',
    winnerId: '1',
    highlights: 'Captain Code led from the front with an all-round performance.'
  },
];

const STANDINGS: Standing[] = [
  // Pool A
  { teamId: '1', matchesPlayed: 1, wins: 1, losses: 0, points: 2, netRunRate: 1.25 },
  { teamId: '2', matchesPlayed: 0, wins: 0, losses: 0, points: 0, netRunRate: 0.0 },
  { teamId: '3', matchesPlayed: 1, wins: 0, losses: 1, points: 0, netRunRate: -1.25 },
  // Pool B
  { teamId: '6', matchesPlayed: 1, wins: 1, losses: 0, points: 2, netRunRate: 0.85 },
  { teamId: '4', matchesPlayed: 0, wins: 0, losses: 0, points: 0, netRunRate: 0.0 },
  { teamId: '5', matchesPlayed: 1, wins: 0, losses: 1, points: 0, netRunRate: -0.85 },
].sort((a, b) => b.points - a.points || b.netRunRate - a.netRunRate);


export function getTeams(): Team[] {
  return TEAMS;
}

export function getTeamById(id: string): Team | undefined {
  return TEAMS.find(team => team.id === id);
}

export function getPlayers(): Player[] {
  return PLAYERS;
}

export function getPlayerById(id: string): Player | undefined {
  return PLAYERS.find(player => player.id === id);
}

export function getPlayersByTeamId(teamId: string): Player[] {
  return PLAYERS.filter(player => player.teamId === teamId);
}

export function getMatches(): Match[] {
  return MATCHES;
}

export function getMatchById(id: string): Match | undefined {
  return MATCHES.find(match => match.id === id);
}

export function getStandings(): Standing[] {
  return STANDINGS;
}
