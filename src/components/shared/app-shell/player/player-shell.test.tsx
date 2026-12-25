/**
 * @vitest-environment jsdom
 */

import { fireEvent, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderWithI18n } from "@test/render-with-i18n";
import { PlayerShell } from "./player-shell";
import type { PlayerShellProps } from "./player-shell.types";

const navigationMock = vi.hoisted(() => ({
  pathname: "/app/reservations",
}));

vi.mock("next/navigation", () => ({
  usePathname: () => navigationMock.pathname,
}));

vi.mock("@/lib/auth/auth-session-provider", () => ({
  useOptionalAuthSession: () => ({
    lifecycle: {
      status: "authenticated",
      account: {
        displayName: "Jogadora",
        email: "jogadora@example.test",
        id: "account-id",
      },
      session: { id: "session-id" },
    },
  }),
}));

vi.mock("@/features/auth/hooks/use-sign-out", () => ({
  useSignOut: () => ({
    failureReason: null,
    isError: false,
    isPending: false,
    mutate: vi.fn(),
  }),
}));

type RenderPlayerShellOptions = Partial<PlayerShellProps>;

function renderPlayerShell({
  children = <p>Conteúdo Player</p>,
  ...props
}: RenderPlayerShellOptions = {}) {
  return renderWithI18n(<PlayerShell {...props}>{children}</PlayerShell>);
}

describe("PlayerShell", () => {
  beforeEach(() => {
    navigationMock.pathname = "/app/reservations";
  });

  it("renders one navigation, the active route, and the main content", () => {
    renderPlayerShell();

    const navigation = screen.getByRole("navigation", {
      name: "Navegação Player",
    });

    expect(
      within(navigation).getByRole("link", { name: "Reservas" }),
    ).toHaveAttribute("aria-current", "page");
    expect(
      within(screen.getByRole("main")).getByText("Conteúdo Player"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Suna — início" }),
    ).toBeInTheDocument();
  });

  it("shows the context in the account menu and no switcher for one context", () => {
    renderPlayerShell();

    expect(
      screen.queryByRole("button", { name: /trocar contexto/i }),
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /menu da conta/i }));

    expect(screen.getByText("Contexto atual: Player")).toBeInTheDocument();
  });

  it("offers the switcher when more than one context is available", () => {
    renderPlayerShell({
      contexts: [
        {
          id: "player",
          kind: "player",
          label: "Minha área",
          homeHref: "/app",
          current: true,
        },
        {
          id: "arena-sul",
          kind: "organization",
          label: "Arena Sul",
          homeHref: "/organizations/arena-sul",
        },
      ],
    });

    expect(
      screen.getByRole("button", {
        name: "Trocar contexto. Contexto atual: Minha área",
      }),
    ).toBeInTheDocument();
  });
});
