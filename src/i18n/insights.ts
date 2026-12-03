import type { Locale } from './config';

export type InsightKey =
  | 'cuando-excel-deja-de-ser-suficiente'
  | 'software-a-medida-cuando-tiene-sentido'
  | 'automatizar-integrar-o-construir'
  | 'procesos-que-conviene-automatizar'
  | 'centralizar-informacion-dispersa'
  | 'comprar-software-o-construirlo'
  | 'senales-proceso-manual-limite'
  | 'que-hace-un-sistema-de-gestion'
  | 'detectar-tareas-automatizar'
  | 'integrar-herramientas-antes-de-reemplazar'
  | 'primera-version-sistema-interno'
  | 'mas-funcionalidades-no-mejoran-producto'
  | 'modernizar-sistema-vs-reemplazar'
  | 'ia-dentro-de-un-proceso'
  | 'que-preparar-antes-de-hablar-software'
  | 'de-sistema-a-problema-definido'
  | 'costo-software-a-medida'
  | 'cuanto-tarda-un-sistema-interno'
  | 'propiedad-del-codigo'
  | 'etapa-de-discovery'
  | 'costo-de-mantener-un-sistema'
  | 'migrar-datos-de-excel'
  | 'si-el-proveedor-deja-de-trabajar'
  | 'adopcion-de-un-sistema-nuevo'
  | 'precio-cerrado-o-por-horas'
  | 'comparar-presupuestos-de-software';

const slugs: Record<InsightKey, Record<Locale, string>> = {
  'cuando-excel-deja-de-ser-suficiente': {
    es: 'cuando-excel-deja-de-ser-suficiente',
    en: 'when-excel-is-no-longer-enough'
  },
  'software-a-medida-cuando-tiene-sentido': {
    es: 'software-a-medida-cuando-tiene-sentido',
    en: 'custom-software-when-it-makes-sense'
  },
  'automatizar-integrar-o-construir': {
    es: 'automatizar-integrar-o-construir',
    en: 'automate-integrate-or-build'
  },
  'procesos-que-conviene-automatizar': {
    es: 'procesos-que-conviene-automatizar',
    en: 'which-processes-to-automate-first'
  },
  'centralizar-informacion-dispersa': {
    es: 'centralizar-informacion-dispersa',
    en: 'centralizing-scattered-information'
  },
  'comprar-software-o-construirlo': {
    es: 'comprar-software-o-construirlo',
    en: 'buy-software-or-build-it'
  },
  'senales-proceso-manual-limite': {
    es: 'senales-proceso-manual-limite',
    en: 'signs-manual-process-reaching-limit'
  },
  'que-hace-un-sistema-de-gestion': {
    es: 'que-hace-un-sistema-de-gestion',
    en: 'what-management-system-does'
  },
  'detectar-tareas-automatizar': {
    es: 'detectar-tareas-automatizar',
    en: 'spotting-tasks-to-automate'
  },
  'integrar-herramientas-antes-de-reemplazar': {
    es: 'integrar-herramientas-antes-de-reemplazar',
    en: 'integrate-tools-before-replacing'
  },
  'primera-version-sistema-interno': {
    es: 'primera-version-sistema-interno',
    en: 'first-version-internal-system'
  },
  'mas-funcionalidades-no-mejoran-producto': {
    es: 'mas-funcionalidades-no-mejoran-producto',
    en: 'more-features-dont-improve-product'
  },
  'modernizar-sistema-vs-reemplazar': {
    es: 'modernizar-sistema-vs-reemplazar',
    en: 'modernize-system-vs-replace'
  },
  'ia-dentro-de-un-proceso': {
    es: 'ia-dentro-de-un-proceso',
    en: 'ai-inside-a-process'
  },
  'que-preparar-antes-de-hablar-software': {
    es: 'que-preparar-antes-de-hablar-software',
    en: 'what-to-prepare-before-talking-software'
  },
  'de-sistema-a-problema-definido': {
    es: 'de-sistema-a-problema-definido',
    en: 'from-system-request-to-defined-problem'
  },
  'costo-software-a-medida': {
    es: 'costo-software-a-medida',
    en: 'cost-of-custom-software'
  },
  'cuanto-tarda-un-sistema-interno': {
    es: 'cuanto-tarda-un-sistema-interno',
    en: 'how-long-an-internal-system-takes'
  },
  'propiedad-del-codigo': {
    es: 'propiedad-del-codigo',
    en: 'who-owns-the-code'
  },
  'etapa-de-discovery': {
    es: 'etapa-de-discovery',
    en: 'what-is-a-discovery-phase'
  },
  'costo-de-mantener-un-sistema': {
    es: 'costo-de-mantener-un-sistema',
    en: 'cost-of-maintaining-a-system'
  },
  'migrar-datos-de-excel': {
    es: 'migrar-datos-de-excel',
    en: 'migrating-data-from-excel'
  },
  'si-el-proveedor-deja-de-trabajar': {
    es: 'si-el-proveedor-deja-de-trabajar',
    en: 'if-your-vendor-stops-working-with-you'
  },
  'adopcion-de-un-sistema-nuevo': {
    es: 'adopcion-de-un-sistema-nuevo',
    en: 'getting-the-team-to-use-a-new-system'
  },
  'precio-cerrado-o-por-horas': {
    es: 'precio-cerrado-o-por-horas',
    en: 'fixed-price-or-hourly'
  },
  'comparar-presupuestos-de-software': {
    es: 'comparar-presupuestos-de-software',
    en: 'comparing-software-quotes'
  }
};

export const insightKeys: InsightKey[] = Object.keys(slugs) as InsightKey[];

export function insightPath(key: InsightKey, locale: Locale): string {
  return locale === 'es' ? `/insights/${slugs[key].es}/` : `/en/insights/${slugs[key].en}/`;
}

export function alternateInsightPaths(key: InsightKey): Record<Locale, string> {
  return {
    es: insightPath(key, 'es'),
    en: insightPath(key, 'en')
  };
}

export function insightSlug(key: InsightKey, locale: Locale): string {
  return slugs[key][locale];
}
