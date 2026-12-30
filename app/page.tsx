import { CameraIcon } from "@/components/icons";
import PostCard, { type Post } from "@/components/post-card";
import Sidebar, { BrandAvatar } from "@/components/sidebar";

const FREDOKA = "var(--font-fredoka), sans-serif";

const POSTS: Post[] = [
  {
    id: "logro-1",
    author: "Mateo",
    time: "14:20",
    badge: { label: "LOGRO", background: "#CFEBD8", color: "#3E9B6C" },
    recipient: "familia de Mateo",
    content:
      "¡Usó el orinal solito por primera vez! Estaba feliz de contárselo a todos. Un gran paso.",
    likes: 3,
    comments: 1,
  },
  {
    id: "actividad-1",
    author: "Mateo",
    time: "09:40",
    badge: { label: "ACTIVIDAD", background: "#C7E7F1", color: "#2E89A6" },
    recipient: "familia de Mateo",
    content:
      "Pintamos con témperas esta mañana. Mateo eligió el azul para todo y se concentró un montón mezclando colores.",
    photoLabel: "Foto · pintando con témperas",
    likes: 5,
    comments: 2,
  },
  {
    id: "anuncio-1",
    author: "Anuncio general",
    announcement: true,
    time: "07:50",
    badge: { label: "ANUNCIO", background: "#CCD8F4", color: "#4E72C8" },
    recipient: "toda la sala",
    content:
      "El viernes salimos al parque por la mañana. Recuerden mandar gorra y una botellita de agua.",
    likes: 8,
    comments: 0,
  },
];

export default function Home() {
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#F6ECDF" }}>
      <Sidebar />

      <main style={{ flex: 1, minWidth: 0, height: "100vh", overflowY: "auto" }}>
        <div
          style={{
            maxWidth: 760,
            width: "100%",
            margin: "0 auto",
            padding: "34px 40px 80px",
          }}
        >
          <div style={{ marginBottom: 24 }}>
            <div
              style={{
                fontSize: 12.5,
                fontWeight: 800,
                letterSpacing: ".8px",
                color: "#D9583C",
                marginBottom: 4,
              }}
            >
              GUARDERÍA · SALA SOLES
            </div>
            <h1
              style={{
                fontFamily: FREDOKA,
                fontWeight: 600,
                fontSize: 30,
                margin: 0,
                color: "#3F362E",
              }}
            >
              Buenas, Caro
            </h1>
            <p style={{ margin: "5px 0 0", color: "#94887B", fontSize: 14.5 }}>
              12 niños · martes 17 jun
            </p>
          </div>

          <a
            href="#"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              background: "#FFFDF9",
              border: "1px solid #ECE0D0",
              borderRadius: 18,
              padding: "14px 18px",
              marginBottom: 24,
              boxShadow: "0 4px 14px -10px rgba(120,90,60,.4)",
            }}
          >
            <BrandAvatar size={40} />
            <span style={{ flex: 1, color: "#A89A8B", fontSize: 15 }}>
              Compartí un momento…
            </span>
            <span
              style={{
                width: 38,
                height: 38,
                borderRadius: 12,
                background: "#FBE3D8",
                color: "#E0654A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <CameraIcon />
            </span>
          </a>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              marginBottom: 14,
            }}
          >
            <span
              style={{
                fontSize: 12.5,
                fontWeight: 800,
                letterSpacing: ".8px",
                color: "#8A7C6D",
              }}
            >
              PUBLICADO HOY
            </span>
            <span style={{ flex: 1, height: 1, background: "#E7DAC8" }} />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {POSTS.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
