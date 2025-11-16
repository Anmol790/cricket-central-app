
export type Team = {
  id: string;
  name: string;
  logoUrl: string;
  pool: 'A' | 'B';
};

export type Player = {
  id: string;
  name: string;
  role: 'Batsman' | 'Bowler' | 'All-rounder' | 'Wicket-keeper';
  gender: 'male' | 'female';
  stats: {
    matches: number;
    runs: number;
    wickets: number;
    average: number;
    strikeRate: number;
    catches: number;
  };
  teamId: string;
};

export type BatsmanScore = {
  playerId: string;
  name: string;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  dismissal?: string;
};

export type BowlerScore = {
  playerId: string;
  name: string;
  overs: number;
  maidens: number;
  runs: number;
  wickets: number;
};

export type Innings = {
  teamId: string;
  batting: BatsmanScore[];
  bowling: BowlerScore[];
  totalRuns: number;
  totalWickets: number;
  overs: number;
  extras: {
    total: number;
    wides: number;
    noBalls: number;
  };
};

export type OnPitch = {
  batsmen: [BatsmanScore, BatsmanScore];
  bowler: BowlerScore;
};

export type Match = {
  id: string;
  team1Id: string;
  team2Id: string;
  date: string;
  venue: string;
  status: 'upcoming' | 'live' | 'completed';
  result?: string;
  score?: {
    team1: {
      runs: number;
      wickets: number;
      overs: number;
    };
    team2: {
      runs: number;
      wickets: number;
      overs: number;
    };
  };
  innings1?: Innings;
  innings2?: Innings;
  onPitch?: OnPitch;
  highlights?: string;
  commentary?: Commentary[];
  winnerId?: string | null;
  stage: 'pool' | 'semifinal' | 'final' | 'third-place';
};

export type Commentary = {
  over: number;
  ball: number;
  text: string;
};

export type Standing = {
  teamId: string;
  matchesPlayed: number;
  wins: number;
  losses: number;
  points: number;
  netRunRate: number;
};

export type Admin = {
  username: string;
};

export type TopTeam = {
  teamId: string;
};

export type PlayerMatchStatistic = {
  id: string;
  playerId: string;
  matchId: string;
  runsScored: number;
  wicketsTaken: number;
  catchesTaken: number;
};
