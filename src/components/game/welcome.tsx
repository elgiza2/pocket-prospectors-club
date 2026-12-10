import { useEffect, useState, type ReactNode } from "react";
import { APP_LOGO } from "@/lib/game/catalog";
import { BackgroundVideo } from "./shell";

export function WelcomeGate({ name, children }: { name: string; children: ReactNode }) {
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setEntered(true), 2000);
    return () => clearTimeout(timer);
  }, []);
  if (entered) return children;
  return (
    <div role="status" aria-label="Welcome to TALON" className="app-bg grid min-h-[100dvh] place-items-center px-6 py-12 text-center text-cream">
      <BackgroundVideo />
      <div className="w-full max-w-[420px] motion-safe:animate-rise">
        <img src={APP_LOGO} alt="ONYX Stallion" width={160} height={160} fetchPriority="high" className="horse-fire mx-auto size-40 object-contain" />
        <p className="mt-6 text-[14px] font-semibold text-cream/80">Welcome to TALON</p>
        <h1 className="mt-3 break-words text-[32px] font-bold leading-tight [overflow-wrap:anywhere]">{name.trim() || "Miner"}</h1>
        <p className="mt-3 text-[14px] font-semibold text-cream/80">Your mine is ready.</p>
        <div className="mx-auto mt-8 h-1 w-36 overflow-hidden rounded-full bg-cream/20" aria-hidden="true">
          <div className="welcome-progress h-full bg-fire-soft" />
        </div>
      </div>
    </div>
  );
}