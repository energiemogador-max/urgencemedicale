import type { TranslationPart } from "../types";
import { business } from "../../business";
import { dayPriceMad } from "../../pricing";

/** "10 à 15" as English writes it, like `range` in src/lib/dictionaries.ts. */
const arrival = business.defaultResponseTimeMinutes.replace(" à ", " to ");

/** English city hub pages (/en/medecin-a-domicile/{city}). */
export const cities: TranslationPart = {
  cities: {
    casablanca: {
      name: "Casablanca",
      region: "Casablanca-Settat",
      intro: `A doctor at your home in Casablanca, 24/7, from ${dayPriceMad} MAD. They arrive in ${arrival} minutes, examine, treat and write the prescription on the spot. The arrival time and the fee are confirmed on the phone, before you approve the visit.`,
      body: `**How to get a doctor to your home in Casablanca**

One call is enough, day or night. You give the address, the floor and what is wrong. You are told straight away how long it will take and what it will cost, and you confirm or not. The doctor then calls you before arriving, for the door code or the guard.

You do not need to be an existing patient: every visit is a full consultation, with a written report to pass on to your regular doctor if you have one.

**What the doctor does on the spot**

- a full clinical examination, with your treatments and latest results to hand;
- a treatment or a prescription, depending on what they find;
- a [medical certificate](/en/certificat-medical) after the examination, if your condition justifies it;
- a signed claim form (feuille de soins) for your health insurer;
- a referral to a specialist, a test or a hospital department when home is not enough.

People mostly call for a fever, pain, an infection, feeling faint, a [child with a fever at night](/en/fievre-enfant-nuit/casablanca) or an older person who can no longer go out. An [ECG](/en/ecg-domicile/casablanca) and a [blood test](/en/prise-de-sang-domicile/casablanca) can also be done at home, and a [nurse](/en/soins-infirmiers-a-domicile/casablanca) can come afterwards for the prescribed care, or [stay with the patient](/en/garde-malade-a-domicile).

**A doctor you can check before you open the door**

Every doctor is named on the [Our doctors](/en/nos-medecins) page, with their specialty, the languages they speak and their registration number at the Ordre National des Médecins. Ask for the name on the phone: it takes a minute to check.

**In every neighbourhood, depending on the hour**

Casablanca is large, and the hour matters more than the distance. Boulevard Zerktouni, the approaches to the Corniche and the city centre slow down at peak times, as they do on some weekends around the shopping areas and the seafront. At night the same journeys are often faster. The arrival time you are given takes that into account.

An older building with no lift, a residence with a guard, a villa set back from the street: access changes from one neighbourhood to the next. Give the floor, the entry code and a number you can be reached on when you call; that is where the most time is saved. The neighbourhoods listed below each have their own page, with their landmarks.

**When to call 141 or 15 first**

Chest pain, difficulty breathing, loss of consciousness, heavy bleeding, a serious accident: call 141 (SAMU) or 15 (Civil Protection) straight away. A home visit is for what cannot wait until tomorrow, not for what cannot wait ten minutes.`,
    },
    rabat: {
      name: "Rabat",
      region: "Rabat-Salé-Kénitra",
      intro:
        "Getting a doctor to your home in Rabat is possible at any hour, day or night, in the central districts as well as on the outskirts. As Morocco's administrative and political capital, Rabat generally has lighter traffic than Casablanca, which works in favour of steady arrival times from one end of the city to the other.",
      body: `Rabat is Morocco's administrative and political capital, home to the ministries, Parliament and many embassies. The city is laid out around wide avenues and clearly defined residential districts, with a large population of civil servants and families settled for the long term, which gives Rabat a calmer urban rhythm than the economic capital.

Rabat is built at the mouth of the Bouregreg river, which separates it from Salé, its twin city on the other bank. That layout means the doctor needs to know exactly which side of the river your address is on: the two cities are close as the crow flies but linked by a limited number of bridges and a tram line, which can lengthen the journey at peak times.

Traffic in Rabat is generally lighter than in Casablanca, although some roads around the city centre and the ministries can slow during the day. Outlying residential districts, often low-rise, are usually easier to reach than a dense block in the centre, which makes the doctor's arrival simpler in the evening or at night.

Rabat has several well-known districts — Agdal, Hassan, Yacoub El Mansour, Souissi — each with its own residential character: apartment blocks in some areas, villas and more spacious residences in others. The service is for anyone living in one of those districts or in the wider urban area, whether a long-standing resident, a civil servant recently posted to the capital, or a member of the large diplomatic community in Rabat.

The doctor who travels to you in Rabat is, in every case, registered with the Ordre National des Médecins. They confirm the address by phone before setting off, and give the fee for the visit on that call — so you know what to expect before they are even on the way.`,
    },
    mohammedia: {
      name: "Mohammedia",
      region: "Casablanca-Settat",
      intro:
        "A doctor can come and examine you at home in Mohammedia, day and night, across the residential districts, the port area and the seafront. A coastal city between Casablanca and Rabat, Mohammedia combines industrial and port activity with a seaside character, and its traffic is generally calmer than that of its large neighbour.",
      body: `Mohammedia sits on the coast between Casablanca and Rabat, and has two faces: a long-standing industrial and port activity on one side, and the character of a seaside town on the other, with a beach and a marina that people from across the region enjoy at weekends. That double identity shows in how the city is organised, between quiet residential districts and busier areas near the port.

Mohammedia is modest in size compared with Casablanca, which generally means lighter traffic, including at the hours when Casablanca's main roads are congested. Most residential districts can be reached directly by car, which makes the doctor's journey easier at any hour of the day or night.

Mohammedia draws more people at weekends and in summer because of its beach and marina, which can make traffic near the seafront heavier at times. The doctor takes that into account when adjusting the arrival time, depending on the period and the district.

Many people in Mohammedia work in local industry, around the refinery and the port, or commute to Casablanca, which gives the city a stable residential character, with families often settled for years. The service is as much for those long-standing residents as for newcomers drawn by the quieter setting, only minutes from Casablanca and its bustle.

The doctor who travels to Mohammedia is, in every case, registered with the Ordre National des Médecins. They call before arriving to confirm the address, and give the fee for the visit on that call, before you confirm the appointment.`,
    },
    bouskoura: {
      name: "Bouskoura",
      region: "Casablanca-Settat",
      intro:
        "A home doctor comes to Bouskoura day and night, weekends and public holidays included, to the residences and housing estates of this fast-growing town south of Casablanca. Bouskoura has urbanised quickly in recent years, with many new residential developments and a location right next to Mohammed V airport.",
      body: `Bouskoura has grown as a residential extension south of Casablanca, driven by the construction of many housing estates and gated residences over the past two decades. The commune is also known for its forest, a green space people from across the Casablanca region enjoy, and for the several golf courses nearby.

Bouskoura's closeness to Mohammed V international airport means a particular kind of traffic passes through, especially on the roads linking the airport to Casablanca. The doctor takes that into account when estimating the arrival time, particularly at the hours when that traffic is heaviest, early in the morning and at the end of the day.

Housing in Bouskoura is mostly recent, with secure residences that have entry codes or a guard, which means the doctor often needs an access code or has to be announced to a guard before arriving. Giving those details on the call saves time on arrival.

Bouskoura's population is largely made up of young families who chose a greener, more spacious setting than central Casablanca while staying right beside the conurbation. Many of these households do not yet have a regular doctor in the commune itself, which makes a home-visit service particularly useful, especially in the evening and at weekends when local practices are closed or already full. Its closeness to the airport and the neighbouring business zones also makes Bouskoura a place people pass through on work trips, and they can use this service too.

The doctor who travels to Bouskoura is registered with the Ordre National des Médecins. They call before arriving to confirm the address and how to get into your residence, and the fee is given on that call, before anything is confirmed.`,
    },
    "dar-bouazza": {
      name: "Dar Bouazza",
      region: "Casablanca-Settat",
      intro:
        "In Dar Bouazza a home doctor travels at any hour, along this fast-growing coastal area south-west of Casablanca. Dar Bouazza has seen rapid residential development in recent years, with many villas and residences built along the coast road linking Casablanca to El Jadida.",
      body: `Dar Bouazza has turned into a sought-after residential area on the coast south-west of Casablanca, driven by the construction of many villas and residences along the shore. That development happened gradually, along a relatively stretched-out axis following the road from Casablanca to El Jadida, which gives the area an unusual geography, more linear than that of a conventional urban district.

That stretched layout means two addresses in Dar Bouazza can be a long way apart even though they carry the same area name. So it helps to give clear landmarks — an estate, a residence, a nearby road — so the doctor can quickly place the right spot along the coast.

Many residences in Dar Bouazza are secured, with a guard or an entry code, as is often the case in recent residential developments on the edge of Casablanca. The doctor usually asks for those access details by phone before setting off, so as not to lose time on arrival.

Many households in Dar Bouazza have moved in recently, drawn by the seaside setting and the relative calm compared with central Casablanca. Those recent arrivals do not always have a regular doctor locally yet, which makes the service particularly useful outside ordinary practice hours, especially for families with young children and for older people. The area keeps spreading along the coast, with new developments added every year to those already built.

The doctor who travels to Dar Bouazza is registered with the Ordre National des Médecins. They confirm the address and access arrangements with you by phone before arriving, and the fee for the visit is given on that call, before anything is confirmed.`,
    },
  },
};
