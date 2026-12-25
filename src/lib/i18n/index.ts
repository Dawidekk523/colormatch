import { registerStrings } from './client';
import { es } from './es';
import { fr } from './fr';
import { it } from './it';
import { pl } from './pl';

// Every language at once, for Astro pages at build time. Components that run in
// the browser import `./client` instead, or all five end up in their bundle.
registerStrings('es', es);
registerStrings('fr', fr);
registerStrings('it', it);
registerStrings('pl', pl);

export * from './client';
