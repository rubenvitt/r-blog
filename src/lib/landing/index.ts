import type { Locale } from '../i18n';
import { de, type LandingCopy } from './de';
import { en } from './en';
import { fr } from './fr';
import { nb } from './nb';
import { nl } from './nl';
import { pott } from './pott';
import { sv } from './sv';

/** Texte der Startseite je Sprache. Fehlt ein Schlüssel, bricht der Typcheck. */
export const LANDING: Record<Locale, LandingCopy> = { de, en, fr, nl, sv, nb, pott };
export type { LandingCopy };
