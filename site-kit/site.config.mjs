// site.config.mjs: every word and every review on the Above All site lives here.
// Edit this file, then run:  node build-above-all.mjs
// Reviews are verbatim from the company's Google listing. "[...]" marks a cut. {curly braces} mark the
// phrase that gets the chalk line under it (display only, the braces are never shown).

export default {
  slug: 'above-all',
  title: 'Above All Roofing & Exteriors | Winnipeg Roofing, Siding & Insulation',
  description: 'The 8 things Winnipeg homeowners worry about before hiring a roofer, answered by the people who hired Above All. 4.7 stars from 314 Google reviews. Free written quotes.',

  // The site's own address, used for the picture and link shown when someone shares it. Change it when a real domain is added.
  siteUrl: 'https://aboveallroofing.vercel.app',

  phone: '204-999-4674',
  tel: '+12049994674',
  address: { line: '1-615 Mission St', city: 'Winnipeg, Manitoba', post: 'R2J\u00a04M1' },
  hours: 'Monday to Friday, 8 am to 4 pm',
  maps: 'https://www.google.com/maps?cid=10426644434556453289',
  mapEmbed: 'https://www.google.com/maps?q=Above+All+Roofing+%26+Exteriors+Inc.,+615+Mission+St+%231,+Winnipeg,+MB+R2J+4M1&z=14&hl=en&output=embed',
  reviewsUrl: 'https://www.google.com/maps?cid=10426644434556453289',
  rating: '4.7', reviewCount: '314',
  social: [
    ['Instagram', 'https://www.instagram.com/aboveallroofingandexteriorswpg/'],
    ['Facebook', 'https://www.facebook.com/AboveAllProjects'],
    ['YouTube', 'https://www.youtube.com/user/aboveallwinnipeg'],
    ['LinkedIn', 'https://www.linkedin.com/company/above-all-roofing-exteriors-wpg/'],
  ],

  // Paste a form endpoint here (Formspree, GoHighLevel webhook, etc). While it is empty the form tells
  // people to call instead of pretending it was sent.
  formEndpoint: '',

  hero: {
    kicker: 'Roofing, siding and insulation in Winnipeg',
    h1: 'Don’t let anyone on your roof until you read this.',
    sub: 'Eight things can go wrong when you hire a contractor. Here is how each one gets handled, told by Winnipeg homeowners who lost sleep over the same thing.',
    cta: 'Get my free quote',
    cta2: 'Show me the 8 worries',
  },

  letter: {
    h: 'You’re not scared of a new roof. You’re scared of who you’ll get.',
    p: [
      'You know the story, because it happened to your neighbour.',
      'Great guy at the kitchen table. Firm handshake. Took the deposit. Then the phone went quiet.',
      'Or the crew did turn up, tore half the roof off, and called at lunch to say there was “a problem” and it was going to cost extra.',
      'Or it all looked fine, right up until the first real storm. And the number on the invoice was no longer in service.',
      'So now you have three quotes on the counter, and you haven’t called any of them back. Meanwhile the shingles keep curling, and every time it rains you look up at the ceiling.',
      'That isn’t procrastination. <b>That’s good sense.</b>',
      'So we won’t ask you to trust us. We’ll ask you to check us.',
    ],
  },

  worriesHead: { h: 'Your biggest worries about hiring a contractor.', s: 'Answered by people who had them.' },

  worries: [
    {
      id: 'show-up',
      q: 'How do I know you will even show up?',
      a: 'You’ll have a name, a date and a number to call. Before anyone lifts a ladder.',
      p: [
        'Most no-shows start with a bad handoff. The salesperson thought the office called you. The office thought the crew did. And you’re at the window with a coffee, looking at an empty driveway.',
        'So we run it like a relay. At every stage, one specific person has your job in their hands, and you know who it is.',
      ],
      relay: [
        ['Your advisor', 'Comes out, measures, and prices the job in writing.'],
        ['The office', 'Books you in and holds your place in the schedule.'],
        ['Your supervisor', 'Emails you personally with an introduction and your schedule.'],
        ['The team leader', 'Runs the crew on site and gives you a daily update.'],
      ],
      reviews: [
        { n: 'Cyndy Penner', t: 'I had contacted other companies but they did not come to estimate and to do the work as they said they would with no communication. Mostly I was happy about the {reliableness related to time commitments}, the excellent workmanship and the reasonable price.' },
        { n: 'Calvin Grysiuk', t: '{Dan showed up right on appointment time} gave the free estimate, with the instructions how to proceed, everything was booked and within a week the guys came and did the work again on the appointment time.' },
      ],
    },
    {
      id: 'rot',
      q: 'What happens when you find rot under there?',
      a: 'We stop. We show you. You decide.',
      p: [
        'Nobody can see through shingles. Not us, and not the last company that quoted you. So anyone who swears there’s “no chance of extra cost” before the old roof is off is guessing with your money.',
        'We’d sooner have the awkward talk early. Your advisor goes over what rot could cost before you sign. Once the deck is bare, we go over the wood for rot. If there’s more than anyone expected, the team leader calls you, walks you through the options, and confirms the price with you before the new wood goes down.',
        'No mystery line on the invoice. No “while we were up there.”',
      ],
      reviews: [
        { n: 'Lise B', t: 'Jesse came down several times to walk us through what he was seeing up there and making sure we were okay with everything. He took a couple of reference photos {so that we could see it with our own eyes.} [...] they replaced the trusses that had rotted, sealed everything watertight, and then reshingled to match our current ones.' },
        { n: 'Raf & Jocelyn A.', t: 'From the quote process, to the install, everything went according to plan, and within budget. [...] We had some water damage hiding underneath the old siding, and {they made sure we could see everything before removing and replacing.}' },
      ],
    },
    {
      id: 'nails',
      q: 'Will my yard be full of nails for the next five years?',
      a: 'Tarps before. Magnet after.',
      p: [
        'An old roof comes off with thousands of nails in it, and every one of them would love to end up in your lawn, your mower or your dog’s paw. So the cleanup starts before the tear-off does.',
        'Tarps go down to keep nails and debris out of the grass. Plywood goes up along the walls. More plywood goes under the trailer when the ground is soft, so you don’t inherit ruts.',
        'Then, when the last shingle is on, we run a magnet over the property and do a final walk-around. The goal is simple: leave your place the way we found it.',
      ],
      yard: {
        clips: [
          ['yard-1', 'Plywood goes up along your walls.', 'A crew member leaning sheets of plywood along the wall of a house before the tear-off'],
          ['yard-2', 'Tarps go down over the yard.', 'A wide tarp covering the ground below the roof edge, with the Above All trucks parked outside'],
          ['yard-3', 'The old roof leaves by the armload.', 'A crew member carrying a stack of old shingles away on one shoulder'],
        ],
        h: 'The way we found it.',
        p: 'That’s the goal on every job. The covers come off, the magnet goes over the property, and we take one last walk around the yard.',
      },
      reviews: [
        { n: 'Tony Sanchez', t: 'My property was well taken cared of from the beginning with protective covers for the deck & A/C. {Multiple magnet sweeps of the grounds} to pick up stray nails! Gutters cleaned. Imagine the repair itself! Fantastic work and done efficiently.' },
        { n: 'Don G.', t: 'The Above All Roofing team were hard working young guys with tremendous energy and completed the job in one day. They cleaned up and {not one nail was left anywhere.} The job was done to perfection.' },
      ],
    },
    {
      id: 'photos',
      q: 'I cannot get up there. How do I know the work is any good?',
      a: 'Stay off the ladder. We’ll bring the roof down to you.',
      p: [
        'You’re about to spend thousands of dollars on something you can’t see from the driveway. Bad roofers count on that.',
        'So make us prove it. Ask your team leader for photos: before, during and after. Our crews are used to taking them, and used to emailing them over. Before we leave, you get a final walk-through with the foreman and a straight answer to anything you want to point at.',
      ],
      stages: [
        ['From the driveway', 'This is all you can check yourself.'],
        ['From the ridge', 'This is what you’re paying for.'],
        ['From above', 'This is what you should be shown.'],
      ],
      reviews: [
        { n: 'Darren Synchyshyn', t: 'During the service, the team took {before and after pictures so we could see what had been done,} being it\'s a two story home and then emailed them to us for our review.' },
        { n: 'Grace Lynn', t: 'After a big wind storm, a few shingles grew wings and flew off my roof. The gang came down and quickly repaired the missing shingles [...] it was really great to see {they sent pictures of the before, during and after} of their work. I love that detail.' },
      ],
    },
    {
      id: 'warranty',
      q: 'Your warranty is worthless if you go out of business.',
      a: 'True. So ask how long we’ve already been here.',
      p: [
        'A 50-year warranty from a three-year-old company is really just a nice piece of paper. The only warranty worth having comes from someone who’ll still pick up the phone.',
        'Above All has worked on Winnipeg homes for over 20 years. New roofs carry a standard 7-year workmanship warranty. Siding, aluminum and insulation carry 5. The manufacturers cover their own materials separately, for up to 50 years. You’ll find it all in writing on page 6 of your proposal.',
        'But paper only tells you what a company has to do. Look at what happened after the paper ran out.',
      ],
      fine: 'Repairs don’t usually carry a workmanship warranty. We’d rather you heard that from us now.',
      timeline: {
        max: 21,
        paper: [[5, '5 years', 'Siding, aluminum and insulation workmanship warranty'], [7, '7 years', 'Roof workmanship warranty']],
        people: [[6, 'Year 6', 'Nancy calls. We come back.'], [12, 'Year 12', 'Moshe calls. Warranty’s long gone. We come back anyway.']],
        now: ['21 years', 'Still in Winnipeg. Still answering.'],
      },
      reviews: [
        { n: 'Moshe Kempner', t: 'Installed a new roof 12 years ago and got wonderful repairs and service {even after the warranty time expired !!!}' },
        { n: 'Nancy Cull', t: 'I also had them replace my roof take out my chimney and do insulation in my attic all at the same time. The job went seamless and professionally. [...] And {after 6 years they came back to do a repair.} Extremely impressed!' },
      ],
    },
    {
      id: 'open',
      q: 'How long is my house going to sit open?',
      a: 'A few hours to a day. Then it’s covered.',
      p: [
        'That’s how long it takes to strip an old roof. It’s the only stretch when your house is exposed, so it’s the part we plan everything else around.',
        'We book your tear-off around the forecast. Once the deck has been checked, ice and water shield and synthetic underlayment go down, and then the shingles.',
        'Plenty of homes get stripped and shingled in a single day. A steep pitch, three old layers or all-new sheathing takes longer. You’ll hear that at the start of the job, not halfway through it.',
      ],
      strip: [
        ['Old roof off', 'day-1', 'Straight down on a roof with the old shingles stacked up and the wood deck showing'],
        ['Deck checked', 'day-2', 'A crew member going over a bare wood roof deck, seen from above'],
        ['Shield and underlayment', 'day-3', 'Dark ice and water shield along the roof edge with yellow underlayment beside it, seen from above'],
        ['Shingles on', 'day-4', 'A finished shingle roof with straight ridges, seen from above'],
      ],
      reviews: [
        { n: 'Jocelyn Ayson', t: '{On day of replacement team showed up in the morning and was able to wrap up by early evening.} They did a wonderful job with cleanup, left no mess or debris and even took down loose christmas lights for us.' },
        { n: 'Mark Pomehichuk', t: 'This ended up in Adrian reaching out and indicating {they could get the roof done a couple days earlier} which we were definitely onside for because of the weather forecast for later that same week (rain/wind).' },
      ],
    },
    {
      id: 'price',
      q: 'You are probably not the cheapest.',
      a: 'Correct.',
      p: [
        'We could be. It’s easy. Every roofer in Winnipeg can buy the same good shingles from the same good suppliers. So when one quote lands way below the rest, the savings didn’t come from the shingles.',
        'They came from the people nailing them down. Overtime. Vacation pay. Training. Safety gear. Those are the first things to go when a price has to drop, and they’re the reason our best people stay.',
        'You can pay for a roof once. Or you can pay for a cheap one, and then pay for a roof.',
      ],
      crewCap: 'Same shingles as the other quote. Different people.',
      askHead: 'Getting three quotes? Good. Ask all three these five questions.',
      ask: [
        ['Who’s actually going to be on my roof?', 'About 90% of our work is done by our own trained staff. The rest goes to long-term subcontractors we’ve vetted.'],
        ['What if someone gets hurt on my property?', 'Our workers are covered by WCB, we carry liability insurance, and we’re COR safety certified.'],
        ['Is this a quote, or an estimate?', 'A quote. For new installs and full projects it’s a firm price based on a detailed assessment, and it’s free.'],
        ['What do you do if you find rot?', 'We call you, go through the options, and agree on the cost before we carry on.'],
        ['How long do you stand behind your labour?', '7 years on roofing. 5 years on siding, aluminum and insulation. In writing.'],
      ],
      reviews: [
        { n: 'C. Jordan Lontajo', t: '{Was Above All the cheapest quote we had received? No, but the work is outstanding, worth every penny!} Their customer service alone is worth it.' },
        { n: 'Nick De La Cruz', t: 'I got 3 other quotes which were cheaper but the professionalism just wasn\'t there. [...] In my opinion {a roof is not something you should leave to the lowest bidder} especially in an industry known for fly by night amateurs who sub-contract out their work' },
      ],
    },
    {
      id: 'weather',
      q: 'Will it actually hold up to our weather?',
      a: 'Shingles alone won’t. That’s why there are five more layers.',
      p: [
        'Thirty above in July. Thirty below in January. Hail, wind, and ice that creeps up under the shingles in spring. It’s stitched right on our crew’s hats: “Built for the elements.”',
        'A roof that lasts here is a stack, laid in the right order, to the manufacturer’s spec. Skip a layer and nobody can tell from the street. You find out later, from the ceiling.',
        'And because heat escaping into the attic is what feeds ice dams, we have insulation and ventilation people too. Not just roofers.',
      ],
      layers: [
        ['Roof deck', 'Inspected for rot and repaired first.', 'A crew member walking a bare wood roof deck in evening light'],
        ['Flashing and drip edge', 'Steers water off the wood and into the eavestrough.', 'Metal flashing fitted where the roof meets a wall'],
        ['Ice and water shield', 'The dark band along the edge. It seals the spot where ice dams push water back.', 'A roof seen from above, with a dark band of ice and water shield along its outer edge and a roofer at work'],
        ['Synthetic underlayment', 'A second line of defence across the whole roof.', 'A roofer laying teal synthetic underlayment across a roof'],
        ['Shingles', 'Nailed to the manufacturer’s spec, so your warranty stands.', 'A crew member carrying a bundle of shingles up the ladder, then setting and nailing them course by course'],
        ['Vents and ridge cap', 'Lets the attic breathe and finishes the peak.', 'Drone view of a finished roof with new vents and capped ridges'],
      ],
      reviews: [
        { n: 'Miss Bee-Hatch', t: 'The roof looks beautiful, {we have had extreme weather since the installation and we have had zero major/minor issues} and our utility bills are better.' },
        { n: 'Morna Cook', t: '[...] dead on quoted time and price, {no issues on work even after 4 years now.}' },
      ],
    },
  ],

  creds: {
    h: 'Don’t take our word for it. Take theirs.',
    list: [
      ['gaf.png', 'GAF Master Elite roofing contractor', 104, 104],
      ['haag.png', 'HAAG Certified Inspector, residential roofs', 100, 96],
      ['cor.png', 'COR safety certified', 136, 96],
      ['bbb.png', 'BBB Accredited Business', 126, 50],
      ['meca.png', 'Manitoba Exterior Contractors Association member', 320, 290],
      ['mhba.png', 'Manitoba Home Builders’ Association member', 400, 306],
    ],
  },

  services: {
    h: 'One call covers the whole outside of your house.',
    rows: [
      ['Roofing', 'Asphalt shingles, synthetic slate and cedar, Euroshield, cedar shakes and metal.', 'svc-roofing'],
      ['Siding', 'James Hardie fibre cement, KWP engineered wood, vinyl and metal.', 'svc-siding'],
      ['Soffit, fascia and eavestrough', 'Seamless eavestrough formed on site, aluminum soffit and fascia, gutter guards.', 'svc-aluminum'],
      ['Insulation', 'Blown-in cellulose, batts and spray foam. We’ll submit your Efficiency Manitoba rebate paperwork for you.', 'svc-insulation'],
      ['Repairs and storm damage', 'Leaks, wind, hail, lifted shingles, ice dams and roof snow removal.', 'svc-repair'],
    ],
  },

  wall: { h: '314 Google reviews. Here are 22 more.', s: 'Drag them around, or sit back and let them roll by.' },
  carousel: [
    { n: 'Evan Hodgson', t: 'Above All legitimately made our home 40 years younger. We couldn\'t be happier with how our project turned out.' },
    { n: 'Andreia Sousa', t: 'They didn’t believe a full roof replacement was warranted based on one small problem area, particularly when the rest of the roof was still in good condition. It’s refreshing to come across a company that genuinely values honesty, quality workmanship, and customer service.' },
    { n: 'Maureen Garand', t: 'I called Above All Roofing after my house was hit by lightning in June. They made sure that my roof was patched and not leaking. [...] They made a stressful time so much easier. Thank you!!' },
    { n: 'Lorraine Scollin', t: 'Above All did my garage roof and they arrived ON TIME and finished by noon and didn\'t leave a single nail or old shingle lying around. I highly recommend them.' },
    { n: 'Sheri Block', t: 'They told me I had another 4 to 5 years of use with the roof so to wait. [...] The price stayed the same after 4 years, which surprised me. Their crew was professional and courteous.' },
    { n: 'Joe Gacheru', t: 'I contacted several other companies but never received a response [...] Above All Roofing treated my project with respect and professionalism. They did a fantastic job, were extremely professional, and offered a great price.' },
    { n: 'Michel Hébert', t: 'They even helped me push my truck with a dead battery up and down the driveway [...] Nice clean finished project, no trampled flowers, no surprises. Positive experience all around.' },
    { n: 'Dave Bergmuller', t: 'You will find that they are not the cheapest, but in the end, you want a company you can trust, and I was willing to pay to have someone I know would take care of the job.' },
    { n: 'Rob Dodds', t: 'Thank you above all for my blow in attic insulation my house is a lot warmer and the furnace turns on way less now. I really appreciate it.' },
    { n: 'Silvana Buccini', t: 'We knew they were busy, but they sent someone out right away to assess the damage and provide a temporary fix [...] Best of all, their prices are so fair, we didn’t have to go through our home insurance!' },
    { n: 'Luba Krosney', t: 'We’re absolutely thrilled with how our home’s new siding turned out! [...] They worked efficiently, cleaned up beautifully afterward, and completed the project right on schedule and within the quoted budget.' },
    { n: 'Rachel Hunter', t: 'Provided an estimate same day and did not oversell or recommend replacement, but based on my description recommended repair. I appreciated the honesty.' },
    { n: 'Brian S', t: 'They finished the work in one day as promised and cleaned up the site. The only way I’d known they were there was the yard sign they left behind and a fantastic looking job when done!' },
    { n: 'Jason S', t: 'Removed the old siding and insulation, re-insulated, and installed Hardie Board. The house looks brand new. The installer was unreal. The detail work on our Board & Batten is perfect.' },
    { n: 'Robert Fields', t: 'Everything was clearly communicated, Installers were very professional, and the roof looks great! I also appreciate the time they took to make sure there were no nails or debris left lying around in my yard.' },
    { n: 'Donna Sul', t: 'Called around to other numerous ‘sunroom’ companies and they didn’t want to touch it. My last call was to Above All roofing. Dan contacted me the next day and provided me with 2 options on how to repair it.' },
    { n: 'Bruno Frossard', t: 'There were a couple of minor damages during the job execution, but they were honest about it, took responsibility, and fixed everything without any hassle.' },
    { n: 'Jeremy Penner', t: 'One time I decided to go with somebody else who sounded more knowledgeable, and had a more expensive quote, and I ended up completely regretting that decision. Lesson learned... just go with Above All.' },
    { n: 'Paige Taw', t: 'Communication was excellent throughout the project. The team kept us informed about their schedule and showed up when they said they would.' },
    { n: 'Lynne Timmy', t: 'They laid a large tarp across my backyard to protect it from debris, which I really appreciated. The team worked diligently until the project was completed.' },
    { n: 'Shaun Kaluznick', t: 'I wasn’t home at the time but the repair man was awesome. [...] Sent photos when finished and took the time to look around to see if there were any other areas of concern.' },
    { n: 'Betty Makar', t: 'The shingling was done in one day, quickly, professionally with all cleaned up by end of day. [...] We are extremely pleased with our experience with Above All Roofing and Exteriors' },
  ],

  offer: {
    h: 'Find out what your roof really needs. It’s free.',
    lead: 'Sometimes the honest answer is “you’ve got a few good years left.” If that’s you, you’ll hear it from us.',
    steps: [
      ['Tell us what’s going on.', 'Fill in the form or call. If you’ve got photos, even better.'],
      ['An advisor comes to you.', 'They measure, bring samples, and talk you through your options.'],
      ['You get a firm price in writing.', 'Take it, compare it, sleep on it.'],
    ],
    ps: '<b>P.S.</b> Our season is short, and the calendar fills in the order people say yes. If your roof has to be done this year, the best time to get a price is before everyone else’s starts leaking.',
    fine: 'Quotes are free for new installs and full projects. Service calls to diagnose or repair a problem may have a fee. We’ll tell you before we come out.',
  },

  visit: { h: 'Come see us. We’re not going anywhere.' },
};
