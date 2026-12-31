import { AlertTriangleIcon, SunIcon } from "./icons";
import InitialAvatar from "./initial-avatar";
import type { Kid } from "./kids-data";

const FREDOKA = "var(--font-fredoka), sans-serif";

type ChildProfileProps = {
  kid: Kid;
  profile: NonNullable<Kid["profile"]>;
};

export default function ChildProfile({ kid, profile }: ChildProfileProps) {
  const facts = [
    { label: "Fecha de nacimiento", value: profile.birthDate },
    { label: "Sala", value: profile.room },
    { label: "Ingreso", value: profile.joinedAt },
  ];

  return (
    <div
      style={{
        display: "flex",
        gap: 26,
        alignItems: "flex-start",
        flexWrap: "wrap",
      }}
    >
      <div
        style={{
          flex: 1,
          minWidth: 300,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <InitialAvatar
            initial={kid.name.charAt(0)}
            background={kid.avatar.background}
            color={kid.avatar.color}
            size={84}
            fontSize={34}
          />
          <div style={{ flex: 1 }}>
            <h1
              style={{
                fontFamily: FREDOKA,
                fontWeight: 600,
                fontSize: 28,
                margin: 0,
                color: "#3F362E",
              }}
            >
              {kid.name}
            </h1>
            <p style={{ margin: "3px 0 0", color: "#94887B", fontSize: 15 }}>
              {kid.age} años · Sala {profile.room}
            </p>
          </div>
          <a
            href="#"
            style={{
              border: "1.5px solid #ECE0D0",
              background: "#FFFDF9",
              color: "#6E6359",
              fontWeight: 700,
              fontSize: 14,
              padding: "9px 16px",
              borderRadius: 12,
            }}
          >
            Editar
          </a>
        </div>

        <div
          style={{
            display: "flex",
            gap: 14,
            background: "#FBDAD6",
            borderRadius: 16,
            padding: "16px 18px",
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 11,
              background: "#F4A8A0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flex: "none",
            }}
          >
            <AlertTriangleIcon />
          </div>
          <div>
            <div
              style={{
                fontWeight: 800,
                color: "#C5413A",
                fontSize: 15,
                marginBottom: 2,
              }}
            >
              Alergias y notas
            </div>
            <div style={{ color: "#B25249", fontSize: 14.5, lineHeight: 1.5 }}>
              {profile.allergies}
            </div>
          </div>
        </div>

        <div
          style={{
            background: "#FFFDF9",
            border: "1px solid #ECE0D0",
            borderRadius: 16,
            overflow: "hidden",
          }}
        >
          {facts.map((fact, index) => (
            <div
              key={fact.label}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "15px 18px",
                borderBottom:
                  index < facts.length - 1 ? "1px solid #F0E6D8" : undefined,
              }}
            >
              <span style={{ color: "#94887B", fontSize: 14.5 }}>
                {fact.label}
              </span>
              <span
                style={{ fontWeight: 800, color: "#3F362E", fontSize: 14.5 }}
              >
                {fact.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          width: 300,
          flex: "none",
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <a
          href="#"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 9,
            width: "100%",
            padding: 13,
            borderRadius: 14,
            background: "#3F362E",
            color: "#fff",
            fontWeight: 800,
            fontSize: 15,
          }}
        >
          <SunIcon />
          Resumen del día
        </a>

        <div
          style={{
            background: "#FFFDF9",
            border: "1px solid #ECE0D0",
            borderRadius: 16,
            padding: "16px 18px",
          }}
        >
          <div
            style={{
              fontSize: 12.5,
              fontWeight: 800,
              letterSpacing: ".8px",
              color: "#8A7C6D",
              marginBottom: 14,
            }}
          >
            PADRES VINCULADOS
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {profile.parents.map((parent) => (
              <div
                key={parent.id}
                style={{ display: "flex", alignItems: "center", gap: 12 }}
              >
                <InitialAvatar
                  initial={parent.name.charAt(0)}
                  background={parent.avatar.background}
                  color={parent.avatar.color}
                  size={40}
                  fontSize={16}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontWeight: 800,
                      fontSize: 14.5,
                      color: "#3F362E",
                    }}
                  >
                    {parent.name}
                  </div>
                  <div style={{ fontSize: 12.5, color: "#A89A8B" }}>
                    {parent.role} · {parent.statusLabel}
                  </div>
                </div>
                <span
                  style={{
                    flex: "none",
                    fontSize: 10.5,
                    fontWeight: 800,
                    padding: "4px 9px",
                    borderRadius: 999,
                    background: parent.badge.background,
                    color: parent.badge.color,
                  }}
                >
                  {parent.badge.label}
                </span>
              </div>
            ))}
            <a
              href="#"
              style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 0 0" }}
            >
              <span
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  border: "1.5px dashed #D8CBBA",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#B0A290",
                  flex: "none",
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
              <span
                style={{ fontWeight: 800, fontSize: 14.5, color: "#C5503A" }}
              >
                Vincular otro padre
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
