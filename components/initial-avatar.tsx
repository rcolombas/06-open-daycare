import type { AvatarColors } from "./kids-data";

type InitialAvatarProps = AvatarColors & {
  initial: string;
  size?: number;
  fontSize?: number;
};

export default function InitialAvatar({
  initial,
  background,
  color,
  size = 48,
  fontSize = 19,
}: InitialAvatarProps) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background,
        color,
        fontFamily: "var(--font-fredoka), sans-serif",
        fontWeight: 600,
        fontSize,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flex: "none",
      }}
    >
      {initial}
    </div>
  );
}
