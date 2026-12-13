export const dynamic = "force-static";
import { ImageResponse } from "next/og";
import seo from "@/data/seo.json";
import siteJson from "@/data/site.json";
import ui from "@/data/ui.json";

export const alt = seo.ogAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(135deg,#060a13,#1e1b4b)", color: "#fff" }}>
        <div style={{ fontSize: 30, color: "#34d399" }}>{seo.ogPipeline}</div>
        <div style={{ fontSize: 96, fontWeight: 800, marginTop: 20 }}>{siteJson.name}</div>
        <div style={{ fontSize: 44, color: "#a5b4fc", marginTop: 10 }}>
          {`${siteJson.title} · ${ui.labels.yearsSuffix}`}
        </div>
      </div>
    ),
    size,
  );
}
