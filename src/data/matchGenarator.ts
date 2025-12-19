import { v4 as uuid } from "uuid";
import type { Team } from "../models/teams";
import type { Match } from "../models/match";

export const generateMatches = (
  teams: Team[],
  roundNumber: number
): Match[] => {
  const matches: Match[] = [];

  // Clone array (never mutate state)
  const teamList = [...teams];

  // ✅ ADD BYE ONLY IF ODD
  if (teamList.length % 2 !== 0) {
    teamList.push(null as unknown as Team);
  }

  for (let i = 0; i < teamList.length; i += 2) {
    const home = teamList[i];
    const away = teamList[i + 1];

    matches.push({
      matchId: uuid(),
      round: roundNumber,
      homeTeamId: home.id,
      awayTeamId: away ? away.id : null,
      homeScore: null,
      awayScore: null,
      isBye: !away,
      winnerId: !away ? home.id : null, // auto-win if BYE
    });
  }

  return matches;
};
