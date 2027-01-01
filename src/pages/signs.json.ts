import type { APIRoute } from 'astro';
import { builderSvg, KINDS, ORGANIZATIONS, signKey, TASKS } from '../lib/signs';

/** Alle Kombinationen des Zeichenbaukastens auf der Startseite, beim Bauen gezeichnet. */
export const GET: APIRoute = () => {
  const signs: Record<string, string> = {};
  for (const organization of ORGANIZATIONS) {
    for (const kind of KINDS) {
      for (const task of TASKS) {
        signs[signKey(organization, kind, task)] = builderSvg(organization, kind, task);
      }
    }
  }
  return Response.json(signs);
};
