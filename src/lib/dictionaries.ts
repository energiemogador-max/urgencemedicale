import type { ServiceSlug, SituationSlug } from "@content/schema";
import { ambulanceFleet } from "@content/ambulance";
import { nurseVisit } from "@content/nurse-visit";
import { stayInNurse } from "@content/stay-in-nurse";
import type { Locale } from "@/lib/i18n";

/**
 * Interface text for the three locales.
 *
 * Page CONTENT (city bodies, quartier notes, service prose…) lives in the
 * content layer and its translations in content/i18n. This file holds the
 * text the templates and components wrap around that content: headings,
 * labels, buttons, the sentences built around a city or a price.
 *
 * Rules that apply to every locale:
 *  - no claim that the French site does not make;
 *  - no medical advice: symptoms only ever route to the emergency numbers;
 *  - numbers, prices and delays are passed in from the content layer, never
 *    typed here.
 *
 * Arabic is Modern Standard Arabic with Moroccan usage: "الهيئة الوطنية
 * للطبيبات والأطباء" is the official Arabic name of the Ordre National des
 * Médecins, prices are in "درهم", and digits stay Western, as on Moroccan
 * signage and phones.
 */
export interface Dict {
  htmlLang: string;
  ogLocale: string;
  currency: string;
  /** "10 à 15" (stored in French in the content layer) in this locale. */
  range: (frenchRange: string) => string;
  minutes: string;
  hours247: string;
  /** The same, inside a sentence. */
  hoursProse: string;

  nav: {
    home: string;
    specialties: string;
    cities: string;
    situations: string;
    services: string;
    prices: string;
    doctors: string;
    contact: string;
    about: string;
    pharmacieGarde: string;
    assistantIa: string;
    menu: string;
    mainNav: string;
    breadcrumb: string;
    language: string;
    brandTagline: string;
    homeAria: (brand: string) => string;
  };

  call: {
    callUs: string;
    callNow: string;
    call: string;
    callShort: string;
    whatsappAria: string;
  };

  /** "{specialty} à domicile" — the specialty hub label. */
  specialtyAtHome: (name: string) => string;
  /** "{thing} à {city}". */
  inCity: (thing: string, city: string) => string;

  trust: {
    doctorsCount: (n: number) => string;
    registered: string;
    ordreNumber: (n: string) => string;
    intervention: (range: string) => string;
    /** "4,8/5 · 23 avis Google": value already formatted for the locale. */
    googleRating: (value: string, count: number) => string;
  };

  liveStatus: {
    open: string;
    fallback: (day: string, night: string, currency: string) => string;
    dayShort: string;
    nightShort: string;
    dayLong: string;
    nightLong: string;
    /** Separator between hours and minutes in the clock. */
    clockSep: string;
  };

  banner: {
    defaultLabel: string;
    defaultText: (hours: string) => string;
    serviceLabel: string;
    serviceText: string;
  };

  price: {
    confirmedBefore: string;
    confirmedStrong: string;
    unchanged: string;
  };

  faqTitle: string;
  illustration: string;

  chat: {
    toggleLabel: string;
    aiBadge: string;
    title: string;
    disclaimer: string;
    learnMore: string;
    greeting: string;
    placeholder: string;
    send: string;
    callCta: string;
    closeLabel: string;
    thinking: string;
    errorReply: string;
    urgentBadge: string;
  };
  ambulanceAltFront: string;
  ambulanceAltBack: string;

  footer: {
    tagline: (hours: string) => string;
    office: string;
    /** Heading for the business's other establishment(s). */
    otherLocation: string;
    /** Heading for the main city's service pages, listed in every footer. */
    mainCityServices: (city: string) => string;
    disclaimerStart: string;
    or: string;
    allNumbers: string;
    pharmacieGarde: string;
    assistantIa: string;
    samu: string;
    civil: string;
  };

  reviews: {
    title: string;
    lead: string;
    rating: (n: number) => string;
    googleListing: string;
    leaveReview: string;
    /** Shown, with the two links, while no review has been transcribed yet. */
    inviteTitle: string;
    inviteLead: string;
    dateLocale: string;
  };

  facts: {
    intervention: string;
    consultation: string;
    availability: string;
    zone: string;
    request: string;
    byPhone: string;
    fee: string;
    feeBeforeVisit: string;
    feeBeforeIntervention: string;
    fromPrice: (amount: string, currency: string) => string;
    citiesCount: (n: number) => string;
    /** The two acts that share the nurse's starting price (content/nurse-visit.ts). */
    injectionOrDressing: string;
    /** Garde-malade: who is there, and its two starting prices (content/stay-in-nurse.ts), for Casablanca only. */
    presence: string;
    nurseStays: string;
    dayInCasablanca: (hours: number) => string;
    nightInCasablanca: (hours: number) => string;
    namedDoctors: (n: number) => string;
    namedDoctorsValue: (n: number) => string;
  };

  city: {
    heroTitle: string;
    quartiersTitle: (city: string) => string;
    quartiersLead: string;
    specialtiesTitle: (city: string) => string;
    servicesTitle: (city: string) => string;
    situationsTitle: (city: string) => string;
    /** Heading and lead of the price block on every city hub. */
    priceTitle: (city: string) => string;
    priceLead: string;
  };

  quartier: {
    heroTitle: (quartier: string) => string;
    landmarks: (quartier: string) => string;
    hospitals: string;
    access: (quartier: string) => string;
    others: (city: string) => string;
  };

  specialty: {
    doctorsTitle: (specialty: string, count: number) => string;
    languages: string;
    byCity: (label: string) => string;
    others: string;
    othersInCity: (city: string) => string;
  };

  situation: {
    byCity: (title: string) => string;
    others: string;
    othersInCity: (city: string) => string;
  };

  service: {
    byCity: (name: string) => string;
    others: string;
    quartiersServed: (city: string) => string;
  };

  meta: {
    specialtyHub: (name: string) => string;
    citySpecialty: (name: string, city: string) => string;
    situationCity: (title: string, city: string) => string;
    serviceCity: (name: string, city: string) => string;
    cityHub: (city: string, price: string) => string;
    /**
     * `englishSpoken` is true only when every doctor lists English: the caller
     * cannot choose which doctor comes, so the page may promise it only then.
     */
    cityDescription: (city: string, range: string, price: string, englishSpoken: boolean) => string;
    /**
     * Snippets for the situation × city and service × city pages. Their intros
     * open on the city ("Casablanca est la capitale économique du royaume…")
     * and reach the offer only in the second sentence: good reading, but a
     * snippet cut at 155 characters never got there, and 18 French pages
     * ended mid-sentence (2026-09-29). Each says only what its page already
     * says. A slug with no entry falls back to the page intro.
     */
    situationCityDescription: Partial<
      Record<SituationSlug, (city: string, range: string, dayPrice: string, nightPrice: string) => string>
    >;
    /** `fromPrice` is set only where a starting price is published (content/ambulance.ts, content/nurse-visit.ts). */
    serviceCityDescription: Partial<Record<ServiceSlug, (city: string, fromPrice?: string) => string>>;
    /**
     * Ambulance pages, worded the way people look for one: urgently. The
     * operator confirmed on 2026-12-01 that the ambulance takes urgent calls
     * 24/7, at short notice. The pages had presented it as booked transport
     * only, while "ambulance urgence" alone drew 422 impressions at position
     * 11 (Search Console, Sept–Nov 2026). No delay is promised: it is given on
     * the phone. A slug with no entry uses the service name and intro.
     */
    serviceTitle: Partial<Record<ServiceSlug, string>>;
    serviceHero: Partial<Record<ServiceSlug, string>>;
    serviceDescription: Partial<Record<ServiceSlug, string>>;
    serviceCityTitle: Partial<Record<ServiceSlug, (city: string, fromPrice?: string) => string>>;
    /** The words before the city in the spoke's H1: "Ambulance 24h/24 et en urgence à" + "Casablanca". */
    serviceCityHero: Partial<Record<ServiceSlug, string>>;
    /**
     * Snippets for the national situation pages whose intro makes a poor one.
     * "Certificat médical" is the site's first page for clicks, and its intro
     * opens on a definition ("Un certificat médical s'obtient auprès d'un
     * médecin après un examen clinique.") — the only sentence that fit, so it
     * was the whole snippet (2026-11-12). A slug with no entry falls back to
     * the intro. Each says only what its page already says.
     */
    situationDescription: Partial<Record<SituationSlug, (range: string, dayPrice: string) => string>>;
    quartier: (quartier: string, city: string) => string;
    quartierDescription: (quartier: string, city: string, hours: string, range: string, price: string) => string;
  };
}

const fr: Dict = {
  htmlLang: "fr",
  ogLocale: "fr_MA",
  currency: "MAD",
  range: (r) => r,
  minutes: "min",
  /*
   * "24h/24", not "24/7": it is how French-speaking Morocco writes it, and how
   * it searches — every competitor title in the 2026-09-29 sweep used
   * "24h/24", and Google bolds the words a searcher actually typed.
   */
  hours247: "24h/24",
  hoursProse: "24h/24 et 7j/7",
  nav: {
    home: "Accueil",
    specialties: "Spécialités",
    cities: "Villes",
    situations: "Situations",
    services: "Services",
    prices: "Tarifs",
    doctors: "Nos médecins",
    contact: "Contact",
    about: "À propos",
    pharmacieGarde: "Pharmacie de garde",
    assistantIa: "Assistant IA",
    menu: "Menu",
    mainNav: "Navigation principale",
    breadcrumb: "Fil d'Ariane",
    language: "Langue",
    brandTagline: "À domicile",
    homeAria: (b) => `${b} — accueil`,
  },
  call: {
    callUs: "Appelez-nous",
    callNow: "Appelez maintenant",
    call: "Appelez",
    callShort: "Appeler",
    whatsappAria: "Contacter sur WhatsApp",
  },
  specialtyAtHome: (n) => `${n} à domicile`,
  inCity: (t, c) => `${t} à ${c}`,
  trust: {
    doctorsCount: (n) => `${n} médecins`,
    registered: "inscrits à l'Ordre National des Médecins",
    ordreNumber: (n) => `Ordre National des Médecins n° ${n}`,
    intervention: (r) => `Intervention en ${r} min`,
    googleRating: (v, n) => `${v}/5 · ${n} avis Google`,
  },
  liveStatus: {
    open: "Service ouvert",
    fallback: (d, n, c) => `24h/24 · ${d} à ${n} ${c}`,
    dayShort: "Tarif jour",
    nightShort: "Tarif nuit",
    dayLong: "Tarif de journée",
    nightLong: "Tarif de nuit",
    clockSep: "h",
  },
  banner: {
    defaultLabel: "Besoin d'un médecin maintenant ?",
    defaultText: (h) =>
      `Un médecin se déplace chez vous, ${h}. Le tarif vous est annoncé avant que vous ne confirmiez.`,
    serviceLabel: "Une demande pour ce service ?",
    serviceText:
      "La demande se fait par téléphone. Le tarif dépend de l'intervention et vous est annoncé avant qu'elle ne soit confirmée.",
  },
  price: {
    confirmedBefore: "Le tarif applicable vous est",
    confirmedStrong: "confirmé au téléphone, avant la visite",
    unchanged: "Il ne change pas à l'arrivée du médecin.",
  },
  faqTitle: "Questions fréquentes",
  illustration: "Image d'illustration",

  chat: {
    toggleLabel: "Poser une question à l'assistant IA",
    aiBadge: "IA",
    title: "Assistant médical IA",
    disclaimer: "Ne remplace pas un médecin — pour un avis sur votre situation, appelez.",
    learnMore: "En savoir plus",
    greeting:
      "Bonjour, je peux vous expliquer comment fonctionne le service et répondre à vos questions pratiques. Pour tout ce qui touche à votre santé, un médecin doit vous examiner : vous pouvez l'appeler à tout moment avec le bouton ci-dessous.",
    placeholder: "Écrivez votre message…",
    send: "Envoyer",
    callCta: "Parler à un médecin",
    closeLabel: "Fermer",
    thinking: "L'assistant écrit…",
    errorReply: "La connexion a échoué. Un médecin peut vous répondre directement au téléphone.",
    urgentBadge: "Urgence",
  },
  ambulanceAltFront: "Illustration : ambulances aux couleurs d'Urgence Médicale à domicile, vues de face",
  ambulanceAltBack: "Illustration : ambulances aux couleurs d'Urgence Médicale à domicile, vues de l'arrière",
  footer: {
    tagline: (h) => `Un médecin à votre domicile, ${h}. Le tarif vous est annoncé avant que vous ne confirmiez la visite.`,
    office: "Le cabinet",
    otherLocation: "Autre établissement",
    mainCityServices: (c) => `Nos services à ${c}`,
    disclaimerStart: "Ce service ne remplace pas les services d'urgence. En cas d'urgence vitale, appelez immédiatement le",
    or: "ou le",
    allNumbers: "Tous les numéros d'urgence",
    pharmacieGarde: "Pharmacie de garde à Casablanca",
    assistantIa: "Assistant médical IA",
    samu: "SAMU",
    civil: "Protection civile",
  },
  reviews: {
    title: "Avis de patients",
    lead: "Publiés par les patients sur notre fiche Google, reproduits ici mot pour mot.",
    rating: (n) => `Note : ${n} sur 5`,
    googleListing: "Consulter la fiche Google",
    leaveReview: "Laisser un avis",
    inviteTitle: "Retrouvez-nous sur Google",
    inviteLead:
      "Vous avez fait appel à nos médecins ? Votre avis sur notre fiche Google aide d'autres familles à nous trouver, et nous aide à nous améliorer.",
    dateLocale: "fr-MA",
  },
  facts: {
    intervention: "Intervention",
    consultation: "Consultation",
    availability: "Disponibilité",
    zone: "Zone",
    request: "Demande",
    byPhone: "Par téléphone",
    fee: "Tarif",
    feeBeforeVisit: "Annoncé avant la visite",
    feeBeforeIntervention: "Annoncé avant l'intervention",
    fromPrice: (a, c) => `dès ${a} ${c}`,
    citiesCount: (n) => `${n} villes`,
    injectionOrDressing: "Injection ou pansement",
    presence: "Présence",
    nurseStays: "Un infirmier reste chez vous",
    dayInCasablanca: (h) => `Casablanca, jour (${h} h)`,
    nightInCasablanca: (h) => `Casablanca, nuit (${h} h)`,
    namedDoctors: (n) => (n > 1 ? "Médecins nommés" : "Médecin nommé"),
    namedDoctorsValue: (n) => `${n} · n° d'Ordre publié`,
  },
  city: {
    heroTitle: "Médecin à domicile à",
    quartiersTitle: (c) => `Quartiers couverts à ${c}`,
    quartiersLead: "Chaque quartier a sa propre page, avec ses repères locaux et ses conditions d'accès.",
    specialtiesTitle: (c) => `Spécialités disponibles à ${c}`,
    servicesTitle: (c) => `Services à domicile à ${c}`,
    situationsTitle: (c) => `Motifs de consultation à ${c}`,
    priceTitle: (c) => `Combien coûte un médecin à domicile à ${c} ?`,
    priceLead: "Déplacement, examen complet, ordonnance, certificat et feuille de soins signée compris.",
  },
  quartier: {
    // "Médecin généraliste" like the page title since 2026-11-12: the
    // neighbourhood searches that reach these pages are worded that way
    // ("médecin généraliste ain chock", "generaliste maarif": 890 impressions
    // at position 11 over Sept–Nov 2026), and the heading should say the same.
    heroTitle: (q) => `Médecin généraliste à domicile à ${q},`,
    landmarks: (q) => `Repères à ${q}`,
    hospitals: "Hôpitaux et cliniques les plus proches",
    access: (q) => `Accès et circulation à ${q}`,
    others: (c) => `Autres quartiers de ${c}`,
  },
  specialty: {
    doctorsTitle: (s, n) => (n > 1 ? `Nos ${s.toLowerCase()}s` : `Votre ${s.toLowerCase()}`),
    languages: "Langues :",
    byCity: (l) => `${l} par ville`,
    others: "Autres spécialités à domicile",
    othersInCity: (c) => `Autres spécialités à ${c}`,
  },
  situation: {
    byCity: (t) => `${t} par ville`,
    others: "Autres motifs de consultation",
    othersInCity: (c) => `Autres motifs de consultation à ${c}`,
  },
  service: {
    byCity: (n) => `${n} par ville`,
    others: "Autres services à domicile",
    quartiersServed: (c) => `Quartiers desservis à ${c}`,
  },
  meta: {
    specialtyHub: (n) => `${n} à domicile`,
    citySpecialty: (n, c) => `${n} à domicile à ${c}`,
    situationCity: (t, c) => `${t} à ${c}`,
    serviceCity: (n, c) => `${n} à ${c}`,
    /*
     * The price since 2026-12-31, instead of "24h/24", which every similar
     * site says: the page was seen on Google and hardly ever opened. The hours
     * stay in the description. English and Arabic keep the old wording, to
     * compare.
     *
     * "SOS médecin" (operator's decision, 2026-12-31) leads every city but
     * Casablanca: there the homepage carries it, and this page keeps "médecin
     * à domicile", so the two do not compete for one search.
     *
     * The phrase is used the way the Moroccan public uses it — for any doctor
     * who comes to the home urgently. It is never our name, never a claim to
     * be the SOS Médecins organisation (the city FAQ says so in as many
     * words), and never written directly before "Casablanca": those three
     * words together are another company's registered name.
     */
    cityHub: (c, p) => (c === "Casablanca" ? `Médecin à domicile ${c} dès ${p}` : `SOS médecin à domicile ${c} dès ${p}`),
    cityDescription: (c, r, p) =>
      `Besoin d'un SOS médecin à ${c} ? Un médecin inscrit à l'Ordre vient chez vous en ${r} min, 24h/24, dès ${p}, tarif confirmé avant la visite.`,
    situationCityDescription: {
      "medecin-de-garde": (c, r, day, night) =>
        `Médecin de garde à ${c} : un médecin chez vous en ${r} min, jour et nuit. Consultation ${day} le jour, ${night} la nuit et jours fériés.`,
      "fievre-enfant-nuit": (c, r, _day, night) =>
        `Enfant fiévreux la nuit à ${c} ? Un médecin peut venir l'examiner chez vous cette nuit même, en ${r} min. Consultation de nuit : ${night}.`,
      "prise-de-sang-domicile": (c) =>
        `Prise de sang à domicile à ${c} : un infirmier ou un technicien de laboratoire peut venir faire le prélèvement chez vous. Tarif annoncé à l'avance.`,
      "ecg-domicile": (c) =>
        `ECG à domicile à ${c} : un médecin enregistre l'électrocardiogramme chez vous en quelques minutes, puis interprète le tracé.`,
    },
    serviceCityDescription: {
      ambulance: (c, p) =>
        p
          ? `Ambulance privée à ${c} dès ${p}, 24h/24, même en urgence : ${ambulanceFleet.vehicles} véhicules, infirmier à bord, médecin sur demande. Tarif confirmé au téléphone.`
          : `Ambulance privée à ${c} 24h/24, même en urgence : ${ambulanceFleet.vehicles} véhicules, patient assis ou allongé, vers l'hôpital ou la clinique. Délai et tarif au téléphone.`,
      "soins-infirmiers-a-domicile": (c, p) =>
        `Infirmier à domicile à ${c}, 7j/7, sur ordonnance : injection (piqûre) ou pansement${p ? ` dès ${p}` : ""}, perfusion. Prix exact donné au téléphone.`,
    },
    serviceTitle: {
      ambulance: "Ambulance privée en urgence 24h/24",
      "soins-infirmiers-a-domicile": `Infirmier à domicile : injection, pansement dès ${nurseVisit.amountMad} MAD`,
      // Not the price: other sites show a lower one, for a helper. What sets ours apart is the nurse, day and night.
      "garde-malade-a-domicile": "Garde-malade à domicile Casablanca : infirmier jour et nuit",
    },
    serviceHero: {
      ambulance: "Ambulance privée 24h/24, y compris en urgence",
      "garde-malade-a-domicile": "Garde-malade à domicile à Casablanca, jour et nuit",
    },
    serviceDescription: {
      ambulance:
        "Ambulance privée 24h/24, y compris en urgence : patient assis ou allongé, vers l'hôpital ou entre deux cliniques. Délai et tarif annoncés au téléphone.",
      // Search Console (3 months to 2026-12-28): "transport medicalise" at position 4.5, no click, on a snippet that said what the service is and nothing about the vehicle.
      "transport-medicalise":
        "Transport médicalisé 24h/24 : infirmier à bord, médecin sur demande, oxygène, défibrillateur et moniteur cardiaque. Tarif annoncé avant le départ.",
      "evacuation-sanitaire":
        "Évacuation sanitaire par la route vers Rabat, Marrakech ou Agadir : ambulance médicalisée, infirmier à bord, médecin sur demande. Tarif annoncé à l'avance.",
      "soins-infirmiers-a-domicile":
        `Un infirmier vient chez vous à Casablanca, Rabat, Mohammedia, Bouskoura ou Dar Bouazza : injection ou pansement dès ${nurseVisit.amountMad} MAD, perfusion.`,
      "garde-malade-a-domicile":
        `Un infirmier reste auprès de votre proche à Casablanca, le jour, la nuit ou 24h/24. Dès ${stayInNurse.day.amountMad} MAD les ${stayInNurse.day.hours} h de jour, ${stayInNurse.night.amountMad} MAD les ${stayInNurse.night.hours} h de nuit.`,
    },
    serviceCityTitle: {
      ambulance: (c, p) => (p ? `Ambulance ${c} dès ${p}, 24h/24 et en urgence` : `Ambulance ${c} 24h/24, privée et en urgence`),
      "soins-infirmiers-a-domicile": (c, p) => `Infirmier à domicile ${c}${p ? ` dès ${p}` : " 7j/7"}`,
    },
    serviceCityHero: { ambulance: "Ambulance privée 24h/24 et en urgence à" },
    /*
     * "Généraliste", because that is the word people use: Search Console
     * (3 months to 2026-10-04) shows "generaliste ain chock", "generaliste
     * maarif", "médecin généraliste belvedere casablanca" and a dozen more
     * quartier variants at positions 8-12 with almost no clicks, on titles
     * that never said "généraliste". The H1 still says "médecin à domicile".
     *
     * "Médecin généraliste", in full (2026-11-12): the next three months of
     * Search Console showed the "médecin généraliste <quartier>" form ahead
     * of the bare one ("médecin généraliste ain chock" 53 impressions,
     * "… ain sebaa" 51, "… belvedere" 32+29, "… maarif" 28+17, all around
     * position 10 with no click). The title now carries both forms. The city
     * is dropped when the quartier already names it ("Mohammedia Centre").
     */
    situationDescription: {
      "certificat-medical": (r, p) =>
        `Certificat médical à domicile à Casablanca (travail, sport, école, assurance) : un médecin vient vous examiner en ${r} min, 24h/24, dès ${p}.`,
    },
    quartier: (q, c) => `Médecin généraliste à domicile ${q}${q.includes(c) ? "" : `, ${c}`}`,
    quartierDescription: (q, c, h, r, p) =>
      `Médecin généraliste à ${q}${q.includes(c) ? "" : ` (${c})`} : il vient chez vous, ${h}. Arrivée en ${r} min, dès ${p}, tarif confirmé avant la visite.`,
  },
};

const en: Dict = {
  htmlLang: "en",
  ogLocale: "en_GB",
  currency: "MAD",
  range: (r) => r.replace(" à ", " to "),
  minutes: "min",
  hours247: "24/7",
  hoursProse: "24/7",
  nav: {
    home: "Home",
    specialties: "Specialties",
    cities: "Cities",
    situations: "Situations",
    services: "Services",
    prices: "Fees",
    doctors: "Our doctors",
    contact: "Contact",
    about: "About us",
    pharmacieGarde: "On-call pharmacy",
    assistantIa: "AI Assistant",
    menu: "Menu",
    mainNav: "Main navigation",
    breadcrumb: "Breadcrumb",
    language: "Language",
    brandTagline: "Home visits",
    homeAria: (b) => `${b} — home`,
  },
  call: {
    callUs: "Call us",
    callNow: "Call now",
    call: "Call",
    callShort: "Call",
    whatsappAria: "Contact us on WhatsApp",
  },
  specialtyAtHome: (n) => `${n} at home`,
  inCity: (t, c) => `${t} in ${c}`,
  trust: {
    doctorsCount: (n) => `${n} doctors`,
    registered: "registered with the Ordre National des Médecins",
    ordreNumber: (n) => `Ordre National des Médecins No. ${n}`,
    intervention: (r) => `Arrival in ${r} min`,
    googleRating: (v, n) => `${v}/5 · ${n} Google review${n > 1 ? "s" : ""}`,
  },
  liveStatus: {
    open: "Service open",
    fallback: (d, n, c) => `24/7 · ${d} to ${n} ${c}`,
    dayShort: "Day fee",
    nightShort: "Night fee",
    dayLong: "Daytime fee",
    nightLong: "Night fee",
    clockSep: ":",
  },
  banner: {
    defaultLabel: "Need a doctor now?",
    defaultText: (h) => `A doctor comes to you, ${h}. The fee is quoted before you confirm.`,
    serviceLabel: "Need this service?",
    serviceText:
      "Requests are made by phone. The fee depends on what is needed and is quoted before anything is confirmed.",
  },
  price: {
    confirmedBefore: "The fee that applies is",
    confirmedStrong: "confirmed on the phone, before the visit",
    unchanged: "It does not change when the doctor arrives.",
  },
  faqTitle: "Frequently asked questions",
  illustration: "Illustration",

  chat: {
    toggleLabel: "Ask the AI assistant a question",
    aiBadge: "AI",
    title: "AI Medical Assistant",
    disclaimer: "Not a substitute for a doctor — call for advice on your situation.",
    learnMore: "Learn more",
    greeting:
      "Hello, I can explain how the service works and answer practical questions. For anything about your health, a doctor needs to examine you: you can call at any time with the button below.",
    placeholder: "Type your message…",
    send: "Send",
    callCta: "Speak to a doctor",
    closeLabel: "Close",
    thinking: "The assistant is typing…",
    errorReply: "The connection failed. A doctor can answer you directly by phone.",
    urgentBadge: "Emergency",
  },
  ambulanceAltFront: "Illustration: ambulances in the Urgence Médicale à domicile livery, front view",
  ambulanceAltBack: "Illustration: ambulances in the Urgence Médicale à domicile livery, rear view",
  footer: {
    tagline: (h) => `A doctor at your home, ${h}. The fee is quoted before you confirm the visit.`,
    office: "Our office",
    otherLocation: "Other location",
    mainCityServices: (c) => `Our services in ${c}`,
    disclaimerStart: "This service does not replace the emergency services. If a life may be at risk, call",
    or: "or",
    allNumbers: "All emergency numbers",
    pharmacieGarde: "On-call pharmacy in Casablanca",
    assistantIa: "AI medical assistant",
    samu: "SAMU, medical emergencies",
    civil: "Civil Protection",
  },
  reviews: {
    title: "Patient reviews",
    lead: "Posted by patients on our Google listing and reproduced here word for word.",
    rating: (n) => `Rating: ${n} out of 5`,
    googleListing: "See our Google listing",
    leaveReview: "Leave a review",
    inviteTitle: "Find us on Google",
    inviteLead:
      "Have our doctors visited you? A review on our Google listing helps other families find us, and helps us improve.",
    dateLocale: "en-GB",
  },
  facts: {
    intervention: "Arrival",
    consultation: "Consultation",
    availability: "Availability",
    zone: "Area",
    request: "How to book",
    byPhone: "By phone",
    fee: "Fee",
    feeBeforeVisit: "Quoted before the visit",
    feeBeforeIntervention: "Quoted before the service",
    fromPrice: (a, c) => `from ${a} ${c}`,
    citiesCount: (n) => `${n} cities`,
    injectionOrDressing: "Injection or wound dressing",
    presence: "Presence",
    nurseStays: "A nurse stays at your home",
    dayInCasablanca: (h) => `Casablanca, by day (${h} h)`,
    nightInCasablanca: (h) => `Casablanca, by night (${h} h)`,
    namedDoctors: (n) => (n > 1 ? "Named doctors" : "Named doctor"),
    namedDoctorsValue: (n) => `${n} · Ordre number published`,
  },
  city: {
    heroTitle: "Doctor at home in",
    quartiersTitle: (c) => `Neighbourhoods covered in ${c}`,
    quartiersLead: "Each neighbourhood has its own page, with local landmarks and access notes.",
    specialtiesTitle: (c) => `Specialties available in ${c}`,
    servicesTitle: (c) => `Home services in ${c}`,
    situationsTitle: (c) => `Common reasons to call a doctor in ${c}`,
    priceTitle: (c) => `How much does a home doctor cost in ${c}?`,
    priceLead: "Travel, full examination, prescription, certificate and signed insurance form (feuille de soins) included.",
  },
  quartier: {
    heroTitle: (q) => `Doctor at home in ${q},`,
    landmarks: (q) => `Landmarks in ${q}`,
    hospitals: "Nearest hospitals and clinics",
    access: (q) => `Getting to you in ${q}`,
    others: (c) => `Other neighbourhoods in ${c}`,
  },
  specialty: {
    doctorsTitle: (s, n) => (n > 1 ? `Our ${s.toLowerCase()}s` : `Your ${s.toLowerCase()}`),
    languages: "Languages:",
    byCity: (l) => `${l} by city`,
    others: "Other specialties at home",
    othersInCity: (c) => `Other specialties in ${c}`,
  },
  situation: {
    byCity: (t) => `${t} by city`,
    others: "Other reasons to call a doctor",
    othersInCity: (c) => `Other reasons to call a doctor in ${c}`,
  },
  service: {
    byCity: (n) => `${n} by city`,
    others: "Other home services",
    quartiersServed: (c) => `Neighbourhoods served in ${c}`,
  },
  meta: {
    specialtyHub: (n) => `${n} at home`,
    citySpecialty: (n, c) => `${n} at home in ${c}`,
    situationCity: (t, c) => `${t} in ${c}`,
    serviceCity: (n, c) => `${n} in ${c}`,
    cityHub: (c) => `Doctor at home in ${c}, 24/7`,
    cityDescription: (c, r, p, english) =>
      `Need an emergency doctor in ${c}? ${english ? "An English-speaking doctor" : "A doctor"} comes to you in ${r} min, 24/7, from ${p}, fee confirmed before the visit.`,
    situationCityDescription: {
      "medecin-de-garde": (c, r, day, night) =>
        `On-call doctor in ${c}: a doctor at your home in ${r} min, day or night. Consultation ${day} by day, ${night} at night and on public holidays.`,
      "fievre-enfant-nuit": (c, r, _day, night) =>
        `Child with a fever at night in ${c}? A doctor can come and examine them at home tonight, within ${r} min. Night consultation: ${night}.`,
      "prise-de-sang-domicile": (c) =>
        `Blood test at home in ${c}: a nurse or laboratory technician can come and take the sample at your home. Fee quoted in advance.`,
      "ecg-domicile": (c) =>
        `ECG at home in ${c}: a doctor records the electrocardiogram at your home in a few minutes, then interprets the trace.`,
    },
    serviceCityDescription: {
      ambulance: (c, p) =>
        p
          ? `Private ambulance in ${c} from ${p}, 24/7, urgent calls included: ${ambulanceFleet.vehicles} vehicles, nurse on board, doctor on request. Fee confirmed by phone.`
          : `Private ambulance in ${c} 24/7, urgent calls included: ${ambulanceFleet.vehicles} vehicles, patient sitting or lying down, to hospital or home. Fee given by phone.`,
      "soins-infirmiers-a-domicile": (c, p) =>
        `Home nurse in ${c}, 7 days a week, on prescription: injection or wound dressing${p ? ` from ${p}` : ""}, infusions. Exact fee given by phone.`,
    },
    serviceTitle: {
      ambulance: "Private ambulance, 24/7 and at short notice",
      "soins-infirmiers-a-domicile": `Home nurse: injection or wound dressing from ${nurseVisit.amountMad} MAD`,
      "garde-malade-a-domicile": "Stay-in home nurse in Casablanca, day, night or 24/7",
    },
    serviceHero: {
      ambulance: "Private ambulance, 24/7, urgent calls included",
      "garde-malade-a-domicile": "Stay-in home nurse in Casablanca, day and night",
    },
    serviceDescription: {
      ambulance:
        "Private ambulance 24/7, urgent calls included: patient sitting or lying down, to hospital or between clinics. Waiting time and fee given by phone.",
      "soins-infirmiers-a-domicile":
        `A nurse comes to your home in Casablanca, Rabat, Mohammedia, Bouskoura or Dar Bouazza: injection or wound dressing from ${nurseVisit.amountMad} MAD, infusions.`,
      "garde-malade-a-domicile":
        `A nurse stays with your relative in Casablanca, by day, by night or 24/7. From ${stayInNurse.day.amountMad} MAD for ${stayInNurse.day.hours} hours by day, ${stayInNurse.night.amountMad} MAD for ${stayInNurse.night.hours} hours by night.`,
    },
    serviceCityTitle: {
      ambulance: (c, p) => (p ? `Ambulance in ${c} from ${p}, 24/7, urgent calls` : `Ambulance in ${c}, 24/7 and at short notice`),
      "soins-infirmiers-a-domicile": (c, p) => `Home nurse in ${c}${p ? ` from ${p}` : ", 7 days a week"}`,
    },
    serviceCityHero: { ambulance: "24/7 ambulance, urgent calls included, in" },
    situationDescription: {
      "certificat-medical": (r, p) =>
        `Medical certificate at home in Casablanca (work, sport, school, insurance): a doctor comes to examine you within ${r} min, 24/7, from ${p}.`,
    },
    quartier: (q, c) => `Doctor at home in ${q}, ${c}`,
    quartierDescription: (q, c, h, r, p) =>
      `A doctor comes to examine you in ${q} (${c}), ${h}. Arrival in ${r} min, consultation from ${p}, fee confirmed before the visit.`,
  },
};

const ar: Dict = {
  htmlLang: "ar",
  ogLocale: "ar_MA",
  currency: "درهم",
  range: (r) => r.replace(" à ", " إلى "),
  minutes: "دقيقة",
  hours247: "24/7",
  hoursProse: "على مدار الساعة طوال أيام الأسبوع",
  nav: {
    home: "الرئيسية",
    specialties: "التخصصات",
    cities: "المدن",
    situations: "الحالات",
    services: "الخدمات",
    prices: "الأسعار",
    doctors: "أطباؤنا",
    contact: "اتصل بنا",
    about: "من نحن",
    pharmacieGarde: "صيدلية الحراسة",
    assistantIa: "المساعد الذكي",
    menu: "القائمة",
    mainNav: "القائمة الرئيسية",
    breadcrumb: "مسار التصفح",
    language: "اللغة",
    brandTagline: "في منزلك",
    homeAria: (b) => `${b} — الصفحة الرئيسية`,
  },
  call: {
    callUs: "اتصل بنا",
    callNow: "اتصل الآن",
    call: "اتصل",
    callShort: "اتصل",
    whatsappAria: "تواصل معنا عبر واتساب",
  },
  specialtyAtHome: (n) => `${n} في المنزل`,
  inCity: (t, c) => `${t} في ${c}`,
  trust: {
    doctorsCount: (n) => `${n} أطباء`,
    registered: "مسجلون في الهيئة الوطنية للطبيبات والأطباء",
    ordreNumber: (n) => `رقم التسجيل في الهيئة الوطنية للطبيبات والأطباء: ${n}`,
    intervention: (r) => `الوصول خلال ${r} دقيقة`,
    googleRating: (v, n) => `${v}/5 · ${n} تقييم على Google`,
  },
  liveStatus: {
    open: "الخدمة متاحة الآن",
    fallback: (d, n, c) => `24/24 · من ${d} إلى ${n} ${c}`,
    dayShort: "تعريفة النهار",
    nightShort: "تعريفة الليل",
    dayLong: "تعريفة النهار",
    nightLong: "تعريفة الليل",
    clockSep: ":",
  },
  banner: {
    defaultLabel: "هل تحتاج إلى طبيب الآن؟",
    defaultText: (h) => `يأتي الطبيب إلى منزلك، ${h}. نخبرك بالسعر قبل أن تؤكد الزيارة.`,
    serviceLabel: "هل تحتاج إلى هذه الخدمة؟",
    serviceText: "يتم الطلب عبر الهاتف. يتوقف السعر على نوع التدخل، ونخبرك به قبل تأكيده.",
  },
  price: {
    confirmedBefore: "نؤكد لك السعر المطبق",
    confirmedStrong: "عبر الهاتف، قبل الزيارة",
    unchanged: "ولا يتغير عند وصول الطبيب.",
  },
  faqTitle: "أسئلة شائعة",
  illustration: "صورة توضيحية",

  chat: {
    toggleLabel: "اطرح سؤالاً على المساعد الذكي",
    aiBadge: "ذكاء اصطناعي",
    title: "مساعد طبي بالذكاء الاصطناعي",
    disclaimer: "لا يعوض الطبيب — للحصول على رأي بخصوص حالتك، اتصل بنا.",
    learnMore: "معرفة المزيد",
    greeting:
      "مرحباً، يمكنني أن أشرح لك كيف تعمل الخدمة وأجيب عن أسئلتك العملية. أما كل ما يتعلق بصحتك، فيجب أن يفحصك طبيب: يمكنك الاتصال في أي وقت عبر الزر أدناه.",
    placeholder: "اكتب رسالتك…",
    send: "إرسال",
    callCta: "التحدث إلى طبيب",
    closeLabel: "إغلاق",
    thinking: "المساعد يكتب…",
    errorReply: "فشل الاتصال. يمكن لطبيب أن يجيبك مباشرة عبر الهاتف.",
    urgentBadge: "حالة طارئة",
  },
  ambulanceAltFront: "صورة توضيحية: سيارات إسعاف بألوان Urgence Médicale à domicile، من الأمام",
  ambulanceAltBack: "صورة توضيحية: سيارات إسعاف بألوان Urgence Médicale à domicile، من الخلف",
  footer: {
    tagline: (h) => `طبيب في منزلك، ${h}. نخبرك بالسعر قبل أن تؤكد الزيارة.`,
    office: "العنوان",
    otherLocation: "مقر آخر",
    mainCityServices: (c) => `خدماتنا في ${c}`,
    disclaimerStart: "هذه الخدمة لا تعوض مصالح الإسعاف. إذا كانت الحياة في خطر، اتصل فورًا بالرقم",
    or: "أو",
    allNumbers: "جميع أرقام الطوارئ",
    pharmacieGarde: "صيدلية الحراسة بالدار البيضاء",
    assistantIa: "المساعد الطبي الذكي",
    samu: "الإسعاف الطبي SAMU",
    civil: "الوقاية المدنية",
  },
  reviews: {
    title: "آراء المرضى",
    lead: "نشرها المرضى على صفحتنا في Google، وننقلها هنا كما هي.",
    rating: (n) => `التقييم: ${n} من 5`,
    googleListing: "صفحتنا على Google",
    leaveReview: "اترك تقييمًا",
    inviteTitle: "تجدوننا على Google",
    inviteLead:
      "هل زاركم أحد أطبائنا؟ تقييمكم على صفحتنا في Google يساعد عائلات أخرى على إيجادنا، ويساعدنا على التحسن.",
    dateLocale: "ar-MA",
  },
  facts: {
    intervention: "الوصول",
    consultation: "الاستشارة",
    availability: "التوفر",
    zone: "المنطقة",
    request: "الطلب",
    byPhone: "عبر الهاتف",
    fee: "السعر",
    feeBeforeVisit: "يُعلن قبل الزيارة",
    feeBeforeIntervention: "يُعلن قبل التدخل",
    fromPrice: (a, c) => `ابتداءً من ${a} ${c}`,
    citiesCount: (n) => `${n} مدن`,
    injectionOrDressing: "حقنة أو تغيير ضماد",
    presence: "الحضور",
    nurseStays: "ممرض يبقى في منزلك",
    dayInCasablanca: (h) => `الدار البيضاء، نهارًا (${h} ساعات)`,
    nightInCasablanca: (h) => `الدار البيضاء، ليلًا (${h} ساعة)`,
    namedDoctors: (n) => (n > 1 ? "أطباء بأسمائهم" : "طبيب باسمه"),
    namedDoctorsValue: (n) => `${n} · رقم التسجيل منشور`,
  },
  city: {
    heroTitle: "طبيب في المنزل في",
    quartiersTitle: (c) => `الأحياء المشمولة في ${c}`,
    quartiersLead: "لكل حي صفحته الخاصة، مع معالمه المحلية وظروف الوصول إليه.",
    specialtiesTitle: (c) => `التخصصات المتوفرة في ${c}`,
    servicesTitle: (c) => `الخدمات المنزلية في ${c}`,
    situationsTitle: (c) => `دواعي طلب الطبيب في ${c}`,
    priceTitle: (c) => `كم تكلف زيارة الطبيب المنزلية في ${c}؟`,
    priceLead: "يشمل السعر التنقل والفحص الكامل والوصفة والشهادة وورقة العلاجات الموقّعة.",
  },
  quartier: {
    heroTitle: (q) => `طبيب في المنزل في ${q}،`,
    landmarks: (q) => `معالم ${q}`,
    hospitals: "أقرب المستشفيات والمصحات",
    access: (q) => `الوصول والتنقل في ${q}`,
    others: (c) => `أحياء أخرى في ${c}`,
  },
  specialty: {
    doctorsTitle: (_s, n) => (n > 1 ? "أطباؤنا في هذا التخصص" : "طبيبك في هذا التخصص"),
    languages: "اللغات:",
    byCity: (l) => `${l} حسب المدينة`,
    others: "تخصصات أخرى في المنزل",
    othersInCity: (c) => `تخصصات أخرى في ${c}`,
  },
  situation: {
    byCity: (t) => `${t} حسب المدينة`,
    others: "دواعٍ أخرى لطلب الطبيب",
    othersInCity: (c) => `دواعٍ أخرى لطلب الطبيب في ${c}`,
  },
  service: {
    byCity: (n) => `${n} حسب المدينة`,
    others: "خدمات منزلية أخرى",
    quartiersServed: (c) => `الأحياء المخدومة في ${c}`,
  },
  meta: {
    specialtyHub: (n) => `${n} في المنزل`,
    citySpecialty: (n, c) => `${n} في المنزل في ${c}`,
    situationCity: (t, c) => `${t} في ${c}`,
    serviceCity: (n, c) => `${n} في ${c}`,
    cityHub: (c) => `طبيب في المنزل في ${c} 24/7`,
    cityDescription: (c, r, p) =>
      `هل تحتاج إلى طبيب مستعجلات في ${c}؟ يأتي إلى منزلك طبيب مسجل في الهيئة خلال ${r} دقيقة، 24/7، ابتداءً من ${p}، والسعر يُؤكد قبل الزيارة.`,
    situationCityDescription: {
      "medecin-de-garde": (c, r, day, night) =>
        `طبيب المداومة في ${c}: طبيب في منزلك خلال ${r} دقيقة، ليلًا ونهارًا. الاستشارة ${day} نهارًا، و${night} ليلًا وفي أيام العطل.`,
      "fievre-enfant-nuit": (c, r, _day, night) =>
        `طفلك مصاب بالحمى ليلًا في ${c}؟ يمكن لطبيب أن يأتي لفحصه في منزلك هذه الليلة، خلال ${r} دقيقة. استشارة الليل: ${night}.`,
      "prise-de-sang-domicile": (c) =>
        `تحليل الدم في المنزل في ${c}: يمكن لممرض أو تقني مختبر أن يأتي لأخذ العينة في منزلك. ونعلن السعر مسبقًا.`,
      "ecg-domicile": (c) =>
        `تخطيط القلب في المنزل في ${c}: يسجل الطبيب تخطيط القلب الكهربائي في منزلك خلال دقائق، ثم يقرأ النتيجة.`,
    },
    serviceCityDescription: {
      ambulance: (c, p) =>
        p
          ? `سيارة إسعاف خاصة في ${c} ابتداءً من ${p}، على مدار الساعة وحتى في الحالات المستعجلة: ${ambulanceFleet.vehicles} سيارات، ممرض على متنها، وطبيب عند الطلب. يُؤكد السعر عبر الهاتف.`
          : `سيارة إسعاف خاصة في ${c} على مدار الساعة، حتى في الحالات المستعجلة: ${ambulanceFleet.vehicles} سيارات، مريض جالس أو ممدد، نحو المستشفى أو المنزل. تُعلن لك المدة والسعر عبر الهاتف.`,
      "soins-infirmiers-a-domicile": (c, p) =>
        `ممرض في المنزل في ${c}، طوال أيام الأسبوع، بناءً على وصفة: حقنة (إبرة) أو تغيير ضماد${p ? ` ابتداءً من ${p}` : ""}، ومحاليل وريدية. السعر الدقيق عبر الهاتف.`,
    },
    serviceTitle: {
      ambulance: "إسعاف خاص على مدار الساعة، حتى في الحالات المستعجلة",
      "soins-infirmiers-a-domicile": `ممرض في المنزل: حقنة أو تغيير ضماد ابتداءً من ${nurseVisit.amountMad} درهم`,
      "garde-malade-a-domicile": "مرافقة المريض في المنزل بالدار البيضاء: ممرض ليلًا ونهارًا",
    },
    serviceHero: {
      ambulance: "إسعاف خاص على مدار الساعة، حتى في الحالات المستعجلة",
      "garde-malade-a-domicile": "مرافقة المريض في المنزل بالدار البيضاء، ليلًا ونهارًا",
    },
    serviceDescription: {
      ambulance:
        "إسعاف خاص على مدار الساعة، حتى في الحالات المستعجلة وفي الليل: مريض جالس أو ممدد، نحو المستشفى أو بين مصحتين. تُعلن لك المدة والسعر عبر الهاتف.",
      "soins-infirmiers-a-domicile":
        `يأتي ممرض إلى منزلك في الدار البيضاء أو الرباط أو المحمدية أو بوسكورة أو دار بوعزة: حقنة أو تغيير ضماد ابتداءً من ${nurseVisit.amountMad} درهم، ومحاليل وريدية.`,
      "garde-malade-a-domicile":
        `ممرض يبقى بجانب قريبك في الدار البيضاء، نهارًا أو ليلًا أو على مدار الساعة. ابتداءً من ${stayInNurse.day.amountMad} درهم لـ${stayInNurse.day.hours} ساعات نهارًا و${stayInNurse.night.amountMad} درهم لـ${stayInNurse.night.hours} ساعة ليلًا.`,
    },
    serviceCityTitle: {
      ambulance: (c, p) => (p ? `إسعاف في ${c} ابتداءً من ${p}، على مدار الساعة` : `إسعاف مستعجل في ${c} على مدار الساعة`),
      "soins-infirmiers-a-domicile": (c, p) => `ممرض في المنزل في ${c}${p ? ` ابتداءً من ${p}` : ""}`,
    },
    serviceCityHero: { ambulance: "إسعاف على مدار الساعة وفي الحالات المستعجلة في" },
    situationDescription: {
      "certificat-medical": (r, p) =>
        `شهادة طبية في المنزل بالدار البيضاء (العمل، الرياضة، المدرسة، التأمين): يأتي طبيب لفحصك خلال ${r} دقيقة، 24/7، ابتداءً من ${p}.`,
    },
    quartier: (q, c) => `طبيب في المنزل في ${q}، ${c}`,
    quartierDescription: (q, c, h, r, p) =>
      `يأتي طبيب لفحصك في ${q} (${c})، ${h}. الوصول خلال ${r} دقيقة، الاستشارة ابتداءً من ${p}، والسعر يُؤكد قبل الزيارة.`,
  },
};

const DICTS: Record<Locale, Dict> = { fr, en, ar };

export function dict(locale: Locale): Dict {
  return DICTS[locale];
}
