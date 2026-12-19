/**
 * Education page closing copy — the sector thesis collected at the bottom.
 * The weakest truth frame produces the most distinctive closing in the
 * family: the machinery honestly unfinished, the honesty complete. The
 * support names what exists today and what is being built — and the promise
 * that this page will change the day the machinery is complete. Six languages.
 */
import type { LangCode } from '../translations';

export interface EducationClosingCopy {
  line1: string;
  line2: string;
  support: string;
}

const COPY: Record<LangCode, EducationClosingCopy> = {
  en: {
    line1: 'The machinery is unfinished.',
    line2: 'The honesty is not.',
    support:
      'Access control, encryption, the recording stream, the boundary — these exist today, in production. Tenant isolation, the disclosure register, the consent flows — these are being built in the open, and until they exist we do not say «FERPA supported». The day they are complete this page will say so, in the same place where today it says the opposite. It is written here because student records deserve nothing less.',
  },
  it: {
    line1: 'Il machinery è incompiuto.',
    line2: 'L’onestà no.',
    support:
      'Controllo accessi, cifratura, la scia di registrazione, il confine — questi esistono oggi, in produzione. L’isolamento dei tenant, il registro delle divulgazioni, i flussi di consenso — questi sono in costruzione alla luce del sole, e finché non esistono noi non diciamo «FERPA supportato». Il giorno in cui saranno completi questa pagina lo dirà, nello stesso punto in cui oggi dice il contrario. È scritto qui perché i registri degli studenti non meritano di meno.',
  },
  de: {
    line1: 'Das Machinery ist unvollendet.',
    line2: 'Die Ehrlichkeit ist es nicht.',
    support:
      'Zugriffskontrolle, Verschlüsselung, der Aufzeichnungsstrom, die Grenze — diese existieren heute, in Produktion. Mandantentrennung, das Offenlegungsregister, die Einwilligungs-Workflows — diese werden offen gebaut, und bis sie existieren, sagen wir nicht „FERPA unterstützt“. An dem Tag, an dem sie vollständig sind, wird diese Seite es sagen — an derselben Stelle, an der sie heute das Gegenteil sagt. Es steht hier, weil Schülerakten nichts Geringeres verdienen.',
  },
  fr: {
    line1: 'Le machinery est inachevé.',
    line2: 'L’honnêteté, non.',
    support:
      'Contrôle d’accès, chiffrement, la piste d’enregistrement, la frontière — ceux-ci existent aujourd’hui, en production. L’isolation des tenants, le registre des divulgations, les workflows de consentement — ceux-là sont en construction au grand jour, et tant qu’ils n’existent pas nous ne disons pas « FERPA supporté ». Le jour où ils seront complets, cette page le dira — à la même place où elle dit aujourd’hui le contraire. C’est écrit ici parce que les dossiers des étudiants ne méritent pas moins.',
  },
  es: {
    line1: 'El machinery está inacabado.',
    line2: 'La honestidad no.',
    support:
      'Control de acceso, cifrado, la traza de registro, la frontera — estos existen hoy, en producción. El aislamiento de tenants, el registro de divulgaciones, los flujos de consentimiento — estos se están construyendo a la luz del día, y hasta que no existan no decimos «FERPA soportado». El día en que estén completos esta página lo dirá, en el mismo lugar donde hoy dice lo contrario. Está escrito aquí porque los registros de los estudiantes no merecen menos.',
  },
  pt: {
    line1: 'O machinery está inacabado.',
    line2: 'A honestidade não.',
    support:
      'Controlo de acesso, cifragem, o rasto de registo, a fronteira — estes existem hoje, em produção. O isolamento de tenants, o registo de divulgações, os fluxos de consentimento — estes estão a ser construídos à luz do dia, e até que existam não dizemos «FERPA suportado». No dia em que estiverem completos esta página dirá, no mesmo lugar onde hoje diz o contrário. Está escrito aqui porque os registos dos estudantes não merecem menos.',
  },
};

export function getEducationClosingCopy(lang: LangCode): EducationClosingCopy {
  return COPY[lang] ?? COPY.en;
}
