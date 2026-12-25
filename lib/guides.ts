/**
 * HomeRepairHow guide content.
 *
 * Every guide is written from scratch in plain American English and
 * researched from the official / manufacturer sources listed in its
 * `sources` array. No statistics, prices, or quotes are invented.
 *
 * To edit a guide: change its object below and rebuild.
 * To add a guide: copy an object, give it a unique slug, and rebuild —
 * the home page, category pages, and sitemap pick it up automatically.
 * Only add a category page when a category has at least 2 guides.
 */

export type CategorySlug = 'plumbing' | 'walls-and-drywall' | 'doors-and-hardware' | 'electrical';

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
}

export const categories: Category[] = [
  {
    slug: 'plumbing',
    name: 'Plumbing',
    description:
      'Toilets, sinks, drains, and shower heads — small plumbing jobs you can do with basic tools, plus clear signs that a job needs a licensed plumber.',
  },
  {
    slug: 'walls-and-drywall',
    name: 'Walls and Drywall',
    description:
      'Patch small holes, fix cracks, and reseal the joint around a bathtub so water stays where it belongs.',
  },
  {
    slug: 'doors-and-hardware',
    name: 'Doors and Hardware',
    description:
      'Quiet a squeaky hinge and tighten a loose door handle with a screwdriver and a few minutes of care.',
  },
  {
    slug: 'electrical',
    name: 'Electrical',
    description:
      'Safety-first electrical basics that need no wiring work: resetting a GFCI outlet and caring for smoke alarms. Anything beyond this belongs to a licensed electrician.',
  },
];

export interface GuideStep {
  heading: string;
  text: string;
}

export interface GuideSource {
  label: string;
  url: string;
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface Guide {
  slug: string;
  title: string;
  category: CategorySlug;
  /** Unique meta description, also used on cards. */
  description: string;
  updated: string; // ISO date, shown as last reviewed
  safety: string[];
  shortAnswer: string;
  tools: string[];
  time: string;
  difficulty: 'Easy' | 'Moderate';
  steps: GuideStep[];
  callProfessional: string[];
  commonMistakes: string[];
  sources: GuideSource[];
  faqs: GuideFaq[];
}

export const guides: Guide[] = [
  {
    slug: 'fix-a-running-toilet',
    title: 'How to Fix a Running Toilet',
    category: 'plumbing',
    description:
      'A toilet that keeps running usually has a worn flapper, a tangled chain, or a water level set too high. Here is how to find which one and fix it.',
    updated: '2026-12-25',
    safety: [
      'Turn off the water at the shutoff valve behind or under the toilet before you take any part out of the tank.',
      'Set the tank lid down on a towel on the floor. Tank lids are heavy, break easily, and can hurt your foot.',
      'If the shutoff valve will not turn, leaks when you touch it, or you see water on the floor around the base, stop and call a licensed plumber.',
    ],
    shortAnswer:
      'Most running toilets are caused by one of three small parts inside the tank: a worn rubber flapper that no longer seals, a chain that holds the flapper open, or a float set so high that water spills into the overflow tube. Lift the lid, watch one fill cycle, and you can usually see which one it is. The fix is normally a simple adjustment or a new flapper.',
    tools: [
      'Towel (for the tank lid and any drips)',
      'Sponge',
      'Food coloring or a dye tablet (for the leak test)',
      'Replacement toilet flapper, matched to your toilet model if the old one is worn',
      'Scissors (to trim a chain that is too long)',
    ],
    time: '20 to 45 minutes',
    difficulty: 'Easy',
    steps: [
      {
        heading: 'Watch one fill cycle',
        text: 'Take the tank lid off and flush. Watch the parts move. The flapper at the bottom lifts, then drops back onto its seat. The tank refills and should stop below the top of the tall overflow tube. If water keeps flowing into that tube, the water level is set too high. If the tank refills on its own now and then, water is leaking past the flapper.',
      },
      {
        heading: 'Run the dye test if you are not sure',
        text: 'Put a few drops of food coloring in the tank and wait 10 minutes without flushing. If color shows up in the bowl, water is leaking past the flapper. Flush right after the test so the color does not stain the tank or bowl.',
      },
      {
        heading: 'Check the chain first',
        text: 'The chain links the flush handle arm to the flapper. It should hang with a little slack when the flapper is closed. If it is tight, it can hold the flapper open. If it is far too long, it can slide under the flapper and break the seal. Move the clip to a different link until there is slight slack, and trim any long tail.',
      },
      {
        heading: 'Check the water level',
        text: 'If water runs into the overflow tube, lower the float or adjust the fill valve screw so the water stops below the top of the tube, at the waterline mark inside the tank if there is one. Flush and watch a full cycle to confirm the water stops.',
      },
      {
        heading: 'Replace a worn flapper',
        text: 'Turn off the water, flush, and sponge out the water left in the tank. Unhook the chain and take the old flapper off its pegs or ring. Take it with you to the store, or take a clear photo, so the new one matches in size and style. Wipe the seat the flapper rests on, fit the new flapper the same way the old one came off, and reconnect the chain with slight slack.',
      },
      {
        heading: 'Test your work',
        text: 'Turn the water back on and let the tank fill. Flush two or three times. The flapper should drop flat each time, the tank should fill and stop, and the bowl should stay quiet. Repeat the dye test if you want proof the leak is gone.',
      },
    ],
    callProfessional: [
      'The shutoff valve will not turn or starts to leak.',
      'Water is leaking around the base of the toilet or between the tank and bowl.',
      'The tank or bowl is cracked, or the toilet rocks on the floor.',
      'The toilet still runs after a new flapper and a correct water level — the fill valve or flush valve seat may need replacement.',
      'Any work that means removing the toilet or opening walls or floors belongs to a licensed plumber.',
    ],
    commonMistakes: [
      'Making the chain tight. A tight chain holds the flapper open, so the toilet never stops running.',
      'Buying a flapper by guess. Flappers come in different sizes and styles; match the old one.',
      'Skipping the seat wipe. Grit or mineral scale on the seat can keep even a new flapper from sealing.',
      'Setting the water level above the overflow tube. Water then runs down the tube all day.',
    ],
    sources: [
      {
        label: 'U.S. EPA WaterSense — Home Maintenance (toilet dye test and flapper replacement)',
        url: 'https://www.epa.gov/watersense/home-maintenance',
      },
      {
        label: 'U.S. EPA WaterSense — Fix a Leak Week',
        url: 'https://www.epa.gov/watersense/fix-leak-week',
      },
      {
        label: 'Kohler (Sterling) — Toilet troubleshooting guide',
        url: 'https://resources.kohler.com/plumbing/sterling/pdf/1175974_5.pdf',
      },
    ],
    faqs: [
      {
        question: 'Why does my toilet refill by itself every so often?',
        answer:
          'Water is slowly leaking from the tank into the bowl, most often past a worn flapper. When the tank level drops enough, the fill valve opens to top it up. The dye test in this guide confirms it.',
      },
      {
        question: 'How often should a flapper be replaced?',
        answer:
          'The EPA WaterSense program advises replacing toilet flappers at least once every five years, because the rubber wears out and stops sealing well.',
      },
      {
        question: 'Can I still use the toilet while I wait for a part?',
        answer:
          'Yes, in most cases. Turn the shutoff valve off between flushes if the running wastes a lot of water, and turn it back on to flush. If water is leaking onto the floor, stop using it and call a plumber.',
      },
      {
        question: 'What if jiggling the handle stops the running?',
        answer:
          'That points to the chain or flapper alignment. The jiggle lets the flapper drop flat. Adjust the chain slack, and replace the flapper if it looks warped, hard, or cracked.',
      },
    ],
  },
  {
    slug: 'unclog-a-sink-drain',
    title: 'How to Unclog a Sink Drain',
    category: 'plumbing',
    description:
      'Clear a slow or blocked sink drain with a plunger, a drain snake, or by cleaning the trap — and learn why chemical drain cleaners are a last resort.',
    updated: '2026-12-25',
    safety: [
      'Never mix drain-cleaning products, and never plunge a drain after adding a chemical cleaner — splashing chemical water can burn skin and eyes.',
      'Wear gloves and eye protection. Drain water is dirty, and a snake cable can flick debris.',
      'If sewage is backing up, several drains are blocked at once, or you smell a strong sewer odor, stop and call a licensed plumber. That points to a main line problem, not a simple sink clog.',
    ],
    shortAnswer:
      'Start with the simplest tools: pull out hair and debris near the drain opening, then use a cup plunger with the overflow hole covered. If that fails, a hand drain snake can reach the clog, and cleaning the curved trap under the sink clears most of what is left. Work in that order and you will clear most sink clogs without chemicals.',
    tools: [
      'Rubber gloves and eye protection',
      'Cup plunger (the flat-bottom kind made for sinks)',
      'Wet rag (to cover the overflow hole)',
      'Plastic drain cleaning strip or an old toothbrush',
      'Hand drain snake (optional, for deeper clogs)',
      'Bucket and towel (if you open the trap)',
      'Slip-joint pliers (optional, for trap nuts)',
    ],
    time: '15 to 45 minutes',
    difficulty: 'Easy',
    steps: [
      {
        heading: 'Clear what you can reach',
        text: 'Take out the stopper if it lifts out, and pull hair and soap buildup off it and out of the drain opening. A plastic drain strip pushed in and pulled back slowly removes a surprising amount of hair. Rinse the stopper and set it aside for now.',
      },
      {
        heading: 'Plunge with the overflow covered',
        text: 'Cover the overflow slot near the top of the basin with a wet rag, or the plunger will push air out there instead of pushing on the clog. Add enough water to cover the plunger cup, seat the cup over the drain, and pump firmly up and down about 15 to 20 times without breaking the seal. Lift the plunger and see if the water drains. Repeat a few rounds.',
      },
      {
        heading: 'Use a hand drain snake for deeper clogs',
        text: 'Feed the snake cable into the drain slowly, turning the handle as you push. When you feel resistance, keep turning gently to work through or hook the clog, then pull the cable back slowly and clean off what comes out. Wear gloves and eye protection, keep the cable under control, and follow the instructions that came with your snake. A sink snake is for sinks, tubs, and showers — not for toilets.',
      },
      {
        heading: 'Clean the trap if the clog is still there',
        text: 'Put a bucket under the curved trap pipe. Loosen the two slip nuts by hand, or gently with pliers, and lower the trap into the bucket. Empty it, rinse it, and check the pipe ends for buildup. Put the trap back with its washers seated, tighten the nuts hand-tight plus a small turn, then run water and check every joint for drips.',
      },
      {
        heading: 'Flush and check',
        text: 'Run hot tap water for a minute or two. The sink should drain freely with no gurgling. Put the stopper back and check that it opens and closes as it should.',
      },
    ],
    callProfessional: [
      'More than one drain in the home is slow or blocked at the same time.',
      'Sewage backs up into the sink, tub, or shower.',
      'The clog returns within days, which can mean a deeper blockage or a damaged pipe.',
      'Trap parts are corroded, cracked, or leak after you refit them.',
      'You already poured in a chemical drain cleaner and the drain is still blocked — tell the plumber exactly what you used.',
    ],
    commonMistakes: [
      'Plunging without covering the overflow hole, so no pressure builds on the clog.',
      'Using a toilet flange plunger on a sink. It cannot seal on a flat basin; use a cup plunger.',
      'Reaching for chemical drain cleaner first. These products can burn skin and eyes, may harm pipes and septic systems, and make later plunging or snaking dangerous.',
      'Forgetting the bucket before opening the trap. The trap holds water even when the sink looks empty.',
      'Over-tightening plastic trap nuts, which can crack them. Hand-tight plus a small turn is enough.',
    ],
    sources: [
      {
        label: 'RIDGID — EZ Spin drain snake instructions (sinks, tubs, and showers)',
        url: 'https://cdn2.ridgid.com/resources/media?key=5e6df79d-7955-49a4-a7bc-8dd0a68d5fcb&languageCode=fr&type=document',
      },
      {
        label: 'U.S. EPA — Frequent Questions on Septic Systems (what not to pour down drains)',
        url: 'https://www.epa.gov/septic/frequent-questions-septic-systems',
      },
    ],
    faqs: [
      {
        question: 'Should I use baking soda and vinegar?',
        answer:
          'It can help with light buildup and odor, but it rarely clears a real clog of hair and grease. Mechanical methods — removing debris, plunging, and snaking — work far better. Never add anything to a drain that already has chemical cleaner in it.',
      },
      {
        question: 'Why is only the bathroom sink slow?',
        answer:
          'Bathroom sinks usually clog with hair and soap near the stopper. Cleaning the stopper and the top of the drain often fixes it in minutes.',
      },
      {
        question: 'Can I pour boiling water down the drain?',
        answer:
          'Hot tap water is safer. Boiling water can damage some plastic pipes and seals, and it can splash back. Use hot water from the tap to flush after the clog clears.',
      },
      {
        question: 'How do I keep the drain clear?',
        answer:
          'Use a drain strainer, wipe grease into the trash instead of the sink, and pull hair out of the stopper area every few weeks.',
      },
    ],
  },
  {
    slug: 'unclog-a-toilet',
    title: 'How to Unclog a Toilet',
    category: 'plumbing',
    description:
      'Stop the overflow, plunge the right way with a flange plunger, and use a toilet auger for stubborn clogs — plus when to call a plumber instead.',
    updated: '2026-12-25',
    safety: [
      'Do not keep flushing a clogged toilet. Each flush adds water that can overflow onto the floor.',
      'Know where the shutoff valve is — on the wall or floor behind the toilet — and turn it clockwise to stop the water if the bowl is rising.',
      'Wear gloves, and never add chemical drain cleaner to a toilet. It can damage the porcelain and the wax seal, and it can splash back while you plunge.',
      'If sewage backs up in other fixtures, or the toilet leaks at its base, call a licensed plumber.',
    ],
    shortAnswer:
      'First stop more water from entering the bowl. Then seal a flange plunger over the drain hole and pump firmly — the pull back matters as much as the push. If plunging does not clear it, a toilet auger (closet auger) reaches into the trapway without scratching the bowl. Most clogs clear with one of these two tools.',
    tools: [
      'Flange plunger (toilet plunger with the extra rubber sleeve)',
      'Rubber gloves',
      'Old towels for the floor',
      'Toilet auger / closet auger (optional, for stubborn clogs)',
      'Bucket (optional, to add or remove water)',
    ],
    time: '10 to 30 minutes',
    difficulty: 'Easy',
    steps: [
      {
        heading: 'Stop the water',
        text: 'If the bowl is filling, do not flush again. Turn the shutoff valve clockwise until it stops. If you cannot reach it in time, lift the tank lid and press the flapper down with your hand to stop water flowing into the bowl. Lay towels around the base.',
      },
      {
        heading: 'Check the water level',
        text: 'The plunger works with water pressure, not air. The bowl should be about half full so the plunger cup stays under water. Add water from a bucket if the level is low. If the level is very high, scoop some out into the bucket first.',
      },
      {
        heading: 'Seat the plunger and plunge',
        text: 'Put the flange into the drain hole at the bottom of the bowl so the cup seals fully. Push down slowly the first time to avoid splashing, then pump firmly up and down 15 to 20 times while keeping the seal. Pull up sharply at the end of each round — suction loosens the clog. Check whether the water starts to drain, and repeat as needed.',
      },
      {
        heading: 'Test with one flush',
        text: 'When the water drains away, turn the shutoff valve back on and let the tank refill. Flush once and watch. A strong flush that empties and refills normally means the clog is clear.',
      },
      {
        heading: 'Use a toilet auger if plunging fails',
        text: 'A toilet auger has a cable inside a bent tube with a rubber sleeve that protects the bowl. Set the tube end in the drain hole, crank the handle clockwise while pushing gently to feed the cable through the trapway, then pull it back slowly. Repeat, then test flush. Follow the instructions that came with your auger, and never use a plain drain snake in a toilet — it can scratch and damage the porcelain.',
      },
    ],
    callProfessional: [
      'Plunging and an auger both fail to clear the clog.',
      'The toilet clogs again and again, which can mean a deeper blockage, a vent problem, or an object stuck in the trapway.',
      'Other drains gurgle or back up when the toilet flushes.',
      'Water leaks around the base of the toilet.',
      'A hard object (toy, phone, bottle) went down the toilet and cannot be reached.',
    ],
    commonMistakes: [
      'Flushing again and again, which floods the bathroom.',
      'Using a flat sink plunger. It cannot seal in a toilet bowl; you need the flange type.',
      'Plunging with too little water in the bowl, so you push air instead of water.',
      'Pouring in chemical drain cleaner, which can harm the toilet and makes plunging unsafe.',
      'Flushing wipes, tissues, cotton swabs, or dental floss. Only toilet paper is made to break down in water.',
    ],
    sources: [
      {
        label: 'American Standard — How to Unclog a Toilet (manufacturer guide)',
        url: 'https://www.americanstandard-us.com/blogs/about-toilets/how-to-unclog-a-toilet',
      },
      {
        label: 'Kohler (Sterling) — Toilet troubleshooting guide (plunger and auger for blockages)',
        url: 'https://resources.kohler.com/plumbing/sterling/pdf/1175974_5.pdf',
      },
    ],
    faqs: [
      {
        question: 'What is the difference between a toilet plunger and a sink plunger?',
        answer:
          'A toilet plunger has an extra rubber flange that fits into the toilet drain hole to make a tight seal. A sink plunger is a plain cup made for flat surfaces.',
      },
      {
        question: 'How long should I plunge before trying something else?',
        answer:
          'Give it several firm rounds over a few minutes. If the water level does not change at all after that, move to a toilet auger or call a plumber.',
      },
      {
        question: 'Can dish soap and hot water help?',
        answer:
          'For a soft clog, some manufacturers suggest dish soap followed by hot (not boiling) water, left to sit, then plunging. Never use boiling water — it can crack porcelain.',
      },
      {
        question: 'Why does my toilet clog so often?',
        answer:
          'Common causes are flushing items that do not break down, a weak flush, low tank water level, or a partial blockage deeper in the line. If it keeps happening, a plumber can find the cause.',
      },
    ],
  },
  {
    slug: 'replace-a-shower-head',
    title: 'How to Replace a Shower Head',
    category: 'plumbing',
    description:
      'Unscrew the old shower head, clean the threads, add fresh thread seal tape, and fit the new head by hand. A simple upgrade that needs no pipe work.',
    updated: '2026-12-25',
    safety: [
      'Turn the shower off at its handle. You do not need to shut off the home water supply to change a shower head, but know where the main shutoff is in case a pipe breaks.',
      'Hold the shower arm steady while you unscrew the head. If the whole arm starts turning where it enters the wall, stop — twisting it can break a pipe inside the wall, and that needs a licensed plumber.',
      'Stand on a stable surface, not the edge of the tub. Wet tubs are slippery.',
    ],
    shortAnswer:
      'A shower head screws onto the shower arm with a standard thread, so replacing one is mostly unscrewing the old head, cleaning the threads, wrapping fresh thread seal tape, and screwing the new head on by hand. Most heads fit the same standard connection. Check for leaks, and you are done.',
    tools: [
      'New shower head (check it fits a standard shower arm connection)',
      'Adjustable wrench',
      'Soft cloth (to protect the finish)',
      'Thread seal tape (plumber tape)',
      'Old toothbrush (to clean threads)',
      'Towel',
    ],
    time: '15 to 30 minutes',
    difficulty: 'Easy',
    steps: [
      {
        heading: 'Remove the old shower head',
        text: 'Try unscrewing the old head by hand, turning it counterclockwise. If it is stuck, wrap a cloth around the fitting and use the wrench on the flats of the connector, while holding the shower arm steady with your other hand. Turn slowly and stop if the arm itself starts to move.',
      },
      {
        heading: 'Clean the shower arm threads',
        text: 'Peel off all the old thread seal tape and scrub the threads with the toothbrush to remove mineral buildup. Look at the threads: they should be clean and even. Cracked, flattened, or badly corroded threads will not seal well and may need a plumber to replace the arm.',
      },
      {
        heading: 'Wrap fresh thread seal tape',
        text: 'Wrap thread seal tape around the arm threads two to three times, going clockwise as you look at the end of the pipe, so tightening the head pulls the tape tighter instead of bunching it up. Keep the tape on the threads and off the opening of the pipe. Some new heads seal with a rubber washer instead — if the instructions say no tape, follow them.',
      },
      {
        heading: 'Fit the new shower head',
        text: 'Check that any washer that came with the head sits flat inside the connector. Screw the head on by hand until it is snug and pointing the way you want. If the instructions allow it, give it a small final turn with the wrench over a cloth. Do not force it — over-tightening can crack the connector.',
      },
      {
        heading: 'Test for leaks',
        text: 'Turn the shower on and watch the connection. A dry joint with a good spray means you are done. If it drips, turn the water off, unscrew the head, check the washer, add fresh tape, and refit. For a handheld model, fit the bracket to the arm first, then attach the hose and hand shower as the instructions show.',
      },
    ],
    callProfessional: [
      'The shower arm turns in the wall, feels loose, or you hear water inside the wall.',
      'Threads are cracked or so corroded that the new head will not seal.',
      'Water leaks from behind the wall plate or the valve handle, not from the head connection.',
      'You want to move the shower arm, change the valve, or open the wall — that is plumber work.',
    ],
    commonMistakes: [
      'Leaving old tape on the threads, so the new head cannot seat or seal.',
      'Wrapping tape the wrong way, so it bunches up and shreds as you tighten.',
      'Using the wrench without a cloth and scratching the finish.',
      'Over-tightening a plastic connector until it cracks.',
      'Forgetting the washer that came in the box, then chasing a drip that tape alone cannot fix.',
    ],
    sources: [
      {
        label: 'Moen — Get an Upscale Shower without Remodeling (manufacturer installation steps)',
        url: 'https://www.moen.com/blogs/design/get-an-upscale-shower-without-remodeling',
      },
      {
        label: 'U.S. EPA WaterSense — Showerheads',
        url: 'https://www.epa.gov/watersense/showerheads',
      },
      {
        label: 'U.S. EPA WaterSense — Home Maintenance (showerhead leaks and pipe tape)',
        url: 'https://www.epa.gov/watersense/home-maintenance',
      },
    ],
    faqs: [
      {
        question: 'Do I need to turn off the water to the whole house?',
        answer:
          'No. The shower valve controls water to the head, so turning the shower off is enough. Still, know where your main shutoff is before any plumbing job, just in case.',
      },
      {
        question: 'Will any shower head fit my shower arm?',
        answer:
          'Most US shower heads use the same standard threaded connection. Check the product details before you buy, and keep the receipt until the new head is fitted and leak-free.',
      },
      {
        question: 'Why does the new head drip at the connection?',
        answer:
          'Usually the washer is missing or crooked, the old tape was left on, or the head is not snug. Refit it with a flat washer and fresh tape. A cracked connector or damaged threads need replacement parts or a plumber.',
      },
      {
        question: 'What does a WaterSense label mean?',
        answer:
          'It means the shower head is independently certified to meet EPA water-efficiency and performance criteria, so it uses less water while still giving a satisfying spray.',
      },
    ],
  },
  {
    slug: 'patch-a-small-hole-in-drywall',
    title: 'How to Patch a Small Hole in Drywall',
    category: 'walls-and-drywall',
    description:
      'Fill nail holes and small dents with joint compound, bridge a hole about 2 inches wide with tape, then sand and prime for a repair that disappears under paint.',
    updated: '2026-12-25',
    safety: [
      'Wear a dust mask and eye protection when you sand. Drywall dust irritates the nose, throat, and lungs.',
      'If your home was built before 1978, the paint may contain lead. Do not dry-sand old paint. The EPA recommends lead-safe work practices and, for larger jobs, a lead-safe certified contractor.',
      'Do not cut into a wall until you know what is behind it. Wires and pipes hide in walls. This guide covers surface patching only — no cutting out sections of wall.',
      'If the hole came with water stains, soft or crumbling board, or a musty smell, stop. Water damage needs the leak fixed first, and large or damaged areas are a job for a professional.',
    ],
    shortAnswer:
      'For nail holes, dents, and small cracks, press joint compound into the damage, let it harden, sand, and prime. For a hole about 2 inches across, bridge it with strips of joint tape set in compound, then add a second coat. Thin coats, fully dry between coats, give the smoothest result.',
    tools: [
      'Joint compound or spackling paste',
      'Putty knife (and a wider finishing knife if you have one)',
      'Paper joint tape (for holes about 2 inches wide)',
      'Fine sandpaper or sanding sponge',
      'Dust mask and eye protection',
      'Damp cloth',
      'Primer and paint to match the wall',
    ],
    time: '30 minutes of work, plus drying time between coats',
    difficulty: 'Easy',
    steps: [
      {
        heading: 'Prepare the surface',
        text: 'Brush or wipe the area clean and remove any loose paint or crumbling edges. The surface must be clean and dry or the compound will not bond. Lay a drop cloth or old towel under the work area to catch dust.',
      },
      {
        heading: 'Fill small holes, dents, and cracks',
        text: 'Press compound into the hole or crack with the putty knife, then scrape the knife flat across the wall to leave the fill level with the surface. For a dent, sand it lightly first, then fill. A small amount of compound is enough — you can always add a second coat.',
      },
      {
        heading: 'Bridge a hole about 2 inches wide with tape',
        text: 'Spread compound around the edges of the hole. Lay two or three strips of joint tape across the opening in a criss-cross pattern and press them into the compound. Spread compound over the tape and past its edges, then wipe away the excess with the knife held at a low angle.',
      },
      {
        heading: 'Let it harden, then add a second coat',
        text: 'Follow the drying time on your compound container. Ready-mixed compound can need many hours between coats, and a thick coat takes longer. When the first coat is hard and dry, add a second thin coat that spreads a little wider than the first, feathering the edges so there is no hard ridge.',
      },
      {
        heading: 'Sand smooth',
        text: 'With your mask and eye protection on, sand lightly until the patch feels level with the wall when you run your hand over it. Wipe the dust off with a damp cloth. If you can still see a dip or the tape edges, add one more thin coat, let it dry, and sand again.',
      },
      {
        heading: 'Prime, then paint',
        text: 'Always prime the patch before painting. Bare compound soaks up paint differently from the wall around it, so unprimed patches show through as dull spots. When the primer is dry, paint the area, feathering into the surrounding wall.',
      },
    ],
    callProfessional: [
      'The hole is large, the board is broken through over a wide area, or a whole section needs replacing.',
      'There is water damage, mold, or a soft, crumbling wall — fix the source first.',
      'The wall may contain lead paint (homes built before 1978) and the job involves sanding or cutting painted surfaces.',
      'Cracks keep coming back or run diagonally from door and window corners, which can point to movement in the structure.',
      'Anything involving load-bearing walls is never a DIY job.',
    ],
    commonMistakes: [
      'One thick coat instead of two thin ones. Thick compound shrinks, cracks, and takes far longer to dry.',
      'Sanding before the compound is fully dry, which tears the surface.',
      'Painting without primer, leaving a visible dull patch.',
      'Skipping the dust mask. Sanding dust is fine and gets everywhere.',
      'Trying to fill a 2-inch hole with compound alone. Without tape or a patch behind it, the fill sags and cracks.',
    ],
    sources: [
      {
        label: 'USG Sheetrock — Drywall Repair Kits application tips (manufacturer instructions)',
        url: 'https://www.usg.com/api/download-center/v1/assets/0b95a16c-6512-5d1e-a56c-e08b13610188?download=true&country=us',
      },
      {
        label: 'U.S. EPA — Lead-Safe Renovations for DIYers',
        url: 'https://www.epa.gov/lead/lead-safe-renovations-diyers',
      },
    ],
    faqs: [
      {
        question: 'What counts as a small hole?',
        answer:
          'Nail and screw holes, dents, and hairline cracks can be filled directly. A hole about 2 inches across needs tape to bridge it. Larger holes need a drywall patch piece and are beyond this guide.',
      },
      {
        question: 'Spackle or joint compound — which should I use?',
        answer:
          'Either works for small repairs. Spackling paste is handy for nail holes. Joint compound spreads and feathers better for taped repairs. Follow the drying times on the container you buy.',
      },
      {
        question: 'Why can I still see the patch after painting?',
        answer:
          'Usually the patch was not primed, or the edges were not feathered wide enough. Sand lightly, prime, and repaint, spreading the paint beyond the patch edges.',
      },
      {
        question: 'How long before I can paint?',
        answer:
          'Only when the compound is fully hard and dry and the primer has dried. Times vary by product, coat thickness, temperature, and humidity, so follow the labels.',
      },
    ],
  },
  {
    slug: 'recaulk-a-bathtub',
    title: 'How to Recaulk a Bathtub',
    category: 'walls-and-drywall',
    description:
      'Remove every bit of old caulk, clean and dry the joint, tape the edges, and run one steady bead of kitchen-and-bath sealant for a watertight tub joint.',
    updated: '2026-12-25',
    safety: [
      'Ventilate the bathroom and wear gloves. Follow the safety and cure-time directions on the sealant tube you buy.',
      'Use a utility knife with care, cutting away from your body and keeping the blade near flat so it cuts caulk, not the tub or tile.',
      'Never mix cleaning products. If you use a mold cleaner, use one product as its label directs, rinse well, and let the joint dry fully.',
      'If tiles are loose, the wall feels soft, or water has been leaking behind the tub, stop. Caulk cannot fix hidden water damage — call a professional.',
    ],
    shortAnswer:
      'Good recaulking is mostly preparation: cut out all the old caulk, clean the joint, and let it dry completely. Then tape both edges, run one steady bead of kitchen-and-bath sealant, smooth it, and pull the tape while it is still wet. Keep the joint dry for the full cure time on the tube.',
    tools: [
      'Kitchen-and-bath sealant (100% silicone or siliconized, made for tubs and showers)',
      'Caulk gun (for a cartridge) or a squeeze tube',
      'Utility knife',
      'Plastic caulk removal tool or scraper',
      'Painter tape',
      'Rubbing alcohol and clean cloths',
      'Gloves',
      'Foam backer rod (only if the joint is deep or wide)',
    ],
    time: '1 to 2 hours of work, plus cure time before the tub gets wet',
    difficulty: 'Moderate',
    steps: [
      {
        heading: 'Remove all the old caulk',
        text: 'Score along both edges of the old bead where it meets the tile and the tub, then peel the strip out. Work a plastic removal tool along the joint to lift what remains. A commercial caulk remover can soften stubborn residue — follow its label. New sealant will not bond well over old caulk, so keep going until the joint is bare.',
      },
      {
        heading: 'Clean and dry the joint',
        text: 'Scrub away soap scum and residue, rinse, and wipe the joint with rubbing alcohol to remove soap film. Then let it dry completely. Sealant needs a clean, dry, sound surface, free of old caulk. Run the bathroom fan and give it time — a damp joint is the top cause of early failure.',
      },
      {
        heading: 'Tape both edges',
        text: 'Run painter tape along the wall just above the joint and along the tub just in front of it, leaving a narrow, even gap. The tape is your guide for a straight, clean bead and keeps sealant off surfaces where it does not belong.',
      },
      {
        heading: 'Prepare the sealant',
        text: 'Cut the nozzle at a 45-degree angle, starting with a small opening — you can cut it larger, but not smaller. Puncture the inner foil seal, load the cartridge into the gun, and test a short bead on cardboard to get a feel for the flow.',
      },
      {
        heading: 'Run one steady bead',
        text: 'Hold the gun at about 45 degrees and move at an even pace, pushing sealant into the joint rather than laying it on top. Work from one corner toward the center, then from the opposite corner to meet in the middle. Keep steady pressure so the bead stays the same size, and fill any thin spots as you go.',
      },
      {
        heading: 'Smooth the bead and pull the tape',
        text: 'Right away, before the sealant skins over, smooth the bead into a slight concave curve with a finishing tool or a gloved finger. This presses sealant into the joint and against both surfaces. Pull the tape off at a low angle while the sealant is still wet, then leave the bead alone.',
      },
      {
        heading: 'Let it cure before it gets wet',
        text: 'Follow the water-ready and full-cure times printed on your tube — they differ by product. Keep the tub and shower dry until that time has passed, even if the surface feels dry sooner.',
      },
    ],
    callProfessional: [
      'Tiles are loose, cracked, or the wall behind them feels soft or spongy.',
      'You find mold or rot behind the old caulk that goes deeper than the surface.',
      'The tub moves, flexes a lot, or the joint keeps opening up after recaulking.',
      'Water is leaking through the ceiling or floor below the bathroom.',
    ],
    commonMistakes: [
      'Caulking over old caulk. The new bead bonds to the old, failing layer instead of the tub and tile.',
      'Working on a damp or soapy joint, so the sealant never bonds properly.',
      'Cutting the nozzle too big, which floods the joint and makes a messy bead.',
      'Smoothing the bead after it has skinned over, which tears the surface.',
      'Showering before the cure time on the tube, which can wash out or weaken the seal.',
      'Using painter caulk instead of a kitchen-and-bath sealant made for wet areas.',
    ],
    sources: [
      {
        label: 'DAP — The Beginner Guide: How to Caulk a Bathtub (manufacturer guide)',
        url: 'https://blog.canada.dap.ca/archive/the-beginner-s-guide-how-to-caulk-a-bathtub/',
      },
      {
        label: 'DAP — Kitchen, Bath and Plumbing Sealant technical data sheet (surface prep and cure times)',
        url: 'https://kwiksealultra.dap.com/media/3648/dap-3-0-adv-kb-sealant-crystal-clear_tds_1jan21.pdf',
      },
    ],
    faqs: [
      {
        question: 'Silicone or siliconized caulk — which is better for a tub?',
        answer:
          'Both are sold for tubs and showers. Silicone is very flexible and water resistant but is harder to remove later and cannot be painted. Siliconized sealant is easier to work with and clean up. Choose a product labeled for kitchen and bath use and follow its directions.',
      },
      {
        question: 'How long before I can shower?',
        answer:
          'It depends on the product. Some sealants are water-ready in under an hour and others need a day or more. The time on your tube is the one to follow.',
      },
      {
        question: 'Why does my caulk keep cracking or peeling?',
        answer:
          'Usually the joint was damp or dirty, old caulk was left behind, or the tub moves too much. Full removal, a clean dry joint, and full cure time fix most repeat failures. A joint that keeps opening can mean movement that needs a professional look.',
      },
      {
        question: 'The gap is wide and deep. What should I do?',
        answer:
          'Sealant alone should not fill a very wide or deep joint. Manufacturer guidance is to push foam backer rod into deep joints first, then seal over it. Check the limits printed for your product.',
      },
    ],
  },
  {
    slug: 'fix-a-squeaky-door',
    title: 'How to Fix a Squeaky Door',
    category: 'doors-and-hardware',
    description:
      'Find which hinge squeaks, tighten loose hinge screws, and lubricate the hinge pin. Most squeaky doors go quiet in a few minutes with basic tools.',
    updated: '2026-12-25',
    safety: [
      'Support the door if you remove a hinge pin. A door with a pin out can shift, sag, or fall. Work on one hinge at a time, and never remove all the pins at once.',
      'Keep fingers clear of the hinge knuckles and the door edge while you test the swing.',
      'Follow the label on any lubricant spray: ventilate the area and keep it away from flames and heat.',
      'If the door is a fire door or has a self-closing hinge, do not adjust or lubricate parts against the manufacturer instructions — call a professional.',
    ],
    shortAnswer:
      'A squeak usually comes from a dry or dirty hinge pin, or from loose hinge screws that let the door shift. Tighten the hinge screws first, then work a small amount of lubricant into each hinge while you swing the door. If the squeak stays, pull one pin at a time, clean it, lubricate it, and put it back.',
    tools: [
      'Screwdriver that fits the hinge screws',
      'Hinge lubricant (silicone spray, white lithium grease, or a general-purpose lubricant — follow its label)',
      'Hammer and a nail or pin punch (only if you remove a hinge pin)',
      'Cloth or paper towels',
      'A helper or a wedge to support the door (if removing pins)',
    ],
    time: '10 to 20 minutes',
    difficulty: 'Easy',
    steps: [
      {
        heading: 'Find the squeaky hinge',
        text: 'Open and close the door slowly and listen close to each hinge. Note whether the squeak happens through the whole swing or only at one point. Also check whether the door rubs the frame — a rubbing door can squeak even with good hinges.',
      },
      {
        heading: 'Tighten the hinge screws',
        text: 'With the door open, tighten every screw on each hinge, on both the door side and the frame side. Use a screwdriver rather than a power drill so you can feel when each screw is snug and avoid stripping the wood. Loose screws let the door sag and bind, which makes hinges complain. Swing the door and listen again.',
      },
      {
        heading: 'Lubricate the hinges',
        text: 'Apply a small amount of lubricant to the top of each hinge knuckle, where the pin sits, following the product label. Swing the door back and forth several times to work the lubricant down into the hinge. Wipe off any excess so it does not collect dust or drip onto the floor.',
      },
      {
        heading: 'Clean a stubborn hinge pin',
        text: 'If a hinge still squeaks, support the door and tap that hinge pin up from below with a nail and hammer, then pull it out. Wipe the pin clean, add a thin coat of lubricant, and tap it back into place. Do one hinge at a time so the door stays hung and aligned. Test the swing after each hinge.',
      },
      {
        heading: 'Check alignment if the noise remains',
        text: 'If the door still squeaks, sticks, or does not close evenly, the problem may be alignment rather than lubrication. Look for worn hinge leaves, a bent pin, or a door that has warped. Replacing a worn hinge is a reasonable next step; a badly warped or damaged door or frame is a job for a carpenter.',
      },
    ],
    callProfessional: [
      'The door is a fire-rated door, or has spring or self-closing hinges you are unsure about.',
      'Hinge screws spin without tightening because the wood is stripped or rotted.',
      'The door is warped, cracked, or the frame is damaged or out of square.',
      'The squeak comes with the door dropping, dragging on the floor, or refusing to latch.',
    ],
    commonMistakes: [
      'Spraying a lot of lubricant everywhere. A little in the hinge is enough; excess drips and collects dirt.',
      'Removing all hinge pins at once, leaving the door unsupported.',
      'Using a power drill on hinge screws and stripping the wood.',
      'Lubricating without tightening loose screws, so the real cause remains.',
      'Ignoring a door that rubs the frame. Lubricant cannot fix a fit problem.',
    ],
    sources: [
      {
        label: 'Schlage — Best hacks for fixing a noisy door (manufacturer guide)',
        url: 'https://www.schlage.com/en/blog/diy_tips/best-hacks-for-fixing-a-noisy-door.html',
      },
      {
        label: 'WD-40 — Multi-Use Product uses, including lubricating door hinges (manufacturer)',
        url: 'https://www.wd40.com/products/industrial-size/',
      },
    ],
    faqs: [
      {
        question: 'What lubricant is best for door hinges?',
        answer:
          'Silicone spray and white lithium grease are common choices for hinges, and general-purpose lubricants list door hinges among their uses. Pick one product, follow its label, and use a small amount.',
      },
      {
        question: 'How long will the fix last?',
        answer:
          'It varies with use and dust. If the squeak returns, clean and lubricate the pin again. A hinge that needs constant attention may be worn and ready for replacement.',
      },
      {
        question: 'The squeak is in the latch, not the hinges. What then?',
        answer:
          'A small amount of lubricant on the latch bolt, worked in by turning the handle, can quiet it. If the latch rubs the strike plate, the door may need alignment adjustment.',
      },
      {
        question: 'Can I use cooking oil or petroleum jelly?',
        answer:
          'They can quiet a hinge for a while but tend to collect dust and can stain wood and paint. A product made for hinges is a cleaner choice.',
      },
    ],
  },
  {
    slug: 'fix-a-loose-door-handle',
    title: 'How to Fix a Loose Door Handle',
    category: 'doors-and-hardware',
    description:
      'Tighten the mounting screws or set screw on a wobbly knob or lever, including handles with hidden screws under the rose plate.',
    updated: '2026-12-25',
    safety: [
      'Work with the door open so you cannot lock yourself out or in, especially on a bedroom or bathroom privacy handle.',
      'Do not force small screws or set screws. They strip easily, and a stripped screw turns a small job into a replacement.',
      'If the handle is on an exterior door and the lock itself is damaged or does not secure the door, treat it as a security issue and call a locksmith.',
    ],
    shortAnswer:
      'A loose handle almost always means loose mounting screws or a loose set screw. Look for visible screws on the inside plate and tighten them. If there are no visible screws, the handle usually comes off with a small set screw or a release slot, which exposes the mounting plate underneath. Tighten, refit, and test.',
    tools: [
      'Phillips screwdriver',
      'Flathead screwdriver (for prying a rose plate gently)',
      'Allen wrench set (many levers use a small hex set screw)',
      'Cloth (to protect the finish)',
    ],
    time: '10 to 20 minutes',
    difficulty: 'Easy',
    steps: [
      {
        heading: 'Find out what is loose',
        text: 'Wiggle the handle and watch where the movement is. If the whole plate moves against the door, the mounting screws are loose. If the plate is firm but the knob or lever wobbles on its shaft, the set screw that holds the handle on is loose. The fix differs, so check first.',
      },
      {
        heading: 'Tighten visible mounting screws',
        text: 'Many knobs and levers have two screws on the inside plate. Open the door, hold the handle steady, and tighten each screw a little at a time, alternating between them so the plate pulls down evenly. Snug is enough — do not crank them down.',
      },
      {
        heading: 'Expose hidden screws if there are none visible',
        text: 'If the inside plate has no screws, look for a small hole or slot on the side of the lever or knob neck. On many levers, a hex set screw in that hole holds the handle on: loosen it with the matching Allen wrench and slide the handle off. Then gently pry the round rose plate off with a flathead screwdriver at its tab, over a cloth, to expose the mounting plate and its screws. Designs vary, so if yours looks different, check the manufacturer instructions for your model.',
      },
      {
        heading: 'Tighten the mounting plate',
        text: 'Tighten the mounting screws evenly, a little at a time. Check that the plate sits flat and the handle shaft turns freely without binding. If a screw spins without tightening, the hole may be stripped — see the notes below.',
      },
      {
        heading: 'Refit the handle and test',
        text: 'Push the rose plate back on, slide the handle onto its shaft, and tighten the set screw so the handle is snug with no wobble. Some set screws are reverse-threaded, so if it does not tighten the way you expect, check the manufacturer guidance instead of forcing it. Open and close the door several times, and test the latch and any lock or privacy button.',
      },
    ],
    callProfessional: [
      'The lock on an exterior door is damaged, the key will not turn, or the door does not secure properly — call a locksmith.',
      'Screws are stripped, the handle is cracked, or parts are missing or broken inside.',
      'The latch does not retract, the door will not stay closed, or the handle comes off in your hand after tightening.',
      'The door itself is damaged around the handle holes.',
    ],
    commonMistakes: [
      'Tightening one screw fully before the other, which cocks the plate and binds the handle.',
      'Prying the rose plate hard enough to bend it or scratch the door. Gentle pressure at the tab is enough.',
      'Forcing a set screw the wrong way. Some are reverse-threaded; check before you lean on the wrench.',
      'Losing the tiny set screw. Work over a towel so it cannot roll away.',
      'Testing with the door closed before you know the latch works, and locking yourself out of the room.',
    ],
    sources: [
      {
        label: 'Kwikset — Support information: tightening a loose knob or lever (manufacturer)',
        url: 'https://www.kwikset.com/support/productdetail/maven-knob-square-hall-closet-4-pack',
      },
      {
        label: 'Schlage — Simple fixes for common DIY mistakes, including door hardware (manufacturer)',
        url: 'https://www.schlage.com/en/blog/diy_tips/how-to-fix-diy-mistakes.html',
      },
    ],
    faqs: [
      {
        question: 'There are no screws anywhere. How does the handle come off?',
        answer:
          'Look for a small slot on the side of the handle neck. On many designs you press a release in that slot with a flathead screwdriver and pull the handle off, which exposes the screws underneath. Check your model instructions if it does not release easily.',
      },
      {
        question: 'A mounting screw spins and never tightens. What now?',
        answer:
          'The screw hole in the door or plate is likely stripped. Sometimes a slightly longer screw of the same type helps, but if the door material is damaged, a locksmith or carpenter can repair it properly.',
      },
      {
        question: 'Why does the handle keep coming loose?',
        answer:
          'Vibration from daily use works screws loose over time, and a worn set screw may not hold. Tighten everything evenly; if it loosens again quickly, the hardware may be worn and due for replacement.',
      },
      {
        question: 'Should I use thread-locking glue on the screws?',
        answer:
          'It is usually not needed for door handles and can make future removal hard. Correctly tightened screws and a snug set screw solve most cases.',
      },
    ],
  },
  {
    slug: 'reset-a-gfci-outlet',
    title: 'How to Reset a GFCI Outlet',
    category: 'electrical',
    description:
      'A tripped GFCI cuts power to protect you from shock. Here is how to find it, reset it safely, test it, and know when the outlet needs an electrician.',
    updated: '2026-12-25',
    safety: [
      'This guide covers pressing the TEST and RESET buttons only. Never open an outlet, touch wires, or work inside an electrical box. Wiring work belongs to a licensed electrician.',
      'Do not reset a GFCI with wet hands or while standing in water. Dry your hands and the area first.',
      'If you see scorch marks, melted plastic, sparks, or smell burning, do not touch the outlet. Turn off the breaker if you can do so safely and call a licensed electrician.',
      'A GFCI that trips again right away is telling you something is wrong. Do not keep resetting it — unplug devices on the circuit and call an electrician if it still will not hold.',
    ],
    shortAnswer:
      'A GFCI outlet trips to cut power when it senses electricity leaking where it should not go, which protects people from shock. Unplug what you were using, press RESET firmly until it clicks, then plug in a lamp to confirm power is back. If it trips again at once, stop and get an electrician.',
    tools: [
      'A small lamp or phone charger (to test for power)',
      'Flashlight (bathrooms, garages, and kitchens can be dark without power)',
      'Dry cloth (to dry your hands and the outlet face)',
    ],
    time: '5 minutes',
    difficulty: 'Easy',
    steps: [
      {
        heading: 'Unplug devices on the circuit',
        text: 'Unplug appliances that were running when the power cut out, especially anything near water. A faulty appliance is a common reason a GFCI trips, and resetting with it still plugged in can trip the outlet again immediately.',
      },
      {
        heading: 'Find the tripped GFCI',
        text: 'The dead outlet may not be the GFCI itself. One GFCI can protect other outlets downstream, so check bathrooms, the kitchen, garage, laundry area, and outdoor outlets for one with TEST and RESET buttons. A tripped GFCI often shows a popped-out RESET button or a small indicator light.',
      },
      {
        heading: 'Press RESET',
        text: 'With dry hands, press the RESET button firmly until it clicks and stays in. On many models an indicator light changes to show power is restored. If the button will not stay in, the GFCI may have no power, may still sense a fault, or may have failed its internal test.',
      },
      {
        heading: 'Confirm power is back',
        text: 'Plug in a lamp or charger and check that it works. Then plug your appliances back in one at a time. If the GFCI trips when a particular appliance is plugged in or switched on, stop using that appliance — it may be faulty and unsafe.',
      },
      {
        heading: 'Test the GFCI monthly',
        text: 'Plug in a lamp and turn it on. Press TEST: the lamp should go out. Press RESET: the lamp should come back on. Safety guidance recommends testing GFCIs every month. If the lamp stays on when you press TEST, or power does not return after RESET, the GFCI is not protecting you and must be replaced by a licensed electrician.',
      },
    ],
    callProfessional: [
      'The GFCI trips again immediately, even with everything unplugged.',
      'The RESET button will not stay in, or the outlet fails the TEST and RESET check.',
      'You see scorching, cracking, melting, or hear buzzing, or the outlet feels warm.',
      'Breakers trip often, lights flicker across the home, or you suspect any wiring problem.',
      'Any work inside the outlet box, at the panel, or on wiring — always a licensed electrician.',
    ],
    commonMistakes: [
      'Resetting without unplugging anything, so a faulty appliance trips it again and you learn nothing.',
      'Checking only the dead outlet. The GFCI that tripped may be in another room.',
      'Pressing RESET with wet hands in a bathroom or kitchen.',
      'Treating repeated trips as a nuisance and resetting over and over. Repeated trips mean a real fault or a failed device.',
      'Never testing the GFCI. A failed GFCI can look normal while offering no protection.',
    ],
    sources: [
      {
        label: 'U.S. Consumer Product Safety Commission — Home Electrical Safety Checklist (GFCI testing)',
        url: 'https://www.cpsc.gov/s3fs-public/pdfs/513.pdf',
      },
      {
        label: 'Leviton — GFCI receptacle instruction sheet (TEST/RESET and monthly testing)',
        url: 'https://leviton.com/content/dam/leviton/commercial-industrial/product_documents/instruction_sheet/PK-A3275-10-00-2A-W.pdf',
      },
    ],
    faqs: [
      {
        question: 'Why did my GFCI trip?',
        answer:
          'It sensed current leaking outside its normal path, which can happen with a faulty appliance, moisture in an outlet or device, or damaged insulation. Sometimes a motor starting can also trip it. If it happens often, an electrician should find the cause.',
      },
      {
        question: 'The outlet has no buttons but has no power. What now?',
        answer:
          'It is probably protected by a GFCI elsewhere, or by a GFCI breaker in the panel. Check other bathrooms, the kitchen, garage, and outdoor outlets for a tripped GFCI. If you cannot find it, or a breaker keeps tripping, call an electrician.',
      },
      {
        question: 'Can I replace a GFCI outlet myself?',
        answer:
          'This site does not cover wiring work. Replacing an outlet means working with household wiring, and a miswired GFCI may not protect you. Hire a licensed electrician.',
      },
      {
        question: 'How often should I test my GFCIs?',
        answer:
          'Monthly, using the TEST and RESET buttons with a lamp plugged in, as described in this guide and in manufacturer and CPSC guidance.',
      },
    ],
  },
  {
    slug: 'replace-a-smoke-alarm-battery',
    title: 'How to Replace a Smoke Alarm Battery',
    category: 'electrical',
    description:
      'Stop the chirp the safe way: check the alarm age first, fit the correct battery, and test. Alarms 10 years old or older need replacing, not a new battery.',
    updated: '2026-12-25',
    safety: [
      'Never disable a smoke alarm or leave it without a battery, even for one night. A missing or dead battery means no warning in a fire.',
      'Use a stable step ladder, not a chair. Have someone nearby if you can, and keep the new battery in a pocket so both hands stay free for climbing.',
      'If the alarm is hardwired and you see damaged wiring, a loose mounting, or anything you are unsure about, stop and call a licensed electrician. This guide covers the battery only — no wiring.',
      'If an alarm sounds continuously and you smell smoke or see fire, get out, call 911 from outside, and stay out.',
    ],
    shortAnswer:
      'First check the manufacture date on the back of the alarm: smoke alarms must be replaced 10 years from that date, so an old alarm needs replacing, not a battery. If the alarm is younger and uses replaceable batteries, fit the exact battery type the manufacturer lists, then press the test button to confirm it sounds.',
    tools: [
      'Replacement battery of the exact type listed on the alarm (often 9-volt or AA — check the label)',
      'Stable step ladder',
      'Soft brush or vacuum with a brush attachment (to dust the alarm)',
      'Marker (to note the battery change date, if you wish)',
    ],
    time: '10 minutes per alarm',
    difficulty: 'Easy',
    steps: [
      {
        heading: 'Check the age of the alarm first',
        text: 'Take the alarm down from its mounting plate — most twist off counterclockwise — and read the manufacture date on the back. Fire safety guidance is clear: replace the whole alarm 10 years from the manufacture date, or sooner if it does not sound when tested. If there is no date, replace the alarm. A new battery cannot fix an expired sensor.',
      },
      {
        heading: 'Identify the battery type',
        text: 'Some alarms use a replaceable 9-volt or AA batteries. Others have a sealed 10-year battery that cannot be replaced — when a sealed alarm chirps at end of life, replace the whole alarm. Hardwired alarms usually have a backup battery. The label on the alarm lists the exact batteries approved for it; use only those.',
      },
      {
        heading: 'Swap the battery',
        text: 'Open the battery compartment or drawer as the manufacturer directs. Note how the old battery sits, remove it, and fit the new one the same way, matching the + and − marks. Close the compartment fully — many alarms will not remount or will chirp if the drawer is not shut.',
      },
      {
        heading: 'Dust, remount, and test',
        text: 'Gently dust or vacuum the alarm vents with a soft brush. Twist the alarm back onto its mounting plate until it seats. Then press and hold the test button until the alarm sounds. Warn others in the home first — it is loud by design.',
      },
      {
        heading: 'If it still chirps, replace the alarm',
        text: 'Chirping that continues after a correct new battery usually means the alarm is at the end of its life. Replace the whole alarm right away, following the new alarm instructions for placement. Test every alarm in the home monthly, and replace replaceable batteries at least once a year.',
      },
    ],
    callProfessional: [
      'The alarm is hardwired and the wiring, connector, or mounting is damaged or loose — call a licensed electrician.',
      'Alarms are interconnected and one unit behaves oddly after a battery change.',
      'You cannot reach the alarm safely, even with a step ladder.',
      'You are unsure whether your home has enough alarms or where they should be — your local fire department can advise, and an electrician can install hardwired units.',
    ],
    commonMistakes: [
      'Putting a new battery in an alarm that is 10 years old or older. The sensor wears out; replace the alarm.',
      'Using whatever battery is in the drawer. Use only the type the manufacturer lists for that alarm.',
      'Removing the battery to stop cooking nuisance alarms. Use the hush button if your alarm has one, and never leave an alarm disabled.',
      'Forgetting to test after the change. The test button is the only proof the alarm can sound.',
      'Trying to open a sealed 10-year alarm. When it chirps, replace the whole unit.',
    ],
    sources: [
      {
        label: 'U.S. Fire Administration — Smoke Alarms (battery care and 10-year replacement)',
        url: 'https://www.usfa.fema.gov/prevention/home-fires/prepare-for-fire/smoke-alarms/',
      },
      {
        label: 'NFPA — Installing and Maintaining Smoke Alarms',
        url: 'https://www.nfpa.org/education-and-research/home-fire-safety/smoke-alarms/installing-and-maintaining-smoke-alarms',
      },
    ],
    faqs: [
      {
        question: 'Why is my smoke alarm chirping?',
        answer:
          'A single chirp every 30 or 60 seconds usually means the battery is low. If chirping continues after a correct new battery, the alarm is likely at end of life and must be replaced.',
      },
      {
        question: 'How often should batteries be replaced?',
        answer:
          'For alarms with replaceable batteries, fire safety guidance says at least once a year, and right away when the low-battery chirp starts. Sealed 10-year alarms are replaced as a whole unit.',
      },
      {
        question: 'How do I know how old my alarm is?',
        answer:
          'The manufacture date is printed on the back or side of the alarm. Replace the alarm 10 years from that date. If there is no date, replace it.',
      },
      {
        question: 'How often should I test my alarms?',
        answer:
          'Test every alarm once a month with the test button. If an alarm does not sound, replace the battery or, if it is old, replace the alarm right away.',
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function guidesInCategory(slug: CategorySlug): Guide[] {
  return guides.filter((g) => g.category === slug);
}

/** Categories that earn a category page: at least 2 guides (per brief). */
export function activeCategories(): Category[] {
  return categories.filter((c) => guidesInCategory(c.slug).length >= 2);
}
