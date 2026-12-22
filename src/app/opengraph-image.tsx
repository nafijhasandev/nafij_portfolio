import { ImageResponse } from "next/og";
import { profile } from "@/content/portfolio";

export const size = { width: 1200, height: 630 };
export const alt = profile.name + " | " + profile.role;
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", flexDirection: "column",
      justifyContent: "center", padding: 92, backgroundColor: "#060a14", color: "#f4f7ff",
      backgroundImage: "radial-gradient(circle at 100% 95%, #402386, #0a2340 35%, #060a14 70%)",
    }}>
      <div style={{ display: "flex", color: "#5befff", fontSize: 42, marginBottom: 46 }}>
        {profile.role}
      </div>
      <div style={{ display: "flex", fontSize: 118, fontWeight: 700, letterSpacing: -5 }}>
        {profile.name}
      </div>
      <div style={{ display: "flex", fontSize: 38, color: "#bfccdf", marginTop: 42 }}>
        {profile.headline.join("")}
      </div>
    </div>,
    size,
  );
}
