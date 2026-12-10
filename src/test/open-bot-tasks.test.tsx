import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TaskRow } from "@/routes/tasks";
import { openLink } from "@/lib/telegram-webapp";
import type { TaskView } from "@/lib/game/types";

vi.mock("@/lib/telegram-webapp", () => ({ openLink: vi.fn(() => true) }));

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.clearAllMocks();
});

describe("one-time open-bot task interaction", () => {
  it.each(["StoneMineAppBot", "OddsX_ArenaBot"])("opens %s before allowing a reward claim", (bot) => {
    vi.useFakeTimers();
    const task: TaskView = {
      id: "ca52a559-fbf6-4f78-800b-4b44c223fd2d",
      title: `Open @${bot}`,
      description: "Open the Telegram bot, then return and tap Check.",
      kind: "link",
      url: `https://t.me/${bot}`,
      target: 0,
      reward: 0.002,
      imageUrl: null,
      icon: "globe",
      progress: 0,
      claimed: false,
    };
    const claim = vi.fn();
    const view = render(<TaskRow t={task} onClaim={claim} busy={false} />);

    fireEvent.click(screen.getByRole("button", { name: "Go" }));
    expect(openLink).toHaveBeenCalledWith(`https://t.me/${bot}`);
    expect(claim).not.toHaveBeenCalled();

    act(() => vi.advanceTimersByTime(2500));
    fireEvent.click(screen.getByRole("button", { name: "Check" }));
    expect(claim).toHaveBeenCalledExactlyOnceWith(task);

    view.rerender(<TaskRow t={{ ...task, claimed: true }} onClaim={claim} busy={false} />);
    fireEvent.click(view.container);
    expect(claim).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("button")).toBeNull();
  });
});