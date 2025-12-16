import { useForm } from "react-hook-form";
import type { Team } from "../models/team";
import { generateId } from "../utils/uuid";
import { generateDummyTeams } from "../data/generateDummyTeams";
import { useState } from "react";

type FormValues = {
  name: string;
};

type Props = {
  onTeamsCreated: (teams: Team[]) => void;
};

export default function TeamSetupForm({ onTeamsCreated }: Props) {
  const { register, handleSubmit, reset } = useForm<FormValues>();
  const [teams, setTeams] = useState<Team[]>([]);

  const onSubmit = (data: FormValues) => {
    if (teams.length >= 15) return;

    const newTeam: Team = {
      id: generateId(),
      name: data.name,
      rating: 1000,
        won: 0, 
        lost: 0,
        played: 0,
        drawn: 0,
        goal_points: 0,
    };

    const updated = [...teams, newTeam];
    setTeams(updated);
    reset();

    if (updated.length === 15) {
      onTeamsCreated(updated);
    }
  };

  const handleAddDummyTeams = () => {
    const dummyTeams = generateDummyTeams();
    setTeams(dummyTeams);
    onTeamsCreated(dummyTeams);
  };

  return (
    <div className="max-w-md mx-auto p-4 border rounded-lg">
      <h2 className="text-lg font-semibold mb-4">
        Team Setup
      </h2>

      {/* Manual Team Entry */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex gap-2 mb-4"
      >
        <input
          {...register("name", { required: true })}
          placeholder="Enter team name"
          className="flex-1 border px-3 py-2 rounded"
          disabled={teams.length >= 15}
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 rounded disabled:opacity-50"
          disabled={teams.length >= 15}
        >
          Add
        </button>
      </form>

      {/* Dummy Teams Button */}
      <button
        onClick={handleAddDummyTeams}
        className="w-full bg-gray-800 text-white py-2 rounded mb-4"
      >
        Add 15 Dummy Teams
      </button>

      {/* Status */}
      <p className="text-sm text-gray-600">
        Teams added: {teams.length} / 15
      </p>
    </div>
  );
}
