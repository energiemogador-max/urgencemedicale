import type { TranslationPart } from "../types";
import { ambulanceFleet, enList } from "../../ambulance";
import { nurseVisit } from "../../nurse-visit";

/** English service x city pages (/en/{service}/{city}). */
export const serviceCities: TranslationPart = {
  serviceCities: {
    "soins-infirmiers-a-domicile/casablanca": {
      intro:
        `A home nurse in Casablanca for an injection or a wound dressing, from ${nurseVisit.amountMad} MAD, or for an infusion, on prescription. The nurse comes at the agreed time, once or every day. The exact amount is given on the phone, before the first visit.`,
      body: `**What a nurse does at your home**

The nurse carries out what the prescription says, without changing any of it:

- injections, a single one or a series over several days;
- infusions: setting up, then monitoring;
- dressings after an operation or for a wound to follow, changed as often as prescribed;
- vital signs: blood pressure, temperature, oxygen saturation;
- support with a treatment, so that it is taken as the doctor intended.

No prescription yet? A [doctor can come to your home in Casablanca](/en/medecin-a-domicile/casablanca) first, examine the person and write one. For lab work, see [blood tests at home](/en/prise-de-sang-domicile/casablanca).

**Injections, dressings, infusions: what to plan for**

A daily injection for a week means seven round trips. Depending on whether you live in Ain Sebaâ, Sidi Maarouf or Hay Hassani, each one can take an hour at peak times: the nurse who comes to you removes that journey.

A dressing after an operation is mostly about regularity. Keep the discharge prescription or the surgical report to hand: the nurse works from it, and flags anything that needs the doctor's opinion.

An infusion has to be prepared. The prescribed product and equipment must be available, the time agreed, and the person settled comfortably for the whole duration. Describe the prescription on the phone: you are told what to get ready before the first visit.

**In every neighbourhood of Casablanca**

The nurse travels across the whole city, from the centre to the furthest districts. Access matters when visits are organised: many buildings have an entry code or a guard, and some older central districts have no lift. Giving the floor, the code and a number you can be reached on when you call avoids losing time at the door, especially when several visits are planned in the week. Around the city, the same service exists in [Bouskoura](/en/soins-infirmiers-a-domicile/bouskoura), [Dar Bouazza](/en/soins-infirmiers-a-domicile/dar-bouazza) and [Mohammedia](/en/soins-infirmiers-a-domicile/mohammedia).

**After a hospital stay**

For a patient leaving a clinic or hospital in the city, home care bridges the gap between discharge and recovery, without a return to the facility for every dressing. [Medical follow-up after hospital](/en/suivi-post-hospitalisation) can be added to it.

If your relative cannot be left alone in the first days, a nurse can also stay at your home instead of visiting: see our [stay-in home nurse](/en/garde-malade-a-domicile) service.

**What a home nurse costs in Casablanca**

- Injection: from ${nurseVisit.amountMad} MAD.
- Wound dressing: from ${nurseVisit.amountMad} MAD.
- Infusion, a series of visits or other care: amount given on the phone, according to the prescription.

Call with the prescription in front of you: you know the price before the first visit, and only then do you confirm.`,
    },
    "soins-infirmiers-a-domicile/rabat": {
      intro:
        "A nurse can carry out at your home in Rabat the care your doctor has prescribed. The administrative capital has a large population of retired people and long-settled families, for whom repeated care at home avoids difficult journeys.",
      body: `In Rabat, requests for home nursing care often come from older people living alone or with a family carer, and from patients convalescing for whom the journey to a practice is the main obstacle. The city is calmer than Casablanca and its roads flow better, but that changes nothing for someone who cannot get down a staircase unaided.

The procedures carried out follow the prescription: injections, infusions, dressings, taking vital signs, supporting a treatment over several days. The prescription is needed, since it is what defines what must be done and how often.

Rabat's residential districts — Agdal, Hassan, Souissi, Yacoub El Mansour — offer varied access, from buildings with a guard to villas set back from the street. Giving the name of the residence and the access arrangements when you call lets the nurse arrive directly, which is particularly useful when a daily visit is planned at a regular time.

Salé, on the other side of the Bouregreg, also comes into it: the two cities are one place to live day to day, but the limited number of bridges can lengthen a journey at peak times.

In Rabat, an injection or a wound dressing at home starts at ${nurseVisit.amountMad} MAD. For an infusion or a series of visits, the fee depends on the prescription: it is given before the first one.`,
    },
    "soins-infirmiers-a-domicile/mohammedia": {
      intro:
        "A nurse comes to your home in Mohammedia to carry out the care your doctor has prescribed — injections, infusions, dressings, vital signs — from the city centre to the residential districts, at times agreed with you.",
      body: `In Mohammedia as elsewhere, the nurse works from a prescription. They carry out what it says — an injection, an infusion to set up and then monitor, a dressing to change, vital signs to record — and stick to it: changing a treatment is for the doctor. No prescription yet? A doctor can first come for a home consultation to write one.

Mohammedia lends itself to regular visits: traffic generally flows better than in Casablanca, and most residential districts can be reached directly, which makes visit times predictable from one day to the next. Many residents work in local industry, around the port and the refinery, or commute to Casablanca: the time of the visit can be agreed around those constraints, within what the prescription requires.

Access to the home varies from district to district, and it is worth describing on the first call. In the centre and in Hassania, many buildings have no lift: for someone who no longer goes down stairs, it is the nurse who comes up. In Al Alia, numbering is not always continuous from one block to the next, and the name of the block saves a search. In the Quartier du Parc, a visible landmark — the street corner, the colour of the gate — is more useful than a number, especially for an evening visit.

Leave the prescription and the latest reports in an agreed place: the nurse checks them before each procedure, and any change to the treatment decided by the doctor must appear there.

In Mohammedia, an injection or a wound dressing at home starts at ${nurseVisit.amountMad} MAD. For other care, the amount is worked out from the prescription and how often visits happen, and you know it before the first one.`,
    },
    "soins-infirmiers-a-domicile/bouskoura": {
      intro:
        "A nurse comes to your home in Bouskoura to carry out the care your doctor has prescribed — injections, infusions, dressings, vital signs — without you having to travel for every procedure.",
      body: `What the nurse does is written on the prescription, and nothing else: injections, infusions set up and then monitored, dressings changed, vital signs recorded, support for a treatment spread over several days. They do not touch the prescription. When there is not one yet, a doctor can come first for a home consultation to write it.

Housing in Bouskoura is largely recent, organised in gated residences with a guard or an entry code. For a single visit that is a detail; for repeated care it is what saves or wastes time every day. On the first call, give the exact name of the residence, the building or villa number and the floor, and let the guard know visits are planned. In Golf City and the Ville Verte, internal roads do not always have a name you can read from the entrance; in the centre, the useful landmarks are more likely to be a square, a mosque or a shop.

Traffic between Mohammed V airport and Casablanca is the timing factor specific to Bouskoura, heavier early in the morning and at the end of the day. When the prescription requires a precise time — an injection in the morning, an infusion to monitor in the evening — that is taken into account when the visit is scheduled, rather than discovered on the way.

Bouskoura has many young families who chose the commune for its greener setting: home care saves having to organise work, children and a journey around every procedure.

Expect to pay from ${nurseVisit.amountMad} MAD for an injection or a wound dressing in Bouskoura. For an infusion or repeated care, the cost varies with the procedures and the number of visits, and is given before the first one.`,
    },
    "soins-infirmiers-a-domicile/dar-bouazza": {
      intro:
        "A nurse comes to your home in Dar Bouazza to carry out the care your doctor has prescribed — injections, infusions, dressings, vital signs. In a commune stretched out along the coast, avoiding a journey for every procedure changes a whole week of treatment.",
      body: `It all starts with the prescription. The nurse carries out what it prescribes — an injection, an infusion and its monitoring, changing a dressing, taking blood pressure or temperature — without changing anything or prescribing anything themselves. If the treatment has not been decided yet, the first step is a home consultation with a doctor.

In Dar Bouazza, the point of this is first of all geography. The commune stretches lengthwise along the coast road, from residence to housing estate, and two addresses in the same area can be far apart. A treatment that needs care every day would otherwise mean a daily journey for a procedure that takes a few minutes.

Repeated visits are worth setting up once and for all. On the first call, give the name of the residence, the point where you leave the main road, the villa or building number, and tell the guard, if there is one, that visits are planned. Several access roads are poorly lit and have no readable name at night: for an evening visit, leaving the outside light on saves hunting for the door.

Many households have moved to the commune recently and do not yet have a regular doctor there, and in summer some of the housing is let by the season. In both cases, keep the prescription and any available reports to hand: they are what says what must be done, and how often.

Visits can be arranged at a regular time, which matters for a treatment whose timing is set by the prescription.

An injection or a wound dressing at home in Dar Bouazza starts at ${nurseVisit.amountMad} MAD. Beyond that, the price takes account of the procedures to be carried out and the number of visits planned; you are told it before the first one begins.`,
    },
    "ambulance/casablanca": {
      intro: `An ambulance in Casablanca from ${ambulanceFleet.fromPrice.amountMad} MAD, 24/7, for urgent calls or booked trips, to a hospital, a clinic or home. The waiting time and the exact fee are given on the phone, before departure.`,
      body: `**A private ambulance in Casablanca, at any hour**

Medical transport answers a specific need: moving someone who cannot travel in an ordinary vehicle. A patient who has to reach an emergency department in the middle of the night, a discharge from hospital with a patient who cannot sit up, a transfer between two facilities for a test, a planned admission, a return home after an operation — these are journeys where lying down, having a trained attendant and an equipped vehicle change everything.

**Standard or medicalised ambulance**

On board, a trained crew. A nurse can travel with the patient, and one of our doctors can ride along on request, for a medicalised transport. Equipment of the medicalised ambulance: ${enList(ambulanceFleet.medicalised.en)}. The fee for a medicalised transport is given on the phone, before departure.

**In every neighbourhood of Casablanca**

Our ${ambulanceFleet.vehicles} ambulances leave from two bases, central Casablanca and Dar Bouazza, and travel across the whole city: in the east, Sidi Bernoussi, Ain Sebaâ, Sidi Moumen, Hay Mohammadi, Roches Noires, Moulay Rachid and Ben M'Sick; in the centre, Maarif, Gauthier, Racine, Bourgogne, Belvédère, Derb Sultan, Sidi Belyout and Mers Sultan; in the south and west, Anfa, Ain Diab, Oasis, Californie, Hay Hassani, Ain Chock, Sidi Othmane, Sidi Maarouf and Beauséjour. Outside the city, the same ambulance serves [Bouskoura](/en/ambulance/bouskoura), [Dar Bouazza](/en/ambulance/dar-bouazza) and [Mohammedia](/en/ambulance/mohammedia).

Casablanca sets its own constraints. The conurbation stretches over tens of kilometres and a journey between Ain Sebaâ and Sidi Maarouf is nothing like the same distance elsewhere in duration. At peak times the route matters as much as the distance, which is why the exact destination is asked for when you call rather than at departure.

**Access to the home: say it when you call**

Access to the home is the other variable. Many buildings in the centre and the older districts have no lift, or one too narrow for a stretcher. Some streets do not allow a vehicle to park at the door. Saying which floor, whether there is a lift, and whether the patient can come down sitting or must be carried, means the right vehicle and team are sent first time.

**What you are asked on the phone**

The useful details when you call are always the same: the full address with the floor, the destination facility, whether the patient can sit up, whether they are on oxygen or have an infusion running, and a number you can be reached on.

**Long distances and the airport**

The ambulance does not stop at the city limits. It also covers transfers to Rabat, Marrakech, Agadir or another city in Morocco, and trips to Mohammed V airport, for a patient catching a flight or arriving in Casablanca. For a long journey, give the arrival address and the time the patient is expected there when you call: the departure is set around both, and the fee is given before leaving.

**How much does an ambulance cost in Casablanca?**

Within Casablanca, an ambulance trip starts at ${ambulanceFleet.fromPrice.amountMad} MAD. The exact fee depends on the distance, whether the patient travels sitting or lying down, the equipment needed during the journey and the access conditions at both addresses. It is given on the phone, before departure, and does not change on arrival.

**In an emergency, day or night**

For an urgent transport, the ambulance leaves at any hour, day or night. Only one situation calls for the emergency services first: a life-threatening one — chest pain, difficulty breathing, loss of consciousness, heavy bleeding, the aftermath of a serious accident. Then call 141 (SAMU) or 15 (Civil Protection) straight away: they have resuscitation equipment and priority on the road.`,
    },
    "ambulance/rabat": {
      intro:
        "An ambulance in Rabat 24/7, urgent calls included, between home and a health facility or between two facilities. The waiting time and the fee are given on the phone, before departure.",
      body: `In Rabat, medical transport often concerns planned situations: an arranged admission, a test at another facility, a return home after a hospital stay, the transfer of an older patient to a follow-up facility. These are journeys that are prepared, and that benefit from being organised in advance rather than on the morning itself. Urgent transport, for its part, is provided at any hour, day or night.

The geography of the area has a practical consequence. Rabat and Salé form one place to live but remain separated by the Bouregreg, and the number of crossings is limited: a journey that is short as the crow flies can require a long detour depending on the hour. For a tired or uncomfortable patient that difference is not theoretical, and it is taken into account in the time given.

The residential districts — Agdal, Souissi, Hassan, Yacoub El Mansour — have very different access, from a villa set back from the street to a building with a guard. As everywhere, what saves time is stating the floor, whether there is a lift and how big it is, and whether the patient can come down unaided.

Transfers between Rabat and Casablanca are frequent, particularly to specialist facilities in the economic capital. That intercity journey is part of the same service and is prepared the same way: exact destination, the patient's condition, any equipment needed during the journey.

For an urgent transport, the ambulance leaves at any hour. In a life-threatening situation, however, call 141 (SAMU) or 15 (Civil Protection) straight away: they have resuscitation equipment.`,
    },
    "ambulance/mohammedia": {
      intro:
        "A 24/7 ambulance from or to Mohammedia, urgent calls included, between home and a health facility or between two facilities, for a patient who cannot use an ordinary vehicle. The waiting time and the fee are given on the phone, before departure.",
      body: `Mohammedia has a particular position for medical transport: the city is on the coast, between Casablanca and Rabat. Depending on the facility involved, the journey stays within Mohammedia or goes to one of the two neighbouring conurbations. That is why the exact destination is asked for when you call: it determines the route, the duration and the fee.

Within the city, traffic generally flows better than in Casablanca, and most residential districts can be reached directly. At weekends and in summer, the beach and the marina draw people and make the seafront area busier at times, which is taken into account for a departure at a fixed hour.

Access to the home is what varies most from district to district. In the centre and in Hassania, many buildings of several floors have no lift, which changes the arrangements entirely when the person has to be brought down lying flat. In Al Alia, blocks look alike and numbering is not always continuous from one to the next. In the Quartier du Parc it is mostly villas with gates, in quiet streets where numbers are not always visible and the lighting is dim at night.

On the phone, give the address with a landmark — the name of the block, a nearby shop, the colour of the gate — the floor and whether there is a lift, the destination facility, the person's condition and, where relevant, any oxygen or infusion under way. Staying reachable while the vehicle is approaching often saves more time than a detailed address.

For an urgent transport, the ambulance leaves at any hour, day or night. Faced with a life-threatening situation, however, call 141 (SAMU) or 15 (Civil Protection) straight away: they have resuscitation equipment and priority on the road.`,
    },
    "ambulance/bouskoura": {
      intro:
        "A 24/7 ambulance from or to Bouskoura, south of Casablanca, urgent calls included, for a patient who has to travel lying down or accompanied: an emergency department, a hospital discharge, a test, a transfer between facilities. The waiting time and the fee are given on the phone, before departure.",
      body: `Bouskoura has grown over a few decades as a residential extension of Casablanca, and several routes cross the commune, between Casablanca and the Nouaceur road. That position leaves room to avoid a congested road, provided the exact destination is known when you call.

The timing factor specific to Bouskoura is the closeness of Mohammed V airport. The roads linking the airport to Casablanca carry particular traffic, heavier early in the morning and at the end of the day. For a scheduled test or an admission at a fixed hour, that is the most concrete reason to book in advance: the departure time is decided around that traffic, not only the distance.

Access to the home depends a great deal on the area. In the Ville Verte the avenues are wide and traffic is never an obstacle, but the gated residences look alike and their internal roads do not always have a name you can read from the entrance. In Golf City the entrance is controlled by a guard and the distances between buildings are long. In the centre, which keeps the character of a small town, the streets are narrower and the vehicle sometimes has to stop several dozen metres from the entrance — which matters when the patient has to be carried.

So that the transport is organised correctly first time, give on the phone the exact name of the residence, the building or villa number, the floor and whether there is a lift, the destination facility, and the person's condition: whether they can sit up, whether they are on oxygen or have an infusion. When the residence has a guard, tell them the vehicle is coming: the minute saved at the barrier is often what counts most.

For an urgent transport, the ambulance leaves at any hour, day or night. Faced with a life-threatening situation, however, call 141 (SAMU) or 15 (Civil Protection) straight away: they have resuscitation equipment and priority on the road.`,
    },
    "ambulance/dar-bouazza": {
      intro:
        "A 24/7 ambulance from or to Dar Bouazza, urgent calls included, for a patient who cannot use an ordinary vehicle: an emergency department, a hospital discharge, a scheduled test, a transfer between two facilities. The waiting time and the fee are given on the phone, before departure.",
      body: `Dar Bouazza has a geography that matters for medical transport. The commune is not organised around a single centre: it stretches along the coast road from Casablanca to El Jadida, in a succession of residences, villas and housing estates. Two addresses carrying the same area name can therefore be a long way apart, which is why you are asked on the phone not only for the address but for the exact point at which to leave the main road.

The direction of travel and the hour genuinely change the duration. The coast road gets busy in summer when people leave the beach, while it flows freely the rest of the year. For an appointment at a fixed hour or a scheduled admission, booking in advance means the departure can be set accordingly rather than the traffic being discovered on the way.

The last kilometre is often the real difficulty. Many residences have a guard or an entry code, some access roads are narrow and poorly lit at night, and in the centre several streets do not allow a vehicle to stop at the door. For someone carried lying down, it also matters whether the home has an upper floor, whether there is a lift, and where a stretcher can pass: many houses in the centre have an upper floor and no lift. Telling the guard, leaving the outside light on and staying reachable while the vehicle approaches save more time than a finely detailed address.

When you call, have ready the address with the name of the residence, the destination facility, the person's condition — can they sit up, are they on oxygen or is an infusion running — and a number you can be reached on. Keep to hand as well the letter explaining the journey and any recent reports: the receiving facility will ask for them.

For an urgent transport, the ambulance leaves at any hour, day or night. Faced with a life-threatening situation, a serious accident or a loss of consciousness, however, call 141 (SAMU) or 15 (Civil Protection) straight away: they have resuscitation equipment and priority on the road.`,
    },
  },
};
