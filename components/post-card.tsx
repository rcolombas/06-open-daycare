import type { ReactNode } from "react";
import {
  CommentIcon,
  HeartIcon,
  MegaphoneIcon,
  PhotoPlaceholderIcon,
} from "./icons";

const FREDOKA = "var(--font-fredoka), sans-serif";

export type Post = {
  id: string;
  author: string;
  announcement?: boolean;
  time: string;
  badge: { label: string; background: string; color: string };
  recipient: string;
  content: string;
  photoLabel?: string;
  likes: number;
  comments: number;
};

type PostCardProps = {
  post: Post;
};

type AvatarProps = {
  letter?: string;
  background?: string;
  color?: string;
  children?: ReactNode;
};

function Avatar({
  letter,
  background = "#A9D9E8",
  color = "#1F7A93",
  children,
}: AvatarProps) {
  return (
    <div
      style={{
        width: 44,
        height: 44,
        borderRadius: "50%",
        background,
        color,
        fontFamily: FREDOKA,
        fontWeight: 600,
        fontSize: 17,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flex: "none",
      }}
    >
      {letter ?? children}
    </div>
  );
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <div
      style={{
        background: "#FFFDF9",
        border: "1px solid #ECE0D0",
        borderRadius: 20,
        padding: "20px 22px",
        boxShadow: "0 4px 16px -12px rgba(120,90,60,.5)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 14,
        }}
      >
        {post.announcement ? (
          <Avatar background="#CCD8F4" color="#4E72C8">
            <MegaphoneIcon />
          </Avatar>
        ) : (
          <Avatar letter={post.author.charAt(0)} />
        )}
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontFamily: FREDOKA,
              fontWeight: 600,
              fontSize: 16.5,
              color: "#3F362E",
            }}
          >
            {post.author}
          </div>
          <div style={{ fontSize: 12.5, color: "#A89A8B" }}>
            {post.time} · publicado por vos
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 7,
            padding: "6px 12px",
            borderRadius: 999,
            background: post.badge.background,
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: post.badge.color,
            }}
          />
          <span
            style={{
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: ".5px",
              color: post.badge.color,
            }}
          >
            {post.badge.label}
          </span>
        </div>
      </div>

      <div style={{ fontSize: 12.5, color: "#A89A8B", marginBottom: 10 }}>
        Para: {post.recipient}
      </div>

      <p
        style={{
          fontSize: 15.5,
          lineHeight: 1.55,
          color: "#4A4038",
          margin: 0,
        }}
      >
        {post.content}
      </p>

      {post.photoLabel && (
        <a
          href="#"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            marginTop: 14,
            border: "1.5px dashed #DBCDBA",
            borderRadius: 16,
            background: "#F4ECE1",
            height: 200,
            color: "#B0A290",
          }}
        >
          <PhotoPlaceholderIcon />
          <span style={{ fontSize: 13.5 }}>{post.photoLabel}</span>
        </a>
      )}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          marginTop: 16,
          paddingTop: 14,
          borderTop: "1px solid #F0E6D8",
        }}
      >
        <span
          style={{
            display: "flex",
            alignItems: "center",
            gap: 7,
            color: "#E0654A",
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          <HeartIcon />
          {post.likes}
        </span>
        <a
          href="#"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 7,
            color: "#94887B",
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          <CommentIcon />
          {post.comments}
        </a>
        <span style={{ flex: 1 }} />
        <a
          href="#"
          style={{ color: "#C5503A", fontWeight: 800, fontSize: 14 }}
        >
          Editar
        </a>
      </div>
    </div>
  );
}
