/**
 * Aspecto visual de cada tipo de instalación (foto, icono y color de acento).
 * Solo es presentación: no forma parte del modelo de datos del backend.
 * Fotos de Unsplash (licencia Unsplash) copiadas en public/fotos: se sirven con la propia aplicación,
 * así la demo no depende de un servicio externo ni de la conexión a Internet.
 */
export interface EstiloDeporte {
  foto: string;
  icono: string;
  acento: string;
}

/** Foto local de public/fotos. */
export function fotoLocal(nombre: string): string {
  return `/fotos/${nombre}.jpg`;
}

/** Nombre de cada foto en public/fotos (800 × 520). */
export const FOTOS = {
  padel: 'padel',
  tenis: 'tenis',
  futbol: 'futbol',
  pabellon: 'pabellon',
  piscina: 'piscina',
  sala: 'sala',
  atletismo: 'atletismo',
  estadio: 'estadio',
  /** Cabecera de bienvenida (1600 × 640). */
  hero: 'hero',
} as const;

const ESTILOS: { clave: RegExp; foto: string; icono: string; acento: string }[] = [
  { clave: /p[aá]del/i, foto: FOTOS.padel, icono: 'sports_tennis', acento: '#0ea5e9' },
  { clave: /tenis/i, foto: FOTOS.tenis, icono: 'sports_tennis', acento: '#ea580c' },
  { clave: /f[uú]tbol/i, foto: FOTOS.futbol, icono: 'sports_soccer', acento: '#16a34a' },
  { clave: /pabell[oó]n|baloncesto|voleibol/i, foto: FOTOS.pabellon, icono: 'sports_basketball', acento: '#f59e0b' },
  { clave: /piscina|nataci[oó]n/i, foto: FOTOS.piscina, icono: 'pool', acento: '#0284c7' },
  { clave: /sala|gimnasio|fitness/i, foto: FOTOS.sala, icono: 'self_improvement', acento: '#8b5cf6' },
  { clave: /atletismo|pista/i, foto: FOTOS.atletismo, icono: 'directions_run', acento: '#dc2626' },
];

export function estiloDeporte(tipo: string | null | undefined): EstiloDeporte {
  const e = ESTILOS.find((x) => x.clave.test(tipo ?? ''));
  return e
    ? { foto: fotoLocal(e.foto), icono: e.icono, acento: e.acento }
    : { foto: fotoLocal(FOTOS.estadio), icono: 'stadium', acento: '#003366' };
}
