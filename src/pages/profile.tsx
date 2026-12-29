import { useAuth } from "../lib/authContext";
import { supabase } from "../lib/supabase";
import Button from "../components/button";
import "../App.css";

export default function Profile() {
  const { user } = useAuth();

  return (
    <main className="signup app-page">
      <div className="app-body">
        <h1 className="page-title">Profile</h1>
        <p>{user?.email}</p>
        <Button variant="outline" onClick={() => supabase.auth.signOut()}>
          Log out
        </Button>
      </div>
    </main>
  );
}
