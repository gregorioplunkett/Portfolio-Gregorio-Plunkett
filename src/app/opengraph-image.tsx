import { ImageResponse } from "next/og";

export const alt = "Gregorio Plunkett — Full Stack Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const stack = [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "Python",
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #050824 0%, #020887 55%, #38369A 100%)",
          color: "#F6FBF5",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "54px",
                height: "54px",
                borderRadius: "14px",
                background: "rgba(198, 235, 190, 0.14)",
                border: "2px solid #A9DBB8",
                color: "#C6EBBE",
                fontSize: 22,
                fontWeight: 700,
                fontFamily: "monospace",
              }}
            >
              {"<G/>"}
            </div>
            <span
              style={{
                fontSize: 20,
                color: "#A9DBB8",
                fontFamily: "monospace",
                letterSpacing: "0.08em",
              }}
            >
              PORTFOLIO
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 18px",
              borderRadius: "999px",
              background: "rgba(198, 235, 190, 0.15)",
              border: "1px solid rgba(169, 219, 184, 0.45)",
              color: "#C6EBBE",
              fontSize: 18,
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                background: "#C6EBBE",
              }}
            />
            <span>Bahía Blanca, Argentina</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.05,
              color: "#F6FBF5",
            }}
          >
            Gregorio Plunkett
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#C6EBBE",
              fontFamily: "monospace",
            }}
          >
            Full Stack Developer · Ingeniería en Sistemas (UNS)
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          {stack.map((tech) => (
            <div
              key={tech}
              style={{
                padding: "10px 18px",
                borderRadius: "10px",
                background: "rgba(124, 165, 184, 0.18)",
                border: "1px solid rgba(169, 219, 184, 0.35)",
                color: "#F6FBF5",
                fontSize: 20,
                fontFamily: "monospace",
              }}
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
