import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { vortexOrbit } from "./lib/vortex-orbit";

export const alt = "Vortex Dynamics IT Consulting · Business Central · Dynamics 365 CRM";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), "app/icon.png"));
  const orbit = Buffer.from(vortexOrbit()).toString("base64");
  return new ImageResponse(
    <div style={{ width:"100%", height:"100%", background:"#061722", display:"flex", alignItems:"center", paddingLeft:76 }}>
      <div style={{ display:"flex", flexDirection:"column", width:510, color:"white" }}>
        <img src={`data:image/png;base64,${logo.toString("base64")}`} alt="" width={100} height={100} />
        <span style={{ fontSize:68, letterSpacing:-3, marginTop:22 }}>Vortex Dynamics</span>
        <span style={{ fontSize:30, color:"#91eed7", letterSpacing:6, marginTop:10 }}>IT CONSULTING</span>
        <span style={{ fontSize:23, color:"#c2dadf", marginTop:76 }}>Business Central · Dynamics 365 CRM</span>
        <span style={{ fontSize:23, color:"#c2dadf", marginTop:12 }}>Microsoft 365 · Vortex AI Operations</span>
      </div>
      <img src={`data:image/svg+xml;base64,${orbit}`} alt="" width={600} height={540} />
    </div>, size);
}
