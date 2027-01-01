import { registerStrings } from './client';
import { de } from './de';
import { es } from './es';
import { fr } from './fr';
import { it } from './it';
import { pl } from './pl';

// Every language at once, for Astro pages at build time. Components that run in
// the browser import `./client` instead, or all six end up in their bundle.
registerStrings('de', de);
registerStrings('es', es);
registerStrings('fr', fr);
registerStrings('it', it);
registerStrings('pl', pl);

export * from './client';
