import type { FaqEntry } from "@/lib/schema-org/faq";
import type { Service, ServiceSlug } from "@content/schema";
import { EMERGENCY_NUMBERS } from "@/lib/emergency";
import { api } from "@/lib/locale-content";
import type { Locale } from "@/lib/i18n";
import { dict } from "@/lib/dictionaries";
import { ambulanceFleet, arList, enList, frList } from "@content/ambulance";
import { nurseVisit } from "@content/nurse-visit";
import { stayInNurse } from "@content/stay-in-nurse";
import { phoneInArabic } from "@/lib/phone";

/**
 * FAQ answers are assembled from values that already exist in the content
 * layer (price tiers, response time, hours, doctor registration) rather than
 * written as free text, so an FAQ can never state a price or delay that
 * contradicts /tarifs or the trust block. No medical advice anywhere: the
 * "quand appeler" style questions describe the service and defer judgment to
 * the doctor or the emergency services.
 *
 * Each locale supplies the same questions, in the same order, built from the
 * same values. English and Arabic are translations of the French, not
 * separate copy.
 */

const { samu, protectionCivile } = EMERGENCY_NUMBERS;

interface FaqText {
  price: (parts: string[], ) => string;
  pricePart: (label: string, amount: string, currency: string, window: string) => string;
  common: (hours: string, secours: string) => FaqEntry[];
  secours: string;
  city: (city: string, hours: string) => FaqEntry;
  quartier: (quartier: string, range: string) => FaqEntry;
  specialty: (name: string) => FaqEntry;
  serviceRequest: (name: string, phone: string) => FaqEntry;
  serviceSpecific: (secours: string) => Record<ServiceSlug, FaqEntry>;
  serviceExtra: Partial<Record<ServiceSlug, FaqEntry[]>>;
  /**
   * "SOS médecin" is what much of Morocco types when it wants a doctor at
   * home, and competitors lead their titles with it. Some of those searchers
   * mean the SOS Médecins organisation itself, so the honest move is to say
   * plainly that we are not it — which also puts the phrase on the page
   * without borrowing anyone's name.
   */
  sos: (brand: string) => FaqEntry;
  /**
   * The signed "feuille de soins", confirmed by the operator on 2026-12-31.
   * The insurer decides on the refund: never promise one, nor an amount or a
   * delay.
   */
  claimForm: FaqEntry;
}

const FR: FaqText = {
  secours: `le ${samu.number} (SAMU) ou le ${protectionCivile.number} (Protection civile)`,
  pricePart: (l, a, c, w) => `${l.toLowerCase()} ${a} ${c} (${w})`,
  price: (parts) =>
    `Les tarifs sont publiés sur le site : ${parts.join(", ")}. Le tarif applicable vous est confirmé au téléphone avant que vous ne validiez la visite.`,
  common: (hours, secours) => [
    {
      question: "Le médecin se déplace-t-il la nuit et le week-end ?",
      answer: `Oui. Le service fonctionne ${hours}, week-ends et jours fériés compris. Le tarif de nuit ou de week-end vous est indiqué au moment de l'appel, avant votre confirmation.`,
    },
    { question: "Combien coûte une consultation à domicile ?", answer: "" },
    {
      question: "Le médecin est-il inscrit à l'Ordre National des Médecins ?",
      answer:
        "Oui. Chaque médecin qui se déplace est inscrit à l'Ordre National des Médecins. Son nom et son numéro d'inscription figurent sur la page Nos médecins.",
    },
    {
      question: "Faut-il être déjà patient pour appeler ?",
      answer:
        "Non. Il n'est pas nécessaire d'avoir déjà consulté : chaque visite constitue une consultation complète, avec un compte-rendu que vous pouvez transmettre à votre médecin traitant si vous en avez un.",
    },
    {
      question: "Et en cas d'urgence vitale ?",
      answer: `Ce service ne remplace pas les services d'urgence. Si l'état de la personne vous inquiète fortement ou semble se dégrader rapidement, appelez directement ${secours} plutôt que d'attendre une visite à domicile.`,
    },
  ],
  // Worded with "SOS médecin", as people search it by town and by neighbourhood.
  city: (city, hours) => ({
    question: `Y a-t-il un SOS médecin à ${city} ?`,
    answer: `Oui : un médecin se déplace à domicile à ${city}, ${hours}. Le délai estimé avant son arrivée vous est communiqué au téléphone, avant que vous ne confirmiez la visite.`,
  }),
  quartier: (q, r) => ({
    question: `SOS médecin à ${q} : quel délai d'intervention ?`,
    answer: `L'intervention à ${q} est annoncée en ${r} minutes. Le délai réel est confirmé au téléphone au moment de l'appel, en fonction de l'heure et de la circulation.`,
  }),
  specialty: (name) => ({
    question: `Comment se déroule une consultation de ${name.toLowerCase()} à domicile ?`,
    answer:
      "Le médecin vous appelle avant d'arriver pour confirmer l'adresse et l'accès. Sur place, il procède à un examen complet, puis détermine lui-même la conduite à tenir : traitement, ordonnance, ou orientation vers un examen complémentaire ou un service hospitalier.",
  }),
  serviceRequest: (name, phone) => ({
    question: `${name} : comment faire la demande ?`,
    answer: `Vous appelez le ${phone}. Nous vérifions avec vous ce qui est nécessaire, l'adresse et le moment souhaité, puis nous vous confirmons le tarif avant toute intervention.`,
  }),
  serviceSpecific: (secours) => ({
    "soins-infirmiers-a-domicile": {
      question: "Faut-il une ordonnance ?",
      answer:
        "Oui. Les soins infirmiers sont réalisés sur prescription médicale : l'ordonnance définit les actes à effectuer et leur fréquence. Si vous n'en avez pas, une consultation à domicile permet d'abord au médecin d'établir le traitement.",
    },
    "garde-malade-a-domicile": {
      question: "Qui reste auprès du malade ?",
      answer:
        "Un infirmier. Il est présent chez vous pendant toute la durée convenue au téléphone : il veille sur la personne, fait les soins prescrits et note ce qu'il observe, pour la famille et pour le médecin.",
    },
    ambulance: {
      question: "Faut-il appeler une ambulance privée ou les secours ?",
      answer: `S'il y a un doute sur la gravité — respiration difficile, perte de connaissance, douleur violente dans la poitrine, saignement important, accident — appelez immédiatement ${secours} : ces services disposent des moyens de réanimation et de la priorité de circulation. Un transport privé s'adresse aux patients dont l'état est connu et stable et qui doivent être déplacés vers un examen, entre deux établissements, ou pour rentrer chez eux.`,
    },
    "oxygenotherapie-a-domicile": {
      question: "Faut-il fournir le matériel soi-même ?",
      answer:
        "Non. Le matériel nécessaire au traitement est fourni et installé à votre domicile. Une ordonnance est requise : c'est elle qui détermine ce qui est mis en place et à quel réglage. Le réglage lui-même relève du médecin prescripteur et n'est jamais modifié sans son avis.",
    },
    "hospitalisation-a-domicile": {
      question: "Comment savoir si une hospitalisation à domicile est possible ?",
      answer:
        "C'est une évaluation médicale qui le détermine. Un médecin examine la nature des soins nécessaires, leur fréquence, l'état de la personne et les conditions du domicile, puis indique si la situation s'y prête. Toutes les situations ne relèvent pas de ce mode de prise en charge, et cette évaluation précède toujours la mise en place.",
    },
    "evacuation-sanitaire": {
      question: "Quels trajets sont assurés ?",
      answer:
        "Les transferts sont assurés par la route, entre villes et entre établissements de santé au Maroc. Indiquez au téléphone le point de départ, la destination exacte et l'état de la personne : ces éléments déterminent la façon dont le transfert est organisé, ainsi que le tarif, qui vous est annoncé avant le départ.",
    },
    "transport-medicalise": {
      question: "Faut-il réserver à l'avance ?",
      answer:
        "Pour un trajet programmé — un examen à heure fixe, une sortie d'hospitalisation prévue — mieux vaut réserver la veille ou plus tôt, afin que le trajet soit organisé en fonction de l'heure de rendez-vous. Un transport non programmé reste possible : le délai vous est annoncé au téléphone en fonction de l'heure et de la destination.",
    },
    "suivi-medical-personnalise": {
      question: "À quelle fréquence le médecin passe-t-il ?",
      answer:
        "La fréquence n'est pas fixée d'avance : elle est convenue avec le médecin en fonction de l'état de la personne, et réévaluée au fil des visites. Elle vous est confirmée, avec le tarif applicable, avant la mise en place du suivi.",
    },
  }),
  /*
   * Ambulance gets the price question because Search Console showed "prix
   * ambulance", "prix d'une ambulance" and "ambulance privée prix" sitting at
   * positions 62-70 with no page answering them. The answer states what the
   * price depends on and when it is given. Its one amount is the Casablanca
   * starting price the operator set on 2026-12-31 (content/ambulance.ts).
   *
   * Garde-malade gets it with its two starting prices
   * (content/stay-in-nurse.ts), and nursing with the one for an injection or a
   * dressing (content/nurse-visit.ts).
   *
   * "Can I ask for a woman?": families ask it, for an injection as for a
   * night, and people type "infirmière" as often as "infirmier". We do not
   * know who is on duty, so the answer promises nothing.
   */
  serviceExtra: {
    "soins-infirmiers-a-domicile": [
      {
        question: "Quel est le prix d'une piqûre ou d'un pansement à domicile ?",
        answer:
          `Une injection (piqûre) ou un pansement à domicile commence à ${nurseVisit.amountMad} MAD. Pour une perfusion, plusieurs passages ou un autre soin, le montant dépend de l'ordonnance : lisez-la-nous au téléphone. Vous connaissez le prix avant le premier passage, et rien ne commence sans votre accord.`,
      },
      {
        question: "Peut-on demander une infirmière plutôt qu'un infirmier ?",
        answer:
          "Dites-le dès l'appel : nous vous disons au téléphone si une infirmière est disponible à l'heure que vous souhaitez.",
      },
      {
        question: "L'infirmier peut-il venir tous les jours ?",
        answer:
          "Oui, selon ce que prévoit l'ordonnance. Les horaires de passage sont convenus dès le premier appel, à heure régulière quand le traitement le demande.",
      },
    ],
    "garde-malade-a-domicile": [
      {
        question: "Combien coûte un garde-malade à domicile ?",
        answer:
          `À Casablanca, à partir de ${stayInNurse.day.amountMad} MAD pour une journée de ${stayInNurse.day.hours} heures et de ${stayInNurse.night.amountMad} MAD pour une nuit de ${stayInNurse.night.hours} heures, avec un infirmier. Pour une présence jour et nuit, plusieurs semaines ou une autre ville, le montant est calculé avec vous au téléphone. Vous le connaissez avant le premier jour, et rien ne commence sans votre accord.`,
      },
      {
        question: "Un garde-malade peut-il rester la nuit, ou 24h/24 ?",
        answer:
          `Oui. La nuit, un infirmier reste ${stayInNurse.night.hours} heures auprès de la personne. Pour une présence 24h/24, plusieurs infirmiers se relaient. Dites-le dès l'appel, car les relais s'organisent à l'avance : nous vous confirmons la disponibilité au téléphone.`,
      },
      {
        question: "Dans quelles villes un infirmier peut-il rester à domicile ?",
        answer:
          "À Casablanca, Rabat, Mohammedia, Bouskoura et Dar Bouazza. Les prix de départ affichés valent pour Casablanca ; ailleurs, le montant vous est donné au téléphone.",
      },
      {
        question: "Faut-il une ordonnance pour un garde-malade ?",
        answer:
          "Pour les soins, oui : injections, perfusions et pansements se font sur prescription médicale. Si vous cherchez seulement une présence auprès de la personne, appelez : nous l'organisons avec vous au téléphone.",
      },
    ],
    ambulance: [
      {
        question: "Combien coûte une ambulance privée ?",
        answer:
          `Dans Casablanca, un transport commence à ${ambulanceFleet.fromPrice.amountMad} MAD. Au-delà, il n'y a pas de tarif unique : le montant dépend de la distance, du type de transport (patient assis ou allongé, transport simple ou médicalisé), du matériel nécessaire pendant le trajet et des conditions d'accès au départ et à l'arrivée. Il vous est annoncé au téléphone avant le départ.`,
      },
      {
        question: "Qui accompagne le patient dans l'ambulance ?",
        answer:
          `Un ambulancier formé. Un infirmier peut accompagner le patient, et l'un de nos médecins peut monter à bord sur demande. L'ambulance médicalisée est équipée ainsi : ${frList(ambulanceFleet.medicalised.fr)}.`,
      },
      {
        question: "L'ambulance fait-elle de longs trajets, ou l'aéroport ?",
        answer:
          "Oui : Rabat, Marrakech, Agadir ou une autre ville du Maroc, et l'aéroport Mohammed V. Donnez l'adresse d'arrivée et l'heure à laquelle le patient y est attendu ; le tarif vous est annoncé avant de partir.",
      },
    ],
  },
  sos: (brand) => ({
    question: "Êtes-vous SOS Médecins ?",
    answer: `Non. Nous sommes ${brand}, un service distinct, avec nos propres médecins, nommés sur la page Nos médecins, et des tarifs publiés à l'avance. Beaucoup de personnes disent « SOS médecin » pour désigner un médecin qui se déplace en urgence à domicile : c'est ce service que nous assurons.`,
  }),
  claimForm: {
    question: "Le médecin remet-il une feuille de soins pour la mutuelle ou l'AMO ?",
    answer:
      "Oui. Le médecin vous remet une feuille de soins signée. Envoyez-la avec l'ordonnance à votre mutuelle ou à votre caisse d'assurance maladie : c'est elle qui décide du remboursement et de son montant. Si elle a son propre formulaire, préparez-le avant l'arrivée du médecin.",
  },
};

const EN: FaqText = {
  secours: `${samu.number} (SAMU, medical emergencies) or ${protectionCivile.number} (Civil Protection)`,
  pricePart: (l, a, c, w) => `${l.toLowerCase()}: ${a} ${c} (${w})`,
  price: (parts) =>
    `Our fees are published on this site: ${parts.join("; ")}. The fee that applies is confirmed on the phone before you confirm the visit.`,
  common: (hours, secours) => [
    {
      question: "Does the doctor come at night and at weekends?",
      answer: `Yes. The service runs ${hours}, weekends and public holidays included. The night or weekend fee is given to you when you call, before you confirm.`,
    },
    { question: "How much does a home consultation cost?", answer: "" },
    {
      question: "Is the doctor registered with the Ordre National des Médecins?",
      answer:
        "Yes. Every doctor who makes home visits is registered with the Ordre National des Médecins, Morocco's medical council. Their name and registration number are listed on the Our doctors page.",
    },
    {
      question: "Do I need to be an existing patient to call?",
      answer:
        "No. You do not need to have seen us before: every visit is a full consultation, with a written report you can pass on to your regular doctor if you have one.",
    },
    {
      question: "What if it is a life-threatening emergency?",
      answer: `This service does not replace the emergency services. If you are very worried about the person's condition, or it seems to be getting worse quickly, call ${secours} directly rather than waiting for a home visit.`,
    },
  ],
  city: (city, hours) => ({
    question: `Can a doctor come to my home in ${city}?`,
    answer: `Yes. The service covers ${city} ${hours}. The expected time before the doctor arrives is given to you on the phone, before you confirm the visit.`,
  }),
  quartier: (q, r) => ({
    question: `How long does it take for a doctor to reach ${q}?`,
    answer: `The expected arrival time in ${q} is ${r} minutes. The actual time is confirmed on the phone when you call, depending on the hour and the traffic.`,
  }),
  specialty: (name) => ({
    question: `How does a home consultation with a ${name.toLowerCase()} work?`,
    answer:
      "The doctor calls you before arriving to confirm the address and how to get in. On site, they carry out a full examination and then decide what should happen next: treatment, a prescription, or referral for further tests or to a hospital department.",
  }),
  serviceRequest: (name, phone) => ({
    question: `${name}: how do I make a request?`,
    answer: `Call ${phone}. We go through what is needed, the address and the preferred time with you, then confirm the fee before anything is done.`,
  }),
  serviceSpecific: (secours) => ({
    "soins-infirmiers-a-domicile": {
      question: "Do I need a prescription?",
      answer:
        "Yes. Nursing care is carried out on a medical prescription, which sets out the procedures and how often they are done. If you do not have one, a home consultation first lets a doctor decide on the treatment.",
    },
    "garde-malade-a-domicile": {
      question: "Who stays with the patient?",
      answer:
        "A nurse. They are at your home for the whole time agreed on the phone: they watch over the patient, carry out the prescribed care and write down what they notice, for the family and for the doctor.",
    },
    ambulance: {
      question: "Should I call a private ambulance or the emergency services?",
      answer: `If there is any doubt about how serious it is — difficulty breathing, loss of consciousness, severe chest pain, heavy bleeding, an accident — call ${secours} immediately: those services have resuscitation equipment and priority on the road. Private transport is for patients whose condition is known and stable and who need to be taken to an appointment, between two facilities, or back home.`,
    },
    "oxygenotherapie-a-domicile": {
      question: "Do I have to provide the equipment?",
      answer:
        "No. The equipment needed for the treatment is supplied and installed at your home. A prescription is required: it determines what is set up and at what setting. The setting itself is the prescribing doctor's decision and is never changed without their advice.",
    },
    "hospitalisation-a-domicile": {
      question: "How do I know whether hospital-at-home is possible?",
      answer:
        "A medical assessment decides. A doctor looks at the care needed, how often, the person's condition and the home itself, then says whether the situation is suitable. Not every situation is, and this assessment always comes before anything is set up.",
    },
    "evacuation-sanitaire": {
      question: "Which journeys do you cover?",
      answer:
        "Transfers are made by road, between cities and between health facilities within Morocco. On the phone, give the starting point, the exact destination and the person's condition: these determine how the transfer is organised and the fee, which is quoted before departure.",
    },
    "transport-medicalise": {
      question: "Do I need to book in advance?",
      answer:
        "For a planned journey — a test at a set time, a scheduled discharge from hospital — it is best to book the day before or earlier, so the journey is organised around the appointment time. Unplanned transport is still possible: the waiting time is given on the phone, depending on the hour and the destination.",
    },
    "suivi-medical-personnalise": {
      question: "How often does the doctor visit?",
      answer:
        "The frequency is not fixed in advance: it is agreed with the doctor according to the person's condition, and reviewed as the visits go on. It is confirmed to you, together with the fee, before the follow-up starts.",
    },
  }),
  serviceExtra: {
    "soins-infirmiers-a-domicile": [
      {
        question: "How much does an injection or a wound dressing at home cost?",
        answer:
          `An injection or a wound dressing at home starts at ${nurseVisit.amountMad} MAD. For an infusion, several visits or other care, the amount depends on the prescription: read it to us on the phone. You know the price before the first visit, and nothing starts without your agreement.`,
      },
      {
        question: "Can I ask for a female nurse?",
        answer:
          "Say so when you call: we tell you on the phone whether a woman nurse is available at the time you want.",
      },
      {
        question: "Can the nurse come every day?",
        answer:
          "Yes, according to what the prescription says. Visit times are agreed on the first call, at a regular hour when the treatment requires it.",
      },
    ],
    "garde-malade-a-domicile": [
      {
        question: "How much does a stay-in home nurse cost?",
        answer:
          `In Casablanca, from ${stayInNurse.day.amountMad} MAD for a day of ${stayInNurse.day.hours} hours and from ${stayInNurse.night.amountMad} MAD for a night of ${stayInNurse.night.hours} hours, with a nurse. For day-and-night care, several weeks or another city, the amount is worked out with you on the phone. You know it before the first day, and nothing starts without your agreement.`,
      },
      {
        question: "Can a nurse stay overnight, or 24/7?",
        answer:
          `Yes. At night, a nurse stays ${stayInNurse.night.hours} hours with the person. For 24/7 care, several nurses take turns. Say so when you call, because the shifts are arranged in advance: we confirm availability on the phone.`,
      },
      {
        question: "In which cities can a nurse stay at home?",
        answer:
          "In Casablanca, Rabat, Mohammedia, Bouskoura and Dar Bouazza. The starting prices shown are for Casablanca; elsewhere, the amount is given on the phone.",
      },
      {
        question: "Do I need a prescription for a stay-in nurse?",
        answer:
          "For the care itself, yes: injections, infusions and dressings are done on a medical prescription. If you only need someone to stay with the person, call and we arrange it with you on the phone.",
      },
    ],
    ambulance: [
      {
        question: "How much does a private ambulance cost?",
        answer:
          `Within Casablanca, a trip starts at ${ambulanceFleet.fromPrice.amountMad} MAD. Beyond that there is no single fee: the amount depends on the distance, the type of transport (patient sitting or lying down, standard or medically equipped), the equipment needed during the journey and the access conditions at both ends. It is quoted on the phone before departure.`,
      },
      {
        question: "Who travels with the patient in the ambulance?",
        answer:
          `A trained crew. A nurse can travel with the patient, and one of our doctors can ride along on request. The medicalised ambulance carries: ${enList(ambulanceFleet.medicalised.en)}.`,
      },
      {
        question: "Does the ambulance do long trips, or the airport?",
        answer:
          "Yes: Rabat, Marrakech, Agadir or another city in Morocco, and Mohammed V airport. Give the arrival address and the time the patient is expected there; the fee is quoted before leaving.",
      },
    ],
  },
  sos: (brand) => ({
    question: "Are you SOS Médecins?",
    answer: `No. We are ${brand}, a separate service with our own doctors, named on the Our doctors page, and fees published in advance. Many people say “SOS médecin” for any doctor who comes to the home urgently: that is the service we provide.`,
  }),
  claimForm: {
    question: "Does the doctor give a signed claim form (feuille de soins) for my insurance?",
    answer:
      "Yes. The doctor gives you a signed feuille de soins, the form Moroccan health insurers ask for. Send it with the prescription to your insurer or health fund: they decide whether and how much to refund. If yours has its own form, have it ready before the doctor arrives. For travel insurance, ask your insurer first which documents it needs.",
  },
};

const AR: FaqText = {
  secours: `${samu.number} (الإسعاف الطبي SAMU) أو ${protectionCivile.number} (الوقاية المدنية)`,
  pricePart: (l, a, c, w) => `${l}: ${a} ${c} (${w})`,
  price: (parts) =>
    `أسعارنا منشورة على الموقع: ${parts.join("؛ ")}. ونؤكد لك السعر المطبق عبر الهاتف قبل أن تصادق على الزيارة.`,
  common: (hours, secours) => [
    {
      question: "هل يتنقل الطبيب ليلًا وفي نهاية الأسبوع؟",
      answer: `نعم. تعمل الخدمة ${hours}، بما في ذلك نهاية الأسبوع وأيام العطل. ونخبرك بتعريفة الليل أو نهاية الأسبوع عند الاتصال، قبل أن تؤكد.`,
    },
    { question: "كم تكلف الاستشارة في المنزل؟", answer: "" },
    {
      question: "هل الطبيب مسجل في الهيئة الوطنية للطبيبات والأطباء؟",
      answer:
        "نعم. كل طبيب يقوم بالزيارات المنزلية مسجل في الهيئة الوطنية للطبيبات والأطباء. واسمه ورقم تسجيله منشوران في صفحة أطبائنا.",
    },
    {
      question: "هل يجب أن أكون مريضًا سابقًا لديكم لكي أتصل؟",
      answer:
        "لا. لا يشترط أن تكون قد استشرتنا من قبل: كل زيارة استشارة كاملة، مع تقرير مكتوب يمكنك تسليمه لطبيبك المعالج إن كان لك طبيب.",
    },
    {
      question: "وماذا لو كانت الحياة في خطر؟",
      answer: `هذه الخدمة لا تعوض مصالح الإسعاف. إذا كانت حالة الشخص تقلقك كثيرًا أو بدت أنها تتدهور بسرعة، فاتصل مباشرة بالرقم ${secours} بدل انتظار زيارة منزلية.`,
    },
  ],
  city: (city, hours) => ({
    question: `هل يمكن أن يأتي طبيب إلى منزلي في ${city}؟`,
    answer: `نعم، تغطي الخدمة ${city} ${hours}. ونخبرك عبر الهاتف بالمدة المتوقعة قبل وصول الطبيب، قبل أن تؤكد الزيارة.`,
  }),
  quartier: (q, r) => ({
    question: `كم يستغرق وصول الطبيب إلى ${q}؟`,
    answer: `المدة المعلنة للوصول إلى ${q} هي ${r} دقيقة. ونؤكد المدة الفعلية عبر الهاتف عند الاتصال، حسب الساعة وحركة السير.`,
  }),
  specialty: (name) => ({
    question: `كيف تجري الاستشارة في المنزل مع ${name}؟`,
    answer:
      "يتصل بك الطبيب قبل وصوله للتأكد من العنوان وطريقة الدخول. وفي عين المكان، يجري فحصًا كاملًا، ثم يقرر بنفسه ما ينبغي فعله: علاج، أو وصفة طبية، أو توجيه نحو فحص تكميلي أو مصلحة استشفائية.",
  }),
  serviceRequest: (name, phone) => ({
    question: `${name}: كيف أقدم الطلب؟`,
    answer: `اتصل بالرقم ${phone}. نراجع معك ما تحتاجه، والعنوان، والوقت المناسب، ثم نؤكد لك السعر قبل أي تدخل.`,
  }),
  serviceSpecific: (secours) => ({
    "soins-infirmiers-a-domicile": {
      question: "هل أحتاج إلى وصفة طبية؟",
      answer:
        "نعم. تُقدَّم العلاجات التمريضية بناءً على وصفة طبية، وهي التي تحدد الإجراءات وعدد مراتها. وإن لم تكن لديك وصفة، فإن استشارة في المنزل تتيح للطبيب أولًا تحديد العلاج.",
    },
    "garde-malade-a-domicile": {
      question: "من يبقى بجانب المريض؟",
      answer:
        "ممرض. يكون حاضرًا في منزلك طوال المدة المتفق عليها عبر الهاتف: يسهر على الشخص، وينجز العلاجات الموصوفة، ويدوّن ما يلاحظه، للأسرة وللطبيب.",
    },
    ambulance: {
      question: "هل أتصل بسيارة إسعاف خاصة أم بمصالح الإسعاف؟",
      answer: `إذا كان هناك أي شك في خطورة الحالة — صعوبة في التنفس، أو فقدان الوعي، أو ألم شديد في الصدر، أو نزيف حاد، أو حادث — فاتصل فورًا بالرقم ${secours}: فهذه المصالح تتوفر على وسائل الإنعاش وأولوية المرور. أما النقل الخاص فهو للمرضى الذين تكون حالتهم معروفة ومستقرة ويحتاجون إلى التنقل نحو فحص، أو بين مؤسستين، أو للعودة إلى منازلهم.`,
    },
    "oxygenotherapie-a-domicile": {
      question: "هل يجب أن أوفر المعدات بنفسي؟",
      answer:
        "لا. نوفر المعدات اللازمة للعلاج ونركبها في منزلك. وتلزم وصفة طبية، فهي التي تحدد ما يُركَّب وبأي ضبط. أما الضبط نفسه فمن اختصاص الطبيب الذي وصف العلاج، ولا يُغيَّر أبدًا دون رأيه.",
    },
    "hospitalisation-a-domicile": {
      question: "كيف أعرف إن كان الاستشفاء المنزلي ممكنًا؟",
      answer:
        "يحدد ذلك تقييم طبي. يدرس الطبيب طبيعة العلاجات اللازمة وتواترها، وحالة الشخص، وظروف المنزل، ثم يبين إن كانت الحالة مناسبة. فليست كل الحالات مناسبة لهذا النوع من التكفل، ويسبق هذا التقييم دائمًا أي ترتيب.",
    },
    "evacuation-sanitaire": {
      question: "ما هي الرحلات التي تؤمنونها؟",
      answer:
        "نؤمن النقل عبر الطريق، بين المدن وبين المؤسسات الصحية داخل المغرب. أخبرنا عبر الهاتف بنقطة الانطلاق، والوجهة بالضبط، وحالة الشخص: فهذه العناصر تحدد طريقة تنظيم النقل، وكذلك السعر الذي نعلنه لك قبل الانطلاق.",
    },
    "transport-medicalise": {
      question: "هل يجب الحجز مسبقًا؟",
      answer:
        "بالنسبة لرحلة مبرمجة — فحص في ساعة محددة، أو خروج مقرر من المستشفى — من الأفضل الحجز قبل يوم أو أكثر، حتى تُنظَّم الرحلة حسب موعدك. ويبقى النقل غير المبرمج ممكنًا: ونخبرك بالمدة عبر الهاتف حسب الساعة والوجهة.",
    },
    "suivi-medical-personnalise": {
      question: "كم مرة يزور الطبيب المريض؟",
      answer:
        "لا يُحدَّد عدد الزيارات مسبقًا: يُتفق عليه مع الطبيب حسب حالة الشخص، ويُعاد تقييمه مع توالي الزيارات. ونؤكده لك، مع السعر المطبق، قبل بدء التتبع.",
    },
  }),
  serviceExtra: {
    "soins-infirmiers-a-domicile": [
      {
        question: "كم تكلف حقنة أو تغيير ضماد في المنزل؟",
        answer:
          `يبدأ سعر حقنة (إبرة) أو تغيير ضماد في المنزل من ${nurseVisit.amountMad} درهم. أما المحلول الوريدي أو الزيارات المتعددة أو علاج آخر، فيتوقف مبلغها على الوصفة: اقرأها لنا عبر الهاتف. وتعرف السعر قبل الزيارة الأولى، ولا يبدأ شيء دون موافقتك.`,
      },
      {
        question: "هل يمكنني طلب ممرضة بدل ممرض؟",
        answer:
          "أخبرنا بذلك منذ الاتصال: نخبرك عبر الهاتف إن كانت ممرضة متوفرة في الوقت الذي يناسبك.",
      },
      {
        question: "هل يمكن للممرض أن يأتي كل يوم؟",
        answer:
          "نعم، حسب ما تنص عليه الوصفة. ويُتفق على أوقات الزيارة منذ المكالمة الأولى، في ساعة قارة حين يتطلب العلاج ذلك.",
      },
    ],
    "garde-malade-a-domicile": [
      {
        question: "كم تكلف مرافقة المريض في المنزل؟",
        answer:
          `في الدار البيضاء، ابتداءً من ${stayInNurse.day.amountMad} درهم لنهار من ${stayInNurse.day.hours} ساعات، ومن ${stayInNurse.night.amountMad} درهم لليلة من ${stayInNurse.night.hours} ساعة، مع ممرض. أما الحضور ليلًا ونهارًا، أو لعدة أسابيع، أو في مدينة أخرى، فيُحسب مبلغه معك عبر الهاتف. وتعرفه قبل اليوم الأول، ولا يبدأ شيء دون موافقتك.`,
      },
      {
        question: "هل يمكن أن يبقى الممرض ليلًا، أو على مدار الساعة؟",
        answer:
          `نعم. في الليل، يبقى ممرض ${stayInNurse.night.hours} ساعة بجانب الشخص. أما الحضور على مدار الساعة فيتناوب عليه عدة ممرضين. أخبرنا بذلك منذ الاتصال، لأن التناوب يُنظَّم مسبقًا: ونؤكد لك التوفر عبر الهاتف.`,
      },
      {
        question: "في أي مدن يمكن أن يبقى ممرض في المنزل؟",
        answer:
          "في الدار البيضاء والرباط والمحمدية وبوسكورة ودار بوعزة. أسعار الانطلاق المعلنة تخص الدار البيضاء؛ وفي غيرها، يُعلن لك المبلغ عبر الهاتف.",
      },
      {
        question: "هل تلزم وصفة طبية لمرافقة المريض؟",
        answer:
          "بالنسبة للعلاجات، نعم: فالحقن والمحاليل الوريدية والضمادات تُنجز بناءً على وصفة طبية. أما إذا كنت تحتاج فقط إلى من يبقى بجانب الشخص، فاتصل بنا ونرتب ذلك معك عبر الهاتف.",
      },
    ],
    ambulance: [
      {
        question: "كم تكلف سيارة إسعاف خاصة؟",
        answer:
          `داخل الدار البيضاء، يبدأ النقل من ${ambulanceFleet.fromPrice.amountMad} درهم. وفي ما عدا ذلك لا يوجد سعر موحد: يتوقف المبلغ على المسافة، ونوع النقل (مريض جالس أو ممدد، نقل عادي أو مجهز طبيًا)، والمعدات اللازمة أثناء الرحلة، وظروف الوصول عند الانطلاق والوصول. ونعلنه لك عبر الهاتف قبل الانطلاق.`,
      },
      {
        question: "من يرافق المريض في سيارة الإسعاف؟",
        answer:
          `مسعف مدرب. ويمكن لممرض أن يرافق المريض، كما يمكن لأحد أطبائنا أن يصعد معه عند الطلب. وتتوفر سيارة الإسعاف المجهزة طبيًا على: ${arList(ambulanceFleet.medicalised.ar)}.`,
      },
      {
        question: "هل تقوم سيارة الإسعاف برحلات طويلة، أو نحو المطار؟",
        answer:
          "نعم: الرباط أو مراكش أو أكادير أو مدينة أخرى بالمغرب، ومطار محمد الخامس. أعطنا عنوان الوصول والساعة التي يُنتظر فيها المريض هناك؛ ويُعلن لك السعر قبل المغادرة.",
      },
    ],
  },
  sos: (brand) => ({
    question: "هل أنتم SOS Médecins؟",
    answer: `لا. نحن ${brand}، خدمة مختلفة، بأطبائنا الخاصين المذكورة أسماؤهم في صفحة أطبائنا، وبأسعار منشورة مسبقًا. ويستعمل كثيرون عبارة «SOS médecin» للإشارة إلى أي طبيب يتنقل إلى المنزل بشكل مستعجل: وهذه هي الخدمة التي نقدمها.`,
  }),
  claimForm: {
    question: "هل يسلم الطبيب ورقة العلاجات من أجل التعاضدية أو التأمين الصحي (AMO)؟",
    answer:
      "نعم. يسلمك الطبيب ورقة علاجات موقّعة (feuille de soins). أرسلها مع الوصفة إلى تعاضديتك أو إلى صندوق التأمين الصحي: فهو من يقرر التعويض ومبلغه. وإذا كانت له استمارة خاصة به، فحضّرها قبل وصول الطبيب.",
  },
};

const TEXTS: Record<Locale, FaqText> = { fr: FR, en: EN, ar: AR };

/** The FAQ builders for one locale. */
export function faqs(locale: Locale = "fr") {
  const x = TEXTS[locale];
  const t = dict(locale);
  const { content } = api(locale);

  const priceAnswer = () =>
    x.price(content.pricing.tiers.map((tier) => x.pricePart(tier.label, tier.amountMad, t.currency, tier.window)));

  const common = (): FaqEntry[] =>
    x.common(t.hoursProse, x.secours).map((e) => (e.answer === "" ? { ...e, answer: priceAnswer() } : e));

  const sos = (): FaqEntry => x.sos(content.business.legalName);

  const phone = locale === "ar" ? phoneInArabic(content.business.phoneDisplay) : content.business.phoneDisplay;

  return {
    /** For pages with no topic of their own (/tarifs, /a-propos, /reserver). */
    generalFaqs: (): FaqEntry[] => [...common(), x.claimForm],
    /* The SOS answer goes only where people land from "SOS médecin" searches:
       the homepage and the city hubs, not on every page. */
    homeFaqs: (): FaqEntry[] => [...common(), x.claimForm, sos()],
    cityFaqs: (cityName: string): FaqEntry[] => [x.city(cityName, t.hoursProse), ...common(), x.claimForm, sos()],
    quartierFaqs: (quartierName: string, responseTimeMinutes: string): FaqEntry[] => [
      x.quartier(quartierName, t.range(responseTimeMinutes)),
      ...common(),
    ],
    specialtyFaqs: (specialtyName: string): FaqEntry[] => [x.specialty(specialtyName), ...common(), x.claimForm],
    /**
     * The second question differs per service because the honest answer does:
     * nursing care runs on a prescription, transport is booked around a
     * destination and a time, and a follow-up is agreed as a schedule.
     */
    serviceFaqs: (service: Service): FaqEntry[] => [
      x.serviceRequest(service.name, phone),
      x.serviceSpecific(x.secours)[service.slug],
      ...(x.serviceExtra[service.slug] ?? []),
      ...common(),
    ],
    situationFaqs: (): FaqEntry[] => common(),
  };
}

/* French shortcuts, kept for the pages that have not needed a locale. */
export const homeFaqs = () => faqs("fr").homeFaqs();
export const cityFaqs = (cityName: string) => faqs("fr").cityFaqs(cityName);
export const quartierFaqs = (q: string, r: string) => faqs("fr").quartierFaqs(q, r);
export const specialtyFaqs = (s: string) => faqs("fr").specialtyFaqs(s);
export const serviceFaqs = (s: Service) => faqs("fr").serviceFaqs(s);
export const situationFaqs = () => faqs("fr").situationFaqs();
