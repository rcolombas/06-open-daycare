import Link from "next/link";
import { ChevronRightIcon } from "./icons";
import InitialAvatar from "./initial-avatar";
import type { Kid } from "./kids-data";

const FREDOKA = "var(--font-fredoka), sans-serif";

function describedParents(parentCount: number): string {
  if (parentCount === 0) {
    return "sin padres vinculados";
  }
  return parentCount === 1
    ? "1 padre vinculado"
    : `${parentCount} padres vinculados`;
}

export default function KidCard({ kid }: { kid: Kid }) {
  return (
    <Link
      href="/ninos/mateo"
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        minWidth: 0,
        background: "#FFFDF9",
        border: "1px solid #ECE0D0",
        borderRadius: 18,
        padding: 16,
        boxShadow: "0 4px 14px -12px rgba(120,90,60,.5)",
      }}
    >
      <InitialAvatar
        initial={kid.name.charAt(0)}
        background={kid.avatar.background}
        color={kid.avatar.color}
      />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontFamily: FREDOKA,
            fontWeight: 600,
            fontSize: 16,
            color: "#3F362E",
          }}
        >
          {kid.name}
        </div>
        <div style={{ fontSize: 13, color: "#A89A8B" }}>
          {kid.age} años · {describedParents(kid.parentCount)}
        </div>
      </div>
      {kid.badge ? (
        <span
          style={{
            flex: "none",
            fontSize: 11,
            fontWeight: 800,
            padding: "5px 9px",
            borderRadius: 999,
            background: kid.badge.background,
            color: kid.badge.color,
          }}
        >
          {kid.badge.label}
        </span>
      ) : (
        <span style={{ flex: "none", display: "flex" }}>
          <ChevronRightIcon />
        </span>
      )}
    </Link>
  );
}
