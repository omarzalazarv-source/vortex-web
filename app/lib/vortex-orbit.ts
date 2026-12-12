// A stack of optically shaded glass cross-sections, rendered once at build time.
const { sin, cos, PI } = Math;
const turn = PI * 2;
const angle = -.38;
const tilt = .70;
function project(x: number, y: number, z: number) {
  const v = y * cos(tilt) - z * sin(tilt);
  return [400 + x * cos(angle) - v * sin(angle), 360 + v * cos(angle) + x * sin(angle)];
}
function section(t: number) {
  const twist = 1.5 * t + .55;
  const r = 211 + 11 * sin(3*t);
  const h = 34 * cos(3*t + .4);
  const at = (u: number, v: number) => {
    const radius = r + u*cos(twist) - v*sin(twist);
    const depth = u*sin(twist) + v*cos(twist);
    const tangent = u*.32 + v*.28;
    return project(radius*cos(t) - tangent*sin(t), radius*sin(t) + tangent*cos(t), h + depth);
  };
  const n = (v: number) => v.toFixed(1);
  const point = (u: number, v: number) => at(u,v).map(n).join(' ');
  const d = `M${point(-130,0)} C${point(-130,-70)} ${point(130,-70)} ${point(130,0)} C${point(130,70)} ${point(-130,70)} ${point(-130,0)}Z`;
  const light = (1 + sin(3*t+.9)) / 2;
  const glow = Math.pow(light, 3);
  const edge = `rgb(${Math.round(34+186*light)},${Math.round(126+123*light)},${Math.round(151+98*light)})`;

  return {
    z: r*sin(t)*sin(tilt) + h*cos(tilt),
    shape: `<path d="${d}" fill="url(#glass)" fill-opacity="${(.35+glow*.23).toFixed(2)}" stroke="${edge}" stroke-opacity="${(.54+.45*light).toFixed(2)}" stroke-width="1.25"/>`,
  };
}

export function vortexOrbit() {
  const slices = Array.from({length: 202}, (_,i) => section(turn*i/202)).sort((a,b)=>a.z-b.z);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="720" viewBox="0 0 800 720">
    <defs>
      <linearGradient id="glass" x1="0" x2="1" y1="0" y2="1">
        <stop stop-color="#b4fff3"/><stop offset=".12" stop-color="#55edd0"/><stop offset=".28" stop-color="#006c81"/>
        <stop offset=".48" stop-color="#02142b"/><stop offset=".69" stop-color="#06364f"/>
        <stop offset=".83" stop-color="#19abac"/><stop offset=".97" stop-color="#c1fff4"/><stop offset="1" stop-color="#1b8588"/>
      </linearGradient>
    </defs>
    ${slices.map(s=>s.shape).join('')}
  </svg>`;
}
