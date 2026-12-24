import { Link } from "react-router-dom";

type AuthSwitchProps = {
  text: string; // for example "Already playing?"
  linkText: string; // for example "Sign in"
  to: string; // for example "/login"
};

export default function AuthSwitch({ text, linkText, to }: AuthSwitchProps) {
  return (
    <p className="signin">
      {text} <Link to={to}>{linkText}</Link>
    </p>
  );
}
