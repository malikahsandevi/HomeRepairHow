/**
 * Depth content (diagnosis, decision, before-you-start, extra FAQs) for
 * five guides. Written to match each guide's existing steps, sources, and
 * safety framing in lib/guides.ts. No new statistics, prices, or times.
 */
import type { GuideDepth } from './guide-depth';

export const guideDepthB: Record<string, GuideDepth> = {
  'recaulk-a-bathtub': {
    diagnosis: [
      {
        symptom: 'The new bead peels away in long strips.',
        cause: 'It bonded to old caulk or residue instead of the tub and tile.',
        check: 'Lift a loose edge and look for an older layer underneath.',
        step: 1,
      },
      {
        symptom: 'The sealant will not stick or slides as you smooth it.',
        cause: 'The joint is damp or coated with soap film.',
        check: 'Wipe the bare joint and see whether the cloth picks up film or moisture.',
        step: 2,
      },
      {
        symptom: 'The bead is much wider and messier than the joint.',
        cause: 'The nozzle opening was cut too large for the gap.',
        check: 'Compare the nozzle opening with the taped gap before you start the next side.',
        step: 4,
      },
      {
        symptom: 'The bead looks washed out or weak after the first shower.',
        cause: 'The tub got wet before the sealant had cured.',
        check: 'Compare when the tub was first used with the cure time printed on the tube.',
        step: 7,
      },
    ],
    decision: {
      question: 'Should you recaulk it yourself, or stop and call a professional?',
      branches: [
        {
          condition: 'Tiles are firm, the wall feels solid, and the joint can be made bare, clean, and dry',
          action: 'Recaulk following the steps in this guide, and keep the joint dry for the full cure time on the tube.',
          kind: 'do',
        },
        {
          condition: 'The joint is wide or deep, but the tub and wall are sound',
          action: 'Push foam backer rod into the joint first, then seal over it within the limits printed for your product.',
          kind: 'do',
        },
        {
          condition: 'Tiles are loose, the wall feels soft, mold or rot goes deeper than the surface, or water leaks below',
          action: 'Stop. Caulk cannot fix hidden water damage, so call a professional before sealing anything over it.',
          kind: 'pro',
        },
      ],
    },
    beforeYouStart: {
      title: 'Before you buy sealant',
      points: [
        'Identify the product type first: choose a sealant labeled for kitchen and bath use, and note whether it is 100% silicone or siliconized, because silicone cannot be painted and is harder to remove later.',
        'Photograph the whole joint and measure its length, width, and depth before buying, so you know whether you also need foam backer rod for a wide or deep joint.',
        'Renters: if tiles are loose, the wall feels soft, or water may be leaking behind the tub, tell your landlord instead of covering the problem with new caulk.',
      ],
    },
    faqs: [
      {
        question: 'Can I put new caulk over the old caulk?',
        answer:
          'No. New sealant bonds to the old, failing layer instead of the tub and tile, so it peels again. Cut out all the old caulk and clean the joint back to a bare, dry surface first, as in Steps 1 and 2.',
      },
      {
        question: 'How do I remove silicone residue left in the joint?',
        answer:
          'Score both edges, peel out the strip, then work a plastic caulk removal tool along the joint to lift what remains. A commercial caulk remover can soften stubborn residue if you follow its label. Scrub, rinse, wipe with rubbing alcohol, and let the joint dry completely before sealing.',
      },
    ],
  },

  'fix-a-squeaky-door': {
    diagnosis: [
      {
        symptom: 'The door sags or rubs and squeaks as it swings.',
        cause: 'Loose hinge screws let the door shift and bind.',
        check: 'Open the door and see whether any hinge screw turns easily or sits proud.',
        step: 2,
      },
      {
        symptom: 'One hinge squeaks through the whole swing.',
        cause: 'That hinge pin is dry.',
        check: 'Swing the door slowly and listen close to each hinge to find the noisy one.',
        step: 3,
      },
      {
        symptom: 'The squeak returns soon after you lubricate the hinge.',
        cause: 'Dirt on the pin kept the lubricant from reaching the moving surfaces.',
        check: 'Look for dark, gritty buildup around the top of the hinge knuckle.',
        step: 4,
      },
      {
        symptom: 'The door squeaks and sticks at one point in its swing.',
        cause: 'The door rubs the frame or the hinge is worn or out of alignment.',
        check: 'Look for rub marks on the door edge and uneven gaps around the closed door.',
        step: 5,
      },
    ],
    decision: {
      question: 'Lubricate it, clean the pin, or stop and get help?',
      branches: [
        {
          condition: 'Hinge screws tighten snugly and the door hangs evenly',
          action: 'Tighten every hinge screw, add a small amount of lubricant, and swing the door to work it in.',
          kind: 'do',
        },
        {
          condition: 'One hinge still squeaks after tightening and lubricating',
          action: 'Support the door, remove that one pin only, clean and lubricate it, and put it back before touching the next hinge.',
          kind: 'do',
        },
        {
          condition: 'Screws spin without tightening, the wood is rotted, or it is a fire door or self-closing hinge',
          action: 'Stop and call a professional. Stripped or rotted wood and fire-door hardware are not a lubricant fix.',
          kind: 'pro',
        },
      ],
    },
    beforeYouStart: {
      title: 'Before you start',
      points: [
        'Identify the hinge type first, and check whether the door is fire-rated or has spring or self-closing hinges, which should not be adjusted against the manufacturer instructions.',
        'Photograph each hinge and note which one squeaks before you loosen anything, so screws and pins go back in the same hinge they came from.',
        'Renters: tightening screws and adding a little lubricant is minor upkeep, but tell your landlord if screws spin in stripped wood or the door drags and will not latch.',
      ],
    },
    faqs: [
      {
        question: 'Can I fix a squeaky door without removing the hinge pin?',
        answer:
          'Often, yes. Tighten the hinge screws first, then apply a small amount of lubricant to the top of each hinge knuckle and swing the door several times to work it in. Only remove a pin, one hinge at a time with the door supported, if a hinge still squeaks after that.',
      },
      {
        question: 'Why does the door still squeak after I lubricated the hinges?',
        answer:
          'The lubricant may not have reached a dirty pin, the hinge screws may still be loose, or the door may be rubbing the frame. Tighten the screws, then clean and lubricate the stubborn pin as in Step 4. If it still squeaks, sticks, or closes unevenly, check alignment and hinge wear in Step 5.',
      },
    ],
  },

  'fix-a-loose-door-handle': {
    diagnosis: [
      {
        symptom: 'The whole plate moves against the door and screws are visible.',
        cause: 'The visible mounting screws have worked loose.',
        check: 'Hold the handle and wiggle it while watching whether the plate shifts.',
        step: 2,
      },
      {
        symptom: 'The plate is firm but the knob or lever wobbles on its shaft.',
        cause: 'The set screw holding the handle on its shaft is loose.',
        check: 'Hold the plate still and wiggle only the handle, then look for a small hole or slot on its neck.',
        step: 3,
      },
      {
        symptom: 'There are no visible screws and the round rose plate shifts.',
        cause: 'The mounting screws under the rose plate are loose.',
        check: 'Wiggle the handle and watch whether the rose moves with it.',
        step: 4,
      },
      {
        symptom: 'The handle turns but the latch bolt does not pull back.',
        cause: 'Parts inside the latch or handle are worn or broken.',
        check: 'With the door open, turn the handle and watch whether the latch bolt moves.',
        step: 5,
      },
    ],
    decision: {
      question: 'Tighten it yourself, or call a locksmith?',
      branches: [
        {
          condition: 'The plate or handle is loose, but the latch and any lock still work',
          action: 'Work with the door open, tighten the mounting screws evenly or snug the set screw, then test the latch and lock.',
          kind: 'do',
        },
        {
          condition: 'The lever droops or the latch fails even though every screw is tight',
          action: 'Stop tightening. Worn or broken internal parts need replacement hardware or a locksmith, not more force on the screws.',
          kind: 'pro',
        },
        {
          condition: 'It is an exterior door and the lock is damaged or the door does not secure properly',
          action: 'Treat it as a security issue and call a locksmith.',
          kind: 'pro',
        },
      ],
    },
    beforeYouStart: {
      title: 'Before you buy parts or tools',
      points: [
        'Identify what you have first: knob or lever, visible screws or a hidden set screw or release slot, and whether it is a privacy handle or an exterior lock.',
        'Photograph both sides of the handle and the set screw hole or slot before taking anything apart, and note any brand or model marking you can see.',
        'Renters: tightening a loose interior handle is minor upkeep, but ask your landlord before changing any lock, and report an exterior lock that does not secure the door.',
      ],
    },
    faqs: [
      {
        question: 'Why does my lever handle droop even though the screws are tight?',
        answer:
          'If the mounting screws and set screw are snug and the lever still hangs down instead of springing back level, the return spring or latch parts inside are likely worn. Tightening will not restore the spring action, so the handle or latch set needs replacement, or a locksmith can match and fit the right parts.',
      },
      {
        question: 'The handle turns but the latch does not move. What should I do?',
        answer:
          'Keep the door open so you cannot get locked out, and do not force the handle. A latch that does not retract when the handle turns points to worn or broken internal parts rather than loose screws, so call a locksmith, especially on an exterior door.',
      },
    ],
  },

  'reset-a-gfci-outlet': {
    diagnosis: [
      {
        symptom: 'An outlet with no buttons has no power.',
        cause: 'A GFCI elsewhere that protects it has tripped.',
        check: 'Check bathrooms, the kitchen, garage, laundry area, and outdoor outlets for a popped RESET button.',
        step: 2,
      },
      {
        symptom: 'The RESET button will not stay in, even with nothing plugged in.',
        cause: 'The outlet still senses a fault, has no power, or has failed its internal test.',
        check: 'Unplug everything on the circuit, dry your hands, and press RESET firmly once to see whether it clicks and holds.',
        step: 3,
      },
      {
        symptom: 'It resets, then trips again when one appliance is used.',
        cause: 'That appliance is likely faulty or letting current leak.',
        check: 'Plug appliances back in one at a time and note which one trips it.',
        step: 4,
      },
      {
        symptom: 'A lamp stays on when you press TEST.',
        cause: 'The GFCI is no longer providing protection.',
        check: 'Run the monthly lamp test in Step 5 and watch whether TEST cuts the power.',
        step: 5,
      },
    ],
    decision: {
      question: 'Reset it yourself, or call a licensed electrician?',
      branches: [
        {
          condition: 'RESET clicks and stays in, and a lamp confirms power is back',
          action: 'Plug appliances back in one at a time, and keep testing the GFCI monthly with the TEST and RESET buttons.',
          kind: 'do',
        },
        {
          condition: 'It trips only when a particular appliance is plugged in or switched on',
          action: 'Stop using that appliance. It may be faulty and unsafe, even if the outlet resets without it.',
          kind: 'do',
        },
        {
          condition: 'RESET will not stay in, it trips with nothing plugged in, or you see scorching or smell burning',
          action: 'Do not keep resetting it and do not open the outlet. Call a licensed electrician.',
          kind: 'pro',
        },
      ],
    },
    beforeYouStart: {
      title: 'Before you press anything',
      points: [
        'Identify which outlet is the GFCI, with TEST and RESET buttons, and which dead outlets it may protect downstream in other rooms.',
        'Photograph the button and indicator light state and note what was plugged in when the power cut out, so you can tell an electrician exactly what happened if it will not reset.',
        'Renters: resetting with the buttons is fine, but report repeated trips to your landlord and never replace the outlet yourself, because that is wiring work.',
      ],
    },
    faqs: [
      {
        question: 'Why will the RESET button not stay in?',
        answer:
          'Unplug everything on the circuit first, then press RESET firmly with dry hands. If it still will not click and hold, the GFCI may have no power, may still sense a fault, or may have failed its internal test. Do not keep pressing it or open the outlet; call a licensed electrician.',
      },
      {
        question: 'What does the indicator light on a GFCI mean?',
        answer:
          'It depends on the model. On many GFCIs a light shows the outlet has tripped or, after RESET, that power is restored, so read the markings on your outlet rather than guessing from the color alone. Confirm with a lamp, and if the light and the lamp disagree or the monthly TEST fails, call a licensed electrician.',
      },
    ],
  },

  'replace-a-smoke-alarm-battery': {
    diagnosis: [
      {
        symptom: 'The alarm chirps and its manufacture date is 10 years old or more, or missing.',
        cause: 'The sensor has reached the end of its life.',
        check: 'Take the alarm down and read the manufacture date on the back.',
        step: 1,
      },
      {
        symptom: 'The alarm chirps and there is no battery compartment to open.',
        cause: 'It is a sealed-battery alarm signaling end of life.',
        check: 'Read the label for sealed or 10-year wording before trying to open anything.',
        step: 2,
      },
      {
        symptom: 'A younger alarm with replaceable batteries chirps at intervals.',
        cause: 'The battery is low.',
        check: 'Read the label for the exact battery type approved for that alarm.',
        step: 3,
      },
      {
        symptom: 'Chirping continues after a correct new battery is fitted.',
        cause: 'The alarm is likely at end of life, or dust is affecting it.',
        check: 'Confirm the compartment is fully shut, dust the vents gently, and test again.',
        step: 5,
      },
    ],
    decision: {
      question: 'New battery, new alarm, or call a professional?',
      branches: [
        {
          condition: 'The alarm is under 10 years old, uses replaceable batteries, and sounds on the test button after the swap',
          action: 'Fit only the battery type listed on the label, remount the alarm, and test it.',
          kind: 'do',
        },
        {
          condition: 'The alarm is 10 years old or older, has no date, is a chirping sealed unit, or still chirps after a correct new battery',
          action: 'Replace the whole alarm right away. A new battery cannot fix an expired sensor, and never leave the spot without a working alarm.',
          kind: 'do',
        },
        {
          condition: 'The alarm is hardwired and the wiring, connector, or mounting is damaged or loose, or you cannot reach it safely',
          action: 'Stop and call a licensed electrician. This guide covers the battery only, never wiring.',
          kind: 'pro',
        },
      ],
    },
    beforeYouStart: {
      title: 'Before you buy a battery',
      points: [
        'Identify the exact alarm first: manufacture date, sealed or replaceable battery, hardwired with a backup battery or battery-only, and the battery type printed on its label.',
        'Photograph the back label and the old battery position before you remove anything, so the date, type, and + and − marks are recorded before you shop.',
        'Renters: ask your landlord who replaces an expired or hardwired alarm, and never disable the alarm or leave it without a battery while you wait.',
      ],
    },
    faqs: [
      {
        question: 'Why does my smoke alarm still chirp after a new battery?',
        answer:
          'First make sure the battery is the exact type on the label, fitted the right way round, with the compartment fully shut, then dust the vents gently and test. If it still chirps, the alarm is usually at the end of its life, especially at 10 years from the manufacture date, and the whole alarm must be replaced right away.',
      },
      {
        question: 'Can I use a rechargeable or different battery than the label lists?',
        answer:
          'Use only the battery type the manufacturer lists for that alarm. A battery that merely fits may not be approved for it and may not power it reliably. If the label lists no replaceable battery, the alarm is a sealed unit and is replaced as a whole when it chirps.',
      },
    ],
  },
};
