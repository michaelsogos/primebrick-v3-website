/**
 * Sector super-hero copy — the L2 page identity. The super-hero is sector-level,
 * never acronym-level (user directive 2026-12-18): it states what unites the
 * family members — different laws, the same machinery underneath — then the
 * page unfolds as a series of acronym section heroes. Entries are added as
 * sector pages canonize; a missing key means the page does not exist yet.
 */
import type { LangCode } from '../translations';
import type { SectorKey } from './types';

export interface SectorHeroCopy {
  /** eyebrow line above the title — the family breadcrumb */
  eyebrow: string;
  /** the shout — the sector thesis in one line */
  tagline: string;
  /** what unites the members and why the machinery repeats */
  intro: string;
}

const en: Partial<Record<SectorKey, SectorHeroCopy>> = {
  privacy: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Different laws in every country. The same machinery underneath.',
    intro:
      'Personal data is the most regulated material on the planet — Europe, California and the international standards all legislate it, each with its own vocabulary. Yet every law in this family demands the same physical things: know where the data is, encrypt it, prove who touched it, erase it when asked. The sections below walk each law on its own terms; the mechanisms repeat because one construction serves them all.',
  },
};

const it: Partial<Record<SectorKey, SectorHeroCopy>> = {
  privacy: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Leggi diverse in ogni paese. La stessa meccanica sotto.',
    intro:
      'I dati personali sono il materiale più regolamentato del pianeta — Europa, California e gli standard internazionali li legiferano, ciascuno col proprio vocabolario. Eppure ogni legge di questa famiglia chiede le stesse cose fisiche: sapere dove sono i dati, cifrarli, provare chi li ha toccati, cancellarli quando richiesto. Le sezioni qui sotto percorrono ogni legge nei suoi termini; i meccanismi si ripetono perché una costruzione sola li serve tutti.',
  },
};

const de: Partial<Record<SectorKey, SectorHeroCopy>> = {
  privacy: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Verschiedene Gesetze in jedem Land. Dieselbe Mechanik darunter.',
    intro:
      'Personenbezogene Daten sind das am stärksten regulierte Material des Planeten — Europa, Kalifornien und die internationalen Standards legislatieren sie, jede mit ihrem eigenen Vokabular. Doch jedes Gesetz dieser Familie verlangt dieselben physischen Dinge: wisse, wo die Daten sind, verschlüssele sie, beweise, wer sie berührt hat, lösche sie auf Anfrage. Die folgenden Abschnitte durchlaufen jedes Gesetz in seinen eigenen Begriffen; die Mechanismen wiederholen sich, weil eine einzige Konstruktion sie alle bedient.',
  },
};

const fr: Partial<Record<SectorKey, SectorHeroCopy>> = {
  privacy: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Des lois différentes dans chaque pays. La même mécanique en dessous.',
    intro:
      'Les données personnelles sont le matériau le plus réglementé de la planète — l’Europe, la Californie et les standards internationaux les légifèrent, chacun avec son propre vocabulaire. Pourtant chaque loi de cette famille exige les mêmes choses physiques : savoir où sont les données, les chiffrer, prouver qui les a touchées, les effacer sur demande. Les sections ci-dessous parcourent chaque loi dans ses propres termes ; les mécanismes se répètent parce qu’une seule construction les sert toutes.',
  },
};

const es: Partial<Record<SectorKey, SectorHeroCopy>> = {
  privacy: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Leyes diferentes en cada país. La misma mecánica debajo.',
    intro:
      'Los datos personales son el material más regulado del planeta — Europa, California y los estándares internacionales los legislan, cada uno con su propio vocabulario. Sin embargo, cada ley de esta familia exige las mismas cosas físicas: saber dónde están los datos, cifrarlos, probar quién los tocó, borrarlos cuando se pida. Las secciones siguientes recorren cada ley en sus propios términos; los mecanismos se repiten porque una sola construcción las sirve todas.',
  },
};

const pt: Partial<Record<SectorKey, SectorHeroCopy>> = {
  privacy: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Leis diferentes em cada país. A mesma mecânica por baixo.',
    intro:
      'Os dados pessoais são o material mais regulamentado do planeta — a Europa, a Califórnia e os standards internacionais legislam-nos, cada um com o seu próprio vocabulário. No entanto, cada lei desta família exige as mesmas coisas físicas: saber onde estão os dados, cifrá-los, provar quem lhes tocou, apagá-los quando pedido. As secções abaixo percorrem cada lei nos seus próprios termos; os mecanismos repetem-se porque uma só construção as serve a todas.',
  },
};

const all: Record<LangCode, Partial<Record<SectorKey, SectorHeroCopy>>> = { en, it, de, fr, es, pt };

export function getSectorHeroCopy(lang: LangCode, sector: SectorKey): SectorHeroCopy | undefined {
  return (all[lang] ?? en)[sector] ?? en[sector];
}
