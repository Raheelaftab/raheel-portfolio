import { ImageResponse } from "next/og";

import { personalInfo } from "@/data/personal";

export const alt = "Raheel Aftab — Senior Full-Stack Developer";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundColor: "#0a0a0a",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(56, 189, 248, 0.16), transparent 45%)",
          color: "#fafafa",
          padding: "72px 84px",
          fontFamily: "sans-serif",
        }}
      >
        <h1
          style={{
            fontSize: 76,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            margin: 0,
            lineHeight: 1.1,
          }}
        >
          {personalInfo.name}
        </h1>
        <p
          style={{
            fontSize: 38,
            fontWeight: 500,
            color: "#e4e4e7",
            margin: "20px 0 0 0",
          }}
        >
          Senior Full-Stack Developer
        </p>
        <p
          style={{
            fontSize: 28,
            color: "#a1a1aa",
            margin: "28px 0 0 0",
            letterSpacing: "0.02em",
          }}
        >
          Angular · React · .NET · Azure
        </p>
      </div>
    ),
    size,
  );
}
