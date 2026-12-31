import type { CSSProperties } from "react";

type AuthFieldProps = {
  label: string;
  type?: string;
  defaultValue?: string;
  placeholder?: string;
  inputStyle?: CSSProperties;
};

export default function AuthField({
  label,
  type = "text",
  defaultValue,
  placeholder,
  inputStyle,
}: AuthFieldProps) {
  return (
    <label style={{ display: "block" }}>
      <span
        style={{
          display: "block",
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: ".7px",
          color: "#94887B",
          marginBottom: 8,
        }}
      >
        {label}
      </span>
      <input
        type={type}
        defaultValue={defaultValue}
        placeholder={placeholder}
        style={{
          width: "100%",
          padding: "14px 16px",
          borderRadius: 14,
          border: "1.5px solid #EADFD0",
          background: "#fff",
          fontSize: 15,
          color: "#3F362E",
          marginBottom: 18,
          ...inputStyle,
        }}
      />
    </label>
  );
}
