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
