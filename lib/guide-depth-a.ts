/**
 * Depth content for the first five guides: diagnosis table, decision
 * panel, before-you-start identification note, and extra FAQs.
 * Every answer stays consistent with the guide steps, sources, and
 * safety framing in lib/guides.ts. No new numbers are introduced.
 */
import type { GuideDepth } from './guide-depth';

export const guideDepthA: Record<string, GuideDepth> = {
  'fix-a-running-toilet': {
    diagnosis: [
      {
        symptom: 'The tank refills by itself now and then, with no flush.',
        cause: 'Water is leaking past a worn flapper into the bowl.',
        check: 'Run the dye test and watch for color in the bowl.',
        step: 5,
      },
      {
        symptom: 'Water keeps flowing after the tank should be full.',
        cause: 'The water level is set too high and spills into the overflow tube.',
        check: 'Watch one fill cycle and look for water entering the overflow tube.',
        step: 4,
      },
      {
        symptom: 'The running stops when you jiggle the handle.',
        cause: 'The chain is tight, tangled, or caught under the flapper.',
        check: 'Look for slight chain slack with the flapper closed.',
        step: 3,
      },
      {
        symptom: 'You hear a hiss while the tank sits full.',
        cause: 'Water is still moving, often over the overflow tube.',
        check: 'Lift the lid and see whether water runs into the overflow tube.',
        step: 4,
      },
    ],
    decision: {
      question: 'Is the problem only inside the tank?',
      branches: [
        {
          condition: 'The shutoff valve turns, and the floor around the base is dry.',
          action: 'Work through the chain, water level, and flapper checks in this guide.',
          kind: 'do',
        },
        {
          condition: 'The shutoff valve will not turn, leaks, or water is on the floor.',
          action: 'Stop and call a licensed plumber.',
          kind: 'pro',
        },
        {
          condition: 'It still runs after a new flapper and a correct water level.',
          action: 'Call a plumber — the fill valve or flush valve seat may need replacement.',
          kind: 'pro',
        },
      ],
    },
    beforeYouStart: {
      title: 'Before you buy a flapper',
      points: [
        'Identify the exact part first: flappers come in different sizes and styles, so match the old one rather than guessing.',
        'Take the old flapper to the store, or take a clear photo of it and of the waterline mark inside the tank.',
        'Renters: if your lease puts plumbing repairs on the landlord, or the valve or base is leaking, report it instead of opening the tank.',
      ],
    },
    faqs: [
      {
        question: 'How long does the dye test take?',
        answer:
          'Put a few drops of food coloring in the tank and wait 10 minutes without flushing. If color shows up in the bowl, water is leaking past the flapper. Flush right after the test so the color does not stain the tank or bowl.',
      },
      {
        question: 'Why does my toilet hiss when the tank is full?',
        answer:
          'A hiss means water is still moving. Lift the lid: if water runs into the overflow tube, lower the water level so it stops below the top of the tube, at the waterline mark if there is one. If the level is correct and the hiss continues, the fill valve may not be shutting off — that is a job for a licensed plumber.',
      },
    ],
  },
  'unclog-a-sink-drain': {
    diagnosis: [
      {
        symptom: 'The bathroom sink drains slowly and hair shows at the stopper.',
        cause: 'Hair and soap are built up on the stopper and drain opening.',
        check: 'Lift the stopper out and look at what is wrapped around it.',
        step: 1,
      },
      {
        symptom: 'Plunging pushes air around but the water does not move.',
        cause: 'The overflow hole is open, or the plunger cannot seal on the basin.',
        check: 'Cover the overflow slot with a wet rag and use a flat cup plunger.',
        step: 2,
      },
      {
        symptom: 'The sink drains a little, then backs up again.',
        cause: 'The clog sits deeper than the stopper and plunger can reach.',
        check: 'Feed a hand snake in slowly and feel for resistance.',
        step: 3,
      },
      {
        symptom: 'The drain is still slow after plunging and snaking.',
        cause: 'Debris is packed in the curved trap under the sink.',
        check: 'Open the trap over a bucket and look inside it.',
        step: 4,
      },
    ],
    decision: {
      question: 'Is it only this one sink?',
      branches: [
        {
          condition: 'Only this sink is slow and no chemical cleaner has been poured in.',
          action: 'Work in order: clear the stopper, plunge, snake, then clean the trap.',
          kind: 'do',
        },
        {
          condition: 'Several drains are slow, sewage backs up, or you smell strong sewer odor.',
          action: 'Stop and call a licensed plumber — that points to a main line problem.',
          kind: 'pro',
        },
        {
          condition: 'Chemical drain cleaner is already in the drain and it is still blocked.',
          action: 'Do not plunge or snake it; call a plumber and say exactly what you used.',
          kind: 'pro',
        },
      ],
    },
    beforeYouStart: {
      title: 'Before you buy tools or open the trap',
      points: [
        'Identify the right plunger: sinks need a flat cup plunger, not the flange type made for toilets.',
        'Photograph the trap and its nuts under the sink before loosening anything, so you can refit it the same way.',
        'Renters: a single slow sink is usually fine to clear, but several blocked drains or sewage backup go to the landlord or a plumber.',
      ],
    },
    faqs: [
      {
        question: 'Why does my sink gurgle when it drains?',
        answer:
          'Gurgling with slow draining usually means the clog is only partly cleared, so air is forcing its way past it. Repeat the plunging or snaking, and clean the trap if it persists — a clear sink drains freely with no gurgling. If other fixtures gurgle or back up too, stop and call a plumber, because that points beyond this one sink.',
      },
      {
        question: 'Both sinks are slow at the same time. What does that mean?',
        answer:
          'More than one drain blocked at once points to a main line problem, not a simple sink clog. Do not keep plunging and do not add chemical cleaner — call a licensed plumber, or your landlord if you rent.',
      },
    ],
  },
  'unclog-a-toilet': {
    diagnosis: [
      {
        symptom: 'The bowl water rises instead of draining when you flush.',
        cause: 'A clog is blocking the trapway.',
        check: 'Do not flush again; watch whether the level falls on its own.',
        step: 3,
      },
      {
        symptom: 'The plunger splashes and never builds pressure.',
        cause: 'The bowl has too little water, or the plunger has no flange.',
        check: 'Look for a half-full bowl and a flange that fits the drain hole.',
        step: 2,
      },
      {
        symptom: 'Water drains slowly after a round of plunging.',
        cause: 'The clog is loosened but not fully cleared.',
        check: 'Plunge again and pull up sharply to use suction on it.',
        step: 3,
      },
      {
        symptom: 'Several firm plunging rounds change nothing.',
        cause: 'The clog is stubborn, deeper, or a stuck object.',
        check: 'Confirm the water level truly does not move between rounds.',
        step: 5,
      },
    ],
    decision: {
      question: 'Can you control the water, and is it only this toilet?',
      branches: [
        {
          condition: 'The shutoff valve stops the water and no other fixture backs up.',
          action: 'Plunge with a flange plunger, then use a toilet auger if needed.',
          kind: 'do',
        },
        {
          condition: 'Sewage backs up elsewhere, or water leaks around the base.',
          action: 'Stop and call a licensed plumber.',
          kind: 'pro',
        },
        {
          condition: 'Plunging and an auger both fail, or a hard object is stuck out of reach.',
          action: 'Call a plumber rather than forcing tools into the bowl.',
          kind: 'pro',
        },
      ],
    },
    beforeYouStart: {
      title: 'Before you buy a plunger or auger',
      points: [
        'Identify the right tool: a flange plunger for the toilet, and a toilet auger — never a plain drain snake, which can scratch porcelain.',
        'Find and test the shutoff valve behind the toilet before you start, and lay towels around the base.',
        'Renters: clear a simple clog yourself if your lease allows, but report base leaks, sewage backup, or repeat clogs to the landlord.',
      ],
    },
    faqs: [
      {
        question: 'Can I use drain cleaner in a clogged toilet?',
        answer:
          'No. Chemical drain cleaner can damage the porcelain and the wax seal, and it can splash back while you plunge. Use a flange plunger first, then a toilet auger, and call a plumber if both fail.',
      },
      {
        question: 'I dropped an object in the toilet. What should I do?',
        answer:
          'Do not flush. If you can see the object and reach it safely with a gloved hand, lift it out. If a hard object such as a toy, phone, or bottle has gone out of reach, do not force a plunger or auger against it — call a licensed plumber.',
      },
    ],
  },
  'replace-a-shower-head': {
    diagnosis: [
      {
        symptom: 'The old head will not turn by hand.',
        cause: 'Mineral buildup has seized the threaded connection.',
        check: 'Try a cloth-wrapped wrench on the flats while holding the arm steady.',
        step: 1,
      },
      {
        symptom: 'The new head will not seat or seal on the arm.',
        cause: 'Old thread seal tape and buildup are still on the threads.',
        check: 'Look for tape scraps or crust left on the arm threads.',
        step: 2,
      },
      {
        symptom: 'The tape bunches up and shreds as you tighten.',
        cause: 'The tape was wrapped the wrong way around the threads.',
        check: 'Confirm it runs clockwise as you look at the end of the pipe.',
        step: 3,
      },
      {
        symptom: 'It drips at the joint even with fresh tape.',
        cause: 'The washer is missing, crooked, or still in the box.',
        check: 'Unscrew the head and check the washer sits flat inside the connector.',
        step: 4,
      },
    ],
    decision: {
      question: 'Does the shower arm stay still and look sound?',
      branches: [
        {
          condition: 'The arm is firm, the threads are clean and even, and only the head changes.',
          action: 'Swap the head by hand as this guide shows, then test for leaks.',
          kind: 'do',
        },
        {
          condition: 'The arm turns in the wall, feels loose, or you hear water inside the wall.',
          action: 'Stop and call a licensed plumber — a pipe inside the wall may break.',
          kind: 'pro',
        },
        {
          condition: 'Threads are cracked or badly corroded, or water leaks behind the wall plate.',
          action: 'Call a plumber; tape and a new head cannot fix that.',
          kind: 'pro',
        },
      ],
    },
    beforeYouStart: {
      title: 'Before you buy the new head',
      points: [
        'Identify the exact variant: fixed head or handheld with bracket and hose, and whether it seals with a washer, tape, or both.',
        'Photograph the old head and arm connection, check the new head fits a standard shower arm, and keep the receipt until it is leak-free.',
        'Renters: check your lease or ask the landlord before swapping fixtures, and keep the old head so it can go back on.',
      ],
    },
    faqs: [
      {
        question: 'The old shower head is stuck and will not turn. What now?',
        answer:
          'Wrap a cloth around the fitting and use a wrench on the flats of the connector, holding the shower arm steady with your other hand and turning slowly. If the arm itself starts to move where it enters the wall, stop — twisting it can break a pipe inside the wall, and that needs a licensed plumber.',
      },
      {
        question: 'How tight should the new shower head be?',
        answer:
          'Screw it on by hand until it is snug and pointing the way you want. If the instructions allow it, add only a small final turn with a wrench over a cloth. Do not force it — over-tightening can crack the connector, especially a plastic one.',
      },
    ],
  },
  'patch-a-small-hole-in-drywall': {
    diagnosis: [
      {
        symptom: 'A nail hole, dent, or hairline crack marks the wall.',
        cause: 'The damage is small and at the surface only.',
        check: 'Confirm the area is clean, dry, and firm around the edges.',
        step: 2,
      },
      {
        symptom: 'Compound sags or cracks in a hole about 2 inches wide.',
        cause: 'The fill has nothing behind it to bridge the opening.',
        check: 'Measure the hole; at about 2 inches it needs tape across it.',
        step: 3,
      },
      {
        symptom: 'The patch shrinks or dips below the wall as it dries.',
        cause: 'One coat was too thick, or the repair needs a second coat.',
        check: 'Wait until it is hard and dry, then feel for a dip by hand.',
        step: 4,
      },
      {
        symptom: 'A dull spot shows through the new paint.',
        cause: 'Bare compound soaked up paint because the patch was not primed.',
        check: 'Check whether primer went on before the paint coat.',
        step: 6,
      },
    ],
    decision: {
      question: 'Is the board dry, sound, and only lightly damaged?',
      branches: [
        {
          condition: 'The hole is small or about 2 inches wide, and the wall is dry and firm.',
          action: 'Fill it, or bridge it with tape, using thin coats as this guide shows.',
          kind: 'do',
        },
        {
          condition: 'There are water stains, a musty smell, mold, or soft crumbling board.',
          action: 'Stop — the leak source must be fixed first, by a professional if needed.',
          kind: 'pro',
        },
        {
          condition: 'The hole is large, cracks keep returning, or pre-1978 paint needs sanding.',
          action: 'Call a professional; lead-safe work and section replacement are not DIY here.',
          kind: 'pro',
        },
      ],
    },
    beforeYouStart: {
      title: 'Before you buy compound and tape',
      points: [
        'Identify the repair type: spackling paste suits nail holes, while joint compound with paper tape suits a taped repair.',
        'Measure the hole width and photograph the wall and paint color before buying, so the patch method and paint match.',
        'Renters: check your lease before patching and painting, and match the existing paint so the repair does not stand out.',
      ],
    },
    faqs: [
      {
        question: 'How big a hole can a tape patch cover?',
        answer:
          'In this guide, tape bridges a hole about 2 inches across, with strips criss-crossed in compound. Compound alone in a hole that size sags and cracks. Larger holes need a drywall patch piece and are beyond this guide — call a professional for those.',
      },
      {
        question: 'How many coats of joint compound do I need?',
        answer:
          'Plan on two thin coats: the first fills or beds the tape, and the second spreads a little wider with feathered edges. If you still see a dip or tape edges after sanding, add one more thin coat. Let each coat harden fully first — ready-mixed compound can need many hours, so follow the container.',
      },
    ],
  },
};
