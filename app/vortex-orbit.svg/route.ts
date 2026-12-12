import { vortexOrbit } from '../lib/vortex-orbit';

export const dynamic = 'force-static';

export function GET() {
  return new Response(vortexOrbit(), {
    headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'public, max-age=86400' },
  });
}
