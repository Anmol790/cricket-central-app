import type { Team, Player, Match, Standing, Innings, OnPitch } from './types';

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
  { id: 'p10', name: 'Recursive Rachel', teamId: '1', role: 'Batsman', gender: 'female', stats: { matches: 5, runs: 150, wickets: 0, average: 30, strikeRate: 110, catches: 2 } },


  // Insight Strikers
  { id: 'p4', name: 'Data Driver', teamId: '2', role: 'Batsman', gender: 'female', stats: { matches: 5, runs: 280, wickets: 1, average: 56, strikeRate: 140, catches: 2 } },
  { id: 'p5', name: 'Sparky Socket', teamId: '2', role: 'Bowler', gender: 'male', stats: { matches: 5, runs: 40, wickets: 12, average: 10, strikeRate: 90, catches: 5 } },
  { id: 'p11', name: 'Query Queen', teamId: '2', role: 'All-rounder', gender: 'female', stats: { matches: 5, runs: 180, wickets: 4, average: 45, strikeRate: 125, catches: 3 } },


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


const innings_m3_1: Innings = {
  teamId: '5',
  totalRuns: 165,
  totalWickets: 8,
  overs: 20,
  extras: { total: 5, wides: 3, noBalls: 2},
  batting: [
    { playerId: 'p8', name: 'API Arthur', runs: 85, balls: 55, fours: 8, sixes: 3, dismissal: 'c Captain Code b Kernel Knight' },
    { playerId: 'p-other', name: 'Steve Server', runs: 30, balls: 25, fours: 3, sixes: 0, dismissal: 'b Synapse Shadow' },
    { playerId: 'p-other2', name: 'Laura Latency', runs: 15, balls: 20, fours: 1, sixes: 0, dismissal: 'run out' },
    { playerId: 'p-other3', name: 'Gateway George', runs: 35, balls: 20, fours: 2, sixes: 2, dismissal: 'not out' },
  ],
  bowling: [
    { playerId: 'p9', name: 'Synapse Shadow', overs: 4, maidens: 0, runs: 30, wickets: 3 },
    { playerId: 'p-other-bowler', name: 'Ninja Ned', overs: 4, maidens: 0, runs: 40, wickets: 2 },
  ]
};

const innings_m3_2: Innings = {
  teamId: '6',
  totalRuns: 169,
  totalWickets: 5,
  overs: 19.1,
  extras: { total: 8, wides: 6, noBalls: 2},
  batting: [
    { playerId: 'p9', name: 'Synapse Shadow', runs: 45, balls: 30, fours: 5, sixes: 1, dismissal: 'not out' },
    { playerId: 'p-other4', name: 'Dojo Dan', runs: 60, balls: 45, fours: 6, sixes: 2, dismissal: 'b API Arthur' },
    { playerId: 'p-other5', name: 'Katana Kate', runs: 56, balls: 40, fours: 7, sixes: 0, dismissal: 'not out' },
  ],
  bowling: [
     { playerId: 'p8', name: 'API Arthur', overs: 4, maidens: 0, runs: 35, wickets: 1 },
     { playerId: 'p-other-bowler2', name: 'Serverless Sam', overs: 3.1, maidens: 0, runs: 45, wickets: 2 },
  ]
};

const innings_m1_1: Innings = {
  teamId: '1',
  totalRuns: 180,
  totalWickets: 4,
  overs: 18.2,
  extras: { total: 10, wides: 8, noBalls: 2},
  batting: [
    { playerId: 'p2', name: 'Vector Volt', runs: 75, balls: 45, fours: 8, sixes: 2, dismissal: 'c Data Driver b Sparky Socket' },
    { playerId: 'p1', name: 'Captain Code', runs: 40, balls: 30, fours: 4, sixes: 1, dismissal: 'not out' },
    { playerId: 'p10', name: 'Recursive Rachel', runs: 55, balls: 43, fours: 6, sixes: 0, dismissal: 'not out' },
  ],
  bowling: [
    { playerId: 'p5', name: 'Sparky Socket', overs: 3.2, maidens: 0, runs: 35, wickets: 2 },
    { playerId: 'p11', name: 'Query Queen', overs: 4, maidens: 0, runs: 40, wickets: 1 },
  ]
};

const onPitch: OnPitch = {
    batsmen: [
        { playerId: 'p1', name: 'Captain Code', runs: 40, balls: 30, fours: 4, sixes: 1, dismissal: 'not out' },
        { playerId: 'p10', name: 'Recursive Rachel', runs: 55, balls: 43, fours: 6, sixes: 0, dismissal: 'not out' }
    ],
    bowler: { playerId: 'p5', name: 'Sparky Socket', overs: 3.2, maidens: 0, runs: 35, wickets: 2 }
};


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
    onPitch: onPitch,
    innings1: innings_m1_1,
    highlights: "Vector Volt scored a quick 75. AI Avengers are on track for a big total."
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
    innings1: innings_m3_1,
    innings2: innings_m3_2,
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
