/**
 * Accessibility proof-visual copy — the four skeleton visuals of the
 * accessibility sector page (plan P27). Every string the visuals render,
 * ×6 languages. The axe-scan visual is the flagship: the instrument
 * measures the distance and publishes it — violations visible.
 */
import type { LangCode } from '../translations';

export interface AxeScanVisualCopy {
  frameTitle: string;
  colRoute: string;
  colPassed: string;
  colViolations: string;
  totalLabel: string;
  dateLabel: string;
  scanDate: string;
  engineNote: string;
  verdictLine: string;
  caption: string;
}

export interface VpatPipelineVisualCopy {
  frameTitle: string;
  stageRoutes: string;
  stageScan: string;
  stageJson: string;
  stageRender: string;
  stagePublic: string;
  verdictLine: string;
  caption: string;
}

export interface SnapshotTagsVisualCopy {
  frameTitle: string;
  scanLabel: string;
  snapshot508: string;
  snapshot508Use: string;
  snapshotEn: string;
  snapshotEnUse: string;
  snapshotCurrent: string;
  snapshotCurrentUse: string;
  verdictLine: string;
  caption: string;
}

export interface CoverageSplitVisualCopy {
  frameTitle: string;
  automatedLabel: string;
  automatedNote: string;
  notEvaluatedLabel: string;
  notEvaluatedNote: string;
  verdictLine: string;
  caption: string;
}

export interface AccessibilityVisualsCopy {
  axeScan: AxeScanVisualCopy;
  vpatPipeline: VpatPipelineVisualCopy;
  snapshotTags: SnapshotTagsVisualCopy;
  coverageSplit: CoverageSplitVisualCopy;
}

const en: AccessibilityVisualsCopy = {
  axeScan: {
    frameTitle: 'the scan, route by route',
    colRoute: 'route',
    colPassed: 'passed',
    colViolations: 'violations',
    totalLabel: '18 routes scanned',
    dateLabel: 'audit date',
    scanDate: '2026-09-27',
    engineNote: 'axe-core — cumulative WCAG 2.0/2.1/2.2 · A/AA/AAA',
    verdictLine: 'the instrument measures the distance — and publishes it',
    caption:
      'The real scan output, warts included: 73 violations next to 676 passes. Not hidden — the work list.',
  },
  vpatPipeline: {
    frameTitle: 'from measurement to document',
    stageRoutes: '18 real routes',
    stageScan: 'axe scan',
    stageJson: 'vpat-data.json',
    stageRender: 'HTML + PDF',
    stagePublic: 'public on the docs site',
    verdictLine: 'the document is the measurement, formatted — never written by hand',
    caption:
      'One chain, no human editing step: the report cannot drift from the scan because it is the scan, rendered.',
  },
  snapshotTags: {
    frameTitle: 'one scan, three snapshots',
    scanLabel: 'one measurement',
    snapshot508: 'WCAG 2.0 A/AA',
    snapshot508Use: '→ Section 508',
    snapshotEn: 'WCAG 2.1 A/AA',
    snapshotEnUse: '→ EN 301 549',
    snapshotCurrent: 'WCAG 2.2 A/AA/AAA',
    snapshotCurrentUse: '→ the current standard',
    verdictLine: 'each framework read against its own snapshot — no rounding',
    caption:
      'The cumulative tag sets render one measurement into each framework’s exact vocabulary.',
  },
  coverageSplit: {
    frameTitle: 'what automation sees — and what it says it cannot',
    automatedLabel: 'automated coverage',
    automatedNote: '~50 of 86 WCAG 2.2 criteria — measured',
    notEvaluatedLabel: 'Not Evaluated',
    notEvaluatedNote: 'the rest — marked in writing, never silently passed',
    verdictLine: 'a scan claiming full coverage is lying by omission',
    caption:
      'The coverage limitation is documented inside the report itself. Human judgment covers the rest — or nothing does.',
  },
};

const it: AccessibilityVisualsCopy = {
  axeScan: {
    frameTitle: 'la scansione, rotta per rotta',
    colRoute: 'rotta',
    colPassed: 'passati',
    colViolations: 'violazioni',
    totalLabel: '18 rotte scansionate',
    dateLabel: 'data audit',
    scanDate: '2026-09-27',
    engineNote: 'axe-core — WCAG cumulative 2.0/2.1/2.2 · A/AA/AAA',
    verdictLine: 'lo strumento misura la distanza — e la pubblica',
    caption:
      'L’output reale della scansione, verruche incluse: 73 violazioni accanto a 676 passaggi. Non nascoste — la lista di lavoro.',
  },
  vpatPipeline: {
    frameTitle: 'dalla misura al documento',
    stageRoutes: '18 rotte reali',
    stageScan: 'scansione axe',
    stageJson: 'vpat-data.json',
    stageRender: 'HTML + PDF',
    stagePublic: 'pubblico sul sito docs',
    verdictLine: 'il documento è la misura, formattata — mai scritto a mano',
    caption:
      'Una catena, nessun passaggio di editing umano: il report non può scostarsi dalla scansione perché è la scansione, renderizzata.',
  },
  snapshotTags: {
    frameTitle: 'una scansione, tre istantanee',
    scanLabel: 'una misura',
    snapshot508: 'WCAG 2.0 A/AA',
    snapshot508Use: '→ Section 508',
    snapshotEn: 'WCAG 2.1 A/AA',
    snapshotEnUse: '→ EN 301 549',
    snapshotCurrent: 'WCAG 2.2 A/AA/AAA',
    snapshotCurrentUse: '→ lo standard corrente',
    verdictLine: 'ogni framework letto contro la propria istantanea — nessun arrotondamento',
    caption:
      'I tagset cumulativi renderizzano una misura nel vocabolario esatto di ogni framework.',
  },
  coverageSplit: {
    frameTitle: 'ciò che l’automazione vede — e ciò che dice di non poter vedere',
    automatedLabel: 'copertura automatizzata',
    automatedNote: '~50 di 86 criteri WCAG 2.2 — misurati',
    notEvaluatedLabel: 'Not Evaluated',
    notEvaluatedNote: 'il resto — marcato per iscritto, mai passato in silenzio',
    verdictLine: 'una scansione che dichiara copertura piena mente per omissione',
    caption:
      'La limitazione di copertura è documentata dentro il report stesso. Il giudizio umano copre il resto — o niente lo copre.',
  },
};

const de: AccessibilityVisualsCopy = {
  axeScan: {
    frameTitle: 'der Scan, Route für Route',
    colRoute: 'Route',
    colPassed: 'bestanden',
    colViolations: 'Verstöße',
    totalLabel: '18 Routen gescannt',
    dateLabel: 'Audit-Datum',
    scanDate: '2026-09-27',
    engineNote: 'axe-core — kumulative WCAG 2.0/2.1/2.2 · A/AA/AAA',
    verdictLine: 'das Instrument misst die Distanz — und veröffentlicht sie',
    caption:
      'Die echte Scan-Ausgabe, Warzen inklusive: 73 Verstöße neben 676 bestandenen Prüfungen. Nicht versteckt — die Arbeitsliste.',
  },
  vpatPipeline: {
    frameTitle: 'von der Messung zum Dokument',
    stageRoutes: '18 echte Routen',
    stageScan: 'axe-Scan',
    stageJson: 'vpat-data.json',
    stageRender: 'HTML + PDF',
    stagePublic: 'öffentlich auf der Docs-Seite',
    verdictLine: 'das Dokument ist die Messung, formatiert — nie von Hand geschrieben',
    caption:
      'Eine Kette, kein menschlicher Bearbeitungsschritt: der Report kann nicht von der Messung abdriften, weil er die Messung ist, gerendert.',
  },
  snapshotTags: {
    frameTitle: 'ein Scan, drei Momentaufnahmen',
    scanLabel: 'eine Messung',
    snapshot508: 'WCAG 2.0 A/AA',
    snapshot508Use: '→ Section 508',
    snapshotEn: 'WCAG 2.1 A/AA',
    snapshotEnUse: '→ EN 301 549',
    snapshotCurrent: 'WCAG 2.2 A/AA/AAA',
    snapshotCurrentUse: '→ der aktuelle Standard',
    verdictLine: 'jedes Framework gegen seine eigene Momentaufnahme gelesen — kein Runden',
    caption:
      'Die kumulativen Tagsets rendern eine Messung in das exakte Vokabular jedes Frameworks.',
  },
  coverageSplit: {
    frameTitle: 'was die Automatisierung sieht — und was sie sagt, nicht sehen zu können',
    automatedLabel: 'automatisierte Abdeckung',
    automatedNote: '~50 von 86 WCAG-2.2-Kriterien — gemessen',
    notEvaluatedLabel: 'Not Evaluated',
    notEvaluatedNote: 'der Rest — schriftlich markiert, nie stillschweigend bestanden',
    verdictLine: 'ein Scan, der volle Abdeckung behauptet, lügt durch Auslassung',
    caption:
      'Die Abdeckungsbeschränkung ist im Report selbst dokumentiert. Menschliches Urteil deckt den Rest ab — oder nichts tut es.',
  },
};

const fr: AccessibilityVisualsCopy = {
  axeScan: {
    frameTitle: 'le scan, route par route',
    colRoute: 'route',
    colPassed: 'réussis',
    colViolations: 'violations',
    totalLabel: '18 routes scannées',
    dateLabel: 'date d’audit',
    scanDate: '2026-09-27',
    engineNote: 'axe-core — WCAG cumulatives 2.0/2.1/2.2 · A/AA/AAA',
    verdictLine: 'l’instrument mesure la distance — et la publie',
    caption:
      'La sortie réelle du scan, verrues incluses : 73 violations à côté de 676 réussites. Non cachées — la liste de travail.',
  },
  vpatPipeline: {
    frameTitle: 'de la mesure au document',
    stageRoutes: '18 routes réelles',
    stageScan: 'scan axe',
    stageJson: 'vpat-data.json',
    stageRender: 'HTML + PDF',
    stagePublic: 'public sur le site docs',
    verdictLine: 'le document est la mesure, formatée — jamais écrit à la main',
    caption:
      'Une chaîne, aucune étape d’édition humaine : le rapport ne peut pas dériver de la mesure parce qu’il est la mesure, rendue.',
  },
  snapshotTags: {
    frameTitle: 'un scan, trois instantanés',
    scanLabel: 'une mesure',
    snapshot508: 'WCAG 2.0 A/AA',
    snapshot508Use: '→ Section 508',
    snapshotEn: 'WCAG 2.1 A/AA',
    snapshotEnUse: '→ EN 301 549',
    snapshotCurrent: 'WCAG 2.2 A/AA/AAA',
    snapshotCurrentUse: '→ la norme actuelle',
    verdictLine: 'chaque cadre lu contre son propre instantané — aucun arrondi',
    caption:
      'Les ensembles d’étiquettes cumulatifs rendent une mesure dans le vocabulaire exact de chaque cadre.',
  },
  coverageSplit: {
    frameTitle: 'ce que l’automatisation voit — et ce qu’elle dit ne pas pouvoir voir',
    automatedLabel: 'couverture automatisée',
    automatedNote: '~50 des 86 critères WCAG 2.2 — mesurés',
    notEvaluatedLabel: 'Not Evaluated',
    notEvaluatedNote: 'le reste — marqué par écrit, jamais passé en silence',
    verdictLine: 'un scan qui prétend une couverture complète ment par omission',
    caption:
      'La limitation de couverture est documentée dans le rapport lui-même. Le jugement humain couvre le reste — ou rien ne le fait.',
  },
};

const es: AccessibilityVisualsCopy = {
  axeScan: {
    frameTitle: 'el escaneo, ruta por ruta',
    colRoute: 'ruta',
    colPassed: 'superados',
    colViolations: 'violaciones',
    totalLabel: '18 rutas escaneadas',
    dateLabel: 'fecha de auditoría',
    scanDate: '2026-09-27',
    engineNote: 'axe-core — WCAG acumulativas 2.0/2.1/2.2 · A/AA/AAA',
    verdictLine: 'el instrumento mide la distancia — y la publica',
    caption:
      'La salida real del escaneo, verrugas incluidas: 73 violaciones junto a 676 éxitos. No ocultas — la lista de trabajo.',
  },
  vpatPipeline: {
    frameTitle: 'de la medición al documento',
    stageRoutes: '18 rutas reales',
    stageScan: 'escaneo axe',
    stageJson: 'vpat-data.json',
    stageRender: 'HTML + PDF',
    stagePublic: 'público en el sitio docs',
    verdictLine: 'el documento es la medición, formateada — nunca escrito a mano',
    caption:
      'Una cadena, ningún paso de edición humana: el informe no puede derivarse de la medición porque es la medición, renderizada.',
  },
  snapshotTags: {
    frameTitle: 'un escaneo, tres instantáneas',
    scanLabel: 'una medición',
    snapshot508: 'WCAG 2.0 A/AA',
    snapshot508Use: '→ Section 508',
    snapshotEn: 'WCAG 2.1 A/AA',
    snapshotEnUse: '→ EN 301 549',
    snapshotCurrent: 'WCAG 2.2 A/AA/AAA',
    snapshotCurrentUse: '→ la norma actual',
    verdictLine: 'cada marco leído contra su propia instantánea — sin redondeo',
    caption:
      'Los conjuntos de etiquetas acumulativos renderizan una medición en el vocabulario exacto de cada marco.',
  },
  coverageSplit: {
    frameTitle: 'lo que la automatización ve — y lo que dice no poder ver',
    automatedLabel: 'cobertura automatizada',
    automatedNote: '~50 de 86 criterios WCAG 2.2 — medidos',
    notEvaluatedLabel: 'Not Evaluated',
    notEvaluatedNote: 'el resto — marcado por escrito, nunca pasado en silencio',
    verdictLine: 'un escaneo que afirma cobertura completa miente por omisión',
    caption:
      'La limitación de cobertura está documentada dentro del propio informe. El juicio humano cubre el resto — o nada lo hace.',
  },
};

const pt: AccessibilityVisualsCopy = {
  axeScan: {
    frameTitle: 'a varredura, rota por rota',
    colRoute: 'rota',
    colPassed: 'aprovados',
    colViolations: 'violações',
    totalLabel: '18 rotas varridas',
    dateLabel: 'data de auditoria',
    scanDate: '2026-09-27',
    engineNote: 'axe-core — WCAG cumulativas 2.0/2.1/2.2 · A/AA/AAA',
    verdictLine: 'o instrumento mede a distância — e publica-a',
    caption:
      'A saída real da varredura, verrugas incluídas: 73 violações ao lado de 676 aprovações. Não escondidas — a lista de trabalho.',
  },
  vpatPipeline: {
    frameTitle: 'da medição ao documento',
    stageRoutes: '18 rotas reais',
    stageScan: 'varredura axe',
    stageJson: 'vpat-data.json',
    stageRender: 'HTML + PDF',
    stagePublic: 'público no site docs',
    verdictLine: 'o documento é a medição, formatada — nunca escrito à mão',
    caption:
      'Uma cadeia, nenhum passo de edição humana: o relatório não pode derivar da medição porque é a medição, renderizada.',
  },
  snapshotTags: {
    frameTitle: 'uma varredura, três instantâneos',
    scanLabel: 'uma medição',
    snapshot508: 'WCAG 2.0 A/AA',
    snapshot508Use: '→ Section 508',
    snapshotEn: 'WCAG 2.1 A/AA',
    snapshotEnUse: '→ EN 301 549',
    snapshotCurrent: 'WCAG 2.2 A/AA/AAA',
    snapshotCurrentUse: '→ a norma atual',
    verdictLine: 'cada quadro lido contra o seu próprio instantâneo — sem arredondamento',
    caption:
      'Os conjuntos de etiquetas cumulativos renderizam uma medição no vocabulário exato de cada quadro.',
  },
  coverageSplit: {
    frameTitle: 'o que a automação vê — e o que diz não poder ver',
    automatedLabel: 'cobertura automatizada',
    automatedNote: '~50 de 86 critérios WCAG 2.2 — medidos',
    notEvaluatedLabel: 'Not Evaluated',
    notEvaluatedNote: 'o resto — marcado por escrito, nunca passado em silêncio',
    verdictLine: 'uma varredura que afirma cobertura total mente por omissão',
    caption:
      'A limitação de cobertura está documentada dentro do próprio relatório. O julgamento humano cobre o resto — ou nada o faz.',
  },
};

const MAP: Record<LangCode, AccessibilityVisualsCopy> = { en, it, de, fr, es, pt };

export function getAccessibilityVisualsCopy(lang: LangCode): AccessibilityVisualsCopy {
  return MAP[lang] ?? en;
}
