/**
 * Accessibility closing copy — the closing thesis block of the
 * accessibility sector page (plan P27). The measured-truth frame captured:
 * accessibility is not declared, it is measured — and the support text
 * carries the honest state: dated report, visible violations, manual scans,
 * enforcement as the road ahead. ×6 languages.
 */
import type { LangCode } from '../translations';

export interface AccessibilityClosingCopy {
  line1: string;
  line2: string;
  support: string;
}

const en: AccessibilityClosingCopy = {
  line1: 'Accessibility is not declared.',
  line2: 'It is measured.',
  support:
    'You have seen one evidence chain serve four frameworks: a testable standard, an automated scan over real routes, a conformance report generated from the measurement itself, procurement vocabularies rendered from the same source of truth. The chain exists, it is public, and it is honest enough to show its own violations — dated, countable, visible to anyone. The scans run manually today; enforcing them in the build is the road ahead. And because the instrument does not flatter, you will not have to take our word when the distance closes — you will read it in the report.',
};

const it: AccessibilityClosingCopy = {
  line1: 'L’accessibilità non si dichiara.',
  line2: 'Si misura.',
  support:
    'Hai visto una catena di evidenza servire quattro framework: uno standard testabile, una scansione automatizzata su rotte reali, un report di conformità generato dalla misura stessa, vocabolari di procurement renderizzati dalla stessa fonte di verità. La catena esiste, è pubblica, ed è abbastanza onesta da mostrare le proprie violazioni — datate, contabili, visibili a chiunque. Le scansioni girano manualmente oggi; imporle nella build è la strada davanti. E siccome lo strumento non lusinga, non dovrai crederci sulla parola quando la distanza si chiuderà — lo leggerai nel report.',
};

const de: AccessibilityClosingCopy = {
  line1: 'Barrierefreiheit wird nicht deklariert.',
  line2: 'Sie wird gemessen.',
  support:
    'Du hast eine Evidenzkette vier Frameworks dienen sehen: ein prüfbarer Standard, ein automatisierter Scan über echte Routen, ein aus der Messung selbst generierter Konformitätsreport, aus derselben Wahrheitsquelle gerenderte Procurement-Vokabulare. Die Kette existiert, sie ist öffentlich, und sie ist ehrlich genug, ihre eigenen Verstöße zu zeigen — datiert, zählbar, für jeden sichtbar. Die Scans laufen heute manuell; sie im Build durchzusetzen ist der Weg voraus. Und weil das Instrument nicht schmeichelt, musst du uns nicht beim Wort nehmen, wenn die Distanz sich schließt — du wirst es im Report lesen.',
};

const fr: AccessibilityClosingCopy = {
  line1: 'L’accessibilité ne se déclare pas.',
  line2: 'Elle se mesure.',
  support:
    'Tu as vu une chaîne de preuve servir quatre cadres : une norme testable, un scan automatisé sur des routes réelles, un rapport de conformité généré depuis la mesure elle-même, des vocabulaires de procurement rendus depuis la même source de vérité. La chaîne existe, elle est publique, et elle est assez honnête pour montrer ses propres violations — datées, comptables, visibles par tous. Les scans tournent manuellement aujourd’hui ; les imposer dans le build est la route devant. Et parce que l’instrument ne flatte pas, tu n’auras pas à nous croire sur parole quand la distance se refermera — tu le liras dans le rapport.',
};

const es: AccessibilityClosingCopy = {
  line1: 'La accesibilidad no se declara.',
  line2: 'Se mide.',
  support:
    'Has visto una cadena de evidencia servir a cuatro marcos: una norma comprobable, un escaneo automatizado sobre rutas reales, un informe de conformidad generado desde la propia medición, vocabularios de procurement renderizados desde la misma fuente de verdad. La cadena existe, es pública, y es lo bastante honesta para mostrar sus propias violaciones — fechadas, contables, visibles para cualquiera. Los escaneos corren manualmente hoy; imponerlos en el build es el camino por delante. Y porque el instrumento no adula, no tendrás que creernos bajo palabra cuando la distancia se cierre — lo leerás en el informe.',
};

const pt: AccessibilityClosingCopy = {
  line1: 'A acessibilidade não se declara.',
  line2: 'Mede-se.',
  support:
    'Viste uma cadeia de evidência servir quatro quadros: uma norma testável, uma varredura automatizada sobre rotas reais, um relatório de conformidade gerado a partir da própria medição, vocabulários de procurement renderizados a partir da mesma fonte de verdade. A cadeia existe, é pública, e é suficientemente honesta para mostrar as suas próprias violações — datadas, contáveis, visíveis para qualquer pessoa. As varreduras correm manualmente hoje; impô-las no build é o caminho à frente. E porque o instrumento não adula, não terás de nos acreditar pela palavra quando a distância se fechar — vais lê-lo no relatório.',
};

const MAP: Record<LangCode, AccessibilityClosingCopy> = { en, it, de, fr, es, pt };

export function getAccessibilityClosingCopy(lang: LangCode): AccessibilityClosingCopy {
  return MAP[lang] ?? en;
}
