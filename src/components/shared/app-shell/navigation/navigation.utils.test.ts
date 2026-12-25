import { describe, expect, it } from "vitest";
import { APP_ROUTES } from "@/lib/routes/app-routes";
import {
  ORGANIZATION_NAVIGATION_LABELS,
  PLAYER_NAVIGATION_LABELS,
} from "@test/fixtures/navigation-labels";
import {
  createOrganizationNavigationItems,
  createPlayerNavigationItems,
} from "./navigation.constants";
import { getActiveNavigationItem } from "./navigation.utils";

describe("app shell navigation matching", () => {
  it("keeps the Player home exact while nested routes select their owner", () => {
    const items = createPlayerNavigationItems(PLAYER_NAVIGATION_LABELS);

    expect(getActiveNavigationItem(APP_ROUTES.player.home, items)?.id).toBe(
      "home",
    );
    expect(
      getActiveNavigationItem(
        `${APP_ROUTES.player.reservations}/reservation-1`,
        items,
      )?.id,
    ).toBe("reservations");
    expect(
      getActiveNavigationItem(`${APP_ROUTES.player.openMatches}/new`, items)
        ?.id,
    ).toBe("open-matches");
  });

  it("chooses the most specific Organization destination", () => {
    const items = createOrganizationNavigationItems(
      "arena-sul",
      ORGANIZATION_NAVIGATION_LABELS,
    );

    expect(
      getActiveNavigationItem("/organizations/arena-sul/calendar", items)?.id,
    ).toBe("calendar");
    expect(
      getActiveNavigationItem(
        "/organizations/arena-sul/calendar/configuration",
        items,
      )?.id,
    ).toBe("availability");
  });

  it("adds only capability-backed Organization destinations", () => {
    const baseItems = createOrganizationNavigationItems(
      "arena-sul",
      ORGANIZATION_NAVIGATION_LABELS,
    );
    const extendedItems = createOrganizationNavigationItems(
      "arena-sul",
      ORGANIZATION_NAVIGATION_LABELS,
      {
        units: true,
        members: true,
      },
    );

    expect(baseItems).not.toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: "units" }),
        expect.objectContaining({ id: "members" }),
      ]),
    );
    expect(extendedItems).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: "units" }),
        expect.objectContaining({ id: "members" }),
      ]),
    );
  });
});
