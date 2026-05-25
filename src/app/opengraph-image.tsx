import { ImageResponse } from "next/og";

import { personalInfo } from "@/data/personal";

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
          color: "#fafafa",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <p style={{ fontSize: 28, opacity: 0.8, margin: 0 }}>Portfolio</p>
        <h1 style={{ fontSize: 64, margin: "16px 0 8px 0" }}>{personalInfo.name}</h1>
        <p style={{ fontSize: 30, margin: 0, maxWidth: 1000 }}>{personalInfo.title}</p>
      </div>
    ),
    size,
  );
}
