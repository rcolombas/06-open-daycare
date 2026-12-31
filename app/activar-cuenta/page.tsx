import type { Metadata } from "next";
import Link from "next/link";
import AuthField from "@/components/auth-field";
import { CheckIcon, LogoIcon } from "@/components/icons";

const FREDOKA = "var(--font-fredoka), sans-serif";

export const metadata: Metadata = {
  title: "OpenDayCare · Activar cuenta",
};

export default function ActivateAccountPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#FBF4EC",
        padding: 40,
      }}
    >
      <div style={{ width: "100%", maxWidth: 440 }}>
        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: 18,
            background: "linear-gradient(155deg,#F8C3A8,#F2937A)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 22,
            boxShadow: "0 12px 26px -10px rgba(238,129,100,.65)",
          }}
        >
          <LogoIcon size={30} />
        </div>

        <h1
          style={{
            fontFamily: FREDOKA,
            fontWeight: 600,
            fontSize: 32,
            lineHeight: 1.15,
            margin: "0 0 8px",
            color: "#3F362E",
          }}
        >
          Bienvenida a OpenDayCare
        </h1>
        <p
          style={{
            margin: "0 0 26px",
            color: "#94887B",
            fontSize: 15.5,
            lineHeight: 1.55,
          }}
        >
          Te invitaron a seguir el día de tu hijo. Creá tu contraseña para
          activar la cuenta.
        </p>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            background: "#fff",
            border: "1.5px solid #EADFD0",
            borderRadius: 16,
            padding: "14px 16px",
            marginBottom: 22,
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              background: "#A9D9E8",
              color: "#1F7A93",
              fontFamily: FREDOKA,
              fontWeight: 600,
              fontSize: 19,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            M
          </div>
          <div>
            <div style={{ fontSize: 13, color: "#94887B" }}>
              Te invitaron a seguir a
            </div>
            <div
              style={{
                fontFamily: FREDOKA,
                fontWeight: 600,
                fontSize: 17,
                color: "#3F362E",
              }}
            >
              Mateo · Sala Soles
            </div>
          </div>
        </div>

        <AuthField
          label="CÓDIGO DE INVITACIÓN"
          defaultValue="7K4P9"
          inputStyle={{
            fontFamily: FREDOKA,
            fontSize: 18,
            letterSpacing: 3,
            fontWeight: 700,
          }}
        />
        <AuthField
          label="EMAIL"
          type="email"
          defaultValue="lucia.fernandez@gmail.com"
        />
        <AuthField
          label="CREAR CONTRASEÑA"
          type="password"
          defaultValue="contraseña"
          inputStyle={{ border: "1.5px solid #F2A78E" }}
        />

        <label
          style={{
            position: "relative",
            display: "flex",
            alignItems: "flex-start",
            gap: 12,
            background: "#FBF1D6",
            borderRadius: 14,
            padding: "14px 16px",
            marginBottom: 24,
            cursor: "pointer",
          }}
        >
          <input type="checkbox" defaultChecked className="peer sr-only" />
          <span
            aria-hidden="true"
            className="peer-checked:hidden"
            style={{
              flex: "none",
              width: 24,
              height: 24,
              borderRadius: 8,
              border: "1.5px solid #D8C7A4",
              background: "#fff",
              marginTop: 1,
            }}
          />
          <span
            aria-hidden="true"
            className="hidden peer-checked:flex"
            style={{
              flex: "none",
              width: 24,
              height: 24,
              borderRadius: 8,
              background: "#5FB97E",
              alignItems: "center",
              justifyContent: "center",
              marginTop: 1,
            }}
          >
            <CheckIcon />
          </span>
          <span
            style={{
              fontSize: 14,
              color: "#8A7234",
              lineHeight: 1.45,
            }}
          >
            Autorizo a la guardería a tomar y compartir fotos de mi hijo dentro
            de la app.
          </span>
        </label>

        <a
          href="#"
          style={{
            display: "block",
            textAlign: "center",
            width: "100%",
            padding: 15,
            borderRadius: 15,
            background: "linear-gradient(180deg,#F4977E,#EE8164)",
            color: "#fff",
            fontWeight: 800,
            fontSize: 16,
            boxShadow: "0 10px 22px -8px rgba(238,129,100,.7)",
          }}
        >
          Activar mi cuenta
        </a>
        <p
          style={{
            textAlign: "center",
            margin: "22px 0 0",
            color: "#94887B",
            fontSize: 14.5,
          }}
        >
          ¿Ya tenés cuenta?{" "}
          <Link href="/login" style={{ color: "#C5503A", fontWeight: 800 }}>
            Iniciar sesión
          </Link>
        </p>
      </div>
    </div>
  );
}
