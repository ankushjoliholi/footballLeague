export interface Match {
  matchId: string;
  homeTeamId: string;
  awayTeamId: string | null; 
  homeScore: number | null
  awayScore: number | null;
  winnerId?: string | null;
  isBye: boolean;
  round: number;
}