import type {
  OrganizationNavigationLabels,
  PlayerNavigationLabels,
} from "@/components/shared/app-shell/navigation/navigation.constants";

const PLAYER_NAVIGATION_LABELS = {
  courts: "Explorar",
  home: "Início",
  openMatches: "Partidas",
  profile: "Perfil",
  reservations: "Reservas",
} satisfies PlayerNavigationLabels;

const ORGANIZATION_NAVIGATION_LABELS = {
  availability: "Disponibilidade",
  calendar: "Agenda",
  courts: "Quadras",
  dashboard: "Painel",
  members: "Membros",
  payments: "Pagamentos",
  profile: "Perfil da organização",
  reservations: "Reservas",
  units: "Unidades",
} satisfies OrganizationNavigationLabels;

export { ORGANIZATION_NAVIGATION_LABELS, PLAYER_NAVIGATION_LABELS };
