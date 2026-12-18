/* C:US — character data
 * All coordinates come from the Figma file (1440 × 900 frame).
 * Sticker / SFX coordinates are relative to the card's "Panel wrap" (300 × 352).
 */
window.CUS_CHARACTERS = [
  {
    key: 'sweet',
    name: 'THE SWEET-TOOTH KID',
    tone: '#EADFF7',        // character panel background
    toneDots: '#D9C8F2',    // craving panel screentone
    comboDots: 'rgba(156,122,216,.55)', // picked combo screentone
    bg: 'img/bg_sweet.webp',
    img: 'img/char_sweet.webp',
    // detail-page cutout box (left, top, width, height)
    cut: { x: 21.6, y: 56, w: 482.7, h: 724 },
    bubble: { x: 353, y: 20, w: 224, h: 191, tw: 151, text: 'Ten minutes until class! Let’s eat something sweet!' },
    tail: { base: [366, 150], tip: [324, 170], spread: 12 },
    plateW: 396,
    cravings: 'Sweet · Creamy · Quick', cravSize: 48,
    desc: 'An after-school snack run — something sweet, ready in minutes.',
    combos: [
      { title: 'Chocolate + Banana Milk', size: 34, sub: 'Recommended · 3 easy steps' },
      { title: 'Yonsei Cream Bread', size: 34, sub: 'No cooking — open it up and taste' }
    ],
    select: {
      wrap: { x: 5, y: 0, r: -1.5 },
      sfx: { text: 'YUM?', x: 192, y: 57, size: 18, r: -21 },
      stickers: [
        { src: 'heart',    x: 76,  y: -10, w: 29, h: 27, r: 12 },
        { src: 'lollipop', x: 233, y: 100, w: 34, h: 50, r: -23 },
        { src: 'sparkle',  x: 49,  y: 113, w: 41, h: 44, r: 0 }
      ]
    }
  },
  {
    key: 'fuel',
    name: 'THE STUDY SURVIVOR',
    tone: '#DCEBF7',
    toneDots: '#A9C9E8',
    comboDots: 'rgba(94,155,216,.55)',
    bg: 'img/bg_fuel.webp',
    img: 'img/char_fuel.webp',
    cut: { x: 21.5, y: 56, w: 482.7, h: 724 },
    bubble: { x: 316, y: 15, w: 224, h: 163, tw: 151, text: 'Class starts soon… can we make this a proper meal?' },
    tail: { base: [342, 142], tip: [298, 168], spread: 11 },
    plateW: 383,
    cravings: 'Filling · Savory · Comforting', cravSize: 41,
    desc: 'Dinner before the next class — warm, filling, and fast.',
    combos: [
      { title: 'Kimchi Ramen + Rice Ball', size: 40, sub: 'Omori kimchi stew ramen + tuna mayo rice ball · the only fuel he needs' }
    ],
    select: {
      wrap: { x: -3, y: 5, r: 1 },
      sfx: { text: 'GRMBL…', x: 31, y: 36, size: 18, r: 12 },
      stickers: [
        { src: 'battery', x: 76,  y: 157, w: 39, h: 24, r: -13 },
        { src: 'sweat',   x: 93,  y: -1,  w: 15, h: 22, r: 16 },
        { src: 'pencil',  x: 196, y: 45,  w: 24, h: 28, r: -8 }
      ]
    }
  },
  {
    key: 'mix',
    name: 'THE COMBO CREW',
    tone: '#FADDD6',
    toneDots: '#EBB4A7',
    comboDots: 'rgba(236,127,102,.55)',
    bg: 'img/bg_mix.webp',
    img: 'img/char_mix.webp',
    cut: { x: 26, y: 168, w: 525, h: 612 },
    bubble: { x: 291, y: 56, w: 242, h: 146, tw: 169, text: 'Wait, put that in too! We’re making our own combo.' },
    tail: { base: [332, 182], tip: [306, 218], spread: 11 },
    plateW: 318,
    cravings: 'Bold · Shareable · Playful', cravSize: 44,
    desc: 'A snack adventure with friends — mix it, share it, talk about it.',
    combos: [
      { title: 'Mark’s Meal + Dessert', size: 40, sub: 'Tteokbokki + spaghetti ramen + sausage + cheese · then something sweet to share' }
    ],
    select: {
      wrap: { x: 3, y: 0, r: -1 },
      sfx: { text: 'HAHA!', x: -18, y: 52, size: 24, r: 12 },
      stickers: [
        { src: 'note',   x: 31,  y: -31, w: 36, h: 38, r: -31 },
        { src: 'star',   x: 147, y: -34, w: 35, h: 30, r: 10 },
        { src: 'bubble', x: 226, y: -26, w: 40, h: 37, r: 8 }
      ]
    }
  },
  {
    key: 'break',
    name: 'THE OFFICE ESCAPEE',
    tone: '#E5EEDA',
    toneDots: '#BCD2A4',
    comboDots: 'rgba(125,178,87,.55)',
    bg: 'img/bg_break.webp',
    img: 'img/char_break.webp',
    cut: { x: 21.5, y: 56, w: 482.7, h: 724 },
    bubble: { x: 302, y: 16, w: 267, h: 135, tw: 194, text: 'Just a quick break. Something cool sounds good.' },
    tail: { base: [322, 122], tip: [286, 146], spread: 11 },
    plateW: 359,
    cravings: 'Cool · Easy · A little treat', cravSize: 48,
    desc: 'A quick escape from the desk — one cold drink, five quiet minutes.',
    combos: [
      { title: 'Milkis + Blue Lemonade', size: 28, sub: 'Recommended · pour, stir, sip' },
      { title: 'Vanilla Latte + Jolly Pong', size: 28, sub: 'No cooking · crunchy meets creamy' }
    ],
    select: {
      wrap: { x: -5, y: 8, r: 1.5 },
      sfx: { text: 'PHEW~', x: 22, y: 41, size: 24, r: 12 },
      stickers: [
        { src: 'clock',  x: 212, y: 41,  w: 30, h: 27, r: -15 },
        { src: 'coffee', x: 72,  y: 155, w: 35, h: 36, r: 14 },
        { src: 'cloud',  x: 80,  y: -10, w: 32, h: 26, r: -6 }
      ]
    }
  }
];

/* EP.2 SHOP — one shopping run per character + combo, split into stages.
 * key = `${character.key}-${combo 01|02}`
 * Coordinates are in the shelf panel (1000 × 736). `align` says how the 1672 × 941 photo
 * is placed: 'center' crops both sides, 'left' keeps the left edge (so the freezer handle shows).
 * `total` = everything that ends up in MY BASKET for this combo. */
window.CUS_SHOPS = {
  'sweet-01': {
    total: 3,
    // EP.4 MAKE — mix it on the window table
    make: {
      desk: 'img/sweet_kid/01_banana_milk/make/책상.webp',
      kid: ['Banana milk goes in first!', 'Now the choco… glug, glug!', 'Ta-da! Banana-choco milk!'],
      steps: ['STEP 1 · TAP THE BANANA MILK', 'STEP 2 · TAP THE CHOCO MILK', 'DONE · BANANA-CHOCO MILK!']
    },
    // FINALE — first sip
    sip: {
      bg: 'img/sweet_kid/common/마지막_편의점배경.webp',
      kidSip: 'img/sweet_kid/01_banana_milk/sip/mmm_초딩.webp',      // sipping, eyes closed — "Mmm…" and "worth it"
      kidFreeze: 'img/sweet_kid/01_banana_milk/sip/머리띵.webp',     // hand on the forehead — brain freeze
      lines: ['Mmm…!', 'BRAIN FREEZE—!!', '…totally worth it. 10/10, would sip again!'],
      verdict: 'Banana + choco = GENIUS.'
    },
    // EP.3 PAY — counter scene after shopping
    pay: {
      counter: 'img/sweet_kid/common/계산대.webp',
      prices: { banana: 1700, choco: 1500, ice: 900 },   // ₩
      ko: { banana: '바나나맛우유', choco: '초코에몽', ice: '얼음컵' },   // Korean names on the real packs (TRY IT FOR REAL list)
      // recipe cards (TRY IT FOR REAL → SAVING IT FOR YOUR TRIP?) — one PNG per food: its products + how to make it
      recipes: [
        { title: 'Banana + Choco Milk', items: ['banana', 'choco', 'ice'], steps: ['Pour banana milk into the ice cup, about 2/3 full.', 'Top it up with choco milk and watch it marble.', 'Stir and sip. Mind the brain freeze!'] }
      ],
      // how tall each item stands on the counter (px, panel coords) — ~11 cm bottle, ~12 cm carton/cup
      counterH: { banana: 122, choco: 138, ice: 132 },
      card: '0711',
      kid:   ['Okay… beep, beep, beep!', 'Mom said I can use her card!', 'Paid! Thanks, Mom!'],
      clerk: ['Welcome to C:US!', 'That’ll be ₩{total}.', 'Thank you! Here’s your receipt.']
    },
    kidSearch: 'img/sweet_kid/common/초딩고민.webp',   // worried look while hunting
    stages: [
      {
        shelf: 'img/sweet_kid/01_banana_milk/shop/1인칭 음료 진열대.webp', align: 'center',
        mission: 'MISSION · 1 BANANA MILK + 1 CHOCO MILK',
        lines: ['Banana milk and choco milk… where are they?', 'One more to go!', 'Got both! Now… an ice cup!'],
        items: [
          { id: 'banana', name: 'Banana Milk', img: 'img/sweet_kid/01_banana_milk/shop/바나나우유.webp', sfx: 'GRAB!',
            hot: { x: 108, y: 268, w: 392, h: 262 }, slot: { x: 70, y: 162, w: 112, h: 110, r: -3 } },
          { id: 'choco', name: 'Choco Milk', img: 'img/sweet_kid/01_banana_milk/shop/초코에몽.webp', sfx: 'SNAG!',
            hot: { x: 510, y: 246, w: 372, h: 284 }, slot: { x: 168, y: 130, w: 70, h: 140, r: 4 } }
        ],
        cta: 'GRAB AN<br>ICE CUP', ctaOn: 'Next stop: the ice cup freezer'
      },
      {
        shelf: 'img/sweet_kid/01_banana_milk/shop/얼음컵.webp', shelfOpen: 'img/sweet_kid/01_banana_milk/shop/얼음컵화면_문열림.webp', align: 'left',
        mission: 'MISSION · 1 ICE CUP (MEDIUM)',
        lines: ['Ice cups are in the freezer… open it up!', 'Medium size — the blue one!', 'All three! Let’s go pay!'],
        handle: { x: 12, y: 486, w: 90, h: 128, label: 'SLIDE TO OPEN →' },
        items: [
          { id: 'ice', name: 'Ice Cup', img: 'img/sweet_kid/01_banana_milk/shop/얼음컵 중.webp', sfx: 'CLINK!', sparkle: true, sound: 'ice',
            hot: { x: 338, y: 488, w: 322, h: 192 }, slot: { x: 116, y: 170, w: 86, h: 102, r: -2 } }
        ],
        cta: 'GO TO<br>CHECKOUT', ctaOn: 'Head to the counter'
      }
    ]
  },

  // SWEET · combo 02 — Yonsei cream breads (milk + choco), no cooking
  'sweet-02': {
    total: 2,
    music: 'sound/cute-music.mp3',   // "Cute Music" by danyvin (Pixabay) — replaces the default song for this combo
    kidSearch: 'img/sweet_kid/common/초딩고민.webp',
    pay: {
      counter: 'img/sweet_kid/common/계산대.webp',
      prices: { milkbread: 3100, chocobread: 3100 },   // ₩, from the shelf tags
      ko: { milkbread: '우유크림빵', chocobread: '초코크림빵' },
      recipes: [
        { title: 'Yonsei Milk Cream Bread', items: ['milkbread'], steps: ['Look for the Yonsei Milk pack with blue letters.', 'Tear the bag open. No cooking needed.', 'Split it in half: the milk cream is the best part.'] },
        { title: 'Yonsei Choco Cream Bread', items: ['chocobread'], steps: ['Its choco twin sits right next to the milk one.', 'Tear the bag open. No cooking needed.', 'Choco cream + crunchy chips. Great with milk.'] }
      ],
      counterH: { milkbread: 168, chocobread: 168 },  // a soft bread bag stands taller than a milk bottle
      queueX: [140, 290], doneX: [640, 770],
      card: '0711',
      kid:   ['Two breads… beep, beep!', 'Mom said I can use her card!', 'Paid! Thanks, Mom!'],
      clerk: ['Welcome to C:US!', 'That’ll be ₩{total}.', 'Thank you! Here’s your receipt.'],
      next: { word: 'LET’S<br>DIG IN!', hint: 'Next: open it up and taste' }
    },
    // EP.4 EAT — tear a bag → comic insert panel with the cross-section → the kid takes a bite
    eat: {
      bg: 'img/sweet_kid/common/마지막_편의점배경.webp',
      // bubbles: vector redraws of the C_US bubbles (img/sweet_kid/bubbles/eat_line.svg, eat_round.svg) + live text — crisp at any size
      start: 'Milk or choco\nwhich one go first?',
      steps: ['TAP A CREAM BREAD TO EAT', 'NOW TAP THE OTHER ONE!', 'DONE · CREAM BREAD PARTY!'],
      breads: [
        { id: 'milkbread', bag: 'img/sweet_kid/02_cream_bread/shop/우유크림빵.webp', cut: 'img/sweet_kid/02_cream_bread/eat/크림반갈.webp', kid: 'img/sweet_kid/02_cream_bread/eat/우유크림먹방.webp',
          title: 'YONSEI MILK CREAM BREAD', sfx: 'FLUFFY~!', sfx2: 'SO CREAMY!', bite: 'NOM!',
          line: 'Mmm… the milk\ncream is SO soft…!!' },
        { id: 'chocobread', bag: 'img/sweet_kid/02_cream_bread/shop/초코크림빵.webp', cut: 'img/sweet_kid/02_cream_bread/eat/초코반갈.webp', kid: 'img/sweet_kid/02_cream_bread/eat/초코크림먹방.webp',
          title: 'YONSEI CHOCO CREAM BREAD', sfx: 'CHOCO!!', sfx2: 'CRUNCHY CHIPS!', bite: 'CHOMP!',
          line: 'Choco chips?! Crunchy AND creamy!' }
      ],
      final: 'Milk or choco?\nI can’t pick!\nBoth!! >O<',
      verdict: 'Milk cream + choco cream = double happiness.'
    },
    stages: [
      {
        shelf: 'img/sweet_kid/02_cream_bread/shop/크림빵_진열대.webp', align: 'center',
        mission: 'MISSION · 1 MILK CREAM BREAD + 1 CHOCO CREAM BREAD',
        lines: ['Yonsei cream bread… milk and choco. Where are they?', 'One more — the choco one!', 'Got both! Let’s go pay!'],
        items: [
          { id: 'milkbread', name: 'Milk Cream Bread', img: 'img/sweet_kid/02_cream_bread/shop/우유크림빵.webp', sfx: 'GRAB!',
            hot: { x: 300, y: 256, w: 192, h: 258 }, slot: { x: 40, y: 50, w: 160, h: 138, r: -9 } },
          { id: 'chocobread', name: 'Choco Cream Bread', img: 'img/sweet_kid/02_cream_bread/shop/초코크림빵.webp', sfx: 'SNAG!',
            hot: { x: 508, y: 256, w: 192, h: 258 }, slot: { x: 124, y: 62, w: 160, h: 138, r: 7 } }
        ],
        cta: 'GO TO<br>CHECKOUT', ctaOn: 'Head to the counter'
      }
    ]
  },

  // FUEL (tired high schooler) · combo 01 — Omori kimchi stew ramen + rice ball (ramen aisle first)
  'fuel-01': {
    total: 2,
    music: 'sound/2am-lofi-vibes.mp3',   // "2AM Lofi Vibes" by Music-for-Videos (Pixabay) — sleepy late-night study beat
    kidSearch: 'img/fuel_student/common/고민하는 표정.webp',   // blank, half-asleep look while hunting
    kidRest: 'img/fuel_student/common/무표정.webp',            // every other bust shot: deadpan (same framing as the search face)
    // where the cutout sits in the little kid panel (240 × 220): search face / every other shot
    kidFit: { search: { x: -64, y: -66, w: 365 }, happy: { x: -64, y: -66, w: 365 } },
    panelDots: '#5E9BD8',
    talk: 'talk-big',
    // EP.3 PAY — same counter, pays with his own student check card
    pay: {
      counter: 'img/sweet_kid/common/계산대.webp',
      prices: { omori: 1500, tunamayo: 1500 },        // ₩ — ramen from the shelf tag
      ko: { omori: '오모리 김치찌개라면', tunamayo: '참치마요 삼각김밥' },
      recipes: [
        { title: 'Omori Kimchi Stew Ramen', items: ['omori'], steps: ['Peel the lid halfway, add the kimchi and soup packets.', 'Fill to the line from the store’s hot water dispenser.', 'Hold the lid down with chopsticks and wait 3 minutes.'] },
        { title: 'Tuna Mayo Rice Ball', items: ['tunamayo'], steps: ['Pull the middle strip (1) all the way down.', 'Slide off the right wrap (2), then the left one (3).', 'The seaweed stays crisp. Eat it with the ramen!'] }
      ],
      counterH: { omori: 162, tunamayo: 84 },        // big cup clearly taller than a hand-sized rice ball
      queueX: [140, 300], doneX: [612, 760],
      card: '0000',
      cardImg: 'img/fuel_student/01_kimchi_ramen/pay/학생체크카드_crop.webp', cardShape: 'is-portrait',
      cardWord: 'PAY WITH<br>MY CARD', cardHint: 'Tap your student card on the reader',
      cardLabel: 'Pay with my student card', paidWith: 'Student card',
      mission: 'MISSION · PAY WITH YOUR STUDENT CARD',
      kid:   ['Ramen… rice ball… beep, beep.', 'Student card… there’s still money on it, right?', 'Paid. Dinner secured… barely awake.'],
      clerk: ['Welcome to C:US!', 'That’ll be ₩{total}.', 'Thank you! Here’s your receipt.'],
      next: { word: 'LET’S<br>COOK IT!', hint: 'Next: hot water for the ramen' }
    },
    // EP.4 COOK — same window table as SWEET's MAKE: tear the lid, then rip & pour both soup packets (any order)
    cook: {
      desk: 'img/sweet_kid/01_banana_milk/make/책상.webp',
      cup: 'img/fuel_student/01_kimchi_ramen/shop/오모리라면.webp', cupOpen: 'img/fuel_student/01_kimchi_ramen/cook/뜯은 오모리.webp',
      packets: [
        { id: 'kimchi', kind: 'kimchi', name: 'kimchi soup', img: 'img/fuel_student/01_kimchi_ramen/cook/오모리 김치 스프.webp', open: 'img/fuel_student/01_kimchi_ramen/cook/뜯은 오모리 김치 스프.webp',
          topping: 'img/fuel_student/01_kimchi_ramen/cook/김치스프.webp', sfx: 'SQUISH…' },
        { id: 'powder', kind: 'powder', name: 'soup powder', img: 'img/fuel_student/01_kimchi_ramen/cook/오모리 분말스프.webp', open: 'img/fuel_student/01_kimchi_ramen/cook/뜯은 분말 스프.webp',
          topping: 'img/fuel_student/01_kimchi_ramen/cook/라면스프.webp', sfx: 'SHHHH…' }
      ],
      // hot water: comic panel over the dispenser photo — animated stream, splashes, steam
      water: { img: 'img/fuel_student/01_kimchi_ramen/cook/정수기.webp', sfx: 'GLUG GLUG…', sfx2: '90°C · HOT!' },
      steps: ['STEP 1 · GRAB THE LID & PULL IT BACK', 'STEP 2 · TAP A SOUP PACKET TO POUR', 'NOW THE OTHER PACKET!',
              'STEP 3 · TAP THE CUP FOR HOT WATER', 'DONE · NOW WAIT 3 MINUTES'],
      kid: ['Lid first… grab the tab and peel.', 'Kimchi soup, powder soup… whatever, one at a time.', 'One more packet…',
            'Soups in… now hot water.', 'Three minutes… I could nap in three minutes.'],
      cta: { word: 'LET IT<br>COOK!', hint: 'Hot water first', on: 'Next: wait 3 minutes' },
      // 3-minute wait: chopsticks hold the lid shut, the timer ticks a little… time skip → 00:00, beep beep beep
      wait: {
        img: 'img/fuel_student/01_kimchi_ramen/cook/젓가락 고정.webp', seconds: 180, tick: 3,
        skip: 'A LITTLE WHILE LATER…',
        steps: ['STEP 4 · WAIT 3 MINUTES', 'DONE · RAMEN READY!'],
        kid: ['Chopsticks on the lid… now we wait.', 'Huh…? Did I just doze off?', 'It’s ready! Finally… food.']
      },
      eatCta: { word: 'LET’S<br>EAT!', hint: 'Ramen’s ready — dig in!' },
      soon: 'Eating is coming soon!'
    },
    // EP.5 MEAL — a table in the store: chopsticks off the ramen, unwrap the rice ball the proper way (strip ↓, right →, left ←)
    meal: {
      bg: 'img/fuel_student/01_kimchi_ramen/eat/뷰.webp',
      cupWait: 'img/fuel_student/01_kimchi_ramen/cook/젓가락 고정.webp', cupDone: 'img/fuel_student/01_kimchi_ramen/eat/조리완 오모리.webp',
      onigiri: {
        base: 'img/fuel_student/01_kimchi_ramen/eat/삼김_뜯1.webp', left: 'img/fuel_student/01_kimchi_ramen/eat/왼쪽비닐.webp', nori: 'img/fuel_student/01_kimchi_ramen/eat/비닐 다 벗긴 삼각김밥.webp', strip: 'img/fuel_student/01_kimchi_ramen/eat/삼김_뜯1(뜯긴 부분).webp', right: 'img/fuel_student/01_kimchi_ramen/eat/삼김_뜯2_비닐_오른쪽.webp',
        tags: { strip: '① PULL THE STRIP DOWN ↓', right: '② SLIDE THE RIGHT SIDE OFF →', left: '③ NOW THE LEFT SIDE ←' }
      },
      steps: { both: 'TAP THE CHOPSTICKS · UNWRAP THE RICE BALL', ramen: 'NOW TAP THE CHOPSTICKS', og: 'NOW UNWRAP THE RICE BALL', done: 'DONE · READY TO EAT!' },
      kid: {
        start: 'Food… finally. Ramen first, or the rice ball?',
        ramen: 'Ahh… that smell. I’m awake now.',
        strip: 'Middle strip first… zip.',
        right: 'Right side… slowly…',
        left: 'Perfect peel! Not one torn piece of seaweed.',
        ready: 'Okay. Let’s eat.'
      },
      cta: { off: 'Open everything first', on: 'Ramen + rice ball — go!' },
      soon: 'The eating scene is coming soon!'
    },
    // EP.6 BREAK — mukbang, a humming kid outside, a memory… and then the clock
    story: {
      smile: 'img/fuel_student/01_kimchi_ramen/story/싱긋.webp', huh: 'img/fuel_student/01_kimchi_ramen/story/물음표.webp',   // "?.png" — the ? must be URL-escaped
      shock: 'img/fuel_student/01_kimchi_ramen/story/헉.webp', shockFront: 'img/fuel_student/01_kimchi_ramen/story/헉_front.webp',
      kid: { art: 'img/fuel_student/01_kimchi_ramen/story/남초딩신남.webp', bg: 'img/fuel_student/01_kimchi_ramen/story/kid_panel_bg.webp' },          // big pastel cream-bun & candy doodles (Figma AI)
      memory: { art: 'img/fuel_student/common/회상.webp', bg: 'img/fuel_student/01_kimchi_ramen/story/cloud_sky_bg.svg', line: 'I used to smile\nlike that over\nlittle things too…' },
      lines: {
        smile: 'Ahh… now I feel\nalive again.',
        shock: 'It’s already 3:30??\nNO WAY!!\nI’m gonna be late!!'
      },
      hints: ['Hm? What’s that sound…', 'Look outside', 'Hmm…', 'Wait… what time is it?'],
      steps: ['FINALLY… DINNER', 'HM? WHAT’S THAT SOUND?', 'A KID HUMMING OUTSIDE', 'A LITTLE MEMORY', 'WAIT— WHAT TIME IS IT?!'],
      verdict: 'Kimchi stew ramen + tuna mayo: 10/10 fuel. Now RUN.'
    },   // bigger shop bubble, nudged right (tail on his shoulder)
    stages: [
      {
        shelf: 'img/fuel_student/01_kimchi_ramen/shop/라면진열대.webp', align: 'center',
        mission: 'MISSION · 1 OMORI KIMCHI STEW RAMEN',
        lines: ['Ugh… so tired. My friends say Omori kimchi stew ramen is the best…', 'Found it… okay, this better be worth it.'],
        items: [
          { id: 'omori', name: 'Omori Kimchi Stew Ramen', img: 'img/fuel_student/01_kimchi_ramen/shop/오모리라면.webp', sfx: 'FINALLY…', sparkle: 'gold',   // gold glints — white ones vanish on the white cup
           
            hot: { x: 372, y: 282, w: 262, h: 240 }, slot: { x: 28, y: 92, w: 176, h: 170, r: -3 } }
        ],
        cta: 'FIND A<br>RICE BALL', ctaOn: 'Next stop: the rice ball fridge'
      },
      {
        shelf: 'img/fuel_student/01_kimchi_ramen/shop/삼김_진열대.webp', align: 'center',
        mission: 'MISSION · 1 TUNA MAYO RICE BALL',
        lines: ['Rice ball… tuna mayo, obviously. Where is it…', 'Tuna mayo, check. Okay… let’s go pay.'],
        items: [
          { id: 'tunamayo', name: 'Tuna Mayo Rice Ball', img: 'img/fuel_student/01_kimchi_ramen/shop/ㅊㅊㅁㅇ_삼각김밥.webp', sfx: 'NICE…', sparkle: 'gold',
            hot: { x: 414, y: 246, w: 200, h: 196 }, slot: { x: 166, y: 160, w: 104, h: 86, r: 5 } }
        ],
        cta: 'GO TO<br>CHECKOUT', ctaOn: 'Head to the counter'
      }
    ]
  },

  // MIX (three middle-school girls) · combo 01 — Mark's Meal + dessert. Starts with a 3-panel webtoon chat,
  // then four aisles, each run by a different friend; friend 2 pays at the counter ("we'll split it later!")
  // THE OFFICE ESCAPEE · combo 01 — Milkis + Blue Lemonade (김대리's five-minute escape before overtime)
  'break-01': {
    total: 3,
    guide: true,   // busy office shelves: glow + dashed outline on what to buy, so it's easy to spot
    music: 'sound/hurry-up-to-be-in-time.m4a',   // "Hurry up to be in time" by Music_for_Creators (Pixabay) — busy, late-for-work jazz
    kidRest: 'img/office_worker/common/고민.webp',
    kidFit: { happy: { x: -44, y: -64, w: 300 } },
    panelDots: '#9CC47A',
    make: {
      desk: 'img/sweet_kid/01_banana_milk/make/책상.webp',
      variant: 'office',
      kidImg: 'img/office_worker/common/계산 제조.webp', kidFit: { x: 4, y: 2, w: 232 },
      // Milkis goes in first (milky white at the bottom), then the blue lemonade floats on top
      img: {
        fill: 'img/office_worker/01_milkis_lemonade/make/밀키스만.webp',
        mix: 'img/office_worker/01_milkis_lemonade/make/완성품.webp',
        final: 'img/office_worker/01_milkis_lemonade/make/완성품.webp',   // no straw at the end of making
        aClosed: 'img/office_worker/01_milkis_lemonade/shop/밀키스.webp', aOpened: 'img/office_worker/01_milkis_lemonade/shop/밀키스.webp',
        bClosed: 'img/office_worker/01_milkis_lemonade/shop/블루레몬에이드.webp',
        pourA: 'img/office_worker/01_milkis_lemonade/make/밀키스 붓기.webp', pourB: 'img/office_worker/01_milkis_lemonade/make/블루레몬에이드 붓기.webp'
      },
      snd: { a: 'fizz', b: 'rip' },
      fx: { a: ['PSSHT!', 'FIZZ… GLUG!'], b: ['RIP!', 'GLUG GLUG GLUG!'] },
      alt: { a: 'Milkis can', b: 'Blue lemonade pouch', aBtn: 'Open and pour the Milkis', bBtn: 'Open and pour the blue lemonade', final: 'Finished Milkis blue lemonade — blue on top, milky white below' },
      kid: ['Milkis first… psssht!', 'Now the blue lemonade… glug, glug, glug.', 'Whoa, look at that color. It’s the ocean.'],
      steps: ['STEP 1 · TAP THE MILKIS', 'STEP 2 · TAP THE BLUE LEMONADE', 'DONE · OCEAN IN A CUP!']
    },
    // FINALE — the first big sip, giggling students, a work message… and back to work
    story: {
      ep: '<b>EP.5</b>BREAK',
      sipping: 'img/office_worker/01_milkis_lemonade/story/마시는중.webp', smile: 'img/office_worker/01_milkis_lemonade/story/마시고 맛있다.webp', huh: 'img/office_worker/01_milkis_lemonade/story/아련.webp',
      phone: 'img/office_worker/01_milkis_lemonade/story/띠링.webp', front: 'img/office_worker/01_milkis_lemonade/story/아련_front.webp',
      humWords: ['HAHAHA!', 'KYAA~'],
      kid: { art: 'img/office_worker/01_milkis_lemonade/story/웃는 여고생들.webp', bg: 'img/office_worker/01_milkis_lemonade/story/girls_panel_bg.webp', sfx: ['HAHAHA!', 'HEHE~'], sound: 'sound/girls-giggling.m4a' },
      memory: { art: 'img/office_worker/01_milkis_lemonade/story/학생때.webp', bg: 'img/fuel_student/01_kimchi_ramen/story/cloud_sky_bg.svg', line: 'In middle school,\nall I worried about\nwas what to eat…\nI miss those days.' },
      buzz: { scene: 'img/office_worker/01_milkis_lemonade/story/놀람.webp', fx: ['BZZZ…', 'BZZZ!'] },   // phone buzzes: a little startled side profile
      notify: { app: '업무 톡방 · WORK CHAT', from: 'Team Lead', text: 'Please gather the materials for tomorrow morning’s meeting and upload them before you leave today.' },
      lines: {
        smile: 'Ahh…\nI can breathe again.',
        sigh: 'Looks like overtime\ntonight… T.T'   // 오늘 야근각이네 T.T
      },
      hints: ['Hm? Who’s laughing?', 'Look over there', 'Hmm…', 'Bzzz…?', 'Check the phone'],
      steps: ['THE FIRST BIG SIP', 'GIGGLES BY THE DOOR', 'STUDENTS ON THEIR WAY OUT', 'A LITTLE MEMORY', 'BZZZ… A MESSAGE?', 'WORK CHAT…'],
      verdict: 'Milkis + blue lemonade: five minutes of ocean. Worth it.'
    },
    pay: {
      counter: 'img/sweet_kid/common/계산대.webp',
      kidImg: 'img/office_worker/common/계산 제조.webp', kidFit: { x: 4, y: 2, w: 232 },   // paying — soft smile
      prices: { lemonade: 1200, ice: 900, milkis: 1300 },   // ₩ — lemonade & ice cup from the freezer tags
      ko: { lemonade: '까페리얼 블루레몬에이드', ice: '얼음컵 (중)', milkis: '밀키스' },
      recipes: [
        { title: 'Milkis Blue Lemonade', items: ['milkis', 'lemonade', 'ice'], steps: ['Open the ice cup and pour in the Milkis, about 1/3 full.', 'Slowly pour the blue lemonade on top: blue above, milky white below.', 'Add a straw, take a big sip, and breathe.'] }
      ],
      counterH: { lemonade: 150, ice: 132, milkis: 126 },
      card: '0915',
      cardName: 'MY CARD', cardSkin: 'is-office', cardWord: 'PAY WITH<br>MY CARD', cardHint: 'Tap your card on the reader',
      cardLabel: 'Pay with my card', paidWith: 'My card',
      mission: 'MISSION · PAY WITH YOUR CARD',
      kid:   ['Beep… beep… beep.', 'My own card. A little treat for tonight.', 'Paid. Okay… five minutes of freedom.'],
      clerk: ['Welcome to C:US!', 'That’ll be ₩{total}.', 'Thank you! Here’s your receipt.']
    },
    stages: [
      {
        shelf: 'img/sweet_kid/01_banana_milk/shop/얼음컵화면_문열림.webp', align: 'left',
        kid: 'img/office_worker/common/한숨.webp', kidFit: { x: 36, y: -2, w: 168 },
        mission: 'MISSION · 1 ICE CUP + 1 BLUE LEMONADE',
        lines: ['Ugh… looks like overtime tonight.', 'One more… where’s the other one?', 'Ice and lemonade, check. Now the fizzy one.'],
        items: [
          { id: 'ice', name: 'Ice Cup', img: 'img/sweet_kid/01_banana_milk/shop/얼음컵 중.webp', sfx: 'CLINK!', sparkle: true, sound: 'ice',
            hot: { x: 338, y: 488, w: 322, h: 192 }, slot: { x: 150, y: 168, w: 86, h: 102, r: 3 } },
          { id: 'lemonade', name: 'Blue Lemonade', img: 'img/office_worker/01_milkis_lemonade/shop/블루레몬에이드.webp', sfx: 'COOL!',
            hot: { x: 700, y: 10, w: 150, h: 388 }, slot: { x: 58, y: 122, w: 96, h: 150, r: -6 } }
        ],
        cta: 'FIND THE<br>MILKIS', ctaOn: 'Next stop: the drinks fridge'
      },
      {
        shelf: 'img/office_worker/01_milkis_lemonade/shop/밀키스 음료진열대.webp', align: 'center',
        kid: 'img/office_worker/common/계산 제조.webp', kidFit: { x: 4, y: 2, w: 232 },   // found the Milkis — soft smile
        mission: 'MISSION · 1 MILKIS CAN',
        lines: ['Milkis… where is it…', 'Haa… you’re getting me through tonight.'],
        items: [
          { id: 'milkis', name: 'Milkis', img: 'img/office_worker/01_milkis_lemonade/shop/밀키스.webp', sfx: 'FIZZY!',
            hot: { x: 148, y: 16, w: 380, h: 188 }, slot: { x: 200, y: 118, w: 72, h: 152, r: 6 } }
        ],
        cta: 'GO TO<br>CHECKOUT', ctaOn: 'Head to the counter'
      }
    ]
  },
  'break-02': {
    total: 3,
    guide: true,
    music: 'sound/morning-coffee-shop.m4a',   // "Coffee - Morning Coffee Shop Music" by MondaMusic (Pixabay) — sleepy, lazy afternoon
    kidRest: 'img/office_worker/common/고민.webp',
    kidFit: { happy: { x: -44, y: -64, w: 300 } },
    panelDots: '#E9C46A',
    // OPENING — 3 PM sugar crash… then what Yuju said about Jolly Pong lattes
    chat: {
      tag: '3 PM · SUGAR CRASH',
      panels: [
        { side: 'left', img: 'img/office_worker/common/한숨.webp', alt: '김대리, rubbing his neck', tint: ['#E4E7EE', '#B7BECC'],
          bubble: 'side', line: 'Nope… I need more sugar.\nOvertime tonight, for sure…' },          // 안되겠다 당을 더 채워야겠다… 오늘 야근각이네..
        { side: 'right', img: 'img/office_worker/02_jollypong_latte/story/유주.webp', alt: 'Yuju, laughing', bg: 'img/office_worker/02_jollypong_latte/story/yuju_panel_bg.webp', tint: ['#FFF0BE', '#F2C94C'],
          bubble: 'left', line: 'Try a Jolly Pong latte!\nIt’s sooo good ♡' }                         // 죠리퐁 라떼 함 마셔봐 이거 짱 맛있음
      ],
      cta: { next: 'NEXT ➜', go: 'LET’S<br>SHOP!', hint: 'To the snack aisle!' }
    },
    make: {
      desk: 'img/office_worker/02_jollypong_latte/make/제조배경.webp',                 // inside the store, at the window table
      variant: 'office v-latte',
      kidImg: 'img/office_worker/common/계산 제조.webp', kidFit: { x: 4, y: 2, w: 232 },
      // the vanilla latte goes in first, then the Jolly Pong is piled on top like a little mountain
      img: {
        fill: 'img/office_worker/02_jollypong_latte/make/라떼만.webp',
        mix: 'img/office_worker/02_jollypong_latte/make/완성품.webp',
        final: 'img/office_worker/02_jollypong_latte/make/완성품.webp',
        aClosed: 'img/office_worker/02_jollypong_latte/shop/바닐라라떼.webp', aOpened: 'img/office_worker/02_jollypong_latte/make/뜯은 바닐라라떼.webp',
        bClosed: 'img/office_worker/02_jollypong_latte/shop/죠리퐁.webp',
        pourA: 'img/office_worker/02_jollypong_latte/make/바닐라라떼 붓기.webp', pourB: 'img/office_worker/02_jollypong_latte/make/죠리퐁 붓기.webp'
      },
      snd: { a: 'rip', b: 'cereal' },   // b: dry cereal tumbling, not a pour
      fx: { a: ['RIP!', 'GLUG GLUG…'], b: ['RIP!', 'RATTLE RATTLE~'] },
      alt: { a: 'Vanilla latte pouch', b: 'Jolly Pong bag', aBtn: 'Open and pour the vanilla latte', bBtn: 'Open the Jolly Pong and pile it on', final: 'Finished Jolly Pong latte — vanilla latte over ice with a mountain of Jolly Pong on top' },
      kid: ['Latte first… glug, glug.', 'Now the Jolly Pong… a whole mountain of it.', 'Hmm… is this enough?'],
      steps: ['STEP 1 · TAP THE VANILLA LATTE', 'STEP 2 · TAP THE JOLLY PONG', 'DONE · A JOLLY PONG MOUNTAIN!']
    },
    // FINALE — the first crunchy spoonful, a thought of Yuju, a photo, a KakaoTalk… and back to work
    story: {
      ep: '<b>EP.5</b>BREAK',
      mode: 'latte',
      sent: 'img/office_worker/02_jollypong_latte/story/카톡보냄.webp',   // the ending: sent to Yuju — smiling on a lovey-dovey heart pattern (Figma AI), no cup
      taste: 'img/office_worker/02_jollypong_latte/story/음미.webp',   // the first sip, savoring it — on the pastel dessert pattern from Yuju's panel
      smile: 'img/office_worker/02_jollypong_latte/story/냠냠.webp', photo: 'img/office_worker/02_jollypong_latte/story/사진찍는 중.webp', go: 'img/office_worker/02_jollypong_latte/story/가보자.webp',
      shot: 'img/office_worker/02_jollypong_latte/story/사진.webp',
      memory: { art: 'img/office_worker/02_jollypong_latte/story/유주신남.webp', bg: 'img/office_worker/02_jollypong_latte/story/yuju_pink_bg.webp', line: '', note: 'Loves sweets!', sfx: '♡' },   // Yuju (excited) on pale-pink doodle flowers, a doodle arrow: 단거 좋아함
      kakao: {
        room: '유주 ❤️', wall: 'img/office_worker/02_jollypong_latte/story/커플톡방 배경.webp', time: '3:02 PM',
        text: 'Yuju, I tried it your way — it’s seriously so good lol'   // 유주야, 너 말대로 먹어봤는데 진짜 맛있더라ㅋㅋ
      },
      lines: {
        smile: 'Whoa…\nthis is actually good?',            // 우옷... 맛있네?
        sweet: 'So sweet. It’s exactly\nthe taste Yuju loves.', // 완전 달다. 딱 유주가 좋아할 맛이네
        photo: 'Hold on… one photo.',
        go: 'Sugar: refilled.\nOkay, back to work!'           // 당 채웠으니까, 이제 다시 일하러 가자
      },
      hints: ['Yuju would love this', 'Take a photo', 'Send it to Yuju'],
      steps: ['THE FIRST SIP', 'YUJU’S KIND OF TASTE', 'CLICK!', 'TO YUJU ❤️'],
      verdict: 'Vanilla latte + Jolly Pong: crunchy, sweet, and a little bit in love.'
    },
    pay: {
      counter: 'img/sweet_kid/common/계산대.webp',
      kidImg: 'img/office_worker/common/계산 제조.webp', kidFit: { x: 4, y: 2, w: 232 },
      prices: { jolly: 1500, ice: 900, latte: 1400 },   // ₩ — latte & ice cup from the freezer tags
      ko: { jolly: '죠리퐁', ice: '얼음컵 (중)', latte: '까페리얼 바닐라라떼' },
      recipes: [
        { title: 'Jolly Pong Latte', items: ['latte', 'jolly', 'ice'], steps: ['Open the ice cup and pour in the vanilla latte.', 'Pile the Jolly Pong on top like a little mountain.', 'Scoop it up with a spoon while it’s still crunchy.'] }
      ],
      counterH: { jolly: 150, ice: 132, latte: 140 },
      card: '0915',
      cardName: 'MY CARD', cardSkin: 'is-office', cardWord: 'PAY WITH<br>MY CARD', cardHint: 'Tap your card on the reader',
      cardLabel: 'Pay with my card', paidWith: 'My card',
      mission: 'MISSION · PAY WITH YOUR CARD',
      kid:   ['Beep… beep… beep.', 'A little snack break. Just this once.', 'Paid. Let’s try Yuju’s recipe.'],
      clerk: ['Welcome to C:US!', 'That’ll be ₩{total}.', 'Thank you! Here’s your receipt.']
    },
    stages: [
      {
        shelf: 'img/office_worker/02_jollypong_latte/shop/과자진열대.webp', align: 'center',
        kid: 'img/office_worker/common/한숨.webp', kidFit: { x: 36, y: -2, w: 168 },
        mission: 'MISSION · 1 JOLLY PONG',
        lines: ['Jolly Pong… where are you…', 'Found it. A latte’s next, just like Yuju said.'],   // 안되겠다 당을 더 채워야겠다… 오늘 야근각이네.. / 아 맞다... 저번에 유주가 이거 이렇게 먹으면 엄청 맛있다 그랬었지
        items: [
          { id: 'jolly', name: 'Jolly Pong', img: 'img/office_worker/02_jollypong_latte/shop/죠리퐁.webp', sfx: 'CRINKLE!',
            tag: 'low', hot: { x: 406, y: 572, w: 214, h: 164 }, slot: { x: 170, y: 138, w: 98, h: 116, r: 4 } }
        ],
        cta: 'LATTE &amp;<br>ICE CUP', ctaOn: 'Next stop: the ice cup freezer'
      },
      {
        shelf: 'img/sweet_kid/01_banana_milk/shop/얼음컵화면_문열림.webp', align: 'left',
        kid: 'img/office_worker/common/계산 제조.webp', kidFit: { x: 4, y: 2, w: 232 },   // softened, thinking of Yuju
        mission: 'MISSION · 1 VANILLA LATTE + 1 ICE CUP',
        lines: ['A latte and an ice cup…', 'One more…', 'Okay. Let’s give it a try.'],   // 함 해봐야겠다
        items: [
          { id: 'latte', name: 'Vanilla Latte', img: 'img/office_worker/02_jollypong_latte/shop/바닐라라떼.webp', sfx: 'CREAMY!',
            hot: { x: 404, y: 10, w: 148, h: 388 }, slot: { x: 58, y: 130, w: 100, h: 135, r: -6 } },
          { id: 'ice', name: 'Ice Cup', img: 'img/sweet_kid/01_banana_milk/shop/얼음컵 중.webp', sfx: 'CLINK!', sparkle: true, sound: 'ice',
            hot: { x: 338, y: 488, w: 322, h: 192 }, slot: { x: 150, y: 168, w: 86, h: 102, r: 3 } }
        ],
        cta: 'GO TO<br>CHECKOUT', ctaOn: 'Head to the counter'
      }
    ]
  },
  'mix-01': {
    total: 7,
    music: 'sound/kpop-girls.mp3',   // "k-pop background music" by PoorArtistt (Pixabay) — bright girl-group vibe
    girls: { 1: 'img/여중딩/1.webp', 2: 'img/여중딩/2.webp', 3: 'img/여중딩/3.webp' },
    // EP.1½ CHAT — webtoon panels pop in one by one: 1 (left) → 3 (right) → 2 (centre)
    chat: {
      tag: 'AFTER SCHOOL · THE PLAN',
      panels: [
        { girl: 1, side: 'left',   line: 'Hey hey! Wanna make\nMark’s Meal today?' },
        { girl: 3, side: 'right',  line: 'Mark’s Meal? Isn’t that\ntteokbokki + ramen mixed?' },
        { girl: 2, side: 'center', line: 'Whoa, sounds SO good.\nI’ve never had it before!' }
      ],
      cta: { next: 'NEXT ➜', go: 'LET’S<br>SHOP!', hint: 'To the ramen aisle!' }
    },
    pay: {
      counter: 'img/sweet_kid/common/계산대.webp',
      prices: { tteok: 1500, kokkok: 1500, hotbar: 2000, cheese: 1500, bbang1: 1800, bbangchoco: 1800, bbangtoa: 2500 },   // ₩ — shelf tags (hot bar / cheese: typical store prices)
      ko: { tteok: '자이언트 떡볶이', kokkok: '콕콕콕 스파게티', hotbar: '핫바', cheese: '스트링치즈', bbang1: '빵부장 소금빵', bbangchoco: '빵부장 초코빵', bbangtoa: '빵또아', choco: '크런키' },
      recipes: [
        { title: 'Mark’s Meal', items: ['tteok', 'kokkok', 'hotbar', 'cheese'], steps: ['Cook the tteokbokki and spaghetti ramen, then mix.', 'Slice in the hot bar and top with string cheese.', 'Microwave 30 s until the cheese melts.'] },
        { title: 'Crunky Bbangtoa Dessert', items: ['bbangtoa', 'choco', 'bbang1', 'bbangchoco'], steps: ['Press a Crunky bar onto the Bbangtoa ice cream.', 'Close the bread lid and squash it flat.', 'Share the salt and choco bread snacks on the side.'] }
      ],
      counterH: { tteok: 132, kokkok: 126, hotbar: 118, cheese: 120, bbang1: 146, bbangchoco: 146, bbangtoa: 62 },   // big cups & snack bags; overlap is fine
      queueX: [76, 150, 206, 246, 300, 376, 446, 492], doneX: [596, 664, 712, 744, 780, 816, 812, 700],   // all left of the card reader
      card: '1004', cardImg: 'img/여중딩/images.webp', cardShape: 'is-portrait', cardWord: 'PAY WITH<br>MY CARD', cardHint: 'Tap your card on the reader',
      cardLabel: 'Pay with my card', paidWith: 'Friend 2’s card', mission: 'MISSION · PAY NOW, SPLIT LATER',
      kidImg: 'img/여중딩/2.webp', kidFit: { x: -14, y: -66, w: 268 },
      kid:   ['Okay… beep, beep, beep!', 'I’ll pay — we’ll split it later!', 'Paid! Let’s split it — ₩4,700 each!'],
      // after the ramen cups are scanned: friend 2 sneaks a chocolate bar onto the counter, friend 1 questions it
      interrupt: {
        after: 2,
        add: { id: 'choco', name: 'Crunky Chocolate', img: 'img/여중딩/디저트/초콜렛.webp', price: 1500, h: 52, ratio: 2.5 },
        beats: [
          { img: 'img/여중딩/2_상반신.webp', fit: { x: -62, y: -70, w: 364 }, line: 'Wait— this too!', drop: true },
          { img: 'img/여중딩/1_상반신.webp', fit: { x: -46, y: -74, w: 332 }, line: 'Chocolate…?' },
          { img: 'img/여중딩/2.webp', fit: { x: -14, y: -66, w: 268 }, line: 'We’ll need it later~ ♪' }
        ]
      },
      clerk: ['Welcome to C:US!', 'That’ll be ₩{total}.', 'Thank you! Have fun, girls!'],
      next: { word: 'LET’S<br>COOK!', hint: 'Next: Mark’s Meal time' }
    },
    // EP.4 COOK — on SWEET's window table: split up the cups, 3-minute timer, then build Mark's Meal step by step
    mixcook: {
      desk: 'img/sweet_kid/01_banana_milk/make/책상.webp',
      img: {
        tteok: 'img/여중딩/마크정식/라면/자이언트 떡볶이.webp', kokkok: 'img/여중딩/마크정식/라면/콕콕콕.webp', hotbar: 'img/여중딩/마크정식/핫바.webp', cheese: 'img/여중딩/마크정식/스트링치즈.webp', cheesePeel: 'img/여중딩/마크정식/스트링치즈_뜯음.webp',
        tbDone: 'img/여중딩/마크정식/라면/tb_완성1.webp', spDone: 'img/여중딩/마크정식/라면/sp_완성2.webp', topped: 'img/여중딩/마크정식/라면/얹음.webp', mixed: 'img/여중딩/마크정식/라면/섞임.webp',
        sausageOn: 'img/여중딩/마크정식/라면/소세지추가.webp', sausageCut: 'img/여중딩/마크정식/라면/소세지자름.webp',
        hotbarOpen: 'img/여중딩/마크정식/뜯은 핫바.webp', hotbarBare: 'img/여중딩/마크정식/핫바만.webp', stick: 'img/여중딩/마크정식/핫바나무막대기.webp',
        cheeseOn: 'img/여중딩/마크정식/라면/치즈 올려놓음.webp', cheeseMelt: 'img/여중딩/마크정식/라면/치즈녹음.webp',
        table: 'img/fuel_student/01_kimchi_ramen/eat/뷰.webp',   // the store table from FUEL's meal scene
        mwClosed: 'img/여중딩/마크정식/전자레인지닫힘.webp', mwOpen: 'img/여중딩/마크정식/전자레인지열림.webp', mwOn: 'img/여중딩/마크정식/전자레인지작동중.webp'
      },
      girls: {
        g1: { img: 'img/여중딩/1_상반신.webp', fit: { x: -46, y: -74, w: 332 } },
        g2: { img: 'img/여중딩/2.webp', fit: { x: -14, y: -66, w: 268 } },
        g3: { img: 'img/여중딩/3_상반신2.webp', fit: { x: -46, y: -74, w: 332 } },
        g3b: { img: 'img/여중딩/3_상반신1.webp', fit: { x: -46, y: -74, w: 332 } },
        yay: { img: 'img/여중딩/2_신남.webp', fit: { x: -46, y: -74, w: 332 } }   // "let's eat!" excited bust
      },
      lines: {
        start: ['g2', 'Okay! Who’s making what?'],
        sp: ['g1', 'I’ll make the spaghetti!'], tb: ['g3', 'Then I’ll make the tteokbokki!'],
        wait: ['g2', 'Three minutes… so hungry.'], tada: ['g3', 'TA-DA! Both done!'],
        pour: ['g1', 'Spaghetti goes on top!'], mix: ['g3', 'Mix, mix, mix!'],
        hot: ['g2', 'I heated up the hot bar!'], pull: ['g2', 'Now slide it off the stick…'], cut: ['g2', 'Bite-size pieces!'],
        cheese: ['g3b', 'String cheese time!'], tear: ['g3b', 'Peel it top to bottom~ stringy!'], melt: ['g1', 'Ooh, it’s all melty!!'], micro: ['g1', 'Into the microwave — melt that cheese!'], close: ['g3', 'Door closed… 30 seconds!'], ding: ['g2', 'DING! Open it, open it!'], table: ['yay', 'Wow! Okay… let’s DIG IN!!'],
        done: ['g2', 'Mark’s Meal… COMPLETE!!']
      },
      steps: ['TAP THE SPAGHETTI', 'TAP THE TTEOKBOKKI', 'WAIT 3 MINUTES', 'POUR THE SPAGHETTI ON TOP', 'STIR IN CIRCLES', 'OPEN THE HOT BAR',
              'PULL IT OUT', 'SLIDE THE SAUSAGE OFF', 'CUT ON THE LINES', 'TAP THE STRING CHEESE', 'PEEL THE CHEESE TOP → BOTTOM', 'DONE · MARK’S MEAL!', 'PUT IT IN THE MICROWAVE', 'CLOSE THE DOOR', 'HEATING… 30 SEC', 'OPEN THE DOOR', 'DIG IN!'],
      // EP.5 MUKBANG — the three of them digging in (맛잇다.png); one bubble hops from girl to girl
      mukbang: {
        scene: 'img/여중딩/마크정식/라면/맛잇다.webp',
        beats: [
          { x: 168, y: 112, tail: 336, line: 'Slurrrp… spaghetti +\ntteokbokki = INSANE!', sfx: ['SLURRRP!', 470, 330] },
          { x: 470, y: 64,  tail: 650, line: 'Look at this\ncheese pull~!!', sfx: ['STREEETCH~', 760, 300] },
          { x: 790, y: 124, tail: 990, line: 'Hot bar + cheese…\nthis is heaven!', sfx: ['CHEWY!', 1060, 300] }
        ],
        final: 'MARK’S MEAL = THE BEST!!',
        dessert: {
          bg: 'img/여중딩/디저트/빵또아/bt_panel_bg.webp', girl: 'img/여중딩/2.webp',   // calm pastel panel bg (Figma AI)
          closed: 'img/여중딩/디저트/빵또아/빵또아1.webp', withChoco: 'img/여중딩/디저트/빵또아/빵또아2.webp', pressed: 'img/여중딩/디저트/빵또아/빵또아3.webp', done: 'img/여중딩/디저트/빵또아/빵또아4.webp', choco: 'img/여중딩/디저트/초콜렛.webp',
          lines: ['Dessert time~ I’ll make my\nsecret Bbangtoa special!', 'Now press it down —\nnice and flat!', 'Close the lid…', 'TA-DA! Bbangtoa Crunky!\nTold you we’d need it~'],
          tags: ['DRAG THE CRUNKY IN →', 'PRESS DOWN ×3', 'DRAG THE LID DOWN ↓']
        },
        // after dessert: the three of them chatting over Bbangtoa (디저트타임.png) — two webtoon cuts, then the end
        chat: {
          scene: 'img/여중딩/디저트타임.webp',
          cuts: [
            { side: 'left',  img: 'img/여중딩/3_수다.webp',  line: 'Hey… doesn’t the clerk here\nlook like Jax from GG Boys?' },
            { side: 'right', img: 'img/여중딩/2_신남.webp', line: 'RIGHT?! I totally thought\nhe was an idol trainee!' }
          ],
          jax: { img: 'img/여중딩/잭스.webp', tag: 'JAX · GG BOYS' },   // small center cut that pops up when they bring him up
          verdict: 'Mark’s Meal + Bbangtoa Crunky + idol-level clerk spotting. Best after-school ever.'
        },
        verdict: 'Tteokbokki + spaghetti + hot bar + melty cheese. Split three ways — worth every won.'
      }
    },
    stages: [
      {
        shelf: 'img/여중딩/마크정식/라면/라면진열대.webp', align: 'center',
        kid: 'img/여중딩/1.webp', kidFit: { x: 4, y: -62, w: 232 },
        mission: 'MISSION · GIANT TTEOKBOKKI + KOK! KOK! KOK! SPAGHETTI',
        lines: ['Where are the tteokbokki and spaghetti?', 'One more cup!', 'Base done! Now the toppings…'],
        items: [
          { id: 'tteok', name: 'Giant Tteokbokki', img: 'img/여중딩/마크정식/라면/자이언트 떡볶이.webp', sfx: 'GRAB!', sparkle: 'gold',
            hot: { x: 500, y: 316, w: 206, h: 204 }, slot: { x: 22, y: 150, w: 124, h: 114, r: -3 } },
          { id: 'kokkok', name: 'Spaghetti Ramen', img: 'img/여중딩/마크정식/라면/콕콕콕.webp', sfx: 'SNAG!', sparkle: 'gold',
            hot: { x: 292, y: 322, w: 200, h: 198 }, slot: { x: 152, y: 162, w: 136, h: 100, r: 3 } }
        ],
        cta: 'GET THE<br>TOPPINGS', ctaOn: 'Next: what did she bring?'
      },
      {
        // friend 3 runs over with the toppings — the items are held out over the dimmed ramen shelf
        shelf: 'img/여중딩/마크정식/라면/라면진열대.webp', align: 'center', dim: true,
        kid: 'img/여중딩/3_상반신1.webp', kidFit: { x: -46, y: -74, w: 332 },
        mission: 'MISSION · STRING CHEESE + HOT BAR', auto: true,   // she shows them one by one — they hop into the basket by themselves
        lines: ['Ta-da! I brought string cheese and a hot bar!', 'Hot bar too!', 'Mark’s Meal: complete!'],
        items: [
          { id: 'cheese', name: 'String Cheese', img: 'img/여중딩/마크정식/스트링치즈.webp', sfx: 'CHEESY!', sparkle: 'gold', show: true,
            hot: { x: 430, y: 150, w: 140, h: 420 }, slot: { x: 128, y: 122, w: 42, h: 126, r: 10 } },
          { id: 'hotbar', name: 'Hot Bar', img: 'img/여중딩/마크정식/핫바.webp', sfx: 'YUM!', sparkle: 'gold', show: true,
            hot: { x: 405, y: 170, w: 190, h: 380 }, slot: { x: 206, y: 120, w: 60, h: 120, r: -12 } }
        ],
        cta: 'DESSERT<br>TIME!', ctaOn: 'Next: the snack aisle'
      },
      {
        shelf: 'img/여중딩/디저트/스낵/스낵코너.webp', align: 'center',
        kid: 'img/여중딩/2.webp', kidFit: { x: -14, y: -66, w: 268 },
        mission: 'MISSION · BBANGBUJANG · 1 ORIGINAL + 1 CHOCO',
        lines: ['Dessert! Bbangbujang — original AND choco!', 'Now the other flavor!', 'One of each. Perfect!'],
        items: [
          { id: 'bbang1', name: 'Salt Bread Snack', img: 'img/여중딩/디저트/스낵/소금빵_스낵.webp', sfx: 'SALTY!', sparkle: 'gold',
            hot: { x: 304, y: 270, w: 198, h: 248 }, slot: { x: 46, y: 104, w: 92, h: 115, r: -7 } },
          { id: 'bbangchoco', name: 'Choco Bread Snack', img: 'img/여중딩/디저트/스낵/초코빵_스낵.webp', sfx: 'CHOCO!', sparkle: 'gold',
            hot: { x: 504, y: 270, w: 198, h: 248 }, slot: { x: 166, y: 102, w: 92, h: 114, r: 7 } }
        ],
        cta: 'ICE CREAM<br>TOO!', ctaOn: 'Next: the ice cream freezer'
      },
      {
        shelf: 'img/여중딩/디저트/아이스크림/아이스크림 문 닫힘.webp', shelfOpen: 'img/여중딩/디저트/아이스크림/아이스크림 문 열림.webp', align: 'center',
        kid: 'img/여중딩/3_상반신2.webp', kidFit: { x: -46, y: -74, w: 332 },
        mission: 'MISSION · 1 BBANGTOA',
        lines: ['Ice cream too! Open the freezer…', 'Bbangtoa — the cookie one!', 'All seven! Let’s go pay!'],
        handle: { x: 390, y: 664, w: 220, h: 64, label: 'SLIDE TO OPEN →' }, closedHint: 'Open the freezer first',
        items: [
          { id: 'bbangtoa', name: 'Bbangtoa', img: 'img/여중딩/디저트/아이스크림/빵또아.webp', sfx: 'CHILLY!', sparkle: 'gold',
            hot: { x: 196, y: 356, w: 376, h: 300 }, slot: { x: 62, y: 90, w: 186, h: 93, r: -4 } }
        ],
        cta: 'GO TO<br>CHECKOUT', ctaOn: 'Head to the counter'
      }
    ]
  }
};
