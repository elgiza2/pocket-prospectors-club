import { describe, expect, it } from "vitest";
import { notificationNames } from "@/lib/notification-recipients";

describe("owner-selected notification recipient", () => {
  it("sends only to HASSAWY rather than imported owners", () => {
    expect(notificationNames(["@HASSAWY"], ["previous_owner"]))
      .toEqual(["hassawy"]);
  });
});