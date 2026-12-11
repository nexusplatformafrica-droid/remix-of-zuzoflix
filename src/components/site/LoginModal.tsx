import { useState, type FormEvent } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";

const NOT_CONNECTED = "Accounts are not switched on yet. Please check back soon.";

function GoogleLogo() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
    </svg>
  );
}

/**
 * Floating login window. Design only for now: the site owner will connect their own
 * database later, and the two handlers below are where sign-in gets wired.
 */
export function LoginModal({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [note, setNote] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setNote(NOT_CONNECTED);
  };
  const onGoogle = () => setNote(NOT_CONNECTED);
  const pick = (m: "in" | "up") => {
    setMode(m);
    setNote("");
  };

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(o) => {
        if (!o) setNote("");
        onOpenChange(o);
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="mmx-login-overlay" />
        <Dialog.Content className="mmx-login">
          <Dialog.Close className="mmx-login-close" aria-label="Close">
            <X size={18} />
          </Dialog.Close>
          <div className="mmx-login-brand">ZUZOFLIX</div>
          <Dialog.Title className="mmx-login-title">{mode === "in" ? "Welcome back" : "Create your account"}</Dialog.Title>
          <Dialog.Description className="mmx-login-sub">
            {mode === "in" ? "Log in to keep watching." : "Join to enjoy English and Luganda movies."}
          </Dialog.Description>

          <div className="mmx-login-tabs" role="tablist">
            <button type="button" role="tab" aria-selected={mode === "in"} className={mode === "in" ? "on" : ""} onClick={() => pick("in")}>
              Log in
            </button>
            <button type="button" role="tab" aria-selected={mode === "up"} className={mode === "up" ? "on" : ""} onClick={() => pick("up")}>
              Sign up
            </button>
          </div>

          <button type="button" className="mmx-google" onClick={onGoogle}>
            <GoogleLogo />
            Continue with Google
          </button>

          <div className="mmx-login-or">
            <span>or</span>
          </div>

          <form onSubmit={onSubmit}>
            <label>
              <span>Email</span>
              <input type="email" name="email" required autoComplete="email" placeholder="you@example.com" />
            </label>
            <label>
              <span>Password</span>
              <input
                type="password"
                name="password"
                required
                minLength={6}
                autoComplete={mode === "in" ? "current-password" : "new-password"}
                placeholder="••••••••"
              />
            </label>
            {note && (
              <p className="mmx-login-note" role="status">
                {note}
              </p>
            )}
            <button type="submit" className="mmx-login-submit">
              {mode === "in" ? "Log in" : "Create account"}
            </button>
          </form>

          <p className="mmx-login-switch">
            {mode === "in" ? "New to ZuzoFlix? " : "Already have an account? "}
            <button type="button" onClick={() => pick(mode === "in" ? "up" : "in")}>
              {mode === "in" ? "Sign up" : "Log in"}
            </button>
          </p>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
