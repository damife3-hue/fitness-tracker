import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/authContext";
import PageHeader from "../components/pageHeader";
import PlayerCard from "../components/playerCard";
import Button from "../components/button";
import ProgressCard from "../components/progressCard";
import InfoCard from "../components/infoCard";
import "../App.css";


export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const savedName = user?.user_metadata?.name;
  const name = typeof savedName === "string" ? savedName : "";

  // Placeholder numbers. In sections 8 and 9 these will come from Supabase.
  const xp = 120;
  const weekly = { done: 1, total: 3 };
  const lastWorkout = { title: "Upper body", detail: "Yesterday, 4 exercises" };

  // Three bars of 100 XP each. Each bar fills between 0 and 1.
  const xpBars = [0, 1, 2].map((index) => Math.min(Math.max((xp - index * 100) / 100, 0), 1));
  const xpText = `${xp} of 300 XP`;

  return (
    <main className="signup app-page">
      <PageHeader title={<>Today’s <span>quest</span></>}>
        <PlayerCard
          name={name}
          fallbackName="Player"
          rank="Level 1 rookie"
          bars={xpBars}
          barsLabel={xpText}
          caption={{ left: xpText }}
          unlocked
        />
      </PageHeader>

      <div className="app-body">
        <Button onClick={() => navigate("/add-log?type=workout")}>Log workout</Button>

        <ProgressCard
          title="Weekly target"
          summary={`${weekly.done} of ${weekly.total} workouts`}
          done={weekly.done}
          total={weekly.total}
        />

        <InfoCard
          label="Last workout"
          title={lastWorkout.title}
          detail={lastWorkout.detail}
          buttonText="View history"
          onButtonClick={() => navigate("/progress")}
        />

        <Button variant="outline" onClick={() => navigate("/add-log?type=meal")}>
          Log meal
        </Button>
      </div>
    </main>
  );
}
