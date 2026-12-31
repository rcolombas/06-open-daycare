import type { ComponentType, CSSProperties } from "react";
import Link from "next/link";
import {
  BellIcon,
  HomeIcon,
  KidsIcon,
  LogoIcon,
  LogoutIcon,
  PlusIcon,
  UserIcon,
} from "./icons";

const FREDOKA = "var(--font-fredoka), sans-serif";

export function BrandAvatar({ size = 38 }: { size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: "#F2937A",
        color: "#fff",
        fontFamily: FREDOKA,
        fontWeight: 600,
        fontSize: 16,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flex: "none",
      }}
    >
      C
    </div>
  );
}

const navItem = (active: boolean): CSSProperties => ({
  display: "flex",
  alignItems: "center",
  gap: 12,
  padding: "11px 12px",
  borderRadius: 12,
  background: active ? "#FBE3D8" : "transparent",
  color: active ? "#D9583C" : "#6E6359",
  fontWeight: active ? 800 : 600,
  fontSize: 14.5,
});

export type SidebarSection = "feed" | "kids";

const NAV_ITEMS: {
  key: SidebarSection | null;
  label: string;
  icon: ComponentType;
  href: "/" | "/ninos" | "#";
}[] = [
  { key: "feed", label: "Feed", icon: HomeIcon, href: "/" },
  { key: "kids", label: "Niños", icon: KidsIcon, href: "/ninos" },
  { key: null, label: "Avisos", icon: BellIcon, href: "#" },
  { key: null, label: "Mi cuenta", icon: UserIcon, href: "#" },
];

export default function Sidebar({
  active = "feed",
}: {
  active?: SidebarSection;
}) {
  return (
    <aside
      style={{
        width: 248,
        flex: "none",
        background: "#FFFDF9",
        borderRight: "1px solid #ECE0D0",
        display: "flex",
        flexDirection: "column",
        padding: "24px 16px",
        position: "sticky",
        top: 0,
        height: "100vh",
      }}
    >
      <a
        href="#"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 11,
          padding: "4px 8px 22px",
        }}
      >
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 12,
            background: "linear-gradient(155deg,#F8C3A8,#F2937A)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flex: "none",
          }}
        >
          <LogoIcon />
        </div>
        <div>
          <div
            style={{
              fontFamily: FREDOKA,
              fontWeight: 600,
              fontSize: 17,
              color: "#3F362E",
              lineHeight: 1,
            }}
          >
            OpenDayCare
          </div>
          <div style={{ fontSize: 11.5, color: "#A89A8B", marginTop: 2 }}>
            Sala Soles
          </div>
        </div>
      </a>

      <a
        href="#"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          width: "100%",
          padding: 12,
          borderRadius: 14,
          background: "linear-gradient(180deg,#F4977E,#EE8164)",
          color: "#fff",
          fontWeight: 800,
          fontSize: 14.5,
          boxShadow: "0 8px 18px -8px rgba(238,129,100,.75)",
          marginBottom: 18,
        }}
      >
        <PlusIcon />
        Nueva publicación
      </a>

      <nav style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1 }}>
        {NAV_ITEMS.map(({ key, label, icon: Icon, href }) => {
          const isActive = active === key;
          const content = (
            <>
              <Icon />
              {label}
            </>
          );
          return href === "#" ? (
            <a key={label} href={href} style={navItem(isActive)}>
              {content}
            </a>
          ) : (
            <Link key={label} href={href} style={navItem(isActive)}>
              {content}
            </Link>
          );
        })}
      </nav>

      <div
        style={{
          borderTop: "1px solid #ECE0D0",
          paddingTop: 14,
          marginTop: 10,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 11,
            padding: "6px 8px",
          }}
        >
          <BrandAvatar />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 800, fontSize: 14, color: "#3F362E" }}>
              Caro Giménez
            </div>
            <div style={{ fontSize: 12, color: "#A89A8B" }}>
              Maestra · Soles
            </div>
          </div>
          <Link
            href="/login"
            title="Cerrar sesión"
            style={{
              flex: "none",
              width: 32,
              height: 32,
              borderRadius: 10,
              background: "#F6ECDF",
              color: "#94887B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <LogoutIcon />
          </Link>
        </div>
      </div>
    </aside>
  );
}
