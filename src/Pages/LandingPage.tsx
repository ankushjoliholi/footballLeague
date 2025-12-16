import type { Team } from "../models/team";
import TeamsTable from "./../Components/RatingsTable";

type Props = {
  teams: Team[];
};

const LandingPage = ({ teams }: Props) => {

    
  return (
    <div className="w-full p-6">
      <h1 className="text-2xl font-bold mb-4">
        League Dashboard
      </h1>

      <TeamsTable teams={teams} />

      {/* Later:
          - Generate Match button
          - Match history
          - Next round schedule
      */}
    </div>
  );
};

export default LandingPage;
