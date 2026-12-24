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
    setCheckEmail(false);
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

    if (data.user?.identities?.length === 0) {
      setSubmitError("An account with this email already exists. Try logging in.");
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
      <PageHeader title={<>Create your <span>player</span></>}>
        <PlayerCard
          name={name}
          fallbackName="Your name"
          rank={status === "done" ? "Level 1, ready to train" : "Level 1 rookie"}
          bars={FIELDS.map((_, index) => completed > index)}
          barsLabel={xpText}
          caption={{ left: xpText, right: unlocked ? "Badge unlocked!" : "Unlocks a badge" }}
          unlocked={unlocked}
        />
      </PageHeader>

      <form className="signup-form" onSubmit={handleSubmit} noValidate>
        {FIELDS.map((field) => {
          const valid = field.isValid(values[field.key]);
          const invalid = touched[field.key] && !valid;

          const shared = {
            id: field.key,
            label: field.label,
            value: values[field.key],
            placeholder: field.placeholder,
            autoComplete: field.autoComplete,
            error: invalid ? field.error : undefined,
            labelExtra: (
              <span className={valid ? "xp-tag is-earned" : "xp-tag"}>{valid ? "✓ 100 XP" : "+100 XP"}</span>
            ),
            onChange: (value: string) => {
              setValues((v) => ({ ...v, [field.key]: value }));
              setStatus("idle");
            },
            onBlur: () => setTouched((t) => ({ ...t, [field.key]: true })),
          };

          return field.key === "password" ? (
            <PasswordField key={field.key} {...shared} />
          ) : (
            <TextField key={field.key} type={field.type} {...shared} />
          );
        })}

        {submitError && <p className="field-error" role="alert">{submitError}</p>}
        {checkEmail && (
          <p className="field-note" role="status">
            We sent a link to {values.email}. Click it, then sign in.
          </p>
        )}

        <Button type="submit" disabled={status === "busy"}>
          {status === "busy" ? "Creating…" : status === "done" ? "You’re in!" : "Start playing"}
        </Button>
      </form>

      <AuthSwitch text="Already playing?" linkText="Sign in" to="/login" />
    </main>
  );
}
