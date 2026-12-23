import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import "../styles/signUp.css";

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

type FieldKey = "name" | "email" | "password";
type Status = "idle" | "busy" | "done";

type Field = {
  key: FieldKey;
  label: string;
  type: string;
  autoComplete: string;
  placeholder: string;
  error: string;
  isValid: (value: string) => boolean;
};

const FIELDS: Field[] = [
  { key: "name", label: "First name", type: "text", autoComplete: "given-name", placeholder: "Ada",
    error: "Enter at least 2 letters.", isValid: (v) => v.trim().length >= 2 },
  { key: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "you@example.com",
    error: "Add an email like you@example.com.", isValid: (v) => EMAIL_PATTERN.test(v) },
  { key: "password", label: "Password", type: "password", autoComplete: "new-password", placeholder: "8 characters or more",
    error: "Use 8 characters or more.", isValid: (v) => v.length >= 8 },
];

export default function SignUp() {
  const navigate = useNavigate();
  const [values, setValues] = useState<Record<FieldKey, string>>({ name: "", email: "", password: "" });
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [submitError, setSubmitError] = useState("");
  const [checkEmail, setCheckEmail] = useState(false);

  const completed = FIELDS.filter((f) => f.isValid(values[f.key])).length;
  const unlocked = completed === FIELDS.length;
  const name = values.name.trim();
  const xpText = `${completed * 100} of 300 XP`;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status !== "idle") return;
    if (!unlocked) {
      setTouched({ name: true, email: true, password: true });
      return;
    }

    setStatus("busy");
    setSubmitError("");

    const { data, error } = await supabase.auth.signUp({
      email: values.email.trim(),
      password: values.password,
      options: { data: { name } },
    });

    if (error) {
      setSubmitError(error.message || "We couldn’t create your account. Try again.");
      setStatus("idle");
      return;
    }

    setStatus("done");
    if (data.session) {
      navigate("/");
    } else {
      setCheckEmail(true);
    }
  }

  return (
    <main className="signup">
      <div className="signup-top">
        <div className="signup-heading">
          <h1>Create your <span>player</span></h1>
        </div>

        <section className="card" aria-label="Your player card">
          <div className="card-player">
            <div className="card-avatar" aria-hidden="true">{name ? name[0].toUpperCase() : "?"}</div>
            <div className="card-details">
              <div className="card-name">{name || "Your name"}</div>
              <div className="card-rank">{status === "done" ? "Level 1, ready to train" : "Level 1 rookie"}</div>
            </div>
          </div>

          <div className="xp" role="img" aria-label={xpText}>
            {FIELDS.map((field, index) => (
              <div className="xp-track" key={field.key}>
                <div className={`xp-fill${completed > index ? " is-full" : ""}`} />
              </div>
            ))}
          </div>

          <div className="xp-text" aria-live="polite">
            <span>{xpText}</span>
            <span className="muted">{unlocked ? "Badge unlocked!" : "Unlocks a badge"}</span>
          </div>

          <svg className="badge" width="58" height="64" viewBox="0 0 58 64" aria-hidden="true">
            <path d="M29 3l26 15v28L29 61 3 46V18z" fill={unlocked ? "#8CF5C4" : "#DCE1F5"} stroke="#101A3D" strokeWidth="3" strokeLinejoin="round" />
            {unlocked ? (
              <path d="M29 17l4.5 9.5 10.5 1.3-7.7 7.2 2 10.4L29 40.3l-9.3 5.1 2-10.4-7.7-7.2 10.5-1.3z" fill="#101A3D" />
            ) : (
              <g fill="none" stroke="#101A3D" strokeWidth="3" strokeLinecap="round">
                <rect x="19" y="30" width="20" height="15" rx="3" />
                <path d="M23 30v-5a6 6 0 0 1 12 0v5" />
              </g>
            )}
          </svg>
        </section>
      </div>

      <form className="signup-form" onSubmit={handleSubmit} noValidate>
        {FIELDS.map((field) => {
          const valid = field.isValid(values[field.key]);
          const invalid = touched[field.key] && !valid;
          const isPassword = field.key === "password";

          return (
            <div className="field" key={field.key}>
              <div className="field-label">
                <label htmlFor={field.key}>{field.label}</label>
                <span className={valid ? "xp-tag is-earned" : "xp-tag"}>{valid ? "✓ 100 XP" : "+100 XP"}</span>
              </div>
              <div className="field-control">
                <input
                  id={field.key}
                  name={field.key}
                  type={isPassword && showPassword ? "text" : field.type}
                  autoComplete={field.autoComplete}
                  placeholder={field.placeholder}
                  value={values[field.key]}
                  className={isPassword ? "has-toggle" : undefined}
                  aria-invalid={invalid || undefined}
                  aria-describedby={invalid ? `${field.key}-error` : undefined}
                  onChange={(e) => {
                    setValues((v) => ({ ...v, [field.key]: e.target.value }));
                    setStatus("idle");
                  }}
                  onBlur={() => setTouched((t) => ({ ...t, [field.key]: true }))}
                />
                {isPassword && (
                  <button type="button" className="toggle" onClick={() => setShowPassword((s) => !s)}>
                    {showPassword ? "Hide" : "Show"}
                  </button>
                )}
              </div>
              {invalid && <p className="field-error" id={`${field.key}-error`}>{field.error}</p>}
            </div>
          );
        })}

        {submitError && <p className="field-error" role="alert">{submitError}</p>}
        {checkEmail && (
          <p className="field-note" role="status">
            We sent a link to {values.email}. Click it, then sign in.
          </p>
        )}

        <button type="submit" className="submit" disabled={status === "busy"}>
          {status === "busy" ? "Creating…" : status === "done" ? "You’re in!" : "Start playing"}
        </button>
      </form>

      <p className="signin">
        Already playing? <Link to="/login">Sign in</Link>
      </p>
    </main>
  );
}
