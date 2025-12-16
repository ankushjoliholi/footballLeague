import type { Team } from '../models/team';

type TeamsTableProps = {
    teams: Team[];
}


const RatingsTable = ({teams}:TeamsTableProps) => {

    console.log('sss',teams);
    

    const sortedTeams = [...teams].sort((a, b) => b.rating - a.rating);

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-200 rounded-lg">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">
              Rank
            </th>
            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">
              Team
            </th>
            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">
              Win
            </th>
            
            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">
              Loss
            </th>
            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">
              Goal Points
            </th>
            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">
              Rating
            </th>
          </tr>
        </thead>

        <tbody>
          {sortedTeams.map((team, index) => (
            <tr
              key={team.id}
              className="border-t hover:bg-gray-50 transition"
            >
              <td className="px-4 py-2 text-sm text-gray-600">
                {index + 1}
              </td>
              <td className="px-4 py-2 text-sm font-medium text-gray-800">
                {team.name}
              </td>
              <td className="px-4 py-2 text-sm text-gray-700">
                {team.won}
              </td>
              <td className="px-4 py-2 text-sm text-gray-700">
                {team.lost}
              </td>
              <td className="px-4 py-2 text-sm text-gray-700">
                {team.goal_points}
              </td>
              <td className="px-4 py-2 text-sm text-gray-700">
                {team.rating}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default RatingsTable
