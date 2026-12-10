import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { WelcomeGate } from "@/components/game/welcome";

vi.mock("@/components/game/shell", () => ({ BackgroundVideo: () => null }));
afterEach(() => { cleanup(); vi.useRealTimers(); });
describe("app opening", () => {
  it("shows the user's welcome before entering automatically", () => {
    vi.useFakeTimers();
    render(<WelcomeGate name="HASSAWY"><div>Player app</div></WelcomeGate>);
    expect(screen.getByRole("status")).toBeInTheDocument();
    expect(screen.queryByText("Player app")).toBeNull();
    act(() => vi.advanceTimersByTime(1999));
    expect(screen.queryByText("Player app")).toBeNull();
    act(() => vi.advanceTimersByTime(1));
    expect(screen.getByText("Player app")).toBeInTheDocument();
    expect(screen.queryByRole("status")).toBeNull();
  });
  it("does not replay the welcome on navigation or player refresh", () => {
    vi.useFakeTimers();
    const view = render(<WelcomeGate name="HASSAWY"><div>Mine</div></WelcomeGate>);
    act(() => vi.advanceTimersByTime(2000));
    view.rerender(<WelcomeGate name="HASSAWY"><div>Wallet</div></WelcomeGate>);
    expect(screen.getByText("Wallet")).toBeInTheDocument();
    expect(screen.queryByRole("status")).toBeNull();
  });
});