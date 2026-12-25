/**
 * @vitest-environment jsdom
 */

import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { APP_ROUTES } from "@/lib/routes/app-routes";
import {
  ORGANIZATION_NAVIGATION_LABELS,
  PLAYER_NAVIGATION_LABELS,
} from "@test/fixtures/navigation-labels";
import { AppShellNavigation } from "./app-shell-navigation";
import {
  createOrganizationNavigationItems,
  createPlayerNavigationItems,
} from "./navigation.constants";

describe("AppShellNavigation", () => {
  it("renders the stable Player order and marks the route-owned destination", () => {
    const items = createPlayerNavigationItems(PLAYER_NAVIGATION_LABELS);

    render(
      <AppShellNavigation
        ariaLabel="Navegação Player"
        items={items}
        pathname={`${APP_ROUTES.player.reservations}/reservation-1`}
      />,
    );

    const navigation = screen.getByRole("navigation", {
      name: "Navegação Player",
    });
    const links = within(navigation).getAllByRole("link");

    expect(links.map((link) => link.getAttribute("aria-label"))).toEqual([
      "Início",
      "Explorar",
      "Reservas",
      "Partidas",
      "Perfil",
    ]);
    expect(
      within(navigation).getByRole("link", { name: "Reservas" }),
    ).toHaveAttribute("aria-current", "page");
    expect(
      within(navigation).getByRole("link", { name: "Início" }),
    ).not.toHaveAttribute("aria-current");
  });

  it("names every Organization destination and marks only the most specific one", () => {
    const items = createOrganizationNavigationItems(
      "arena-sul",
      ORGANIZATION_NAVIGATION_LABELS,
    );

    render(
      <AppShellNavigation
        ariaLabel="Navegação da organização"
        items={items}
        pathname="/organizations/arena-sul/calendar/configuration"
      />,
    );

    const links = screen.getAllByRole("link");

    expect(links.map((link) => link.getAttribute("aria-label"))).toEqual([
      "Painel",
      "Agenda",
      "Reservas",
      "Quadras",
      "Disponibilidade",
      "Pagamentos",
      "Perfil da organização",
    ]);
    expect(
      links
        .filter((link) => link.hasAttribute("aria-current"))
        .map((link) => link.getAttribute("aria-label")),
    ).toEqual(["Disponibilidade"]);
  });
});
