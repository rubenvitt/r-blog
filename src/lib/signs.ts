// Taktische Zeichen für die Startseite. Läuft nur beim Bauen: @einsatzzeichen/core wäre im Browser
// rund 235 kB groß, die fertigen Zeichen sind gepackt wenige Kilobyte.
import { draw, renderSvg, type Sign } from '@einsatzzeichen/core';

export const ORGANIZATIONS = [
  'hilfsorganisation',
  'feuerwehr',
  'thw',
  'polizei',
  'fuehrung-leitung',
] as const;
export const KINDS = ['formation', 'vehicle-land', 'person', 'post'] as const;
export const TASKS = [
  'none',
  'reconnaissance',
  'biological-location',
  'medical-service',
  'care',
  'fire-fighting',
  'recovery',
] as const;

export type Organization = (typeof ORGANIZATIONS)[number];
export type Kind = (typeof KINDS)[number];
export type Task = (typeof TASKS)[number];

export const DEFAULT_SIGN = ['hilfsorganisation', 'formation', 'biological-location'] as const;

/** Zeichnet ein Zeichen und bricht den Build ab, wenn die Bibliothek etwas weglassen müsste. */
export function signSvg(sign: Sign): string {
  const { drawing, omitted } = draw(sign);
  if (omitted.length > 0) {
    throw new Error(`Zeichen ${JSON.stringify(sign)} ist nicht vollständig darstellbar`);
  }
  return renderSvg(drawing, { size: 96 });
}

export const signKey = (organization: string, kind: string, task: string) =>
  `${organization}.${kind}.${task}`;

export function builderSvg(organization: Organization, kind: Kind, task: Task): string {
  return signSvg({ kind, organization, ...(task === 'none' ? {} : { tasks: [task] }) });
}

export const toDataUri = (svg: string) => `data:image/svg+xml,${encodeURIComponent(svg)}`;
