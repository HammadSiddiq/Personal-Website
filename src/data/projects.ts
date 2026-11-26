import { findImage } from '../lib/img';
import { listGallery } from '../lib/media';

export interface Sub {
  title: string;
  text?: string;
  bullets?: string[]; // "Label: text" bullets get a bold label
}

export interface Section {
  heading: string;
  text?: string;
  bullets?: string[];
  subs?: Sub[];
  shots?: number[]; // gallery image numbers (01.jpg = 1) shown inside this section; unused images go to a gallery at the end
}

export interface Project {
  slug: string; // folder/file name: public/images/projects/<slug>.jpg (thumbnail) and /<slug>/ (gallery)
  title: string;
  genre: string; // e.g. "3D Platformer", "VR Simulation"
  blurb: string; // short text for cards
  description?: string; // full text for the project page; separate paragraphs with a blank line
  play?: string; // itch.io URL. Powers the "Try it" and "Play →" links. Leave out if there is no link.
  videos?: string[]; // YouTube links, or /videos/<file>.mp4 for a file in public/videos
  facts?: [string, string][]; // "At a glance" rows on the page, e.g. ['Engine', 'Unity 6']
  sections?: Section[]; // case-study sections shown under the overview
  featured?: boolean; // shown in the numbered list on the home page (first 3, the latest one is excluded)
  latest?: boolean; // shown in "My Latest Work" on the home hero
}

// Add new Unity projects here, in display order. Each one gets its own page at /games/<slug>.
const list: Project[] = [
  {
    slug: 'color-combat',
    title: 'Color Combat',
    genre: '2D Arena Shooter',
    blurb: 'Shoot rivals down to size in a neon bubble arena, solo or online',
    description:
      'Color Combat is a top-down 2D arena shooter for Android, played in landscape. You are a glowing colored bubble in a dark neon grid arena. Shoot rivals of a different color to shrink them out of the game, and shoot a friend of the same color to feed them instead.\n\nSize is both your health and your power: the bigger you get, the harder you hit. Eat food, grab power-ups and survive the color reshuffles that keep alliances shifting. Play offline against bots, or jump into a shared online room of up to 20 players.',
    facts: [
      ['Genre', 'Top-down 2D arena shooter'],
      ['Platform', 'Android (landscape)'],
      ['Engine', 'Unity 6 (URP 2D), C#, Input System'],
      ['Multiplayer', 'Photon Fusion 2 (Shared Mode), up to 20 players'],
      ['Development', 'Solo project, built with Claude Code'],
    ],
    sections: [
      {
        heading: 'Core Gameplay',
        text: 'You are a colored bubble. The left joystick moves you and the right joystick aims and fires.',
        bullets: [
          'Shooting shrinks rivals: hitting a bubble of a different color shrinks it, and a rival that shrinks to nothing is eliminated.',
          'Same color heals: a hit from the same color grows that bubble instead. Friends can match colors, team up and feed each other. There are no built-in teams, and that is intentional.',
          'Size is health and power: bigger bubbles deal more damage and fire bigger bullets.',
          'Food dots: eat them to grow.',
          'Color reshuffle: on a timer the colors change, so alliances keep shifting.',
          'Pickups: power-ups appear around the arena.',
        ],
        shots: [2, 3],
      },
      {
        heading: 'Powers',
        bullets: [
          'Power Shot: a stronger bullet.',
          'Extra nozzle: more bullets per shot.',
          'Invisibility: hides you from rivals.',
          'Shield: blocks damage for a short time.',
          'Magnet: pulls food and pickups to you (offline only).',
        ],
      },
      {
        heading: 'Progression and Economy',
        subs: [
          {
            title: 'Coins and upgrades',
            text: 'Coins are earned at the end of each run, based on how well you did. They are spent between runs on upgrades such as growth, shooting rate and bullet range.',
          },
          {
            title: 'Reward rules',
            bullets: [
              'Income multiplier: rewards scale with a multiplier.',
              '5-coin minimum: every run pays something.',
              'Capped at 2,000 coins: keeps the economy in check.',
              'Quitting early: reduces the reward.',
            ],
          },
          {
            title: 'Results screen',
            text: 'Shows score, kills, time survived and coins earned.',
          },
        ],
        shots: [1],
      },
      {
        heading: 'HUD and UI',
        bullets: [
          'Leaderboard: the top 10 players by size.',
          'Pie chart: each color’s share of the total size in the arena.',
          'Pause menu: offline, it freezes the game and offers Resume and Home. Online, there is no real pause.',
          'Screens: Home, Settings, Gameplay and an Elimination/Results screen, all with glossy neon UI art.',
        ],
        shots: [4, 5],
      },
      {
        heading: 'Onboarding',
        bullets: [
          'Tutorial: appears on the first game, both offline and online, and is tracked with saved flags.',
          'How to Play: a button in Settings resets the tutorial so you can see it again.',
        ],
        shots: [6],
      },
      {
        heading: 'Offline Mode',
        bullets: [
          'Bots: you play against AI bots, five in the original build.',
          'Single-player branch: the frozen offline build is kept for a publisher submission.',
          'No internet: if the connection fails, the game falls back to offline play.',
        ],
      },
      {
        heading: 'Online Multiplayer',
        text: 'Online play uses Photon Fusion 2 in Shared Mode.',
        subs: [
          {
            title: 'Rooms and bots',
            bullets: [
              'Rooms: up to 20 players in one shared room.',
              'Bot fill: bots fill the room to about 12 players, with at least 3 bots. Real players replace bots as they join, and if you are alone you face 11 bots.',
              'Online bots: easier than offline bots, with slower reactions and less accurate aim.',
            ],
          },
          {
            title: 'Fairness and feel',
            bullets: [
              'Host checks: the host validates food eating and pickups, and the first request wins.',
              'Hits: each player’s own phone applies damage to themselves, so hits feel immediate.',
            ],
          },
          {
            title: 'Resilience',
            bullets: [
              'Host handover: if the host leaves, another player automatically takes over.',
              'Rejoin: if you drop, you rejoin as a new player.',
              'Tutorial and pause: both are available online as well.',
            ],
          },
        ],
      },
      {
        heading: 'Performance and Release',
        bullets: [
          'Target: 60 FPS.',
          'Online speed-up: Bloom and post-processing are off online. Offline keeps them.',
          'Build settings: IL2CPP with ARM64.',
          'Dev tools: an overlay, a PERF panel and dev buttons are hidden by default and compiled out of release builds.',
        ],
      },
    ],
    featured: true,
    latest: true,
  },
  {
    slug: 'rock-bottom',
    title: 'Rock Bottom',
    genre: 'Hyper-Casual Mobile',
    blurb: 'Fire a drill into the ground and dig as deep as you can',
    description:
      'Rock Bottom is a hyper-casual, one-thumb drilling game for Android, made in Unity. Fire a drill into the ground with a slingshot, dig as deep as you can, spend your coins on upgrades and fire again until you break through to the core.\n\nI built it at Visual Fidelity Studio for Voodoo Publishing. It is a short, satisfying loop with a deep upgrade economy underneath.',
    facts: [
      ['Genre', 'Hyper-casual, one-thumb drilling game'],
      ['Platform', 'Android'],
      ['Engine', 'Unity, C#'],
      ['Studio', 'Visual Fidelity Studio, for Voodoo Publishing'],
    ],
    sections: [
      {
        heading: 'The Core Loop',
        text: 'The home screen shows the slingshot launcher, your drill pod and pilot, the level number at the top and your coin balance at the top right. Tap to play, and the loop begins.',
        bullets: [
          'Launch: pull the slingshot back and release. The pull strength sets your launch speed, and you can aim up to about 30 degrees either side.',
          'Dig: the drill tunnels down through the layers while you steer sideways. Speed is shown in km/h on an arc at the top.',
          'Collect: break props and obstacles, pick up ore and earn coins for each metre of depth.',
          'Run ends: the drill slows to a stop, or reaches the core.',
          'Results: a “Good Job!” panel shows distance, coins earned and a “New Best” tag.',
          'Spend: back on the home screen you buy upgrades, then fire again.',
        ],
        shots: [2, 10],
      },
      {
        heading: 'During a Run',
        subs: [
          {
            title: 'Momentum model',
            text: 'The drill’s speed decays steadily with depth. Harder layers and obstacles take more speed. Hitting an obstacle costs a proportion of your speed, which the Hull upgrade reduces.',
          },
          {
            title: 'Slow digging',
            text: 'Near the end of a run the loss rate tapers off, so a slow drill gives you more time to collect treasures. An end-run brake finishes the drill off.',
          },
          {
            title: 'Props and ore',
            text: 'Props break instantly above a certain speed, and slower hits need a short dig time. Breaking them throws out chunks, dust and coin particles. Ore pickups give extra coins.',
          },
          {
            title: 'On-screen info',
            bullets: [
              'Layer name: the layer you are in (for example “Granite Rock”) shows at the top left.',
              'Progress bar: a vertical bar at the right edge shows the layer colors, crystal markers along the way, your current depth in metres and a chequered flag at the core.',
              'Speed arc: the km/h speedometer at the top.',
            ],
          },
        ],
        shots: [4, 8],
      },
      {
        heading: 'Upgrades',
        text: 'Three upgrade cards sit at the bottom of the home screen.',
        bullets: [
          'Slingshot: raises full-pull launch speed. The effect grows with each doubling of purchases.',
          'Hull: reduces how much speed you lose to terrain and obstacles, up to a cap of about 88%.',
          'Income: a coin multiplier.',
        ],
        subs: [
          {
            title: 'Card details',
            text: 'Each card shows a purchase count badge, a row of tier pips (five per tier), and a colored Upgrade button with its price. Prices grow steeply, with hand-tuned tables for the first 28 tiers and an exponential curve after that.',
          },
          {
            title: 'Tiers',
            text: 'Reaching a new tier gives a small extra bonus and a celebration effect.',
          },
        ],
      },
      {
        heading: 'Levels and Layers',
        subs: [
          {
            title: 'Seven layers',
            text: 'Dirt, Clay, Sandstone, Granite Rock, Slate, Crystal Vein and Magma, in that order.',
          },
          {
            title: 'Unlock pace',
            text: 'Level 1 has 3 layers, and each level you clear adds one more. By level 5 all seven are in. A completion panel announces each new layer, such as “Unlocked Granite Rock”.',
          },
          {
            title: 'Depth to the core',
            text: '637.5 m, 1000 m, 1260 m, 1510 m and 1760 m for levels 1 to 5. After level 5 a formula grows the depth by about 3% per level.',
          },
          {
            title: 'Clearing a level',
            text: 'Takes about 20, 40, 60, 80 and 100 purchases of each of Hull and Slingshot for levels 1 to 5.',
          },
          {
            title: 'Design aim',
            text: 'A fast early game, with enough upgrades per level that you keep returning to the same few layers until you finally push through.',
          },
        ],
        shots: [3, 5, 7, 9],
      },
      {
        heading: 'Economy and Balancing',
        bullets: [
          'Coins: earned for each whole metre of depth and for each ore pickup. Rewards are fixed per metre and per ore, with multipliers.',
          'Balance Lab: an in-game panel (Player, Upgrades, Rewards, Targets and Terrain tabs) that exposes every number: prices, speeds, loss rates, rewards, layer thickness and the purchases-per-level target. Applied settings are saved and shared as JSON.',
          'Progression goal: very fast upgrades at the start (2 to 3 per run, then slower), a plateau around 50 upgrades per axis, and then about one upgrade every two runs.',
        ],
      },
      {
        heading: 'Look, Feel and Presentation',
        bullets: [
          'Art style: bright, glossy cartoon. A sunny desert-canyon background above ground, brown cutaway soil below, and a chunky orange drill pod with a pilot.',
          '3D assets: the props, the launcher and the particle meshes were made with Meshy AI.',
          'VFX: props fracture into pieces with a fracture tool, along with dig, break, coin and tier-up effects.',
          'UI: glossy jelly-style buttons and a clean coin field, plus a settings screen.',
        ],
      },
    ],
    featured: true,
  },
  {
    slug: 'car-crash',
    title: 'Car Crash',
    genre: '3D Endless Runner',
    blurb: 'Drive for as long as you can, dodge obstacles and go for powerups to ease your way through',
    description:
      'Welcome to Car Crash! Dive into the adventure of taking your car as far as you can. Dodge obstacles and collect cash and gold to buy powerups and upgrade your experience. Grab collectibles on your way to ease your way as you go. Play mini-games to either multiply your money or entirely lose it! See your progress in the stats and complete missions to win rewards.',
    play: 'https://lord-hammad.itch.io/car-crash',
    featured: true,
  },
  {
    slug: 'vrsim',
    title: 'VRSim',
    genre: 'Virtual Reality',
    blurb: 'Courtroom in Virtual Reality',
    description:
      'Experience the realtime simulation of courtroom proceedings in VR. Talk to others, present evidence and see a case being resolved. If you are alone, you can also simulate a proceeding against an AI lawyer and a robot judge.',
    play: 'https://lord-hammad.itch.io/vrsim',
    featured: true,
  },
  {
    slug: 'cross-fire',
    title: 'Cross Fire',
    genre: 'Virtual Reality',
    blurb: 'Complete the Goals and Destroy the Enemy Base',
    description:
      "Welcome to Cross Fire! You are trapped in an arena full of drama and chaos. The goal is to destroy the enemy center. Kill as many enemies as you can as you will find powerups along your way. But don't forget to collect the gold bars and diamonds as only they can lead you to the next phase of the game. You have to collect car parts and construct a car. You will have to use this car to fight tanks and destroy the enemy center!",
    play: 'https://lord-hammad.itch.io/cross-fire',
  },
  {
    slug: 'jimmy-the-runner',
    title: 'Jimmy the Runner',
    genre: '3D Endless Runner',
    blurb: 'Run for the win but look out for the obstacles and grab coins and powerups',
    description:
      'Get ready for The Ultimate Endless Runner—a high-speed challenge that pushes your reflexes to the limit! Dash through one of the toughest obstacle-filled paths as you collect coins and grab powerful upgrades to enhance your run. Powerups will help you go further, but it’s your score that truly matters. Stay sharp and focused, because a single hit from an obstacle can bring your progress to an abrupt end. With nonstop action and the thrill of endless gameplay, this runner is all about how far you can go. Have fun and chase that high score!',
    play: 'https://lord-hammad.itch.io/jimmy-the-runner',
  },
  {
    slug: 'cosmic-havoc',
    title: 'Cosmic Havoc',
    genre: '2D Shooter',
    blurb: 'Face a swarm of different enemies, Get rid of them before they get rid of you.',
    description:
      'Welcome to the ultimate 2D Shooter Game, a fast-paced challenge spread across three thrilling levels! Use the arrow keys to move your character through action-packed environments while aiming and shooting at enemies with your mouse. Dodge incoming obstacles and stay ahead of relentless enemies that chase you down. If you need a break, just hit the Escape key to pause the game. With smooth controls and non-stop action, this shooter will test your reflexes and keep you hooked from start to finish. Get ready, aim, and survive—have fun!',
    play: 'https://lord-hammad.itch.io/cosmic-havoc',
  },
  {
    slug: 'space-adventure',
    title: 'Space Adventure',
    genre: '3D Platformer',
    blurb: 'Fight through waves of enemies in deep space and find the key to the portal.',
    description:
      'You are trapped in the depths of space, and the only way out is to fight your way through! In this action-packed arena game, your mission is to defeat waves of enemies while navigating a hostile environment. Along the way, collect powerful upgrades that enhance your abilities and help you survive the chaos. Your ultimate goal is to find the hidden key that unlocks the portal to the next level. With each stage more challenging than the last, only the strongest and smartest will escape this galactic trap!',
    play: 'https://lord-hammad.itch.io/space-adventure',
  },
  {
    slug: 'box-shooter',
    title: 'Box Shooter',
    genre: '3D Shooter',
    blurb: 'Shoot our or get out',
    description:
      'In this fast-paced game, you have 30 seconds to score as many points as possible by interacting with different colored boxes. White boxes are your allies, granting you an extra 3 seconds each time you collect one, giving you a chance to extend your playtime. Orange boxes are your main source of points, rewarding you with 5 points for every successful hit. However, beware of the yellow boxes—they’ll deduct 3 points from your total score if you collect them. Strategy and quick reflexes are key as you race against the clock, aiming to maximize your score while avoiding costly mistakes.',
    play: 'https://lord-hammad.itch.io/box-shooter',
  },
  {
    slug: 'interstellar-escape',
    title: 'Interstellar Escape',
    genre: '2D Platformer',
    blurb: 'Train your jumping skills to escape or be ready for an acid bath!',
    description:
      'Get ready for an epic space adventure where danger lurks at every turn! In this thrilling game, you’ll navigate a chaotic galaxy filled with deadly enemies and pools of toxic acid that can end your journey in an instant. Your survival depends on your ability to dodge, fight, and think fast. But it’s not all doom—along the way, you’ll find helpful powerups like extra lives, protective shields, and score boosts that make the journey even more exciting. Your ultimate goal: locate the hidden key and reach the door to escape to the next level. Brace yourself—it’s going to be a wild ride through space!',
    play: 'https://lord-hammad.itch.io/interstellar-escape',
  },
  {
    slug: 'the-history-game',
    title: 'The History Game',
    genre: 'Quiz Game',
    blurb: 'Check how well you know the American history',
    description:
      'Answer questions regarding American history from among 5 different categories. Maintain as long a streak as you can. Enjoy this simple but joyful treat made for history lovers.',
  },
];

export const projects = await Promise.all(
  list.map(async (p) => {
    const gallery = await listGallery(p.slug);
    return { ...p, gallery, image: findImage('projects', p.slug) ?? gallery[0]?.src };
  }),
);
