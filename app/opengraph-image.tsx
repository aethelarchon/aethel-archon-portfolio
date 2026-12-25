import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Aethel Archon, Full-Stack Developer & AI Software Engineer";
export default function OG() { return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#05070b", color: "white" }}><div style={{ fontSize: 96 }}>Aethel Archon</div><div style={{ fontSize: 38, color: "#3d7bff" }}>Full-Stack Developer & AI Software Engineer</div></div>, size); }
