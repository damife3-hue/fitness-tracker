import { useState } from "react";
import TextField from "./textField";
import type { TextFieldProps } from "./textField";

type PasswordFieldProps = Omit<TextFieldProps, "type" | "children" | "inputClassName">;

export default function PasswordField(props: PasswordFieldProps) {
  const [show, setShow] = useState(false);

  return (
    <TextField {...props} type={show ? "text" : "password"} inputClassName="has-toggle">
      <button type="button" className="toggle" onClick={() => setShow((s) => !s)}>
        {show ? "Hide" : "Show"}
      </button>
    </TextField>
  );
}
