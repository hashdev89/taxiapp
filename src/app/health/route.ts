import { getHealthJson } from '@/server/handler';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export function GET() {
  return Response.json(getHealthJson());
}
