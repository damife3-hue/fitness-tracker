import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import PageHeader from "../components/pageHeader";
import PlayerCard from "../components/playerCard";
import TextField from "../components/textField";
import PasswordField from "../components/passwordField";
import Button from "../components/button";
import AuthSwitch from "../components/authSwitch";
import "../styles/auth.css";

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

type Status = "idle" | "busy" | "done";

export default function LogIn() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [submitError, setSubmitError] = useState("");
  const [playerName, setPlayerName] = useState("");

  const done = status === "done";
  const emailInvalid = tried && !EMAIL_PATTERN.test(email);
  const passwordInvalid = tried && !password;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status !== "idle") return;
    if (!EMAIL_PATTERN.test(email) || !password) {
      setTried(true);
      return;
    }

    setStatus("busy");
    setSubmitError("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setSubmitError(error.message || "We couldn’t log you in. Check your details and try again.");
      setStatus("idle");
      return;
    }

    // The name was saved at sign up, so read it back to fill the card.
    const savedName = data.user?.user_metadata?.name;
    setPlayerName(typeof savedName === "string" ? savedName : "");
    setStatus("done");

    // Leave the unlocked card on screen for a moment, then go to the app.
    setTimeout(() => navigate("/"), 1200);
  }

  function resetStatus() {
    setStatus("idle");
    setPlayerName("");
  }

  return (
    <main className="signup">
      <PageHeader title={<>Welcome <span>back</span></>}>
        <PlayerCard
          name={playerName}
          fallbackName={done ? "You’re in!" : "Who’s training?"}
          rank={done ? (playerName ? "Level 1 rookie" : "Card unlocked") : "Log in to unlock your card"}
          bars={[done || EMAIL_PATTERN.test(email), done || password.length > 0]}
          unlocked={done}
          avatarLocked={!done}
          live
        />
      </PageHeader>

      <form className="signup-form" onSubmit={handleSubmit} noValidate>
        <TextField
          id="login-email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          error={emailInvalid ? "Add an email like you@example.com." : undefined}
          onChange={(value) => { setEmail(value); resetStatus(); }}
        />

        <PasswordField
          id="login-password"
          label="Password"
          autoComplete="current-password"
          value={password}
          error={passwordInvalid ? "Enter your password." : undefined}
          onChange={(value) => { setPassword(value); resetStatus(); }}
        />

        {submitError && <p className="field-error" role="alert">{submitError}</p>}

        <Button type="submit" disabled={status === "busy"}>
          {status === "busy" ? "Logging in…" : done ? "You’re in!" : "Log in"}
        </Button>
      </form>

      <AuthSwitch text="New here?" linkText="Create an account" to="/signup" />
    </main>
  );
}
