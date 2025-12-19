import { useState, useEffect } from "react";
import { generateDummyTeams } from "../data/generateDummyTeams";
import { generateMatches } from "../data/matchGenarator";
import { getWinner } from "../data/getWinner";
import { getWinnersFromRound } from "../data/getWinnersFromRound";

import TeamModal from "./TeamModal";

import type { Team } from "../models/teams";
import type { Round } from "../models/round";
import type { Match } from "../models/match";

const Bracket = () => {
  const [teams, setTeams] = useState<Team[]>([]);
  const [rounds, setRounds] = useState<Round[]>([]);

  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  /* -------------------- INIT ROUND 1 -------------------- */
  useEffect(() => {
    const dummyTeams = generateDummyTeams();
    setTeams(dummyTeams);

    const round1: Round = {
      roundNumber: 1,
      teams: dummyTeams,
      matches: generateMatches(dummyTeams, 1),
    };

    setRounds([round1]);
  }, []);

  /* -------------------- SCORE SUBMIT -------------------- */
  const handleSubmitScore = (teamId: string, goals: number) => {
    setRounds((prevRounds) =>
      prevRounds.map((round) => ({
        ...round,
        matches: round.matches.map((match) => {
          const updatedMatch: Match = {
            ...match,
            homeScore:
              match.homeTeamId === teamId ? goals : match.homeScore,
            awayScore:
              match.awayTeamId === teamId ? goals : match.awayScore,
          };

          if (
            updatedMatch.homeScore !== null &&
            updatedMatch.awayScore !== null
          ) {
            return {
              ...updatedMatch,
              winnerId: getWinner(updatedMatch),
            };
          }

          return updatedMatch;
        }),
      }))
    );
  };

  /* -------------------- AUTO CREATE NEXT ROUND -------------------- */
  useEffect(() => {
    if (rounds.length === 0) return;

    const lastRound = rounds[rounds.length - 1];

    // All matches must have winners
    const allCompleted = lastRound.matches.every(
      (m) => m.winnerId !== null
    );
    if (!allCompleted) return;

    // Champion decided
    

    // Prevent duplicate rounds
    const nextRoundExists = rounds.some(
      (r) => r.roundNumber === lastRound.roundNumber + 1
    );
    if (nextRoundExists) return;

    const winnerTeams = getWinnersFromRound(lastRound, teams);
    if (winnerTeams.length <= 1) return;

    const nextRound: Round = {
      roundNumber: lastRound.roundNumber + 1,
      teams: winnerTeams,
      matches: generateMatches(
        winnerTeams,
        lastRound.roundNumber + 1
      ),
    };

    setRounds((prev) => [...prev, nextRound]);
  }, [rounds, teams]);

  /* -------------------- UI -------------------- */
  return (
   <div className="p-6">
  <h1 className="text-2xl font-bold mb-6">Tournament Bracket</h1>

  {/* ROUNDS LEFT → RIGHT */}
  <div className="flex gap-20 overflow-x-auto">
    {rounds.map((round) => (
      <div
        key={round.roundNumber}
        className="flex flex-col gap-10 min-w-[320px]"
      >
        <h2 className="text-lg font-semibold text-center">
          Round {round.roundNumber}
        </h2>

        {round.matches.map((match) => {
          const homeTeam = teams.find(
            (t) => t.id === match.homeTeamId
          );
          const awayTeam = match.awayTeamId
            ? teams.find((t) => t.id === match.awayTeamId)
            : null;

          const winner = teams.find(
            (t) => t.id === match.winnerId
          );

          return (
            <div
              key={match.matchId}
              className="grid grid-cols-[220px_120px] gap-6 items-center"
            >
              {/* MATCH */}
              <div className="border rounded-lg p-4 shadow text-center">
                <div
                  className="cursor-pointer font-semibold"
                  onClick={() => {
                    if (homeTeam) {
                      setSelectedTeam(homeTeam);
                      setIsModalOpen(true);
                    }
                  }}
                >
                  {homeTeam?.name}
                  {match.homeScore !== null &&
                    ` (${match.homeScore})`}
                </div>

                <div className="text-gray-400 my-1">vs</div>

                <div
                  className="cursor-pointer font-semibold"
                  onClick={() => {
                    if (awayTeam) {
                      setSelectedTeam(awayTeam);
                      setIsModalOpen(true);
                    }
                  }}
                >
                  {awayTeam ? awayTeam.name : "BYE"}
                  {match.awayScore !== null &&
                    ` (${match.awayScore})`}
                </div>
              </div>

              {/* WINNER */}
              <div className="border rounded-lg p-3 text-center bg-gray-50">
                <p className="text-xs text-gray-500 mb-1">Winner</p>
                <p className="font-bold text-green-600">
                  {winner ? winner.name : "—"}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    ))}
  </div>

  {/* MODAL */}
  {selectedTeam && (
    <TeamModal
      team={selectedTeam}
      isOpen={isModalOpen}
      onClose={() => setIsModalOpen(false)}
      onSubmit={handleSubmitScore}
    />
  )}
</div>

  );
};

export default Bracket;
