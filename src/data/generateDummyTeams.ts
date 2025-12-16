// data/generateDummyTeams.ts
import type { Team } from "../models/team";
import { generateId } from "../utils/uuid";

export const generateDummyTeams = (): Team[] =>
  Array.from({ length: 15 }, (_, i) => ({
    id: generateId(),
    name: `Team ${String.fromCharCode(65 + i)}`,
    played : 0,
    won : 0,
    lost : 0,
    drawn : 0,
    goal_points : 0, 
    rating: 1000,
  }));
