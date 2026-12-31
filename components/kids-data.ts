export type AvatarColors = { background: string; color: string };

export type KidBadge = { label: string; background: string; color: string };

export type Parent = {
  id: string;
  name: string;
  role: "Mamá" | "Papá";
  statusLabel: string;
  badge: KidBadge;
  avatar: AvatarColors;
};

export type Kid = {
  id: string;
  name: string;
  age: number;
  parentCount: number;
  avatar: AvatarColors;
  badge?: KidBadge;
  profile?: {
    birthDate: string;
    room: string;
    joinedAt: string;
    allergies: string;
    parents: Parent[];
  };
};

const BLUE: AvatarColors = { background: "#A9D9E8", color: "#1F7A93" };
const PINK: AvatarColors = { background: "#F4B8CC", color: "#C44A7A" };
const GREEN: AvatarColors = { background: "#B9DEC4", color: "#3E8B62" };
const YELLOW: AvatarColors = { background: "#F4DC8E", color: "#9A7B1E" };
const PURPLE: AvatarColors = { background: "#C9B6E8", color: "#7B5FC0" };

const PEACH_BADGE: KidBadge = {
  label: "MANÍ",
  background: "#FBD8CC",
  color: "#D9684A",
};

export const KIDS: Kid[] = [
  {
    id: "mateo",
    name: "Mateo Fernández",
    age: 3,
    parentCount: 2,
    avatar: BLUE,
    badge: PEACH_BADGE,
    profile: {
      birthDate: "12 mar 2022",
      room: "Soles",
      joinedAt: "feb 2025",
      allergies:
        "Alergia al maní. Evitar frutos secos. Lleva inhalador en la mochila.",
      parents: [
        {
          id: "lucia",
          name: "Lucía Fernández",
          role: "Mamá",
          statusLabel: "activa",
          badge: { label: "ACTIVA", background: "#CFEBD8", color: "#3E9B6C" },
          avatar: { background: "#C9B6E8", color: "#fff" },
        },
        {
          id: "diego",
          name: "Diego Fernández",
          role: "Papá",
          statusLabel: "invitación enviada",
          badge: { label: "PENDIENTE", background: "#F7E7A6", color: "#9A7B1E" },
          avatar: { background: "#A9C7E8", color: "#fff" },
        },
      ],
    },
  },
  {
    id: "sofia",
    name: "Sofía Méndez",
    age: 2,
    parentCount: 1,
    avatar: PINK,
  },
  {
    id: "benjamin",
    name: "Benjamín Ruiz",
    age: 3,
    parentCount: 2,
    avatar: GREEN,
  },
  {
    id: "valentina",
    name: "Valentina Soto",
    age: 2,
    parentCount: 0,
    avatar: YELLOW,
    badge: { label: "VINCULAR", background: "#F9D2DE", color: "#C56486" },
  },
  {
    id: "tomas",
    name: "Tomás Díaz",
    age: 3,
    parentCount: 1,
    avatar: PURPLE,
    badge: { label: "LACTOSA", background: "#FBD8CC", color: "#D9684A" },
  },
  {
    id: "emma",
    name: "Emma Castro",
    age: 2,
    parentCount: 1,
    avatar: PINK,
  },
  {
    id: "lucas",
    name: "Lucas Romero",
    age: 3,
    parentCount: 1,
    avatar: BLUE,
  },
  {
    id: "olivia",
    name: "Olivia Vega",
    age: 2,
    parentCount: 1,
    avatar: GREEN,
  },
];

export function getKid(id: string): Kid | undefined {
  return KIDS.find((kid) => kid.id === id);
}
