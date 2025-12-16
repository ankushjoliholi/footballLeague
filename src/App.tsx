import { useState } from "react";
import "./App.css";
import LandingPage from "./Pages/LandingPage";
import TeamSetupForm from "./Components/TeamSetupForm";
import type { Team } from "./models/team";

const App = () => {
  const [teams, setTeams] = useState<Team[] | null>(null);

  // STEP 1: If teams are NOT created → show setup form
  if (!teams) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <TeamSetupForm onTeamsCreated={setTeams} />
      </div>
    );
  }

  // STEP 2: Teams exist → go to landing page
  return (
    <div className="flex flex-col items-center justify-center">
      <LandingPage teams={teams} />
    </div>
  );
};

export default App;
