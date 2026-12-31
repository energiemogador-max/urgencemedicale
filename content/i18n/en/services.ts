import type { TranslationPart } from "../types";
import { ambulanceFleet, enList } from "../../ambulance";
import { nurseVisit } from "../../nurse-visit";
import { stayInNurse } from "../../stay-in-nurse";

/** English service pages (/en/{service}). */
export const services: TranslationPart = {
  services: {
    ambulance: {
      name: "Ambulance and medical transport",
      shortDescription: "Ambulance service and road medical transport, to or from a health facility.",
      intro:
        "A 24/7 ambulance, urgent calls and nights included, for someone whose condition does not allow an ordinary vehicle — to a hospital or clinic emergency department, between two facilities, or home again. Requests are made by phone, and the waiting time is given before departure.",
      body: `Our ambulance runs 24/7, urgent calls included: day or night, at weekends and on public holidays, one call is enough for a vehicle to leave, and the waiting time is given on the phone according to the hour and the destination.

Our ${ambulanceFleet.vehicles} ambulances leave from two bases, central Casablanca and Dar Bouazza. They cover trips within the city as well as long distances: Rabat, Marrakech, Agadir or Mohammed V airport. On board, a trained crew; a nurse can travel with the patient, and one of our doctors can make the journey on request. Equipment of the medicalised ambulance: ${enList(ambulanceFleet.medicalised.en)}.

The ambulance carries someone who cannot travel in an ordinary vehicle, whether the journey is pressing or planned: a patient who has to get to a hospital or clinic emergency department, an older person who has fallen and cannot get up, an urgent transfer between two facilities, but also a test at a set time, a return home after a hospital stay, or a transfer to a clinic with equipment the first one does not have. The journey is by road, within Morocco.

Only one situation calls for the public emergency services first: a life-threatening emergency. If someone is no longer breathing normally, has lost consciousness, is bleeding heavily or has just had a serious accident, call 141 (SAMU) or 15 (Civil Protection) straight away: their teams have the resuscitation equipment and the priority on the road that are needed.

When you call, you are asked for the address or facility you are leaving from, the exact destination, the person's general condition, whether they can walk or sit up, and the access conditions at both ends. That last point matters more than people think: a floor with no lift, a narrow staircase, a street where a vehicle cannot stop change how the transport is organised entirely, and it is better to know beforehand.

Have the documents ready before the vehicle arrives: the letter or appointment notice that explains the journey, any reports and tests already done, the list of current treatments, and the patient's identity document. The receiving facility will ask for them, and not having them often costs more time than the journey itself. For a transfer between two facilities, also make sure the receiving one has confirmed it can take the patient.

A relative can usually travel with the person. That is often a good idea, particularly for someone elderly, disoriented or anxious about the journey — say so when booking rather than at the moment of departure, so that the seat is planned for.

For scheduled transport — a test at a set time, a discharge from hospital that is already arranged — book in advance: that allows the departure to be set around the appointment time and the traffic, which is a real factor in Casablanca as it is on the roads between the main cities. In an emergency, call directly, at any hour: the waiting time is given on the phone according to the hour and the destination. The fee depends on the distance and the conditions of the journey; it is given before departure.

**How much does a private ambulance cost?**

Within Casablanca, a trip starts at ${ambulanceFleet.fromPrice.amountMad} MAD. Beyond that there is no single fee, and a price given without knowing the journey would mean nothing. What a medical transport costs depends on a few specific things, which are exactly what you are asked on the phone: the distance between the starting point and the destination, the type of transport — patient sitting or lying down, standard or medically equipped — the equipment needed during the journey, such as oxygen or an infusion already running, and the access conditions at both ends, which change how the transport is organised.

Once those are known, the fee is given before departure, so that nothing is discovered on arrival. If a return journey is planned — after a test, for example — ask for the outward and return amounts together, before you confirm.`,
    },
    "soins-infirmiers-a-domicile": {
      name: "Home nursing care",
      shortDescription: `A nurse at your home, on prescription: injection or wound dressing from ${nurseVisit.amountMad} MAD, infusions, follow-up.`,
      intro: `A nurse comes to your home to carry out the care your doctor has prescribed, with no trip to a practice or a clinic. An injection or a wound dressing at home starts at ${nurseVisit.amountMad} MAD. That is useful for care repeated over several days, or for someone who finds travelling difficult.`,
      body: `**What does a nurse do at home?**

Home nursing care covers the everyday procedures a nurse carries out on a doctor's prescription: injections, setting up and monitoring an infusion, dressings and changes of dressings, taking vital signs, help with keeping to a treatment. The nurse works from the prescription written by the doctor — they do not prescribe themselves and do not change a treatment that is under way.

**How much does a home nurse cost?**

- An injection: from ${nurseVisit.amountMad} MAD.
- A wound dressing: from ${nurseVisit.amountMad} MAD.
- An infusion, several visits or other care: the amount is worked out with you on the phone.

Read us the prescription when you call: it sets the care and the number of visits, and so the price. You know the amount before the first visit, and nothing starts without your agreement.

**Who is it for?**

This kind of care is above all for situations where travelling is the real obstacle: an older person with reduced mobility, a patient convalescing after a hospital stay, someone laid up by a fracture or an operation, or simply a treatment that needs a daily visit for several days. Having the nurse come then avoids a repeated round trip which, over a week of care, becomes a disproportionate burden.

If the person cannot be left alone between two visits, a nurse can also stay with them: see our [stay-in home nurse](/en/garde-malade-a-domicile) service.

**Arranging the visits**

How it works is simple. You call and say what care has been prescribed and where you are; the prescription is needed, because it determines what is to be done. The nurse confirms the visit and comes with the necessary equipment. At each visit they write down what was done, which keeps things continuous if several visits are planned or if another professional takes over.

A few things prepared in advance make the visit smoother. The prescription should be available, along with the products or devices it prescribes when they have already been collected from the pharmacy. It helps to have the hospital discharge report to hand, if there was one, and the list of other treatments the person is taking. A well-lit place where the person can settle comfortably — a bed, an armchair, a table within reach — is enough in most cases; no special arrangement is needed.

When several visits are planned, the time is agreed at the first one so that it fits the household's routine rather than disrupting it. That matters for long treatments: care booked at an inconvenient hour ends up being missed, and irregularity is precisely what a home visit is supposed to prevent.

**What the nurse does not replace**

Home care does not replace the medical consultation that prescribed it, nor follow-up by the regular doctor. If the person's condition changes during the course of care, it is the doctor who should be asked to reassess the situation — the nurse can flag it, but the medical decision is the doctor's.

In a life-threatening emergency this service is not the right answer: call 141 (SAMU) or 15 (Civil Protection) directly.`,
    },
    "garde-malade-a-domicile": {
      name: "Stay-in home nurse",
      shortDescription: "A nurse stays with your relative at home: by day, by night or 24/7.",
      intro: `A nurse stays with your relative at home, instead of coming and going: by day, by night, or 24/7 with nurses taking turns. The nurse watches over them, carries out the prescribed care and tells the doctor if something changes. In Casablanca, from ${stayInNurse.day.amountMad} MAD for a day of ${stayInNurse.day.hours} hours and ${stayInNurse.night.amountMad} MAD for a night of ${stayInNurse.night.hours} hours.`,
      body: `**A nurse who stays, not a short visit**

A [home nurse](/en/soins-infirmiers-a-domicile) comes for a specific procedure, then leaves. A stay-in nurse, known in Morocco as a garde-malade, remains: they are in the home for the whole time agreed, close to the patient. With us, that person is a nurse. You can sleep, work or go out without leaving your relative alone.

**By day, by night or 24/7**

- By day: ${stayInNurse.day.hours} hours, while the family is at work.
- By night: ${stayInNurse.night.hours} hours, so the house can sleep while a nurse keeps watch.
- Day and night: several nurses take turns, because one person cannot stay alert for 24 hours in a row.

One night after an operation, a few days, several weeks: tell us how long you need. Call as soon as you know the date, above all for day-and-night care, because the shifts have to be arranged in advance. We confirm on the phone that a nurse is available.

**The fee**

In Casablanca, a nurse who stays costs from:

- ${stayInNurse.day.amountMad} MAD for a day of ${stayInNurse.day.hours} hours;
- ${stayInNurse.night.amountMad} MAD for a night of ${stayInNurse.night.hours} hours.

The exact amount depends on the care needed, the hours and how long it lasts. For day-and-night care, several weeks or another city, it is worked out with you on the phone. Either way you know it before the first day, and nothing starts without your agreement. Ask for the total over the whole period, not only for one day: that is the figure that matters to a family.

You will find cheaper carers. Before comparing, ask who is coming: in Morocco a garde-malade is often a home helper, who keeps the person company and helps with meals but gives no injections, infusions or dressings. With us, it is a nurse.

**Who is it for?**

- an older person who can no longer be left alone;
- a patient coming home from a clinic or hospital after an operation;
- someone who is bedridden or very weak;
- a treatment that needs several procedures in the same day;
- an exhausted family that needs someone to take over.

Not sure whether you need someone to stay or just a visit? Describe the situation on the phone and we talk it through with you.

**What the nurse does**

- stays close to the patient and watches how they are doing;
- carries out the prescribed care: injections, infusions, dressings;
- takes the vital signs: blood pressure, temperature, oxygen saturation;
- makes sure the treatment is taken on time;
- writes down what was done and what was noticed, for the family and for the doctor.

The nurse follows the prescription and does not change it. If the patient's condition changes, the decision belongs to the [doctor](/en/nos-medecins), and a home visit or [regular follow-up](/en/suivi-medical-personnalise) can be arranged.

Washing, meals, help getting up: tell us on the phone what your relative needs from day to day. You are told what is included before anything starts.

**How to arrange a stay-in nurse in Casablanca, Rabat or Mohammedia**

A nurse can stay at your home in Casablanca, Rabat, Mohammedia, Bouskoura and Dar Bouazza. Everything is settled on the phone. Have ready:

- the patient's age and what has changed recently;
- what they can still do alone: getting up, walking, eating, going to the toilet;
- the current prescription and, if there is one, the discharge report;
- the hours you want, and for how long;
- the address, the floor and how to get in.

You are then told whether a nurse is available at the hours you want, and for what fee.

**Getting the home ready**

A few minutes are enough: a chair or an armchair near the bed, a soft light, a clean table for the equipment. Put the prescription, the medicines, the latest results and the family's phone numbers in one place.

Take a moment to talk about the person too: their habits, what worries them, the language they prefer, when they eat. For someone elderly or disoriented, those details make a stranger in the house easier to accept.

**Stay-in nurse, visiting nurse or hospital-at-home?**

- One procedure and that is all: a [nurse who visits](/en/soins-infirmiers-a-domicile/casablanca), from ${nurseVisit.amountMad} MAD for an injection or a wound dressing.
- Someone who cannot be left alone: a nurse who stays.
- Heavier care over several days or weeks, decided and followed by a doctor: [hospital-at-home](/en/hospitalisation-a-domicile).

You can move from one to another. After an operation, for example, someone staying for the first days often gives way to short visits once the patient is better.

**What a stay-in nurse does not replace**

They do not replace the doctor or the emergency services. Chest pain, difficulty breathing, loss of consciousness, heavy bleeding: call 141 (SAMU) or 15 (Civil Protection) straight away.`,
    },
    "oxygenotherapie-a-domicile": {
      name: "Home oxygen therapy",
      shortDescription: "Setting up and following up oxygen treatment at the patient's home, equipment supplied.",
      intro:
        "Home oxygen therapy lets a patient follow at home the oxygen treatment their doctor has prescribed, without staying in hospital for that reason alone. We supply the equipment, install it and handle the follow-up.",
      body: `Oxygen therapy is prescribed when a patient needs more oxygen than the surrounding air provides. It is the doctor who decides it is needed, sets the flow rate and the daily duration, and decides whether the treatment continues or stops. The home service's role is to make that prescription workable at the patient's home: bring the equipment, install it, explain how it is used, and come back as often as the follow-up requires.

It starts with the prescription. It is essential, because it determines what is installed and at what setting. At the first visit the equipment is set up in the part of the home that suits best: usually near where the person spends most of their time, with an accessible power socket and enough space around the device. How it works is explained to the patient and, where there is one, to the carer living with them: switching on, switching off, what to watch for, and who to call if in doubt.

The follow-up matters as much as the installation. Oxygen treatment runs over time, and a person's condition can change in either direction. The visits check that the equipment is working as intended and that the treatment is being followed as prescribed, and flag to the doctor anything that deserves review. Any change to the flow rate or the schedule is for the prescribing doctor, never for the service that installs it.

A few practical points prevent trouble. Oxygen requires strict precautions around fire: no flame, no cigarette, no heat source near the device or the patient while it is being given. Those instructions are explained at installation, and it is better that the whole household knows them, not only the patient. Access to the home matters too: give the floor, whether there is a lift and how wide the approaches are when you call, since equipment has to be brought inside.

A power cut is worth planning for when the treatment depends on an electrical device. Raise it at installation rather than when the problem arises: what to do depends on the prescription and the patient's condition, and it is for the doctor to say. The same goes for a trip or a stay away from home, which is prepared in advance and not the night before.

This service does not replace emergency care. If the person's breathing clearly gets worse, if they become confused or if their condition worries you, contact the emergency services without waiting for the next scheduled visit. The fee depends on the equipment installed and the length of the treatment; it is given before anything is set up, as it is for consultations.`,
    },
    "hospitalisation-a-domicile": {
      name: "Hospital-at-home",
      shortDescription: "Continuous care at home over days or weeks, coordinated between doctor and nurses.",
      intro:
        "Hospital-at-home organises continuous care at the patient's home over several days or weeks. Medical visits, nursing care and monitoring are coordinated over time, instead of a stay in a facility.",
      body: `Hospital-at-home is neither a one-off visit nor simple follow-up. It is care organised over time, where the doctor's visits, the nurse's visits and the monitoring of the patient's condition are planned together and adjusted as the days go on. The patient stays at home, in their own surroundings, with their family around them, while care that would otherwise mean a hospital stay is brought to them.

Setting it up always starts with a medical decision. A doctor assesses whether the situation is suitable: the kind of care needed, how often, how stable the person's condition is, and the conditions at home. Not every situation is suitable, and that initial assessment exists precisely to determine it. It then defines what the programme contains — which care, how often, with what monitoring — and the programme is reviewed regularly rather than fixed once and for all.

In practice, care of this kind combines nursing visits for the prescribed procedures, medical visits for clinical examination and adjusting treatment, and written handovers between everyone involved so that each knows what has been done since the previous visit. That continuity is what makes hospital-at-home different from a series of isolated interventions: it is one record followed over time, not a set of unconnected calls.

The home itself is part of the equation. A place where the person can be settled comfortably, access that works for repeated visits, and preferably a relative present, all weigh on whether it is feasible. The family are not carers and do not take the place of professionals, but their presence changes what is possible, and the doctor takes that into account at the assessment. When no relative can stay, a [stay-in home nurse](/en/garde-malade-a-domicile) can be there instead.

The family are kept informed throughout. The visits are the moment to explain where the patient stands, what is expected before the next visit, and what should prompt a call without waiting. That last point is important: between two visits, if the person's condition gets worse, do not wait for the scheduled time.

This kind of care does not replace the emergency services, and it does not suit every situation. If a transfer to a facility becomes necessary, the doctor arranges it rather than continuing at home. The arrangements, the expected duration and the fee that applies are settled with you before care begins, so that nothing is discovered along the way.`,
    },
    "evacuation-sanitaire": {
      name: "Medical evacuation",
      shortDescription: "Transfer of a patient by road between cities or between health facilities in Morocco.",
      intro:
        "A medical evacuation transfers a patient by road, from one city to another or from one health facility to another, in conditions suited to their condition. Transfers are booked by phone.",
      body: `A medical evacuation answers a specific need: a patient has to be moved a distance their condition does not allow them to cover in an ordinary vehicle. The most common reasons are transfer to a facility that has equipment or a specialty not available locally, bringing a patient closer to their family in another city, and the journey home after care far from home.

These transfers are made by road, within Morocco. That is worth stating, because the distances between Morocco's main cities are real: a journey between Casablanca and Marrakech, Fez or Tangier means several hours on the road, and that duration is one of the things to weigh for a frail patient. It affects the departure time chosen, how breaks are organised, and what needs to be planned for the person's comfort during the journey.

When you call, several pieces of information are asked for: the address or facility you are leaving from, the exact destination, the general condition of the person being transferred, whether they can move unaided, and the access constraints at both ends of the journey. A floor with no lift, a narrow corridor or a gate that has to be opened change the arrangements, and it is better to know before departure than to find out on arrival.

Documents matter as much as logistics. Before departure, gather the doctor's letter explaining the transfer, the reports and tests already carried out, the list of current treatments and the patient's identity document. The receiving facility will ask for them on arrival, and not having them wastes time that often exceeds the journey itself. When the transfer is between two facilities, it is also better for the receiving one to have confirmed it can take the patient before departure is arranged.

A relative can usually travel with the person being transferred, which is often a good idea on a long journey, particularly for someone elderly or disoriented. Say so when booking rather than at the moment of departure, so that the seat is planned for.

For a scheduled transfer, book in advance: that leaves time to organise the journey around the intended arrival time. This service does not take the place of the emergency services: if life is at risk, contact them directly, as they have the means for an immediate response. The fee depends on the distance and the conditions of the transfer, and is given before departure.`,
    },
    "transport-medicalise": {
      name: "Medical transport",
      shortDescription: "Transport of a patient to or from a health facility.",
      intro:
        "Medical transport takes a patient to a health facility, or brings them home, in conditions suited to their condition. It is booked by phone, giving the person's condition and the destination.",
      body: `Medical transport answers a different need from a home consultation: it is not about bringing a doctor to you, but about moving a patient who cannot be carried in an ordinary vehicle. The most frequent reasons are the journey to a scheduled test or procedure, the return home after a hospital stay, and transfer between two facilities.

When you call, several things are asked: the address you are leaving from and the destination, the general condition of the person to be transported, whether they can move unaided, and whether there are access constraints at the home — a floor with no lift, a narrow corridor, a gate that has to be opened. These determine how the transport is organised, and giving them precisely on the call avoids difficulties on arrival.

For a scheduled transfer — a test at a set time, a planned discharge from hospital — it is better to book in advance rather than on the day. That leaves time to organise the journey around the appointment time and the traffic, which is a real factor in Morocco's large cities. Unscheduled transport is still possible, but it is then organised in the time available, and the waiting time given depends on the hour and the journey requested.

It helps to gather, before departure, the documents the receiving facility will ask for: the appointment notice or the doctor's letter explaining the journey, earlier reports and tests, the list of current treatments, and the identity document of the person being transported. None of this affects the transport itself, but not having it wastes time on arrival, sometimes more than the journey.

A relative can usually travel with the person. That is often a good idea, particularly for someone elderly, disoriented or anxious about the journey — say so when booking rather than at the moment of departure, so that the seat is planned for.

For scheduled transport — a test at a set time, a discharge from hospital that is already arranged — book in advance: that allows the departure to be set around the appointment time and the traffic, which is a real factor in Casablanca as on the roads between the main cities. Unscheduled transport is still possible, and the waiting time is given on the phone according to the hour and the destination. The fee depends on the distance and the conditions of the journey; it is given before departure.`,
    },
    "suivi-medical-personnalise": {
      name: "Ongoing medical follow-up",
      shortDescription: "Regular home visits for care that continues over time.",
      intro:
        "Ongoing follow-up means regular medical visits at home rather than a one-off call-out. It is for people whose condition needs checking over time and for whom every journey to a practice is a difficulty.",
      body: `Most calls for a doctor at home concern a single episode: a fever, a pain, a certificate to obtain. Ongoing follow-up answers a different need — a medical check that repeats over time, arranged in advance rather than triggered in a hurry.

It typically concerns older people living at home, patients with a long-term condition already diagnosed and monitored, and people convalescing after a hospital stay. In those situations the limiting factor is not access to a doctor but the repetition of the journey: a monthly check becomes a burden when every trip means arranging someone to come along.

In practice, follow-up takes the form of visits planned at a frequency agreed with the doctor according to the person's condition. At each visit they carry out the clinical examination, review the current treatments and how well they are tolerated, and adjust if necessary — or refer to a specialist or for further tests when the situation calls for it. Seeing the person in their own surroundings gives information a consultation at a practice does not: how independent they really are day to day, how the home is organised, whether a carer is present.

For each visit to be worth something, it is better for the useful documents to be gathered once and for all rather than looked for each time: current prescriptions, hospital discharge reports, recent test or imaging results, a monitoring booklet if the person keeps one. A folder or a wallet left in the same place saves time every visit and prevents things being forgotten.

Where a family carer is present — a spouse, a child, someone employed at home — it helps if they are there during the visit. They are often the one who notices day to day what the person does not mention: new tiredness, a falling appetite, a treatment taken irregularly. Those observations count in the assessment, and the doctor can also explain directly to them what is expected before the next visit.

Follow-up at home does not replace the regular doctor where there is one, nor specialist appointments already in place; it is added to them, and a report can be passed on so that everyone has the same information. Nor does it replace emergency care: between two visits, if the person's condition gets worse, call without waiting for the scheduled visit.

How often the visits happen and the fee that applies are agreed before follow-up starts, so that nothing is discovered along the way.`,
    },
  },
};
