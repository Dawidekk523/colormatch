import { registerStrings } from './client';
import { de } from './de';
import { es } from './es';
import { fr } from './fr';
import { it } from './it';
import { nl } from './nl';
import { pl } from './pl';
import { pt } from './pt';
import { sv } from './sv';

// Every language at once, for Astro pages at build time. Components that run in
// the browser import `./client` instead, or all nine end up in their bundle.
registerStrings('de', de);
registerStrings('es', es);
registerStrings('fr', fr);
registerStrings('it', it);
registerStrings('nl', nl);
registerStrings('pl', pl);
registerStrings('pt', pt);
registerStrings('sv', sv);

export * from './client';
