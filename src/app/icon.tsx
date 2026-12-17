import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #020887 0%, #38369A 100%)",
          borderRadius: "8px",
          border: "1.5px solid #7CA5B8",
          color: "#C6EBBE",
          fontSize: 13,
          fontWeight: 700,
          fontFamily: "monospace",
          letterSpacing: "-0.5px",
        }}
      >
        {"<G/>"}
      </div>
    ),
    { ...size }
  );
}
