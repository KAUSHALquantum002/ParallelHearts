import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Heart, LockKeyhole } from "lucide-react";

const SESSION_KEY = "parallel-hearts-unlocked";
const PASSWORD = "geekau";

function wasUnlocked() {
  try { return sessionStorage.getItem(SESSION_KEY) === "yes"; }
  catch { return false; }
}

export function PrivacyGate({ children }: { children: ReactNode }) {
  const [unlocked, setUnlocked] = useState(wasUnlocked);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    if (unlocked) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [unlocked]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (password !== PASSWORD) {
      setError(true);
      setPassword("");
      return;
    }

    try { sessionStorage.setItem(SESSION_KEY, "yes"); } catch { /* session-only fallback */ }
    setUnlocked(true);
    setError(false);
  };

  return (
    <>
      <div
        aria-hidden={!unlocked}
        inert={!unlocked}
        className={unlocked ? "transition-[filter] duration-500" : "pointer-events-none select-none blur-xl transition-[filter] duration-500"}
      >
        {children}
      </div>

      {!unlocked && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-[hsl(var(--ink)/0.28)] px-5 backdrop-blur-sm">
          <form onSubmit={submit} className="w-full max-w-sm rounded-[28px] bg-card p-6 text-center sticker">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-sun sticker-sm">
              <LockKeyhole className="h-7 w-7" strokeWidth={2.8} />
            </div>
            <p className="mt-5 font-hand text-2xl text-mun">a little story, kept close</p>
            <h1 className="mt-1 font-display text-3xl font-extrabold">Bubbu &amp; Munnu</h1>
            <p className="mt-2 text-sm font-semibold text-muted-foreground">Enter the password to open our story.</p>
            <label htmlFor="story-password" className="sr-only">Password</label>
            <input
              id="story-password"
              autoFocus
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => { setPassword(event.target.value); setError(false); }}
              aria-invalid={error}
              placeholder="Password"
              className="mt-5 w-full rounded-2xl border-2 border-ink bg-cream px-4 py-3 text-center text-lg font-bold outline-none focus:ring-4 focus:ring-mun/25"
            />
            {error && <p role="alert" className="mt-2 text-sm font-extrabold text-destructive">That password didn't open it. Try again.</p>}
            <button type="submit" className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-mun px-5 py-3 font-extrabold text-white sticker-sm active:scale-95">
              <Heart className="h-4 w-4" fill="currentColor" /> Open the story
            </button>
          </form>
        </div>
      )}
    </>
  );
}
