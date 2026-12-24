import { supabase } from "../lib/supabase";

export default function Dashboard() {
  return (
    <main className="signup">
      <h1>Dashboard</h1>
      <button onClick={() => supabase.auth.signOut()}>Log out</button>
    </main>
  );
}