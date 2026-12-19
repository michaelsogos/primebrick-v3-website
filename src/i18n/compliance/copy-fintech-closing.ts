/**
 * Fintech page closing copy — the sector thesis collected at the bottom
 * (same stamp as privacy/security/health). Three laws approach money data
 * from three directions; the closing lands the convergence — with the
 * honesty-before-marketing doctrine loud, because money data deserves it
 * as much as health data. All six languages.
 */
import type { LangCode } from '../translations';

export interface FintechClosingCopy {
  line1: string;
  line2: string;
  support: string;
}

const COPY: Record<LangCode, FintechClosingCopy> = {
  en: {
    line1: 'Different angles.',
    line2: 'One construction.',
    support:
      'GLBA, PCI DSS and DORA approach money data from three directions — safeguards, requirements, resilience. What exists here answers all three with the same physical things: encryption inside the database, access verified per action, events sealed as they happen, nothing running on anyone else’s infrastructure. What is still missing is written in the open above — because money data deserves honesty before marketing.',
  },
  it: {
    line1: 'Angoli diversi.',
    line2: 'Una costruzione sola.',
    support:
      'GLBA, PCI DSS e DORA si avvicinano ai dati del denaro da tre direzioni — salvaguardie, requisiti, resilienza. Ciò che esiste qui risponde a tutte e tre con le stesse cose fisiche: cifratura dentro il database, accessi verificati per azione, eventi sigillati mentre accadono, niente che giri su infrastruttura di qualcun altro. Ciò che ancora manca è scritto alla luce del sole qui sopra — perché i dati del denaro meritano onestà prima del marketing.',
  },
  de: {
    line1: 'Verschiedene Blickwinkel.',
    line2: 'Eine Konstruktion.',
    support:
      'GLBA, PCI DSS und DORA nähern sich den Geld-Daten aus drei Richtungen — Safeguards, Anforderungen, Resilienz. Was hier existiert, antwortet allen dreien mit denselben physischen Dingen: Verschlüsselung in der Datenbank, Zugriffe pro Aktion verifiziert, Ereignisse versiegelt während sie geschehen, nichts, das auf fremder Infrastruktur läuft. Was noch fehlt, steht oben offen geschrieben — weil Geld-Daten Ehrlichkeit vor Marketing verdienen.',
  },
  fr: {
    line1: 'Des angles différents.',
    line2: 'Une seule construction.',
    support:
      'GLBA, PCI DSS et DORA abordent les données de l’argent depuis trois directions — sauvegardes, exigences, résilience. Ce qui existe ici répond aux trois avec les mêmes choses physiques : chiffrement dans la base de données, accès vérifiés par action, événements scellés pendant qu’ils se produisent, rien qui tourne sur l’infrastructure de quelqu’un d’autre. Ce qui manque encore est écrit au grand jour ci-dessus — parce que les données de l’argent méritent l’honnêteté avant le marketing.',
  },
  es: {
    line1: 'Ángulos diferentes.',
    line2: 'Una sola construcción.',
    support:
      'GLBA, PCI DSS y DORA se acercan a los datos del dinero desde tres direcciones — salvaguardas, requisitos, resiliencia. Lo que existe aquí responde a las tres con las mismas cosas físicas: cifrado dentro de la base de datos, accesos verificados por acción, eventos sellados mientras ocurren, nada que corra sobre infraestructura de otro. Lo que aún falta está escrito a la luz del día arriba — porque los datos del dinero merecen honestidad antes que marketing.',
  },
  pt: {
    line1: 'Ângulos diferentes.',
    line2: 'Uma só construção.',
    support:
      'GLBA, PCI DSS e DORA aproximam-se dos dados do dinheiro a partir de três direções — salvaguardas, requisitos, resiliência. O que existe aqui responde às três com as mesmas coisas físicas: cifragem dentro da base de dados, acessos verificados por ação, eventos selados enquanto acontecem, nada a correr na infraestrutura de outro. O que ainda falta está escrito à luz do dia acima — porque os dados do dinheiro merecem honestidade antes do marketing.',
  },
};

export function getFintechClosingCopy(lang: LangCode): FintechClosingCopy {
  return COPY[lang] ?? COPY.en;
}
