/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The 256 words a recovery phrase is drawn from, for the browser-only account mode in auth.js.
// The Cloudflare Worker keeps its own copy in worker/src/crypto.js so that worker/ stays a
// self-contained thing you can deploy on its own; tests/auth.test.mjs checks the two never drift.
//
// Short, concrete, hard to mishear, and no two share their first three letters, so a phrase stays
// readable when it is written down in a hurry.
export const WORDS = [
  'able', 'acid', 'aim', 'album', 'alley', 'amber', 'anchor', 'apple', 'arch', 'ash', 'atlas', 'autumn',
  'axis', 'bacon', 'badge', 'bakery', 'bamboo', 'barn', 'basil', 'beach', 'bell', 'bench', 'berry', 'bird',
  'blanket', 'blue', 'boat', 'bold', 'bonus', 'book', 'bottle', 'boxer', 'brass', 'bread', 'brick', 'broom',
  'brush', 'bubble', 'bucket', 'buffalo', 'bulb', 'bundle', 'butter', 'cabin', 'cactus', 'cake', 'camel', 'candle',
  'cargo', 'castle', 'cat', 'cedar', 'cello', 'chalk', 'cheese', 'cider', 'circle', 'city', 'clay', 'clever',
  'cliff', 'clock', 'coach', 'cobalt', 'cocoa', 'coffee', 'coin', 'comet', 'copper', 'coral', 'cotton', 'couch',
  'cowboy', 'crane', 'cream', 'crow', 'crystal', 'cube', 'cupboard', 'curtain', 'cycle', 'dagger', 'daisy', 'dance',
  'dawn', 'deck', 'deer', 'delta', 'desert', 'diamond', 'dinner', 'dock', 'dolphin', 'donkey', 'door', 'dragon',
  'dream', 'drum', 'dune', 'dust', 'eagle', 'earth', 'echo', 'edge', 'egg', 'elbow', 'ember', 'engine',
  'envelope', 'equal', 'ever', 'fabric', 'falcon', 'fan', 'farm', 'feather', 'fern', 'fiddle', 'fig', 'finch',
  'fire', 'fish', 'flag', 'flint', 'flour', 'flute', 'fog', 'forest', 'fossil', 'fountain', 'fox', 'frame',
  'frost', 'fruit', 'galaxy', 'garden', 'gate', 'ginger', 'glacier', 'globe', 'glue', 'goat', 'gold', 'goose',
  'grape', 'green', 'grove', 'guitar', 'hammer', 'harbour', 'hawk', 'hazel', 'heart', 'hedge', 'hill', 'hive',
  'hollow', 'honey', 'horse', 'hotel', 'ice', 'igloo', 'indigo', 'ink', 'iron', 'island', 'ivory', 'jacket',
  'jam', 'jazz', 'jelly', 'jet', 'jewel', 'jigsaw', 'journal', 'juice', 'jungle', 'kayak', 'kettle', 'key',
  'kite', 'koala', 'ladder', 'lake', 'lamp', 'lantern', 'lava', 'leaf', 'lemon', 'lens', 'lighthouse', 'lilac',
  'lime', 'linen', 'lion', 'lobster', 'lock', 'lotus', 'lunar', 'magnet', 'mango', 'maple', 'marble', 'mask',
  'meadow', 'melon', 'mercury', 'metal', 'mint', 'mirror', 'mist', 'mitten', 'monkey', 'moon', 'moss', 'mountain',
  'muffin', 'mushroom', 'nest', 'nickel', 'night', 'noble', 'north', 'nutmeg', 'oak', 'oasis', 'ocean', 'olive',
  'onion', 'opal', 'orange', 'orbit', 'otter', 'oven', 'owl', 'oyster', 'paddle', 'palm', 'panda', 'paper',
  'parrot', 'peach', 'pebble', 'pencil', 'pepper', 'piano', 'pigeon', 'pillow', 'quartz', 'rabbit', 'river', 'robin',
  'saddle', 'silver', 'tiger', 'violet',
];
