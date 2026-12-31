import { GEO_MULTIPLIED_SERVICE_SLUGS } from "./schema";
import type { Service } from "./schema";
import { ambulanceFleet, frList } from "./ambulance";
import { nurseVisit } from "./nurse-visit";
import { stayInNurse } from "./stay-in-nurse";

/**
 * The non-consultation services the operator confirmed they offer.
 *
 * Injection, pansement and perfusion are NOT separate entries: the operator
 * confirmed they are acts performed within `soins-infirmiers-a-domicile`, so
 * that page names them rather than three thin pages competing with it.
 *
 * Written with the same discipline as the situation pages: describe what the
 * service IS and how the visit works, never give medical or nursing
 * instruction, and never invent operational specifics. In particular nothing
 * here claims specific vehicle equipment, staffing levels, licences or
 * response capabilities — those are facts only the operator can supply, and
 * asserting them on a regulated service would be inventing credentials.
 *
 * Scope confirmed by the operator (2026-08-27), and deliberately not exceeded:
 * evacuation sanitaire is inter-city ROAD transfer within Morocco only — no
 * air evacuation and no international repatriation is claimed anywhere;
 * oxygenotherapie includes supplying the equipment, but no concentrator
 * model, cylinder size or flow rate is named; hospitalisation a domicile is
 * continuous care over days or weeks, described without asserting a nursing
 * rota, hospital agreements or a device inventory.
 *
 * No prices: the published tiers are consultation rates. Quoting them here
 * would misprice a different service.
 */
const SERVICE_ENTRIES: Service[] = [
  /*
   * Ambulance: urgent calls 24/7, at short notice, as confirmed by the
   * operator on 2026-12-01 (it used to be presented as booked transport
   * only). No delay is promised: it is given on the phone. A life-threatening
   * emergency still goes to 141/15 first, as everywhere on the site.
   */
  {
    slug: "ambulance",
    name: "Ambulance et transport médicalisé",
    shortDescription: "Service ambulancier et transport sanitaire par la route, vers ou depuis un établissement de santé.",
    geoMultiplied: false,
    intro:
      "Une ambulance 24h/24 et 7j/7, y compris en urgence et la nuit, pour une personne dont l'état ne permet pas un véhicule ordinaire : vers les urgences d'un hôpital ou d'une clinique, entre deux établissements, ou pour un retour au domicile. La demande se fait par téléphone, et le délai vous est annoncé avant le départ.",
    body: `Notre ambulance roule 24h/24 et 7j/7, y compris en urgence : de jour comme de nuit, le week-end et les jours fériés, un appel suffit pour qu'un véhicule parte, et le délai vous est annoncé au téléphone selon l'heure et la destination.

Nos ${ambulanceFleet.vehicles} ambulances partent de deux bases, le centre-ville de Casablanca et Dar Bouazza. Elles assurent les trajets dans l'agglomération comme les longues distances : Rabat, Marrakech, Agadir ou l'aéroport Mohammed V. À bord, un ambulancier formé ; un infirmier peut accompagner le patient, et l'un de nos médecins peut faire le trajet sur demande. Équipement de l'ambulance médicalisée : ${frList(ambulanceFleet.medicalised.fr)}.

L'ambulance transporte une personne qui ne peut pas prendre un véhicule ordinaire, que le trajet soit pressant ou prévu : un patient à conduire aux urgences d'un hôpital ou d'une clinique, une personne âgée qui a chuté et ne peut plus se relever, un transfert urgent entre deux établissements, mais aussi un examen à heure fixe, un retour au domicile après une hospitalisation, ou le transfert vers une clinique qui dispose d'un plateau technique dont la première ne dispose pas. Le trajet se fait par la route, à l'intérieur du territoire marocain.

Une seule situation demande d'appeler d'abord les secours publics : l'urgence vitale. Si quelqu'un ne respire plus normalement, a perdu connaissance, saigne abondamment ou vient d'avoir un accident grave, appelez immédiatement le 141 (SAMU) ou le 15 (Protection civile) : leurs équipes disposent des moyens de réanimation et de la priorité de circulation nécessaires.

Au moment de l'appel, on vous demande l'adresse ou l'établissement de départ, la destination exacte, l'état général de la personne, si elle peut marcher ou tenir assise, et les conditions d'accès aux deux extrémités. Ce dernier point compte plus qu'on ne le croit : un étage sans ascenseur, un escalier étroit, une rue où un véhicule ne peut pas s'arrêter changent complètement l'organisation du transport, et il vaut mieux le savoir avant de partir.

Préparez les documents avant l'arrivée du véhicule : le courrier ou la convocation qui motive le déplacement, les comptes-rendus et examens déjà faits, la liste des traitements en cours, et la pièce d'identité du patient. L'établissement d'accueil les demandera, et leur absence coûte souvent plus de temps que le trajet lui-même. Quand il s'agit d'un transfert entre deux structures, assurez-vous aussi que celle qui reçoit a confirmé qu'elle peut prendre le patient.

Un proche peut en général accompagner la personne transportée. C'est souvent souhaitable, en particulier pour quelqu'un d'âgé, désorienté ou anxieux à l'idée du déplacement — signalez-le en réservant plutôt qu'au moment du départ, pour que la place soit prévue.

Pour un transport programmé — un examen à heure fixe, une sortie d'hospitalisation annoncée — réservez à l'avance : cela permet de caler le départ sur l'heure de rendez-vous et sur la circulation, qui reste un facteur réel à Casablanca comme sur les axes entre les grandes villes. En urgence, appelez directement, à toute heure : le délai vous est annoncé au téléphone selon l'heure et la destination. Le tarif dépend de la distance et des conditions du transport ; il vous est communiqué avant le départ.

**Combien coûte une ambulance privée ?**

Dans Casablanca, un transport commence à ${ambulanceFleet.fromPrice.amountMad} MAD. Au-delà, il n'existe pas de tarif unique, et un prix annoncé sans connaître le trajet ne voudrait rien dire. Le montant d'un transport sanitaire dépend de quelques éléments précis, qui sont justement ceux qu'on vous demande au téléphone : la distance entre le point de départ et la destination, le type de transport — patient assis ou allongé, transport simple ou médicalisé —, le matériel nécessaire pendant le trajet, comme l'oxygène ou une perfusion en cours, et les conditions d'accès aux deux extrémités, qui changent l'organisation du transport.

Une fois ces éléments connus, le tarif vous est annoncé avant le départ, pour que rien ne se découvre à l'arrivée. Si un retour est prévu — après un examen, par exemple —, demandez que le montant de l'aller et du retour vous soit indiqué ensemble, avant de confirmer.`,
  },
  {
    slug: "soins-infirmiers-a-domicile",
    /*
     * Named after what people type. Search Console (3 months to 2026-12-28):
     * "infirmier à domicile casablanca" sat at position 69 while the title and
     * H1 said "Soins infirmiers à domicile", which nobody searched for.
     */
    name: "Infirmier à domicile",
    shortDescription: `Un infirmier chez vous, sur ordonnance : injection ou pansement dès ${nurseVisit.amountMad} MAD, perfusion, suivi.`,
    geoMultiplied: true,
    intro: `Un infirmier vient chez vous faire les soins prescrits par votre médecin, sans trajet vers un cabinet ou une clinique. Une injection (piqûre) ou un pansement à domicile commence à ${nurseVisit.amountMad} MAD. C'est utile pour des soins répétés sur plusieurs jours, ou pour une personne qui se déplace difficilement.`,
    body: `**Quels soins un infirmier fait-il à domicile ?**

Les soins infirmiers à domicile couvrent les actes courants qu'un infirmier ou une infirmière réalise sur prescription médicale : injections (les piqûres), pose et surveillance de perfusion, pansements et réfection de pansements, prise de constantes, aide à l'observance d'un traitement. L'infirmier intervient sur la base de l'ordonnance établie par le médecin — il ne prescrit pas lui-même et ne modifie pas un traitement en cours.

**Combien coûte un infirmier à domicile ?**

- Une injection (piqûre) : à partir de ${nurseVisit.amountMad} MAD.
- Un pansement : à partir de ${nurseVisit.amountMad} MAD.
- Une perfusion, plusieurs passages ou un autre soin : le montant se calcule avec vous au téléphone.

Lisez-nous l'ordonnance quand vous appelez : c'est elle qui fixe les soins et le nombre de passages, donc le prix. Vous connaissez le montant avant le premier passage, et rien ne commence sans votre accord. Notre guide sur le [prix d'un infirmier à domicile](/conseils/prix-infirmier-a-domicile-maroc) compare les prix affichés au Maroc et dit ce qui s'y ajoute parfois.

**Pour qui ?**

Ce mode de prise en charge s'adresse en priorité aux situations où le déplacement est le vrai obstacle : une personne âgée dont la mobilité est réduite, un patient en convalescence après une hospitalisation, une personne immobilisée par une fracture ou une intervention, ou simplement un traitement qui demande un passage quotidien pendant plusieurs jours. Faire venir l'infirmier évite alors un aller-retour répété qui, sur une semaine de soins, représente une contrainte disproportionnée.

Si la personne ne peut pas rester seule entre deux passages, un infirmier peut aussi rester auprès d'elle : c'est notre service de [garde-malade à domicile](/garde-malade-a-domicile).

**Comment ça se passe**

Le déroulement est simple. Vous appelez en indiquant la nature des soins prescrits et l'adresse ; l'ordonnance est nécessaire, puisque c'est elle qui détermine les actes à réaliser. L'infirmier vous confirme son passage et se déplace avec le matériel requis. À chaque intervention, il note ce qui a été fait, ce qui permet d'assurer la continuité si plusieurs passages sont prévus ou si un autre professionnel prend le relais.

Quelques éléments préparés à l'avance rendent le passage plus fluide. L'ordonnance doit être disponible, ainsi que les produits ou dispositifs qu'elle prescrit lorsqu'ils ont déjà été retirés en pharmacie. Il est utile d'avoir sous la main le compte-rendu d'hospitalisation s'il y en a eu un, et la liste des traitements que la personne prend par ailleurs. Prévoir un endroit éclairé où la personne peut s'installer confortablement — un lit, un fauteuil, une table à portée — suffit dans la plupart des cas ; aucun aménagement particulier n'est nécessaire.

Lorsque plusieurs passages sont prévus, l'horaire est convenu dès le premier afin qu'il s'inscrive dans le rythme du foyer plutôt que de le bousculer. C'est un point qui compte pour les traitements longs : un soin fixé à une heure qui ne convient pas finit par être manqué, et l'irrégularité est précisément ce que le passage à domicile est censé éviter.

**Ce que l'infirmier ne remplace pas**

Les soins à domicile ne remplacent pas la consultation médicale qui les a prescrits, ni le suivi par le médecin traitant. Si l'état de la personne évolue pendant la période de soins, c'est au médecin d'être sollicité pour réévaluer la situation — l'infirmier peut le signaler, mais la décision médicale lui revient.

En cas d'urgence vitale, ce service n'est pas la bonne réponse : appelez directement le 141 (SAMU) ou le 15 (Protection civile).`,
  },
  /*
   * Garde-malade: a nurse who stays at the patient's home. Hours, cities and
   * the Casablanca starting prices are in content/stay-in-nurse.ts, with what
   * stays unsaid (help with washing and meals, any other amount).
   */
  {
    slug: "garde-malade-a-domicile",
    name: "Garde-malade à domicile",
    shortDescription: "Un infirmier reste auprès de votre proche, chez vous : le jour, la nuit ou 24h/24.",
    geoMultiplied: false,
    intro: `Un infirmier reste auprès de votre proche, chez vous, au lieu de passer et de repartir : le jour, la nuit ou 24h/24 avec des relais. Il veille sur lui, fait les soins prescrits et prévient le médecin si quelque chose change. À Casablanca, dès ${stayInNurse.day.amountMad} MAD la journée de ${stayInNurse.day.hours} heures et ${stayInNurse.night.amountMad} MAD la nuit de ${stayInNurse.night.hours} heures.`,
    body: `**Un infirmier qui reste, pas un simple passage**

Un [infirmier à domicile](/soins-infirmiers-a-domicile) vient pour un soin précis, puis repart. Le garde-malade, lui, reste : il est présent dans la maison pendant toute la durée convenue, auprès de la personne. Chez nous, c'est un infirmier qui assure cette présence. Vous pouvez dormir, travailler ou sortir sans laisser votre proche seul.

**Le jour, la nuit ou 24h/24**

- La journée : ${stayInNurse.day.hours} heures de présence, pendant que la famille travaille.
- La nuit : ${stayInNurse.night.hours} heures de présence, pour que la maison dorme pendant qu'un infirmier veille.
- Jour et nuit : plusieurs infirmiers se relaient, car une seule personne ne peut pas rester attentive 24 heures de suite.

Une nuit après une opération, quelques jours, plusieurs semaines : dites-nous la durée dont vous avez besoin. Appelez dès que vous connaissez la date, surtout pour une présence jour et nuit, car les relais s'organisent à l'avance. Nous vous confirmons au téléphone qu'un infirmier est disponible.

**Le tarif d'un garde-malade**

À Casablanca, la présence d'un infirmier commence à :

- ${stayInNurse.day.amountMad} MAD pour une journée de ${stayInNurse.day.hours} heures ;
- ${stayInNurse.night.amountMad} MAD pour une nuit de ${stayInNurse.night.hours} heures.

Le montant exact dépend des soins à faire, des horaires et de la durée. Pour une présence jour et nuit, pour plusieurs semaines ou dans une autre ville, il est calculé avec vous au téléphone. Dans tous les cas, vous le connaissez avant le premier jour, et rien ne commence sans votre accord. Demandez le total pour toute la période prévue, pas seulement pour une journée : c'est ce chiffre qui compte pour une famille.

Vous trouverez des gardes-malades moins chers. Avant de comparer, demandez qui vient : c'est souvent une aide à domicile, qui tient compagnie et aide aux repas, mais ne fait ni injection, ni perfusion, ni pansement. Chez nous, c'est un infirmier. Notre guide sur le [prix d'un garde-malade au Maroc](/conseils/prix-garde-malade-a-domicile-maroc) explique ces écarts.

**Pour qui ?**

- une personne âgée qui ne peut plus rester seule ;
- un patient qui rentre de clinique ou d'hôpital après une opération ;
- une personne alitée ou très affaiblie ;
- un traitement qui demande plusieurs soins dans la même journée ;
- une famille épuisée, qui a besoin d'être relayée.

Vous hésitez entre une présence et un simple passage ? Décrivez la situation au téléphone, nous en parlons avec vous.

**Ce que fait l'infirmier sur place**

- il reste près de la personne et surveille son état ;
- il fait les soins prescrits : injections, perfusions, pansements ;
- il prend les constantes : tension, température, saturation ;
- il veille à ce que le traitement soit pris à l'heure ;
- il note ce qu'il a fait et ce qu'il a vu, pour la famille et pour le médecin.

Il applique l'ordonnance, il ne la change pas. Si l'état de la personne évolue, la décision revient au [médecin](/nos-medecins), et une visite à domicile ou un [suivi régulier](/suivi-medical-personnalise) peut s'organiser.

Toilette, repas, aide pour se lever : dites au téléphone ce dont votre proche a besoin au quotidien. On vous dit ce qui est compris avant de commencer.

**Comment organiser un garde-malade à Casablanca, Rabat ou Mohammedia**

Un infirmier peut rester chez vous à Casablanca, Rabat, Mohammedia, Bouskoura et Dar Bouazza. Tout se règle par téléphone. Préparez :

- l'âge de la personne et ce qui a changé récemment ;
- ce qu'elle peut encore faire seule : se lever, marcher, manger, aller aux toilettes ;
- l'ordonnance en cours et, s'il y en a un, le compte-rendu de sortie ;
- les heures souhaitées, et pour combien de temps ;
- l'adresse, l'étage et les conditions d'accès.

On vous dit alors si un infirmier est disponible aux heures voulues, et à quel tarif.

**Préparer la maison**

Quelques minutes suffisent : une chaise ou un fauteuil près du lit, une lumière douce, une table propre pour le matériel. Posez au même endroit l'ordonnance, les médicaments, les derniers résultats et les numéros de la famille.

Prenez aussi le temps de parler de la personne : ses habitudes, ce qui l'inquiète, la langue qu'elle préfère, l'heure de ses repas. Pour quelqu'un d'âgé ou de désorienté, ces détails rendent la présence d'un inconnu plus facile à accepter.

**Garde-malade, infirmier de passage ou hospitalisation à domicile ?**

- Un soin à faire, et c'est tout : un [infirmier qui passe](/soins-infirmiers-a-domicile/casablanca), à partir de ${nurseVisit.amountMad} MAD pour une injection ou un pansement.
- Une personne qu'on ne peut pas laisser seule : un garde-malade, qui reste.
- Des soins lourds sur plusieurs jours ou semaines, décidés et suivis par un médecin : une [hospitalisation à domicile](/hospitalisation-a-domicile).

On peut passer de l'une à l'autre. Après une opération, par exemple, une présence les premiers jours laisse souvent la place à de simples passages quand la personne va mieux.

**Ce qu'un garde-malade ne remplace pas**

Il ne remplace ni le médecin, ni les secours. Douleur dans la poitrine, difficulté à respirer, perte de connaissance, saignement important : appelez tout de suite le 141 (SAMU) ou le 15 (Protection civile).`,
  },
  {
    slug: "oxygenotherapie-a-domicile",
    name: "Oxygénothérapie à domicile",
    shortDescription: "Mise en place et suivi d'un traitement par oxygène au domicile du patient, matériel fourni.",
    geoMultiplied: false,
    intro:
      "L'oxygénothérapie à domicile permet à un patient de suivre chez lui un traitement par oxygène prescrit par son médecin. Cela évite une hospitalisation pour cette seule raison ; nous fournissons le matériel, assurons son installation et le suivi.",
    body: `L'oxygénothérapie est prescrite lorsqu'un patient a besoin d'un apport en oxygène que l'air ambiant ne suffit pas à couvrir. C'est le médecin qui pose l'indication, fixe le débit et la durée quotidienne, et décide de la poursuite ou de l'arrêt du traitement. Le rôle du service à domicile est de rendre cette prescription applicable chez le patient : apporter le matériel, l'installer, expliquer son usage, et revenir aussi souvent que le suivi l'exige.

Le déroulement commence par l'ordonnance. Elle est indispensable, car c'est elle qui détermine ce qui est installé et à quel réglage. À la première visite, le matériel est mis en place à l'endroit du logement qui convient le mieux : en général près de l'endroit où la personne passe le plus de temps, avec une prise électrique accessible et un dégagement suffisant autour de l'appareil. Le fonctionnement est expliqué au patient et, quand il y en a un, à l'aidant qui vit avec lui : mise en marche, arrêt, ce qu'il faut surveiller, et qui appeler en cas de doute.

Le suivi compte autant que l'installation. Un traitement par oxygène s'inscrit dans la durée, et l'état de la personne peut évoluer dans un sens comme dans l'autre. Les passages permettent de vérifier que le matériel fonctionne comme prévu, que le traitement est suivi tel qu'il a été prescrit, et de signaler au médecin ce qui mérite une réévaluation. Toute modification du débit ou du rythme relève du médecin prescripteur, jamais du service qui installe.

Quelques points pratiques évitent des difficultés. L'oxygène impose des précautions strictes autour du feu : ni flamme, ni cigarette, ni source de chaleur à proximité de l'appareil ou du patient pendant l'administration. Ces consignes sont détaillées lors de l'installation, et il vaut mieux qu'elles soient connues de tout le foyer, pas seulement du patient. L'accès au logement compte également : indiquez l'étage, la présence ou non d'un ascenseur et la largeur des accès au moment de l'appel, puisque du matériel doit être acheminé jusqu'à l'intérieur.

Une coupure de courant mérite d'être anticipée quand le traitement dépend d'un appareil électrique. Le point est à évoquer dès l'installation plutôt qu'au moment où le problème se pose : la conduite à tenir dépend de la prescription et de l'état du patient, et c'est au médecin de l'indiquer. Il en va de même avant un déplacement ou un séjour hors du domicile, qui se prépare à l'avance et non la veille du départ.

Ce service ne remplace pas une prise en charge d'urgence. Si la respiration de la personne se dégrade nettement, si elle devient confuse ou si son état vous inquiète, contactez les secours sans attendre la prochaine visite prévue. Le tarif dépend du matériel installé et de la durée du traitement ; il vous est communiqué avant toute mise en place, comme pour les consultations.`,
  },
  {
    slug: "hospitalisation-a-domicile",
    name: "Hospitalisation à domicile",
    shortDescription:
      "Prise en charge continue à domicile sur plusieurs jours ou semaines, coordonnée entre médecin et infirmiers.",
    geoMultiplied: false,
    intro:
      "L'hospitalisation à domicile organise chez le patient une prise en charge continue sur plusieurs jours ou semaines. Visites médicales, soins infirmiers et surveillance y sont coordonnés dans le temps, plutôt qu'un séjour en établissement.",
    body: `L'hospitalisation à domicile ne se confond ni avec une visite ponctuelle, ni avec un simple suivi. C'est une prise en charge organisée dans la durée, où le passage du médecin, celui de l'infirmier et la surveillance de l'état du patient sont planifiés ensemble et ajustés au fil des jours. Le patient reste chez lui, dans son cadre de vie, entouré des siens, pendant que les soins qui justifieraient autrement un séjour hospitalier lui sont apportés à domicile.

La mise en place part toujours d'une décision médicale. Un médecin évalue si la situation s'y prête : la nature des soins nécessaires, leur fréquence, la stabilité de l'état de la personne, et les conditions du domicile. Toutes les situations ne relèvent pas de ce mode de prise en charge, et c'est précisément le rôle de cette évaluation initiale de le déterminer. Elle définit ensuite le contenu du programme, quels soins et à quelle fréquence, avec quelle surveillance ; ce programme est réévalué régulièrement plutôt que fixé une fois pour toutes.

Concrètement, une prise en charge de ce type combine des passages infirmiers pour les soins prescrits, des visites médicales pour l'examen clinique et l'adaptation du traitement, et une transmission écrite entre les intervenants pour que chacun sache ce qui a été fait depuis le passage précédent. Cette continuité est ce qui distingue l'hospitalisation à domicile d'une succession d'interventions isolées : c'est un même dossier suivi dans le temps, pas une série d'appels sans lien entre eux.

Le domicile lui-même entre dans l'équation. Un lieu où la personne peut être installée confortablement, un accès praticable pour des passages répétés, et de préférence la présence d'un proche, sont des éléments qui pèsent sur la faisabilité. L'entourage familial n'est pas un soignant et ne se substitue pas aux professionnels, mais sa présence change ce qui est réalisable, et le médecin en tient compte au moment de l'évaluation. Quand aucun proche ne peut rester, un infirmier peut assurer cette présence : c'est notre service de [garde-malade à domicile](/garde-malade-a-domicile).

La famille reste informée tout au long de la prise en charge. Les visites sont l'occasion d'expliquer où en est le patient, ce qui est attendu jusqu'au passage suivant, et ce qui doit conduire à appeler sans attendre. Ce point est important : entre deux passages, si l'état de la personne se dégrade, il ne faut pas patienter jusqu'à l'horaire prévu.

Ce mode de prise en charge ne remplace pas les services d'urgence, et il ne convient pas à toutes les situations. Si un transfert vers un établissement devient nécessaire, le médecin l'organise plutôt que de poursuivre à domicile. Les modalités, la durée envisagée et le tarif applicable sont établis avec vous avant le début de la prise en charge, de sorte que rien ne soit découvert en cours de route.`,
  },
  {
    slug: "evacuation-sanitaire",
    name: "Évacuation sanitaire",
    shortDescription: "Transfert d'un patient par la route entre villes ou entre établissements de santé au Maroc.",
    geoMultiplied: false,
    intro:
      "L'évacuation sanitaire consiste à transférer un patient par la route, d'une ville à une autre ou entre deux établissements de santé. Le transfert, adapté à l'état du patient, se réserve par téléphone.",
    body: `Une évacuation sanitaire répond à un besoin précis : un patient doit être déplacé sur une distance que son état ne lui permet pas de parcourir dans un véhicule ordinaire. Les motifs les plus courants sont le transfert vers un établissement disposant d'un plateau technique ou d'une spécialité absente sur place, le rapprochement d'un patient de sa famille dans une autre ville, et le retour au domicile après une prise en charge loin de chez soi.

Le transport se fait avec nos ambulances : un ambulancier formé, un infirmier qui peut accompagner le patient et, sur demande, l'un de nos médecins. Équipement de l'ambulance médicalisée : ${frList(ambulanceFleet.medicalised.fr)}. Nos ${ambulanceFleet.vehicles} véhicules partent du centre-ville de Casablanca et de Dar Bouazza.

Ces transferts se font par la route, à l'intérieur du territoire marocain. C'est une précision utile, car les distances entre les grandes villes marocaines sont réelles : un trajet entre Casablanca et Marrakech, Fès ou Tanger représente plusieurs heures de route, et cette durée fait partie des éléments à prendre en compte pour un patient fragile. Elle influe sur l'heure de départ retenue, sur l'organisation des pauses, et sur ce qu'il faut prévoir pour le confort de la personne pendant le trajet.

Au moment de l'appel, plusieurs informations sont demandées : l'adresse ou l'établissement de départ, la destination exacte, l'état général de la personne à transférer, sa capacité à se déplacer seule ou non, et les contraintes d'accès aux deux extrémités du trajet. Un étage sans ascenseur, un couloir étroit ou un portail à faire ouvrir changent l'organisation, et il vaut mieux le savoir avant le départ que le découvrir sur place.

Les documents comptent autant que la logistique. Rassemblez avant le départ le courrier du médecin qui motive le transfert, les comptes-rendus et les examens déjà réalisés, la liste des traitements en cours et la pièce d'identité du patient. L'établissement d'accueil les réclamera à l'arrivée, et leur absence fait perdre un temps qui dépasse souvent celui du trajet lui-même. Lorsque le transfert se fait entre deux structures, il est également préférable que la structure d'accueil ait confirmé qu'elle peut recevoir le patient avant que le départ ne soit organisé.

Un proche peut en général accompagner la personne transférée, ce qui est souvent souhaitable sur un long trajet, en particulier pour une personne âgée ou désorientée. Signalez-le au moment de la réservation plutôt qu'au moment du départ, afin que la place soit prévue.

Pour un transfert programmé, réservez à l'avance : cela laisse le temps d'organiser le trajet en fonction de l'heure d'arrivée souhaitée. Ce service ne se substitue pas aux secours d'urgence : si la situation met en jeu le pronostic vital, contactez directement les services d'urgence, qui disposent des moyens adaptés à une intervention immédiate. Le tarif dépend de la distance et des conditions du transfert, et il est annoncé avant le départ.`,
  },
  {
    slug: "transport-medicalise",
    name: "Transport médicalisé",
    shortDescription: "Transport d'un patient vers ou depuis un établissement de santé.",
    geoMultiplied: false,
    intro:
      "Le transport médicalisé permet d'acheminer un patient vers un établissement de santé, ou de le ramener à son domicile. Il se réserve par téléphone, en précisant l'état de la personne, la destination, et les conditions adaptées nécessaires.",
    body: `Le transport médicalisé répond à un besoin distinct de la consultation à domicile : il ne s'agit pas de faire venir un médecin, mais de déplacer un patient qui ne peut pas être transporté dans un véhicule ordinaire. Les motifs les plus fréquents sont le trajet vers un examen ou une intervention programmée, le retour au domicile après une hospitalisation, et le transfert entre deux établissements.

Le transport se fait avec nos ambulances : un ambulancier formé, un infirmier qui peut accompagner le patient et, sur demande, l'un de nos médecins. Équipement de l'ambulance médicalisée : ${frList(ambulanceFleet.medicalised.fr)}. Nos ${ambulanceFleet.vehicles} véhicules partent du centre-ville de Casablanca et de Dar Bouazza.

Au moment de l'appel, plusieurs éléments sont demandés : l'adresse de départ et la destination, l'état général de la personne à transporter, si elle peut se déplacer seule ou non, et s'il existe des contraintes d'accès au domicile — un étage sans ascenseur, un couloir étroit, un portail à faire ouvrir. Ces informations déterminent la manière dont le transport est organisé, et les donner précisément dès l'appel évite des difficultés à l'arrivée.

Pour un transfert programmé — un examen à une heure fixe, une sortie d'hospitalisation prévue — mieux vaut réserver à l'avance plutôt que le jour même. Cela laisse le temps d'organiser le trajet en fonction de l'heure de rendez-vous et de la circulation, qui reste un facteur réel dans les grandes villes marocaines. Un transport non programmé reste possible, mais l'organisation se fait alors dans le temps disponible, et le délai annoncé dépend de l'heure et du trajet demandé.

Il est utile de rassembler avant le départ les documents que l'établissement de destination va réclamer : la convocation ou le courrier du médecin qui motive le déplacement, les comptes-rendus et examens antérieurs, la liste des traitements en cours, et la pièce d'identité de la personne transportée. Rien de tout cela ne conditionne le transport lui-même, mais leur absence fait perdre du temps à l'arrivée, parfois davantage que le trajet.

Un proche peut en général accompagner la personne transportée, ce qui est souvent souhaitable quand elle est âgée, désorientée, ou simplement inquiète à l'idée du déplacement. Signalez-le au moment de la réservation plutôt qu'au départ, afin que la place soit prévue.

Le retour à domicile après une hospitalisation mérite une remarque particulière : c'est le moment où l'accès au logement pose le plus de difficultés, parce que la personne rentre souvent moins autonome qu'elle n'est partie. Un étage sans ascenseur, un escalier étroit ou une entrée en pente changent l'organisation du trajet, et le savoir à l'avance vaut mieux que le découvrir sur place.

Le tarif dépend de la distance et des conditions du transport ; il est annoncé avant le départ. Ce service ne se substitue pas aux secours d'urgence : si la situation met en jeu le pronostic vital, il faut contacter directement les services d'urgence, qui disposent des moyens adaptés à une intervention immédiate.`,
  },
  {
    slug: "suivi-medical-personnalise",
    name: "Suivi médical personnalisé",
    shortDescription: "Visites régulières à domicile pour un suivi dans la durée.",
    geoMultiplied: false,
    intro:
      "Le suivi personnalisé consiste en des visites médicales régulières à domicile plutôt qu'une intervention isolée. Il s'adresse aux personnes dont l'état demande un contrôle dans la durée et pour qui chaque déplacement en cabinet représente une difficulté.",
    body: `La plupart des appels à un médecin à domicile concernent un épisode ponctuel : une fièvre, une douleur, un certificat à obtenir. Le suivi personnalisé répond à un besoin différent — celui d'un contrôle médical qui se répète dans le temps, organisé à l'avance plutôt que déclenché dans l'urgence.

Il concerne typiquement les personnes âgées vivant à domicile, les patients porteurs d'une maladie chronique déjà diagnostiquée et suivie, et les personnes en convalescence après une hospitalisation. Dans ces situations, le facteur limitant n'est pas l'accès à un médecin mais la répétition du déplacement : un contrôle mensuel devient contraignant quand chaque trajet demande d'organiser un accompagnement.

Concrètement, le suivi prend la forme de visites planifiées à une fréquence convenue avec le médecin selon l'état de la personne. À chaque passage, il procède à l'examen clinique, fait le point sur les traitements en cours et sur leur tolérance, et adapte si nécessaire — ou oriente vers un spécialiste ou un examen complémentaire lorsque la situation le justifie. Voir la personne dans son cadre de vie apporte des informations qu'une consultation en cabinet ne donne pas : l'autonomie réelle au quotidien, l'organisation du logement, la présence ou non d'un aidant.

Pour que chaque visite serve à quelque chose, il vaut mieux que les documents utiles soient réunis une fois pour toutes plutôt que cherchés à chaque passage : ordonnances en cours, comptes-rendus d'hospitalisation, résultats d'analyses ou d'imagerie récents, carnet de suivi si la personne en tient un. Un classeur ou une pochette laissée au même endroit fait gagner du temps à chaque fois et évite les oublis.

Lorsqu'un aidant familial est présent — un conjoint, un enfant, une personne employée à domicile — sa présence pendant la visite est utile. C'est souvent lui qui observe au quotidien ce que la personne ne signale pas spontanément : une fatigue nouvelle, un appétit qui baisse, un traitement pris de façon irrégulière. Ces observations comptent dans l'évaluation, et le médecin peut aussi lui expliquer directement ce qui est attendu jusqu'à la visite suivante.

Le suivi à domicile ne remplace pas le médecin traitant lorsqu'il y en a un, ni les rendez-vous spécialisés déjà en place ; il s'y ajoute, et un compte-rendu peut être transmis pour que chacun dispose de la même information. Il ne remplace pas non plus une prise en charge d'urgence : entre deux visites, si l'état de la personne se dégrade, il faut appeler sans attendre le passage prévu.

La fréquence des visites et le tarif applicable sont convenus avant la mise en place du suivi, de sorte que rien ne soit découvert en cours de route.`,
  },
];

/**
 * `geoMultiplied` is DERIVED, never written by hand.
 *
 * It used to be a literal on each entry, and it drifted: GEO_MULTIPLIED_SERVICE_SLUGS
 * gained "ambulance" so /ambulance/casablanca and /ambulance/rabat were
 * generated and rendered, while services[].geoMultiplied still said false — so
 * the sitemap never listed them. Two real pages that Google had no way to
 * find. This is the same failure that once left the Rabat quartier pages in
 * the sitemap but ungenerated, in the opposite direction.
 *
 * One list decides, everything else reads from it.
 */
export const services: Service[] = SERVICE_ENTRIES.map((s) => ({
  ...s,
  geoMultiplied: GEO_MULTIPLIED_SERVICE_SLUGS.includes(s.slug),
}));
