import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import "../styles/signUp.css"; // shared styles for both screens


const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

type Status = "idle" | "busy" | "done";

export default function LogIn() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [submitError, setSubmitError] = useState("");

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

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setSubmitError(error.message || "We couldn’t log you in. Check your details and try again.");
      setStatus("idle");
      return;
    }

    setStatus("done");
    navigate("/");
  }

  return (
    <main className="signup">
      <div className="signup-top">
        <div className="signup-heading">
          <h1>Welcome <span>back</span></h1>
        </div>
      </div>

      <form className="signup-form" onSubmit={handleSubmit} noValidate>
        <div>
          <div className="field-label"><label htmlFor="login-email">Email</label></div>
          <div className="field-control">
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              aria-invalid={emailInvalid || undefined}
              aria-describedby={emailInvalid ? "login-email-error" : undefined}
              onChange={(e) => { setEmail(e.target.value); setStatus("idle"); }}
            />
          </div>
          {emailInvalid && <p className="field-error" id="login-email-error">Add an email like you@example.com.</p>}
        </div>

        <div>
          <div className="field-label"><label htmlFor="login-password">Password</label></div>
          <div className="field-control">
            <input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              className="has-toggle"
              value={password}
              aria-invalid={passwordInvalid || undefined}
              aria-describedby={passwordInvalid ? "login-password-error" : undefined}
              onChange={(e) => { setPassword(e.target.value); setStatus("idle"); }}
            />
            <button type="button" className="toggle" onClick={() => setShowPassword((s) => !s)}>
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          {passwordInvalid && <p className="field-error" id="login-password-error">Enter your password.</p>}
        </div>

        {submitError && <p className="field-error" role="alert">{submitError}</p>}

        <button type="submit" className="submit" disabled={status === "busy"}>
          {status === "busy" ? "Logging in…" : done ? "You’re in!" : "Log in"}
        </button>
      </form>

      <p className="signin">
        New here? <Link to="/signup">Create an account</Link>
      </p>
    </main>
  );
}
