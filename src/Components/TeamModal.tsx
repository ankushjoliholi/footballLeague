// components/TeamModal.tsx
import { useState } from "react";
import type { Team } from "../models/teams";

interface Props {
  team: Team;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (teamId: string, goals: number) => void;
}

const TeamModal = ({ team, isOpen, onClose, onSubmit }: Props) => {
  const [goals, setGoals] = useState<number>(0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-80 shadow-lg">
        <h2 className="text-xl font-bold mb-4">{team.name} Details</h2>
        <p>Rating: {team.rating}</p>
        <p>Won: {team.won}</p>
        <p>Lost: {team.lost}</p>
        <p>Played: {team.played}</p>
        <p>Drawn: {team.drawn}</p>
        <p>Goal Points: {team.goal_points}</p>

        <div className="mt-4">
          <label className="block mb-1 font-medium">Enter Goals:</label>
          <input
            type="number"
            className="border p-2 w-full rounded mb-4"
            value={goals}
            onChange={(e) => setGoals(Number(e.target.value))}
          />
          <div className="flex justify-end gap-2">
            <button
              className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              onClick={() => {
                onSubmit(team.id, goals);
                onClose();
              }}
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamModal;
