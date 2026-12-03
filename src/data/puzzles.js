// Each puzzle has 3 triplets. The player finds the word that FOLLOWS
// all three clues to form a compound word or common phrase.
const puzzles = {
  '2026-06-30': {
    triplets: [
      { clues: ['TOOTH', 'HAIR', 'PAINT'], answer: 'BRUSH' },
      { clues: ['FOOT', 'BASKET', 'VOLLEY'], answer: 'BALL' },
      { clues: ['OVER', 'CHALK', 'SURF'], answer: 'BOARD' },
    ],
  },
  '2026-07-01': {
    triplets: [
      { clues: ['SUN', 'WALL', 'CORN'], answer: 'FLOWER' },
      { clues: ['HEAD', 'ARM', 'ROCK'], answer: 'BAND' },
      { clues: ['BLUE', 'THUNDER', 'LADY'], answer: 'BIRD' },
    ],
  },
  '2026-07-02': {
    triplets: [
      { clues: ['OVER', 'OUT', 'IN'], answer: 'COME' },
      { clues: ['POST', 'WILD', 'CREDIT'], answer: 'CARD' },
      { clues: ['FIRE', 'BIRTH', 'HIDING'], answer: 'PLACE' },
    ],
  },
  '2026-07-03': {
    triplets: [
      { clues: ['SUN', 'MOON', 'FLASH'], answer: 'LIGHT' },
      { clues: ['BALL', 'SHOW', 'MUSH'], answer: 'ROOM' },
      { clues: ['BUTTER', 'WORLD', 'EGG'], answer: 'CUP' },
    ],
  },
  '2026-07-04': {
    triplets: [
      { clues: ['HAND', 'AIR', 'SAND'], answer: 'BAG' },
      { clues: ['BLACK', 'STRAW', 'BLUE'], answer: 'BERRY' },
      { clues: ['BOOK', 'STAIR', 'BRIEF'], answer: 'CASE' },
    ],
  },
  '2026-07-05': {
    triplets: [
      { clues: ['SNOW', 'DOWN', 'WATER'], answer: 'FALL' },
      { clues: ['OVER', 'RAIN', 'SUGAR'], answer: 'COAT' },
      { clues: ['BACK', 'PLAY', 'UNDER'], answer: 'GROUND' },
    ],
  },
  '2026-07-06': {
    triplets: [
      { clues: ['BODY', 'LIFE', 'MUD'], answer: 'GUARD' },
      { clues: ['FIRE', 'ROAD', 'BLIND'], answer: 'SIDE' },
      { clues: ['EYE', 'HIGH', 'LOW'], answer: 'BROW' },
    ],
  },
  '2026-07-07': {
    triplets: [
      { clues: ['HAIR', 'KING', 'TIE'], answer: 'PIN' },
      { clues: ['DOOR', 'DUMB', 'BAR'], answer: 'BELL' },
      { clues: ['BOOK', 'TRADE', 'SKID'], answer: 'MARK' },
    ],
  },
  '2026-07-08': {
    triplets: [
      { clues: ['KEY', 'SAND', 'LIME'], answer: 'STONE' },
      { clues: ['THUMB', 'FINGER', 'TOE'], answer: 'NAIL' },
      { clues: ['AIR', 'PASS', 'TRANS'], answer: 'PORT' },
    ],
  },
  '2026-07-09': {
    triplets: [
      { clues: ['BREAK', 'COUNT', 'SHOW'], answer: 'DOWN' },
      { clues: ['SET', 'DRAW', 'CUT'], answer: 'BACK' },
      { clues: ['FRIEND', 'KIN', 'HARD'], answer: 'SHIP' },
    ],
  },
  '2026-07-10': {
    triplets: [
      { clues: ['SWIM', 'JUMP', 'LAW'], answer: 'SUIT' },
      { clues: ['SUN', 'HEART', 'WIND'], answer: 'BURN' },
      { clues: ['TENNIS', 'FOOD', 'SUPREME'], answer: 'COURT' },
    ],
  },
  '2026-07-11': {
    triplets: [
      { clues: ['FIRST', 'WORLD', 'MIDDLE'], answer: 'CLASS' },
      { clues: ['DRUG', 'BOOK', 'SUPER'], answer: 'STORE' },
      { clues: ['BLOW', 'BONE', 'TUMBLE'], answer: 'DRY' },
    ],
  },
  '2026-07-12': {
    triplets: [
      { clues: ['KEY', 'FOOT', 'BANK'], answer: 'NOTE' },
      { clues: ['TAP', 'BREAK', 'LAP'], answer: 'DANCE' },
      { clues: ['SAUCE', 'DUST', 'BED'], answer: 'PAN' },
    ],
  },
  '2026-07-13': {
    triplets: [
      { clues: ['GROUND', 'DANCE', 'SHOP'], answer: 'FLOOR' },
      { clues: ['CARRY', 'LOG', 'TURN'], answer: 'ON' },
      { clues: ['OFF', 'SEA', 'LAKE'], answer: 'SHORE' },
    ],
  },
  '2026-07-14': {
    triplets: [
      { clues: ['WATCH', 'CLOCK', 'BELL'], answer: 'TOWER' },
      { clues: ['CART', 'FLY', 'WATER'], answer: 'WHEEL' },
      { clues: ['SUN', 'FLAT', 'THATCH'], answer: 'ROOF' },
    ],
  },
  '2026-07-15': {
    triplets: [
      { clues: ['AIR', 'WORK', 'CRAWL'], answer: 'SPACE' },
      { clues: ['BABY', 'RAIN', 'BRIDAL'], answer: 'SHOWER' },
      { clues: ['STONE', 'ICE', 'BITTER'], answer: 'COLD' },
    ],
  },
  '2026-07-16': {
    triplets: [
      { clues: ['SEA', 'RACE', 'WORK'], answer: 'HORSE' },
      { clues: ['YEAR', 'CHECK', 'SCRAP'], answer: 'BOOK' },
      { clues: ['UP', 'MID', 'HOME'], answer: 'TOWN' },
    ],
  },
  '2026-07-17': {
    triplets: [
      { clues: ['RACE', 'SOUND', 'OFF'], answer: 'TRACK' },
      { clues: ['RED', 'FIRE', 'SLY'], answer: 'FOX' },
      { clues: ['GINGER', 'SHORT', 'FLAT'], answer: 'BREAD' },
    ],
  },
  '2026-07-18': {
    triplets: [
      { clues: ['MAN', 'HORSE', 'WILL'], answer: 'POWER' },
      { clues: ['BUMBLE', 'HONEY', 'SPELLING'], answer: 'BEE' },
      { clues: ['ALARM', 'GRANDFATHER', 'CUCKOO'], answer: 'CLOCK' },
    ],
  },
  '2026-07-19': {
    triplets: [
      { clues: ['HOME', 'LOVE', 'SEA'], answer: 'SICK' },
      { clues: ['HAND', 'GRAND', 'NEWS'], answer: 'STAND' },
      { clues: ['HAIR', 'FISH', 'INTER'], answer: 'NET' },
    ],
  },
  '2026-07-20': {
    triplets: [
      { clues: ['HOUSE', 'STRONG', 'FOOT'], answer: 'HOLD' },
      { clues: ['FIRE', 'SEA', 'STONE'], answer: 'WALL' },
      { clues: ['NIGHT', 'HUB', 'KNEE'], answer: 'CAP' },
    ],
  },
  '2026-07-21': {
    triplets: [
      { clues: ['HORSE', 'SNOW', 'GUM'], answer: 'SHOE' },
      { clues: ['WERE', 'LONE', 'GRAY'], answer: 'WOLF' },
      { clues: ['RATTLE', 'SEA', 'GRASS'], answer: 'SNAKE' },
    ],
  },
  '2026-07-22': {
    triplets: [
      { clues: ['WORK', 'LAY', 'BLACK'], answer: 'OUT' },
      { clues: ['LIFT', 'PLAY', 'SHOW'], answer: 'OFF' },
      { clues: ['GOLD', 'JELLY', 'CAT'], answer: 'FISH' },
    ],
  },
  '2026-07-23': {
    triplets: [
      { clues: ['FOG', 'SHOE', 'LONG'], answer: 'HORN' },
      { clues: ['BOXING', 'OVEN', 'HOCKEY'], answer: 'GLOVE' },
      { clues: ['HEDGE', 'WART', 'GROUND'], answer: 'HOG' },
    ],
  },
  '2026-07-24': {
    triplets: [
      { clues: ['PAN', 'CUP', 'FRUIT'], answer: 'CAKE' },
      { clues: ['WHIRL', 'CROSS', 'TAIL'], answer: 'WIND' },
      { clues: ['TEDDY', 'POLAR', 'GRIZZLY'], answer: 'BEAR' },
    ],
  },
  '2026-07-25': {
    triplets: [
      { clues: ['DEAD', 'PAD', 'GRID'], answer: 'LOCK' },
      { clues: ['PACK', 'MUSK', 'LAB'], answer: 'RAT' },
      { clues: ['WATER', 'STORE', 'FORE'], answer: 'FRONT' },
    ],
  },
  '2026-07-26': {
    triplets: [
      { clues: ['NEWS', 'WALL', 'SAND'], answer: 'PAPER' },
      { clues: ['DOUGH', 'PEA', 'WING'], answer: 'NUT' },
      { clues: ['BACK', 'ON', 'CENTER'], answer: 'STAGE' },
    ],
  },
  '2026-07-27': {
    triplets: [
      { clues: ['BULL', 'HOT', 'WATCH'], answer: 'DOG' },
      { clues: ['PEN', 'JACK', 'POCKET'], answer: 'KNIFE' },
      { clues: ['END', 'BOARD', 'VIDEO'], answer: 'GAME' },
    ],
  },
  '2026-07-28': {
    triplets: [
      { clues: ['LAP', 'DESK', 'ROOF'], answer: 'TOP' },
      { clues: ['FOOT', 'FINGER', 'BLUE'], answer: 'PRINT' },
      { clues: ['TURN', 'TIME', 'WATER'], answer: 'TABLE' },
    ],
  },
  '2026-07-29': {
    triplets: [
      { clues: ['SEA', 'RIVER', 'DEATH'], answer: 'BED' },
      { clues: ['CAR', 'WHIRL', 'CESS'], answer: 'POOL' },
      { clues: ['EYE', 'CANKER', 'BED'], answer: 'SORE' },
    ],
  },
  '2026-07-30': {
    triplets: [
      { clues: ['POST', 'MILK', 'SNOW'], answer: 'MAN' },
      { clues: ['SIDE', 'BOARD', 'CAT'], answer: 'WALK' },
      { clues: ['MAIN', 'WONDER', 'FARM'], answer: 'LAND' },
    ],
  },
  '2026-07-31': {
    triplets: [
      { clues: ['RED', 'WHITE', 'PIPING'], answer: 'HOT' },
      { clues: ['TOP', 'HARD', 'COWBOY'], answer: 'HAT' },
      { clues: ['LADY', 'BED', 'JITTER'], answer: 'BUG' },
    ],
  },
  '2026-08-01': {
    triplets: [
      { clues: ['SWEAT', 'SMARTY', 'SNOW'], answer: 'PANTS' },
      { clues: ['TABLE', 'TEA', 'DESSERT'], answer: 'SPOON' },
      { clues: ['POLE', 'TOM', 'HELL'], answer: 'CAT' },
    ],
  },
  '2026-08-02': {
    triplets: [
      { clues: ['OUT', 'IN', 'TRAP'], answer: 'DOOR' },
      { clues: ['THUNDER', 'SAND', 'RAIN'], answer: 'STORM' },
      { clues: ['SIX', 'ICE', 'JET'], answer: 'PACK' },
    ],
  },
  '2026-08-03': {
    triplets: [
      { clues: ['FIELD', 'CHURCH', 'HOUSE'], answer: 'MOUSE' },
      { clues: ['HOUR', 'EYE', 'SPY'], answer: 'GLASS' },
      { clues: ['DOG', 'GREEN', 'WARE'], answer: 'HOUSE' },
    ],
  },
  '2026-08-04': {
    triplets: [
      { clues: ['BED', 'SPREAD', 'CHEAT'], answer: 'SHEET' },
      { clues: ['DROP', 'WALK', 'SIT'], answer: 'IN' },
      { clues: ['SCAPE', 'BILLY', 'MOUNTAIN'], answer: 'GOAT' },
    ],
  },
  '2026-08-05': {
    triplets: [
      { clues: ['BEER', 'ROCK', 'ROSE'], answer: 'GARDEN' },
      { clues: ['KEY', 'EAR', 'ONION'], answer: 'RING' },
      { clues: ['WRIST', 'STOP', 'NIGHT'], answer: 'WATCH' },
    ],
  },
  '2026-08-06': {
    triplets: [
      { clues: ['FOLLOW', 'START', 'GROWN'], answer: 'UP' },
      { clues: ['SMART', 'CELL', 'HEAD'], answer: 'PHONE' },
      { clues: ['RUN', 'GET', 'STOW'], answer: 'AWAY' },
    ],
  },
  '2026-08-07': {
    triplets: [
      { clues: ['SWEAT', 'NIGHT', 'UNDER'], answer: 'SHIRT' },
      { clues: ['SAIL', 'TUG', 'SPEED'], answer: 'BOAT' },
      { clues: ['BASS', 'SNARE', 'STEEL'], answer: 'DRUM' },
    ],
  },
  '2026-08-08': {
    triplets: [
      { clues: ['NECK', 'STREAM', 'FLAT'], answer: 'LINE' },
      { clues: ['NIGHT', 'SCREECH', 'BARN'], answer: 'OWL' },
      { clues: ['LOVE', 'THEME', 'SWAN'], answer: 'SONG' },
    ],
  },
  '2026-08-09': {
    triplets: [
      { clues: ['HAND', 'CROSS', 'SLEEP'], answer: 'OVER' },
      { clues: ['FLY', 'STAIR', 'SPEED'], answer: 'WAY' },
      { clues: ['BOW', 'NECK', 'BLACK'], answer: 'TIE' },
    ],
  },
  '2026-08-10': {
    triplets: [
      { clues: ['BED', 'LIFE', 'OVER'], answer: 'TIME' },
      { clues: ['HIGH', 'WHEEL', 'ARM'], answer: 'CHAIR' },
      { clues: ['CHOP', 'LIP', 'DRUM'], answer: 'STICK' },
    ],
  },
  '2026-08-11': {
    triplets: [
      { clues: ['THROW', 'FEED', 'FLASH'], answer: 'BACK' },
      { clues: ['HOME', 'ART', 'TEAM'], answer: 'WORK' },
      { clues: ['SUN', 'TOUCH', 'MELT'], answer: 'DOWN' },
    ],
  },
  '2026-08-12': {
    triplets: [
      { clues: ['BLUE', 'COW', 'JINGLE'], answer: 'BELL' },
      { clues: ['BASE', 'SOFT', 'HAND'], answer: 'BALL' },
      { clues: ['KEY', 'CARD', 'DASH'], answer: 'BOARD' },
    ],
  },
  '2026-08-13': {
    triplets: [
      { clues: ['TRACK', 'WET', 'PANT'], answer: 'SUIT' },
      { clues: ['SUN', 'HEART', 'WIND'], answer: 'BURN' },
      { clues: ['TENNIS', 'FOOD', 'SUPREME'], answer: 'COURT' },
    ],
  },
  '2026-08-14': {
    triplets: [
      { clues: ['FIRST', 'WORLD', 'MIDDLE'], answer: 'CLASS' },
      { clues: ['DRUG', 'BOOK', 'SUPER'], answer: 'STORE' },
      { clues: ['BLOW', 'BONE', 'TUMBLE'], answer: 'DRY' },
    ],
  },
  '2026-08-15': {
    triplets: [
      { clues: ['KEY', 'FOOT', 'BANK'], answer: 'NOTE' },
      { clues: ['SAUCE', 'DUST', 'BED'], answer: 'PAN' },
      { clues: ['RAIN', 'SLOW', 'SQUARE'], answer: 'DANCE' },
    ],
  },
  '2026-08-16': {
    triplets: [
      { clues: ['GROUND', 'DANCE', 'SHOP'], answer: 'FLOOR' },
      { clues: ['CARRY', 'LOG', 'TURN'], answer: 'ON' },
      { clues: ['OFF', 'SEA', 'LAKE'], answer: 'SHORE' },
    ],
  },
  '2026-08-17': {
    triplets: [
      { clues: ['WATCH', 'CLOCK', 'BELL'], answer: 'TOWER' },
      { clues: ['CART', 'FLY', 'WATER'], answer: 'WHEEL' },
      { clues: ['SUN', 'FLAT', 'THATCH'], answer: 'ROOF' },
    ],
  },
  '2026-08-18': {
    triplets: [
      { clues: ['AIR', 'WORK', 'CRAWL'], answer: 'SPACE' },
      { clues: ['BABY', 'RAIN', 'BRIDAL'], answer: 'SHOWER' },
      { clues: ['STONE', 'ICE', 'BITTER'], answer: 'COLD' },
    ],
  },
  '2026-08-19': {
    triplets: [
      { clues: ['UP', 'MID', 'HOME'], answer: 'TOWN' },
      { clues: ['SEAT', 'CONVEYOR', 'BLACK'], answer: 'BELT' },
      { clues: ['CLOTHES', 'DARK', 'ROCKING'], answer: 'HORSE' },
    ],
  },
  '2026-08-20': {
    triplets: [
      { clues: ['RACE', 'SOUND', 'OFF'], answer: 'TRACK' },
      { clues: ['RED', 'FIRE', 'SLY'], answer: 'FOX' },
      { clues: ['GINGER', 'SHORT', 'FLAT'], answer: 'BREAD' },
    ],
  },
  '2026-08-21': {
    triplets: [
      { clues: ['MAN', 'HORSE', 'WILL'], answer: 'POWER' },
      { clues: ['BUMBLE', 'HONEY', 'SPELLING'], answer: 'BEE' },
      { clues: ['ALARM', 'GRANDFATHER', 'CUCKOO'], answer: 'CLOCK' },
    ],
  },
  '2026-08-22': {
    triplets: [
      { clues: ['HOME', 'LOVE', 'SEA'], answer: 'SICK' },
      { clues: ['HAND', 'GRAND', 'NEWS'], answer: 'STAND' },
      { clues: ['HAIR', 'FISH', 'INTER'], answer: 'NET' },
    ],
  },
  '2026-08-23': {
    triplets: [
      { clues: ['FIRE', 'SEA', 'STONE'], answer: 'WALL' },
      { clues: ['HOUSE', 'STRONG', 'FOOT'], answer: 'HOLD' },
      { clues: ['NIGHT', 'HUB', 'KNEE'], answer: 'CAP' },
    ],
  },
  '2026-08-24': {
    triplets: [
      { clues: ['HORSE', 'SNOW', 'GUM'], answer: 'SHOE' },
      { clues: ['RATTLE', 'SEA', 'GRASS'], answer: 'SNAKE' },
      { clues: ['WERE', 'LONE', 'GRAY'], answer: 'WOLF' },
    ],
  },
  '2026-08-25': {
    triplets: [
      { clues: ['GOLD', 'JELLY', 'CAT'], answer: 'FISH' },
      { clues: ['TIME', 'CHECK', 'SHOUT'], answer: 'OUT' },
      { clues: ['COURT', 'VINE', 'JUNK'], answer: 'YARD' },
    ],
  },
  '2026-08-26': {
    triplets: [
      { clues: ['GREEN', 'FRENCH', 'BULL'], answer: 'HORN' },
      { clues: ['BOXING', 'OVEN', 'HOCKEY'], answer: 'GLOVE' },
      { clues: ['HEDGE', 'WART', 'GROUND'], answer: 'HOG' },
    ],
  },
  '2026-08-27': {
    triplets: [
      { clues: ['PAN', 'CUP', 'FRUIT'], answer: 'CAKE' },
      { clues: ['HEAD', 'DOWN', 'UP'], answer: 'WIND' },
      { clues: ['KOALA', 'BLACK', 'BROWN'], answer: 'BEAR' },
    ],
  },
  '2026-08-28': {
    triplets: [
      { clues: ['DEAD', 'PAD', 'GRID'], answer: 'LOCK' },
      { clues: ['PACK', 'MUSK', 'LAB'], answer: 'RAT' },
      { clues: ['WATER', 'STORE', 'FORE'], answer: 'FRONT' },
    ],
  },
  '2026-08-29': {
    triplets: [
      { clues: ['NEWS', 'WALL', 'SAND'], answer: 'PAPER' },
      { clues: ['DOUGH', 'PEA', 'WING'], answer: 'NUT' },
      { clues: ['BACK', 'ON', 'CENTER'], answer: 'STAGE' },
    ],
  },
  '2026-08-30': {
    triplets: [
      { clues: ['HIGH', 'PRE', 'HOME'], answer: 'SCHOOL' },
      { clues: ['PEN', 'JACK', 'POCKET'], answer: 'KNIFE' },
      { clues: ['GUARD', 'CORN', 'MAD'], answer: 'DOG' },
    ],
  },
  '2026-08-31': {
    triplets: [
      { clues: ['TURN', 'TIME', 'WATER'], answer: 'TABLE' },
      { clues: ['LAP', 'DESK', 'ROOF'], answer: 'TOP' },
      { clues: ['FOOT', 'FINGER', 'BLUE'], answer: 'PRINT' },
    ],
  },
  '2026-09-01': {
    triplets: [
      { clues: ['FLOWER', 'WATER', 'DAY'], answer: 'BED' },
      { clues: ['CAR', 'WHIRL', 'CESS'], answer: 'POOL' },
      { clues: ['EYE', 'CANKER', 'BED'], answer: 'SORE' },
    ],
  },
  '2026-09-02': {
    triplets: [
      { clues: ['SIDE', 'BOARD', 'CAT'], answer: 'WALK' },
      { clues: ['POST', 'MILK', 'SNOW'], answer: 'MAN' },
      { clues: ['MAIN', 'WONDER', 'FARM'], answer: 'LAND' },
    ],
  },
  '2026-09-03': {
    triplets: [
      { clues: ['TOP', 'HARD', 'COWBOY'], answer: 'HAT' },
      { clues: ['RED', 'WHITE', 'PIPING'], answer: 'HOT' },
      { clues: ['LADY', 'BED', 'JITTER'], answer: 'BUG' },
    ],
  },
  '2026-09-04': {
    triplets: [
      { clues: ['BOB', 'WILD', 'COPY'], answer: 'CAT' },
      { clues: ['SWEAT', 'SMARTY', 'SNOW'], answer: 'PANTS' },
      { clues: ['TABLE', 'TEA', 'DESSERT'], answer: 'SPOON' },
    ],
  },
  '2026-09-05': {
    triplets: [
      { clues: ['THUNDER', 'SAND', 'RAIN'], answer: 'STORM' },
      { clues: ['SIX', 'ICE', 'JET'], answer: 'PACK' },
      { clues: ['BACK', 'NEXT', 'SLIDING'], answer: 'DOOR' },
    ],
  },
  '2026-09-06': {
    triplets: [
      { clues: ['FIELD', 'CHURCH', 'HOUSE'], answer: 'MOUSE' },
      { clues: ['TREE', 'PENT', 'COURT'], answer: 'HOUSE' },
      { clues: ['HOUR', 'EYE', 'SPY'], answer: 'GLASS' },
    ],
  },
  '2026-09-07': {
    triplets: [
      { clues: ['BED', 'SPREAD', 'CHEAT'], answer: 'SHEET' },
      { clues: ['BUILT', 'CHECK', 'PLUG'], answer: 'IN' },
      { clues: ['SCAPE', 'BILLY', 'MOUNTAIN'], answer: 'GOAT' },
    ],
  },
  '2026-09-08': {
    triplets: [
      { clues: ['BEER', 'ROCK', 'ROSE'], answer: 'GARDEN' },
      { clues: ['WRIST', 'STOP', 'NIGHT'], answer: 'WATCH' },
      { clues: ['WEDDING', 'BOXING', 'NOSE'], answer: 'RING' },
    ],
  },
  '2026-09-09': {
    triplets: [
      { clues: ['WIND', 'CLOSE', 'WARM'], answer: 'UP' },
      { clues: ['TELE', 'MEGA', 'MICRO'], answer: 'PHONE' },
      { clues: ['WOLF', 'DOG', 'TIN'], answer: 'WHISTLE' },
    ],
  },
  '2026-09-10': {
    triplets: [
      { clues: ['SAIL', 'TUG', 'SPEED'], answer: 'BOAT' },
      { clues: ['T', 'DRESS', 'POLO'], answer: 'SHIRT' },
      { clues: ['EAR', 'KETTLE', 'OIL'], answer: 'DRUM' },
    ],
  },
  '2026-09-11': {
    triplets: [
      { clues: ['BASE', 'DEAD', 'HAIR'], answer: 'LINE' },
      { clues: ['NIGHT', 'SCREECH', 'BARN'], answer: 'OWL' },
      { clues: ['LOVE', 'THEME', 'SWAN'], answer: 'SONG' },
    ],
  },
  '2026-09-12': {
    triplets: [
      { clues: ['HIGH', 'DRIVE', 'RUN'], answer: 'WAY' },
      { clues: ['BOW', 'NECK', 'BLACK'], answer: 'TIE' },
      { clues: ['JACK', 'SNOW', 'RE'], answer: 'BOOT' },
    ],
  },
  '2026-09-13': {
    triplets: [
      { clues: ['BED', 'LIFE', 'OVER'], answer: 'TIME' },
      { clues: ['CHOP', 'LIP', 'DRUM'], answer: 'STICK' },
      { clues: ['FOOT', 'ARMS', 'RAT'], answer: 'RACE' },
    ],
  },
  '2026-09-14': {
    triplets: [
      { clues: ['MOCKING', 'LOVE', 'HUMMING'], answer: 'BIRD' },
      { clues: ['WOOD', 'PAPER', 'GUESS'], answer: 'WORK' },
      { clues: ['SLOW', 'LOCK', 'SHUT'], answer: 'DOWN' },
    ],
  },
  '2026-09-15': {
    triplets: [
      { clues: ['BLUE', 'COW', 'JINGLE'], answer: 'BELL' },
      { clues: ['SKATE', 'CLIP', 'SNOW'], answer: 'BOARD' },
      { clues: ['PIN', 'ODD', 'PAINT'], answer: 'BALL' },
    ],
  },
  '2026-09-16': {
    triplets: [
      { clues: ['SWIM', 'JUMP', 'LAW'], answer: 'SUIT' },
      { clues: ['SUN', 'HEART', 'WIND'], answer: 'BURN' },
      { clues: ['TENNIS', 'FOOD', 'SUPREME'], answer: 'COURT' },
    ],
  },
  '2026-09-17': {
    triplets: [
      { clues: ['FIRST', 'WORLD', 'MIDDLE'], answer: 'CLASS' },
      { clues: ['BLOW', 'BONE', 'TUMBLE'], answer: 'DRY' },
      { clues: ['DRUG', 'BOOK', 'SUPER'], answer: 'STORE' },
    ],
  },
  '2026-09-18': {
    triplets: [
      { clues: ['KEY', 'FOOT', 'BANK'], answer: 'NOTE' },
      { clues: ['SAUCE', 'DUST', 'BED'], answer: 'PAN' },
      { clues: ['TAP', 'BREAK', 'LAP'], answer: 'DANCE' },
    ],
  },
  '2026-09-19': {
    triplets: [
      { clues: ['GROUND', 'DANCE', 'SHOP'], answer: 'FLOOR' },
      { clues: ['CARRY', 'LOG', 'TURN'], answer: 'ON' },
      { clues: ['OFF', 'SEA', 'LAKE'], answer: 'SHORE' },
    ],
  },
  '2026-09-20': {
    triplets: [
      { clues: ['WATCH', 'CLOCK', 'BELL'], answer: 'TOWER' },
      { clues: ['CART', 'FLY', 'WATER'], answer: 'WHEEL' },
      { clues: ['SUN', 'FLAT', 'THATCH'], answer: 'ROOF' },
    ],
  },
  '2026-09-21': {
    triplets: [
      { clues: ['AIR', 'WORK', 'CRAWL'], answer: 'SPACE' },
      { clues: ['STONE', 'ICE', 'BITTER'], answer: 'COLD' },
      { clues: ['BABY', 'RAIN', 'BRIDAL'], answer: 'SHOWER' },
    ],
  },
  '2026-09-22': {
    triplets: [
      { clues: ['SEA', 'RACE', 'WORK'], answer: 'HORSE' },
      { clues: ['HAND', 'WORK', 'GUIDE'], answer: 'BOOK' },
      { clues: ['UP', 'MID', 'HOME'], answer: 'TOWN' },
    ],
  },
  '2026-09-23': {
    triplets: [
      { clues: ['RACE', 'SOUND', 'OFF'], answer: 'TRACK' },
      { clues: ['BALL', 'CAR', 'THEME'], answer: 'PARK' },
      { clues: ['RED', 'FIRE', 'SLY'], answer: 'FOX' },
    ],
  },
  '2026-09-24': {
    triplets: [
      { clues: ['MAN', 'HORSE', 'WILL'], answer: 'POWER' },
      { clues: ['BUMBLE', 'HONEY', 'SPELLING'], answer: 'BEE' },
      { clues: ['ALARM', 'GRANDFATHER', 'CUCKOO'], answer: 'CLOCK' },
    ],
  },
  '2026-09-25': {
    triplets: [
      { clues: ['HOME', 'LOVE', 'SEA'], answer: 'SICK' },
      { clues: ['HAIR', 'FISH', 'INTER'], answer: 'NET' },
      { clues: ['HAND', 'GRAND', 'NEWS'], answer: 'STAND' },
    ],
  },
  '2026-09-26': {
    triplets: [
      { clues: ['FIRE', 'SEA', 'STONE'], answer: 'WALL' },
      { clues: ['HOUSE', 'STRONG', 'FOOT'], answer: 'HOLD' },
      { clues: ['NIGHT', 'HUB', 'KNEE'], answer: 'CAP' },
    ],
  },
  '2026-09-27': {
    triplets: [
      { clues: ['HORSE', 'SNOW', 'GUM'], answer: 'SHOE' },
      { clues: ['RATTLE', 'SEA', 'GRASS'], answer: 'SNAKE' },
      { clues: ['WERE', 'LONE', 'GRAY'], answer: 'WOLF' },
    ],
  },
  '2026-09-28': {
    triplets: [
      { clues: ['PRINT', 'FALL', 'BURN'], answer: 'OUT' },
      { clues: ['LIFT', 'PLAY', 'SHOW'], answer: 'OFF' },
      { clues: ['GOLD', 'JELLY', 'CAT'], answer: 'FISH' },
    ],
  },
  '2026-09-29': {
    triplets: [
      { clues: ['FOG', 'SHOE', 'LONG'], answer: 'HORN' },
      { clues: ['BOXING', 'OVEN', 'HOCKEY'], answer: 'GLOVE' },
      { clues: ['HEDGE', 'WART', 'GROUND'], answer: 'HOG' },
    ],
  },
  '2026-09-30': {
    triplets: [
      { clues: ['PAN', 'CUP', 'FRUIT'], answer: 'CAKE' },
      { clues: ['WHIRL', 'CROSS', 'TAIL'], answer: 'WIND' },
      { clues: ['TEDDY', 'POLAR', 'GRIZZLY'], answer: 'BEAR' },
    ],
  },
  '2026-10-01': {
    triplets: [
      { clues: ['DEAD', 'PAD', 'GRID'], answer: 'LOCK' },
      { clues: ['PACK', 'MUSK', 'LAB'], answer: 'RAT' },
      { clues: ['WATER', 'STORE', 'FORE'], answer: 'FRONT' },
    ],
  },
  '2026-10-02': {
    triplets: [
      { clues: ['NEWS', 'WALL', 'SAND'], answer: 'PAPER' },
      { clues: ['DOUGH', 'PEA', 'WING'], answer: 'NUT' },
      { clues: ['BACK', 'ON', 'CENTER'], answer: 'STAGE' },
    ],
  },
  '2026-10-03': {
    triplets: [
      { clues: ['END', 'BOARD', 'VIDEO'], answer: 'GAME' },
      { clues: ['SHEEP', 'LAP', 'UNDER'], answer: 'DOG' },
      { clues: ['PEN', 'JACK', 'POCKET'], answer: 'KNIFE' },
    ],
  },
  '2026-10-04': {
    triplets: [
      { clues: ['LAP', 'DESK', 'ROOF'], answer: 'TOP' },
      { clues: ['TURN', 'TIME', 'WATER'], answer: 'TABLE' },
      { clues: ['FOOT', 'FINGER', 'BLUE'], answer: 'PRINT' },
    ],
  },
  '2026-10-05': {
    triplets: [
      { clues: ['SEA', 'RIVER', 'DEATH'], answer: 'BED' },
      { clues: ['CAR', 'WHIRL', 'CESS'], answer: 'POOL' },
      { clues: ['EYE', 'CANKER', 'BED'], answer: 'SORE' },
    ],
  },
  '2026-10-06': {
    triplets: [
      { clues: ['SIDE', 'BOARD', 'CAT'], answer: 'WALK' },
      { clues: ['POST', 'MILK', 'SNOW'], answer: 'MAN' },
      { clues: ['MAIN', 'WONDER', 'FARM'], answer: 'LAND' },
    ],
  },
  '2026-10-07': {
    triplets: [
      { clues: ['TOP', 'HARD', 'COWBOY'], answer: 'HAT' },
      { clues: ['RED', 'WHITE', 'PIPING'], answer: 'HOT' },
      { clues: ['LADY', 'BED', 'JITTER'], answer: 'BUG' },
    ],
  },
  '2026-10-08': {
    triplets: [
      { clues: ['SWEAT', 'SMARTY', 'SNOW'], answer: 'PANTS' },
      { clues: ['TABLE', 'TEA', 'DESSERT'], answer: 'SPOON' },
      { clues: ['POLE', 'TOM', 'HELL'], answer: 'CAT' },
    ],
  },
  '2026-10-09': {
    triplets: [
      { clues: ['THUNDER', 'SAND', 'RAIN'], answer: 'STORM' },
      { clues: ['OUT', 'IN', 'TRAP'], answer: 'DOOR' },
      { clues: ['SIX', 'ICE', 'JET'], answer: 'PACK' },
    ],
  },
  '2026-10-10': {
    triplets: [
      { clues: ['FIRE', 'LIGHT', 'HOT'], answer: 'HOUSE' },
      { clues: ['FIELD', 'CHURCH', 'HOUSE'], answer: 'MOUSE' },
      { clues: ['HOUR', 'EYE', 'SPY'], answer: 'GLASS' },
    ],
  },
  '2026-10-11': {
    triplets: [
      { clues: ['BED', 'SPREAD', 'CHEAT'], answer: 'SHEET' },
      { clues: ['DROP', 'WALK', 'SIT'], answer: 'IN' },
      { clues: ['SCAPE', 'BILLY', 'MOUNTAIN'], answer: 'GOAT' },
    ],
  },
  '2026-10-12': {
    triplets: [
      { clues: ['BEER', 'ROCK', 'ROSE'], answer: 'GARDEN' },
      { clues: ['WRIST', 'STOP', 'NIGHT'], answer: 'WATCH' },
      { clues: ['KEY', 'EAR', 'ONION'], answer: 'RING' },
    ],
  },
  '2026-10-13': {
    triplets: [
      { clues: ['MAKE', 'BACK', 'CHECK'], answer: 'UP' },
      { clues: ['SMART', 'CELL', 'HEAD'], answer: 'PHONE' },
      { clues: ['RUN', 'GET', 'STOW'], answer: 'AWAY' },
    ],
  },
  '2026-10-14': {
    triplets: [
      { clues: ['SWEAT', 'NIGHT', 'UNDER'], answer: 'SHIRT' },
      { clues: ['SAIL', 'TUG', 'SPEED'], answer: 'BOAT' },
      { clues: ['BASS', 'SNARE', 'STEEL'], answer: 'DRUM' },
    ],
  },
  '2026-10-15': {
    triplets: [
      { clues: ['NIGHT', 'SCREECH', 'BARN'], answer: 'OWL' },
      { clues: ['LOVE', 'THEME', 'SWAN'], answer: 'SONG' },
      { clues: ['PUNCH', 'BY', 'GUIDE'], answer: 'LINE' },
    ],
  },
  '2026-10-16': {
    triplets: [
      { clues: ['BOW', 'NECK', 'BLACK'], answer: 'TIE' },
      { clues: ['PUSH', 'LAY', 'ROLL'], answer: 'OVER' },
      { clues: ['JACK', 'SNOW', 'RE'], answer: 'BOOT' },
    ],
  },
  '2026-10-17': {
    triplets: [
      { clues: ['HIGH', 'WHEEL', 'ARM'], answer: 'CHAIR' },
      { clues: ['BED', 'LIFE', 'OVER'], answer: 'TIME' },
      { clues: ['CHOP', 'LIP', 'DRUM'], answer: 'STICK' },
    ],
  },
  '2026-10-18': {
    triplets: [
      { clues: ['SUN', 'TOUCH', 'MELT'], answer: 'DOWN' },
      { clues: ['HOME', 'ART', 'TEAM'], answer: 'WORK' },
      { clues: ['MOCKING', 'LOVE', 'HUMMING'], answer: 'BIRD' },
    ],
  },
  '2026-10-19': {
    triplets: [
      { clues: ['MEAT', 'SNOW', 'EYE'], answer: 'BALL' },
      { clues: ['BLUE', 'COW', 'JINGLE'], answer: 'BELL' },
      { clues: ['SCORE', 'SPRING', 'SEA'], answer: 'BOARD' },
    ],
  },
  '2026-10-20': {
    triplets: [
      { clues: ['TRACK', 'WET', 'PANT'], answer: 'SUIT' },
      { clues: ['SUN', 'HEART', 'WIND'], answer: 'BURN' },
      { clues: ['SECURITY', 'WET', 'ELECTRIC'], answer: 'BLANKET' },
    ],
  },
  '2026-10-21': {
    triplets: [
      { clues: ['FIRST', 'WORLD', 'MIDDLE'], answer: 'CLASS' },
      { clues: ['BLOW', 'BONE', 'TUMBLE'], answer: 'DRY' },
      { clues: ['DRUG', 'BOOK', 'SUPER'], answer: 'STORE' },
    ],
  },
  '2026-10-22': {
    triplets: [
      { clues: ['KEY', 'FOOT', 'BANK'], answer: 'NOTE' },
      { clues: ['SAUCE', 'DUST', 'BED'], answer: 'PAN' },
      { clues: ['RAIN', 'SLOW', 'SQUARE'], answer: 'DANCE' },
    ],
  },
  '2026-10-23': {
    triplets: [
      { clues: ['GROUND', 'DANCE', 'SHOP'], answer: 'FLOOR' },
      { clues: ['CARRY', 'LOG', 'TURN'], answer: 'ON' },
      { clues: ['OFF', 'SEA', 'LAKE'], answer: 'SHORE' },
    ],
  },
  '2026-10-24': {
    triplets: [
      { clues: ['WATCH', 'CLOCK', 'BELL'], answer: 'TOWER' },
      { clues: ['CART', 'FLY', 'WATER'], answer: 'WHEEL' },
      { clues: ['SUN', 'FLAT', 'THATCH'], answer: 'ROOF' },
    ],
  },
  '2026-10-25': {
    triplets: [
      { clues: ['AIR', 'WORK', 'CRAWL'], answer: 'SPACE' },
      { clues: ['STONE', 'ICE', 'BITTER'], answer: 'COLD' },
      { clues: ['BABY', 'RAIN', 'BRIDAL'], answer: 'SHOWER' },
    ],
  },
  '2026-10-26': {
    triplets: [
      { clues: ['YEAR', 'CHECK', 'SCRAP'], answer: 'BOOK' },
      { clues: ['UP', 'MID', 'HOME'], answer: 'TOWN' },
      { clues: ['SEAT', 'CONVEYOR', 'BLACK'], answer: 'BELT' },
    ],
  },
  '2026-10-27': {
    triplets: [
      { clues: ['RACE', 'SOUND', 'OFF'], answer: 'TRACK' },
      { clues: ['GINGER', 'SHORT', 'FLAT'], answer: 'BREAD' },
      { clues: ['RED', 'FIRE', 'SLY'], answer: 'FOX' },
    ],
  },
  '2026-10-28': {
    triplets: [
      { clues: ['MAN', 'HORSE', 'WILL'], answer: 'POWER' },
      { clues: ['BUMBLE', 'HONEY', 'SPELLING'], answer: 'BEE' },
      { clues: ['ALARM', 'GRANDFATHER', 'CUCKOO'], answer: 'CLOCK' },
    ],
  },
  '2026-10-29': {
    triplets: [
      { clues: ['HOME', 'LOVE', 'SEA'], answer: 'SICK' },
      { clues: ['HAND', 'GRAND', 'NEWS'], answer: 'STAND' },
      { clues: ['HAIR', 'FISH', 'INTER'], answer: 'NET' },
    ],
  },
  '2026-10-30': {
    triplets: [
      { clues: ['FIRE', 'SEA', 'STONE'], answer: 'WALL' },
      { clues: ['HOUSE', 'STRONG', 'FOOT'], answer: 'HOLD' },
      { clues: ['NIGHT', 'HUB', 'KNEE'], answer: 'CAP' },
    ],
  },
  '2026-10-31': {
    triplets: [
      { clues: ['HORSE', 'SNOW', 'GUM'], answer: 'SHOE' },
      { clues: ['WERE', 'LONE', 'GRAY'], answer: 'WOLF' },
      { clues: ['RATTLE', 'SEA', 'GRASS'], answer: 'SNAKE' },
    ],
  },
  '2026-11-01': {
    triplets: [
      { clues: ['WORK', 'LAY', 'BLACK'], answer: 'OUT' },
      { clues: ['GOLD', 'JELLY', 'CAT'], answer: 'FISH' },
      { clues: ['COURT', 'VINE', 'JUNK'], answer: 'YARD' },
    ],
  },
  '2026-11-02': {
    triplets: [
      { clues: ['GREEN', 'FRENCH', 'BULL'], answer: 'HORN' },
      { clues: ['BOXING', 'OVEN', 'HOCKEY'], answer: 'GLOVE' },
      { clues: ['HEDGE', 'WART', 'GROUND'], answer: 'HOG' },
    ],
  },
  '2026-11-03': {
    triplets: [
      { clues: ['HEAD', 'DOWN', 'UP'], answer: 'WIND' },
      { clues: ['PAN', 'CUP', 'FRUIT'], answer: 'CAKE' },
      { clues: ['KOALA', 'BLACK', 'BROWN'], answer: 'BEAR' },
    ],
  },
  '2026-11-04': {
    triplets: [
      { clues: ['DEAD', 'PAD', 'GRID'], answer: 'LOCK' },
      { clues: ['PACK', 'MUSK', 'LAB'], answer: 'RAT' },
      { clues: ['WATER', 'STORE', 'FORE'], answer: 'FRONT' },
    ],
  },
  '2026-11-05': {
    triplets: [
      { clues: ['NEWS', 'WALL', 'SAND'], answer: 'PAPER' },
      { clues: ['DOUGH', 'PEA', 'WING'], answer: 'NUT' },
      { clues: ['BACK', 'ON', 'CENTER'], answer: 'STAGE' },
    ],
  },
  '2026-11-06': {
    triplets: [
      { clues: ['BULL', 'HOT', 'WATCH'], answer: 'DOG' },
      { clues: ['PEN', 'JACK', 'POCKET'], answer: 'KNIFE' },
      { clues: ['HIGH', 'PRE', 'HOME'], answer: 'SCHOOL' },
    ],
  },
  '2026-11-07': {
    triplets: [
      { clues: ['LAP', 'DESK', 'ROOF'], answer: 'TOP' },
      { clues: ['FOOT', 'FINGER', 'BLUE'], answer: 'PRINT' },
      { clues: ['TURN', 'TIME', 'WATER'], answer: 'TABLE' },
    ],
  },
  '2026-11-08': {
    triplets: [
      { clues: ['FLOWER', 'WATER', 'DAY'], answer: 'BED' },
      { clues: ['CAR', 'WHIRL', 'CESS'], answer: 'POOL' },
      { clues: ['EYE', 'CANKER', 'BED'], answer: 'SORE' },
    ],
  },
  '2026-11-09': {
    triplets: [
      { clues: ['SIDE', 'BOARD', 'CAT'], answer: 'WALK' },
      { clues: ['POST', 'MILK', 'SNOW'], answer: 'MAN' },
      { clues: ['MAIN', 'WONDER', 'FARM'], answer: 'LAND' },
    ],
  },
  '2026-11-10': {
    triplets: [
      { clues: ['RED', 'WHITE', 'PIPING'], answer: 'HOT' },
      { clues: ['TOP', 'HARD', 'COWBOY'], answer: 'HAT' },
      { clues: ['LADY', 'BED', 'JITTER'], answer: 'BUG' },
    ],
  },
  '2026-11-11': {
    triplets: [
      { clues: ['SWEAT', 'SMARTY', 'SNOW'], answer: 'PANTS' },
      { clues: ['BOB', 'WILD', 'COPY'], answer: 'CAT' },
      { clues: ['TABLE', 'TEA', 'DESSERT'], answer: 'SPOON' },
    ],
  },
  '2026-11-12': {
    triplets: [
      { clues: ['THUNDER', 'SAND', 'RAIN'], answer: 'STORM' },
      { clues: ['SIX', 'ICE', 'JET'], answer: 'PACK' },
      { clues: ['BACK', 'NEXT', 'SLIDING'], answer: 'DOOR' },
    ],
  },
  '2026-11-13': {
    triplets: [
      { clues: ['FIELD', 'CHURCH', 'HOUSE'], answer: 'MOUSE' },
      { clues: ['HOUR', 'EYE', 'SPY'], answer: 'GLASS' },
      { clues: ['DOG', 'GREEN', 'WARE'], answer: 'HOUSE' },
    ],
  },
  '2026-11-14': {
    triplets: [
      { clues: ['BUILT', 'CHECK', 'PLUG'], answer: 'IN' },
      { clues: ['BED', 'SPREAD', 'CHEAT'], answer: 'SHEET' },
      { clues: ['SCAPE', 'BILLY', 'MOUNTAIN'], answer: 'GOAT' },
    ],
  },
  '2026-11-15': {
    triplets: [
      { clues: ['BEER', 'ROCK', 'ROSE'], answer: 'GARDEN' },
      { clues: ['WRIST', 'STOP', 'NIGHT'], answer: 'WATCH' },
      { clues: ['WEDDING', 'BOXING', 'NOSE'], answer: 'RING' },
    ],
  },
  '2026-11-16': {
    triplets: [
      { clues: ['FOLLOW', 'START', 'GROWN'], answer: 'UP' },
      { clues: ['TELE', 'MEGA', 'MICRO'], answer: 'PHONE' },
      { clues: ['WOLF', 'DOG', 'TIN'], answer: 'WHISTLE' },
    ],
  },
  '2026-11-17': {
    triplets: [
      { clues: ['SAIL', 'TUG', 'SPEED'], answer: 'BOAT' },
      { clues: ['T', 'DRESS', 'POLO'], answer: 'SHIRT' },
      { clues: ['EAR', 'KETTLE', 'OIL'], answer: 'DRUM' },
    ],
  },
  '2026-11-18': {
    triplets: [
      { clues: ['AIR', 'OUT', 'HEAD'], answer: 'LINE' },
      { clues: ['LOVE', 'THEME', 'SWAN'], answer: 'SONG' },
      { clues: ['NIGHT', 'SCREECH', 'BARN'], answer: 'OWL' },
    ],
  },
  '2026-11-19': {
    triplets: [
      { clues: ['HAND', 'CROSS', 'SLEEP'], answer: 'OVER' },
      { clues: ['BOW', 'NECK', 'BLACK'], answer: 'TIE' },
      { clues: ['JACK', 'SNOW', 'RE'], answer: 'BOOT' },
    ],
  },
  '2026-11-20': {
    triplets: [
      { clues: ['BED', 'LIFE', 'OVER'], answer: 'TIME' },
      { clues: ['CHOP', 'LIP', 'DRUM'], answer: 'STICK' },
      { clues: ['FOOT', 'ARMS', 'RAT'], answer: 'RACE' },
    ],
  },
  '2026-11-21': {
    triplets: [
      { clues: ['THROW', 'FEED', 'FLASH'], answer: 'BACK' },
      { clues: ['MOCKING', 'LOVE', 'HUMMING'], answer: 'BIRD' },
      { clues: ['WOOD', 'PAPER', 'GUESS'], answer: 'WORK' },
    ],
  },
  '2026-11-22': {
    triplets: [
      { clues: ['BLUE', 'COW', 'JINGLE'], answer: 'BELL' },
      { clues: ['FIRE', 'SCREW', 'CURVE'], answer: 'BALL' },
      { clues: ['KEY', 'CARD', 'DASH'], answer: 'BOARD' },
    ],
  },
  '2026-11-23': {
    triplets: [
      { clues: ['SWIM', 'JUMP', 'LAW'], answer: 'SUIT' },
      { clues: ['SUN', 'HEART', 'WIND'], answer: 'BURN' },
      { clues: ['SECURITY', 'WET', 'ELECTRIC'], answer: 'BLANKET' },
    ],
  },
  '2026-11-24': {
    triplets: [
      { clues: ['FIRST', 'WORLD', 'MIDDLE'], answer: 'CLASS' },
      { clues: ['BLOW', 'BONE', 'TUMBLE'], answer: 'DRY' },
      { clues: ['DRUG', 'BOOK', 'SUPER'], answer: 'STORE' },
    ],
  },
  '2026-11-25': {
    triplets: [
      { clues: ['KEY', 'FOOT', 'BANK'], answer: 'NOTE' },
      { clues: ['TAP', 'BREAK', 'LAP'], answer: 'DANCE' },
      { clues: ['SAUCE', 'DUST', 'BED'], answer: 'PAN' },
    ],
  },
  '2026-11-26': {
    triplets: [
      { clues: ['GROUND', 'DANCE', 'SHOP'], answer: 'FLOOR' },
      { clues: ['CARRY', 'LOG', 'TURN'], answer: 'ON' },
      { clues: ['OFF', 'SEA', 'LAKE'], answer: 'SHORE' },
    ],
  },
  '2026-11-27': {
    triplets: [
      { clues: ['WATCH', 'CLOCK', 'BELL'], answer: 'TOWER' },
      { clues: ['CART', 'FLY', 'WATER'], answer: 'WHEEL' },
      { clues: ['SUN', 'FLAT', 'THATCH'], answer: 'ROOF' },
    ],
  },
  '2026-11-28': {
    triplets: [
      { clues: ['AIR', 'WORK', 'CRAWL'], answer: 'SPACE' },
      { clues: ['STONE', 'ICE', 'BITTER'], answer: 'COLD' },
      { clues: ['BABY', 'RAIN', 'BRIDAL'], answer: 'SHOWER' },
    ],
  },
  '2026-11-29': {
    triplets: [
      { clues: ['SEA', 'RACE', 'WORK'], answer: 'HORSE' },
      { clues: ['UP', 'MID', 'HOME'], answer: 'TOWN' },
      { clues: ['SEAT', 'CONVEYOR', 'BLACK'], answer: 'BELT' },
    ],
  },
  '2026-11-30': {
    triplets: [
      { clues: ['RACE', 'SOUND', 'OFF'], answer: 'TRACK' },
      { clues: ['GINGER', 'SHORT', 'FLAT'], answer: 'BREAD' },
      { clues: ['RED', 'FIRE', 'SLY'], answer: 'FOX' },
    ],
  },
  '2026-12-01': {
    triplets: [
      { clues: ['MAN', 'HORSE', 'WILL'], answer: 'POWER' },
      { clues: ['BUMBLE', 'HONEY', 'SPELLING'], answer: 'BEE' },
      { clues: ['ALARM', 'GRANDFATHER', 'CUCKOO'], answer: 'CLOCK' },
    ],
  },
  '2026-12-02': {
    triplets: [
      { clues: ['HOME', 'LOVE', 'SEA'], answer: 'SICK' },
      { clues: ['HAIR', 'FISH', 'INTER'], answer: 'NET' },
      { clues: ['HAND', 'GRAND', 'NEWS'], answer: 'STAND' },
    ],
  },
  '2026-12-03': {
    triplets: [
      { clues: ['FIRE', 'SEA', 'STONE'], answer: 'WALL' },
      { clues: ['HOUSE', 'STRONG', 'FOOT'], answer: 'HOLD' },
      { clues: ['NIGHT', 'HUB', 'KNEE'], answer: 'CAP' },
    ],
  },
  '2026-12-04': {
    triplets: [
      { clues: ['HORSE', 'SNOW', 'GUM'], answer: 'SHOE' },
      { clues: ['WERE', 'LONE', 'GRAY'], answer: 'WOLF' },
      { clues: ['RATTLE', 'SEA', 'GRASS'], answer: 'SNAKE' },
    ],
  },
  '2026-12-05': {
    triplets: [
      { clues: ['LIFT', 'PLAY', 'SHOW'], answer: 'OFF' },
      { clues: ['TIME', 'CHECK', 'SHOUT'], answer: 'OUT' },
      { clues: ['GOLD', 'JELLY', 'CAT'], answer: 'FISH' },
    ],
  },
  '2026-12-06': {
    triplets: [
      { clues: ['FOG', 'SHOE', 'LONG'], answer: 'HORN' },
      { clues: ['BOXING', 'OVEN', 'HOCKEY'], answer: 'GLOVE' },
      { clues: ['HEDGE', 'WART', 'GROUND'], answer: 'HOG' },
    ],
  },
  '2026-12-07': {
    triplets: [
      { clues: ['PAN', 'CUP', 'FRUIT'], answer: 'CAKE' },
      { clues: ['WHIRL', 'CROSS', 'TAIL'], answer: 'WIND' },
      { clues: ['TEDDY', 'POLAR', 'GRIZZLY'], answer: 'BEAR' },
    ],
  },
  '2026-12-08': {
    triplets: [
      { clues: ['DEAD', 'PAD', 'GRID'], answer: 'LOCK' },
      { clues: ['PACK', 'MUSK', 'LAB'], answer: 'RAT' },
      { clues: ['WATER', 'STORE', 'FORE'], answer: 'FRONT' },
    ],
  },
  '2026-12-09': {
    triplets: [
      { clues: ['NEWS', 'WALL', 'SAND'], answer: 'PAPER' },
      { clues: ['DOUGH', 'PEA', 'WING'], answer: 'NUT' },
      { clues: ['BACK', 'ON', 'CENTER'], answer: 'STAGE' },
    ],
  },
  '2026-12-10': {
    triplets: [
      { clues: ['END', 'BOARD', 'VIDEO'], answer: 'GAME' },
      { clues: ['PEN', 'JACK', 'POCKET'], answer: 'KNIFE' },
      { clues: ['GRADE', 'AFTER', 'OLD'], answer: 'SCHOOL' },
    ],
  },
  '2026-12-11': {
    triplets: [
      { clues: ['TURN', 'TIME', 'WATER'], answer: 'TABLE' },
      { clues: ['LAP', 'DESK', 'ROOF'], answer: 'TOP' },
      { clues: ['FOOT', 'FINGER', 'BLUE'], answer: 'PRINT' },
    ],
  },
  '2026-12-12': {
    triplets: [
      { clues: ['SEA', 'RIVER', 'DEATH'], answer: 'BED' },
      { clues: ['CAR', 'WHIRL', 'CESS'], answer: 'POOL' },
      { clues: ['EYE', 'CANKER', 'BED'], answer: 'SORE' },
    ],
  },
  '2026-12-13': {
    triplets: [
      { clues: ['POST', 'MILK', 'SNOW'], answer: 'MAN' },
      { clues: ['SIDE', 'BOARD', 'CAT'], answer: 'WALK' },
      { clues: ['MAIN', 'WONDER', 'FARM'], answer: 'LAND' },
    ],
  },
  '2026-12-14': {
    triplets: [
      { clues: ['TOP', 'HARD', 'COWBOY'], answer: 'HAT' },
      { clues: ['RED', 'WHITE', 'PIPING'], answer: 'HOT' },
      { clues: ['LADY', 'BED', 'JITTER'], answer: 'BUG' },
    ],
  },
  '2026-12-15': {
    triplets: [
      { clues: ['SWEAT', 'SMARTY', 'SNOW'], answer: 'PANTS' },
      { clues: ['TABLE', 'TEA', 'DESSERT'], answer: 'SPOON' },
      { clues: ['POLE', 'TOM', 'HELL'], answer: 'CAT' },
    ],
  },
  '2026-12-16': {
    triplets: [
      { clues: ['OUT', 'IN', 'TRAP'], answer: 'DOOR' },
      { clues: ['THUNDER', 'SAND', 'RAIN'], answer: 'STORM' },
      { clues: ['SIX', 'ICE', 'JET'], answer: 'PACK' },
    ],
  },
  '2026-12-17': {
    triplets: [
      { clues: ['TREE', 'PENT', 'COURT'], answer: 'HOUSE' },
      { clues: ['FIELD', 'CHURCH', 'HOUSE'], answer: 'MOUSE' },
      { clues: ['HOUR', 'EYE', 'SPY'], answer: 'GLASS' },
    ],
  },
  '2026-12-18': {
    triplets: [
      { clues: ['BED', 'SPREAD', 'CHEAT'], answer: 'SHEET' },
      { clues: ['DROP', 'WALK', 'SIT'], answer: 'IN' },
      { clues: ['SCAPE', 'BILLY', 'MOUNTAIN'], answer: 'GOAT' },
    ],
  },
  '2026-12-19': {
    triplets: [
      { clues: ['BEER', 'ROCK', 'ROSE'], answer: 'GARDEN' },
      { clues: ['WRIST', 'STOP', 'NIGHT'], answer: 'WATCH' },
      { clues: ['KEY', 'EAR', 'ONION'], answer: 'RING' },
    ],
  },
  '2026-12-20': {
    triplets: [
      { clues: ['SMART', 'CELL', 'HEAD'], answer: 'PHONE' },
      { clues: ['WIND', 'CLOSE', 'WARM'], answer: 'UP' },
      { clues: ['RUN', 'GET', 'STOW'], answer: 'AWAY' },
    ],
  },
  '2026-12-21': {
    triplets: [
      { clues: ['SWEAT', 'NIGHT', 'UNDER'], answer: 'SHIRT' },
      { clues: ['SAIL', 'TUG', 'SPEED'], answer: 'BOAT' },
      { clues: ['BASS', 'SNARE', 'STEEL'], answer: 'DRUM' },
    ],
  },
  '2026-12-22': {
    triplets: [
      { clues: ['TIME', 'SHORE', 'COAST'], answer: 'LINE' },
      { clues: ['NIGHT', 'SCREECH', 'BARN'], answer: 'OWL' },
      { clues: ['LOVE', 'THEME', 'SWAN'], answer: 'SONG' },
    ],
  },
  '2026-12-23': {
    triplets: [
      { clues: ['BOW', 'NECK', 'BLACK'], answer: 'TIE' },
      { clues: ['JACK', 'SNOW', 'RE'], answer: 'BOOT' },
      { clues: ['FREE', 'FAIR', 'AIR'], answer: 'WAY' },
    ],
  },
  '2026-12-24': {
    triplets: [
      { clues: ['HIGH', 'WHEEL', 'ARM'], answer: 'CHAIR' },
      { clues: ['BED', 'LIFE', 'OVER'], answer: 'TIME' },
      { clues: ['CHOP', 'LIP', 'DRUM'], answer: 'STICK' },
    ],
  },
  '2026-12-25': {
    triplets: [
      { clues: ['SUN', 'TOUCH', 'MELT'], answer: 'DOWN' },
      { clues: ['HOME', 'ART', 'TEAM'], answer: 'WORK' },
      { clues: ['MOCKING', 'LOVE', 'HUMMING'], answer: 'BIRD' },
    ],
  },
  '2026-12-26': {
    triplets: [
      { clues: ['BLUE', 'COW', 'JINGLE'], answer: 'BELL' },
      { clues: ['BASE', 'SOFT', 'HAND'], answer: 'BALL' },
      { clues: ['SKATE', 'CLIP', 'SNOW'], answer: 'BOARD' },
    ],
  },
  '2026-12-27': {
    triplets: [
      { clues: ['TRACK', 'WET', 'PANT'], answer: 'SUIT' },
      { clues: ['SUN', 'HEART', 'WIND'], answer: 'BURN' },
      { clues: ['TENNIS', 'FOOD', 'SUPREME'], answer: 'COURT' },
    ],
  },
  '2026-12-28': {
    triplets: [
      { clues: ['FIRST', 'WORLD', 'MIDDLE'], answer: 'CLASS' },
      { clues: ['BLOW', 'BONE', 'TUMBLE'], answer: 'DRY' },
      { clues: ['DRUG', 'BOOK', 'SUPER'], answer: 'STORE' },
    ],
  },
  '2026-12-29': {
    triplets: [
      { clues: ['KEY', 'FOOT', 'BANK'], answer: 'NOTE' },
      { clues: ['SAUCE', 'DUST', 'BED'], answer: 'PAN' },
      { clues: ['RAIN', 'SLOW', 'SQUARE'], answer: 'DANCE' },
    ],
  },
  '2026-12-30': {
    triplets: [
      { clues: ['GROUND', 'DANCE', 'SHOP'], answer: 'FLOOR' },
      { clues: ['CARRY', 'LOG', 'TURN'], answer: 'ON' },
      { clues: ['OFF', 'SEA', 'LAKE'], answer: 'SHORE' },
    ],
  },
  '2026-12-31': {
    triplets: [
      { clues: ['WATCH', 'CLOCK', 'BELL'], answer: 'TOWER' },
      { clues: ['CART', 'FLY', 'WATER'], answer: 'WHEEL' },
      { clues: ['SUN', 'FLAT', 'THATCH'], answer: 'ROOF' },
    ],
  },
  '2027-01-01': {
    triplets: [
      { clues: ['GREEN', 'HERBAL', 'HIGH'], answer: 'TEA' },
      { clues: ['OUT', 'GATE', 'GUIDE'], answer: 'POST' },
      { clues: ['BACK', 'BRUSH', 'CROSS'], answer: 'FIRE' },
    ],
  },
  '2027-01-02': {
    triplets: [
      { clues: ['ONION', 'PEA', 'TOMATO'], answer: 'SOUP' },
      { clues: ['STATE', 'CRAFT', 'JOB'], answer: 'FAIR' },
      { clues: ['AFTER', 'WILD', 'NIGHT'], answer: 'LIFE' },
    ],
  },
  '2027-01-03': {
    triplets: [
      { clues: ['BOOK', 'FIGHT', 'CHESS'], answer: 'CLUB' },
      { clues: ['APPLE', 'LUMBER', 'UNION'], answer: 'JACK' },
      { clues: ['PAPER', 'WIND', 'WATER'], answer: 'MILL' },
    ],
  },
  '2027-01-04': {
    triplets: [
      { clues: ['SHOOTING', 'GOLD', 'GUEST'], answer: 'STAR' },
      { clues: ['ALMOND', 'BUTTER', 'COCONUT'], answer: 'MILK' },
      { clues: ['BUZZ', 'CROSS', 'BOWL'], answer: 'CUT' },
    ],
  },
  '2027-01-05': {
    triplets: [
      { clues: ['SEATING', 'PIE', 'STAR'], answer: 'CHART' },
      { clues: ['SCRAMBLED', 'ROTTEN', 'NEST'], answer: 'EGG' },
      { clues: ['ROOM', 'HOTEL', 'HOUSE'], answer: 'KEY' },
    ],
  },
  '2027-01-06': {
    triplets: [
      { clues: ['SHOW', 'CENTER', 'CHESS'], answer: 'PIECE' },
      { clues: ['CREAM', 'PUMPKIN', 'CHERRY'], answer: 'PIE' },
      { clues: ['KEY', 'RABBIT', 'BLACK'], answer: 'HOLE' },
    ],
  },
  '2027-01-07': {
    triplets: [
      { clues: ['PAINT', 'ODD', 'NOSE'], answer: 'JOB' },
      { clues: ['HOME', 'DINNER', 'PAPER'], answer: 'PLATE' },
      { clues: ['FLOWER', 'COFFEE', 'WORK'], answer: 'SHOP' },
    ],
  },
  '2027-01-08': {
    triplets: [
      { clues: ['BEAN', 'CHEESE', 'HAM'], answer: 'BURGER' },
      { clues: ['AIR', 'RADIO', 'BRAIN'], answer: 'WAVE' },
      { clues: ['BACK', 'WHITE', 'CAR'], answer: 'WASH' },
    ],
  },
  '2027-01-09': {
    triplets: [
      { clues: ['BALLPOINT', 'BULL', 'PIG'], answer: 'PEN' },
      { clues: ['SUN', 'STEAM', 'BIRD'], answer: 'BATH' },
      { clues: ['RAT', 'LOBSTER', 'BEAR'], answer: 'TRAP' },
    ],
  },
  '2027-01-10': {
    triplets: [
      { clues: ['HIGH', 'SIDE', 'FREE'], answer: 'KICK' },
      { clues: ['OUT', 'LUNCH', 'SPRING'], answer: 'BREAK' },
      { clues: ['HARD', 'FIRE', 'DOG'], answer: 'WOOD' },
    ],
  },
  '2027-01-11': {
    triplets: [
      { clues: ['GUITAR', 'CHERRY', 'HAND'], answer: 'PICK' },
      { clues: ['AIR', 'BATTLE', 'CENTER'], answer: 'FIELD' },
      { clues: ['TAIL', 'BACK', 'CHEEK'], answer: 'BONE' },
    ],
  },
  '2027-01-12': {
    triplets: [
      { clues: ['FOOD', 'TOW', 'GARBAGE'], answer: 'TRUCK' },
      { clues: ['ROCK', 'ARM', 'EAR'], answer: 'CANDY' },
      { clues: ['WATER', 'LAND', 'MUD'], answer: 'SLIDE' },
    ],
  },
  '2027-01-13': {
    triplets: [
      { clues: ['SUN', 'BUTTER', 'ICE'], answer: 'CREAM' },
      { clues: ['BOOT', 'DAY', 'SUMMER'], answer: 'CAMP' },
      { clues: ['BLUE', 'FULL', 'HALF'], answer: 'MOON' },
    ],
  },
  '2027-01-14': {
    triplets: [
      { clues: ['MOON', 'HARD', 'CLASSIC'], answer: 'ROCK' },
      { clues: ['DINNER', 'DANCE', 'WEDDING'], answer: 'PARTY' },
      { clues: ['TYPE', 'POKER', 'GAME'], answer: 'FACE' },
    ],
  },
  '2027-01-15': {
    triplets: [
      { clues: ['MONKEY', 'CANDY', 'SPACE'], answer: 'BAR' },
      { clues: ['BAKED', 'COFFEE', 'GREEN'], answer: 'BEAN' },
      { clues: ['DEW', 'RAIN', 'BACK'], answer: 'DROP' },
    ],
  },
  '2027-01-16': {
    triplets: [
      { clues: ['LEMON', 'FAMILY', 'APPLE'], answer: 'TREE' },
      { clues: ['LABEL', 'HOME', 'LAW'], answer: 'MAKER' },
      { clues: ['KNIFE', 'GUN', 'SWORD'], answer: 'FIGHT' },
    ],
  },
  '2027-01-17': {
    triplets: [
      { clues: ['BARE', 'BIG', 'RABBIT'], answer: 'FOOT' },
      { clues: ['RIOT', 'DISAPPEARING', 'BALANCING'], answer: 'ACT' },
      { clues: ['OVER', 'CATTLE', 'TEST'], answer: 'DRIVE' },
    ],
  },
  '2027-01-18': {
    triplets: [
      { clues: ['SNAKE', 'OLIVE', 'MOTOR'], answer: 'OIL' },
      { clues: ['IN', 'JUICE', 'SAND'], answer: 'BOX' },
      { clues: ['FLOOD', 'WATER', 'TAIL'], answer: 'GATE' },
    ],
  },
  '2027-01-19': {
    triplets: [
      { clues: ['CHEESE', 'HOT', 'SECRET'], answer: 'SAUCE' },
      { clues: ['CARD', 'CUP', 'RECORD'], answer: 'HOLDER' },
      { clues: ['TABLE', 'DESK', 'HEAT'], answer: 'LAMP' },
    ],
  },
  '2027-01-20': {
    triplets: [
      { clues: ['SUN', 'BOX', 'TRAIN'], answer: 'SET' },
      { clues: ['AID', 'SERVICE', 'POLICE'], answer: 'STATION' },
      { clues: ['OVER', 'FOOT', 'SIDE'], answer: 'STEP' },
    ],
  },
  '2027-01-21': {
    triplets: [
      { clues: ['FISH', 'DUST', 'SOUP'], answer: 'BOWL' },
      { clues: ['SMOKE', 'FALSE', 'FIRE'], answer: 'ALARM' },
      { clues: ['GUILT', 'FIELD', 'ROAD'], answer: 'TRIP' },
    ],
  },
  '2027-01-22': {
    triplets: [
      { clues: ['SOUND', 'SNAKE', 'MOSQUITO'], answer: 'BITE' },
      { clues: ['BAY', 'FIG', 'GOLD'], answer: 'LEAF' },
      { clues: ['ICE', 'CODE', 'WIND'], answer: 'BREAKER' },
    ],
  },
  '2027-01-23': {
    triplets: [
      { clues: ['MICRO', 'CHOCOLATE', 'POTATO'], answer: 'CHIP' },
      { clues: ['SWORD', 'SCREEN', 'HORSE'], answer: 'PLAY' },
      { clues: ['PARTY', 'SUN', 'HEAD'], answer: 'DRESS' },
    ],
  },
  '2027-01-24': {
    triplets: [
      { clues: ['BEE', 'GOAL', 'STORE'], answer: 'KEEPER' },
      { clues: ['BOY', 'EAGLE', 'GIRL'], answer: 'SCOUT' },
      { clues: ['UP', 'OVER', 'DOWN'], answer: 'LOAD' },
    ],
  },
  '2027-01-25': {
    triplets: [
      { clues: ['BABY', 'CANDY', 'SWEET'], answer: 'CORN' },
      { clues: ['HOUSE', 'FIRE', 'DRAGON'], answer: 'FLY' },
      { clues: ['UNDER', 'LONG', 'BACK'], answer: 'HAND' },
    ],
  },
  '2027-01-26': {
    triplets: [
      { clues: ['PIG', 'FISH', 'COAT'], answer: 'TAIL' },
      { clues: ['TRUCK', 'BUS', 'DOOR'], answer: 'STOP' },
      { clues: ['KNIFE', 'GUN', 'FLASH'], answer: 'POINT' },
    ],
  },
  '2027-01-27': {
    triplets: [
      { clues: ['PRIVATE', 'PINK', 'GLASS'], answer: 'EYE' },
      { clues: ['SUN', 'HEAT', 'BUTTERFLY'], answer: 'STROKE' },
      { clues: ['THINK', 'SHARK', 'SEPTIC'], answer: 'TANK' },
    ],
  },
  '2027-01-28': {
    triplets: [
      { clues: ['LOVE', 'COVER', 'CHAIN'], answer: 'LETTER' },
      { clues: ['VALLEY', 'SCHOOL', 'PAPER'], answer: 'GIRL' },
      { clues: ['TEST', 'HOME', 'OVER'], answer: 'RUN' },
    ],
  },
  '2027-01-29': {
    triplets: [
      { clues: ['TICKER', 'RED', 'MIX'], answer: 'TAPE' },
      { clues: ['DRAGON', 'FORBIDDEN', 'KIWI'], answer: 'FRUIT' },
      { clues: ['MACHINE', 'POP', 'FLARE'], answer: 'GUN' },
    ],
  },
  '2027-01-30': {
    triplets: [
      { clues: ['BOOK', 'EARTH', 'GLOW'], answer: 'WORM' },
      { clues: ['BREAD', 'EASTER', 'GIFT'], answer: 'BASKET' },
      { clues: ['FOOT', 'DOWN', 'UP'], answer: 'HILL' },
    ],
  },
  '2027-01-31': {
    triplets: [
      { clues: ['OIL', 'CRACKER', 'GUN'], answer: 'BARREL' },
      { clues: ['SCOUT', 'HEAD', 'CHESS'], answer: 'MASTER' },
      { clues: ['PLAY', 'BLACK', 'GUEST'], answer: 'LIST' },
    ],
  },
  '2027-02-01': {
    triplets: [
      { clues: ['HIGH', 'TRIPLE', 'BUNGEE'], answer: 'JUMP' },
      { clues: ['AIR', 'CHAIN', 'VOICE'], answer: 'MAIL' },
      { clues: ['BACK', 'OFF', 'TOLL'], answer: 'ROAD' },
    ],
  },
  '2027-02-02': {
    triplets: [
      { clues: ['DICE', 'JELLY', 'LOBSTER'], answer: 'ROLL' },
      { clues: ['GAME', 'MID', 'POKER'], answer: 'NIGHT' },
      { clues: ['OVER', 'BUS', 'UNDER'], answer: 'PASS' },
    ],
  },
  '2027-02-03': {
    triplets: [
      { clues: ['PHONE', 'TOE', 'FREEZE'], answer: 'TAG' },
      { clues: ['SUN', 'BIRTH', 'FIELD'], answer: 'DAY' },
      { clues: ['WHITE', 'SODA', 'SALT'], answer: 'WATER' },
    ],
  },
  '2027-02-04': {
    triplets: [
      { clues: ['MUG', 'BANK', 'SNAP'], answer: 'SHOT' },
      { clues: ['BLOOD', 'SCREEN', 'ACID'], answer: 'TEST' },
      { clues: ['GRAND', 'BRAIN', 'STEP'], answer: 'CHILD' },
    ],
  },
  '2027-02-05': {
    triplets: [
      { clues: ['TOWEL', 'LUGGAGE', 'COAT'], answer: 'RACK' },
      { clues: ['CHERRY', 'PHOTO', 'STINK'], answer: 'BOMB' },
      { clues: ['GOLD', 'MOON', 'STAR'], answer: 'DUST' },
    ],
  },
  '2027-02-06': {
    triplets: [
      { clues: ['SUSPENSION', 'FOOT', 'DRAW'], answer: 'BRIDGE' },
      { clues: ['PORCH', 'GOLF', 'BACK'], answer: 'SWING' },
      { clues: ['SOFT', 'HARD', 'COOK'], answer: 'WARE' },
    ],
  },
  '2027-02-07': {
    triplets: [
      { clues: ['OYSTER', 'NUT', 'TURTLE'], answer: 'SHELL' },
      { clues: ['BELLY', 'HEAD', 'EAR'], answer: 'ACHE' },
      { clues: ['CROSS', 'BUZZ', 'PASS'], answer: 'WORD' },
    ],
  },
  '2027-02-08': {
    triplets: [
      { clues: ['WELCOME', 'PLACE', 'MOUSE'], answer: 'MAT' },
      { clues: ['COTTAGE', 'BLUE', 'STRING'], answer: 'CHEESE' },
      { clues: ['GAME', 'SLIDE', 'FLOOR'], answer: 'SHOW' },
    ],
  },
  '2027-02-09': {
    triplets: [
      { clues: ['BIG', 'PINE', 'CANDY'], answer: 'APPLE' },
      { clues: ['MORSE', 'DRESS', 'BAR'], answer: 'CODE' },
      { clues: ['GRAVY', 'FREIGHT', 'BULLET'], answer: 'TRAIN' },
    ],
  },
  '2027-02-10': {
    triplets: [
      { clues: ['KING', 'DOWN', 'BITE'], answer: 'SIZE' },
      { clues: ['JIG', 'HACK', 'CHAIN'], answer: 'SAW' },
      { clues: ['SWEET', 'SHOP', 'PILLOW'], answer: 'TALK' },
    ],
  },
  '2027-02-11': {
    triplets: [
      { clues: ['POTATO', 'FRUIT', 'TUNA'], answer: 'SALAD' },
      { clues: ['GUITAR', 'VIOLIN', 'SHOE'], answer: 'STRING' },
      { clues: ['SEA', 'ROCK', 'BATH'], answer: 'SALT' },
    ],
  },
  '2027-02-12': {
    triplets: [
      { clues: ['SNOW', 'RIVER', 'PIGGY'], answer: 'BANK' },
      { clues: ['WIND', 'WATER', 'TAIL'], answer: 'PIPE' },
      { clues: ['HOT', 'COFFEE', 'CROCK'], answer: 'POT' },
    ],
  },
  '2027-02-13': {
    triplets: [
      { clues: ['BUTTER', 'FOAM', 'FORE'], answer: 'FINGER' },
      { clues: ['BRAKE', 'SCRATCH', 'NOTE'], answer: 'PAD' },
      { clues: ['BACK', 'HEART', 'OFF'], answer: 'BEAT' },
    ],
  },
  '2027-02-14': {
    triplets: [
      { clues: ['CURTAIN', 'CASTING', 'ROLL'], answer: 'CALL' },
      { clues: ['PIZZA', 'COOKIE', 'BOX'], answer: 'CUTTER' },
      { clues: ['FREE', 'DOUBLE', 'ESTATE'], answer: 'AGENT' },
    ],
  },
  '2027-02-15': {
    triplets: [
      { clues: ['DAIRY', 'SERVER', 'WIND'], answer: 'FARM' },
      { clues: ['SPORTS', 'SIDE', 'CABLE'], answer: 'CAR' },
      { clues: ['BANANA', 'POTATO', 'SNAKE'], answer: 'SKIN' },
    ],
  },
  '2027-02-16': {
    triplets: [
      { clues: ['BABY', 'DOG', 'FINGER'], answer: 'FOOD' },
      { clues: ['HOT', 'WAR', 'AIR'], answer: 'HEAD' },
      { clues: ['SCHOOL', 'POSTER', 'PAPER'], answer: 'BOY' },
    ],
  },
  '2027-02-17': {
    triplets: [
      { clues: ['BARB', 'HARD', 'TRIP'], answer: 'WIRE' },
      { clues: ['STOP', 'STAR', 'PEACE'], answer: 'SIGN' },
      { clues: ['PLAY', 'CHECK', 'CLASS'], answer: 'MATE' },
    ],
  },
  '2027-02-18': {
    triplets: [
      { clues: ['SHOCK', 'TIDAL', 'MICRO'], answer: 'WAVE' },
      { clues: ['LOVE', 'FRONT', 'BACK'], answer: 'SEAT' },
      { clues: ['FREE', 'WATER', 'LAND'], answer: 'FALL' },
    ],
  },
  '2027-02-19': {
    triplets: [
      { clues: ['SIGN', 'LAMP', 'GOAL'], answer: 'POST' },
      { clues: ['NOODLE', 'CHICKEN', 'ALPHABET'], answer: 'SOUP' },
      { clues: ['SCRATCH', 'HOLIDAY', 'NOTE'], answer: 'CARD' },
    ],
  },
  '2027-02-20': {
    triplets: [
      { clues: ['APPLE', 'CUTIE', 'HUMBLE'], answer: 'PIE' },
      { clues: ['MOVIE', 'NORTH', 'ROCK'], answer: 'STAR' },
      { clues: ['WOOD', 'CHOP', 'BODY'], answer: 'SHOP' },
    ],
  },
  '2027-02-21': {
    triplets: [
      { clues: ['BOX', 'DRIFT', 'RED'], answer: 'WOOD' },
      { clues: ['PIANO', 'MASTER', 'LOW'], answer: 'KEY' },
      { clues: ['SAND', 'TOUCH', 'HEAD'], answer: 'STONE' },
    ],
  },
  '2027-02-22': {
    triplets: [
      { clues: ['COLLAR', 'JAW', 'FISH'], answer: 'BONE' },
      { clues: ['GOLF', 'COUNTRY', 'NIGHT'], answer: 'CLUB' },
      { clues: ['BACK', 'MINE', 'OUT'], answer: 'FIELD' },
    ],
  },
  '2027-02-23': {
    triplets: [
      { clues: ['TIE', 'JAIL', 'HEART'], answer: 'BREAK' },
      { clues: ['ACID', 'BED', 'PUNK'], answer: 'ROCK' },
      { clues: ['STRAIGHT', 'ABOUT', 'CLOCK'], answer: 'FACE' },
    ],
  },
  '2027-02-24': {
    triplets: [
      { clues: ['SHAVING', 'SOUR', 'WHIPPED'], answer: 'CREAM' },
      { clues: ['BLACK', 'CAR', 'FLAP'], answer: 'JACK' },
      { clues: ['FINGER', 'THUMB', 'HANG'], answer: 'NAIL' },
    ],
  },
  '2027-02-25': {
    triplets: [
      { clues: ['DRAFT', 'ICE', 'TOOTH'], answer: 'PICK' },
      { clues: ['SAW', 'STEEL', 'RUMOR'], answer: 'MILL' },
      { clues: ['HEAD', 'ARM', 'BOY'], answer: 'BAND' },
    ],
  },
  '2027-02-26': {
    triplets: [
      { clues: ['VANISHING', 'CLASS', 'CIRCUS'], answer: 'ACT' },
      { clues: ['BELL', 'CORN', 'SUN'], answer: 'FLOWER' },
      { clues: ['CLUB', 'FLAT', 'LEAD'], answer: 'FOOT' },
    ],
  },
  '2027-02-27': {
    triplets: [
      { clues: ['CASTLE', 'GARDEN', 'STARTING'], answer: 'GATE' },
      { clues: ['JELLY', 'STRING', 'KIDNEY'], answer: 'BEAN' },
      { clues: ['AIR', 'BACK', 'HAIR'], answer: 'BRUSH' },
    ],
  },
  '2027-02-28': {
    triplets: [
      { clues: ['HOT', 'LICENSE', 'PIE'], answer: 'PLATE' },
      { clues: ['BALL', 'SCHOOL', 'GUEST'], answer: 'ROOM' },
      { clues: ['NAME', 'LEMON', 'GUM'], answer: 'DROP' },
    ],
  },
  '2027-03-01': {
    triplets: [
      { clues: ['BAND', 'BASE', 'SPACE'], answer: 'CAMP' },
      { clues: ['MONSTER', 'FIRE', 'PICKUP'], answer: 'TRUCK' },
      { clues: ['LIFE', 'COAST', 'BODY'], answer: 'GUARD' },
    ],
  },
  '2027-03-02': {
    triplets: [
      { clues: ['TRAIN', 'RADIO', 'SUBWAY'], answer: 'STATION' },
      { clues: ['THEME', 'STATE', 'SKATE'], answer: 'PARK' },
      { clues: ['DROP', 'CORNER', 'SCISSOR'], answer: 'KICK' },
    ],
  },
  '2027-03-03': {
    triplets: [
      { clues: ['HARVEST', 'HONEY', 'NEW'], answer: 'MOON' },
      { clues: ['MUD', 'SPONGE', 'BUBBLE'], answer: 'BATH' },
      { clues: ['SWING', 'MIND', 'DRUM'], answer: 'SET' },
    ],
  },
  '2027-03-04': {
    triplets: [
      { clues: ['TOMATO', 'SOY', 'APPLE'], answer: 'SAUCE' },
      { clues: ['CANOE', 'CLASS', 'DAY'], answer: 'TRIP' },
      { clues: ['POOL', 'GARDEN', 'TEA'], answer: 'PARTY' },
    ],
  },
  '2027-03-05': {
    triplets: [
      { clues: ['PAPER', 'EGG', 'WORLD'], answer: 'CUP' },
      { clues: ['FLASH', 'HARD', 'THUMB'], answer: 'DRIVE' },
      { clues: ['STAGE', 'GREEN', 'BACK'], answer: 'LIGHT' },
    ],
  },
  '2027-03-06': {
    triplets: [
      { clues: ['MOUTH', 'BRAIN', 'HOG'], answer: 'WASH' },
      { clues: ['CLEAN', 'COLD', 'HAIR'], answer: 'CUT' },
      { clues: ['COFFEE', 'CAMP', 'PLAY'], answer: 'GROUND' },
    ],
  },
  '2027-03-07': {
    triplets: [
      { clues: ['BUSH', 'CANNON', 'WILD'], answer: 'FIRE' },
      { clues: ['POKER', 'COMPUTER', 'BLUE'], answer: 'CHIP' },
      { clues: ['HANDLE', 'SIDE', 'CROSS'], answer: 'BAR' },
    ],
  },
  '2027-03-08': {
    triplets: [
      { clues: ['GAS', 'FUEL', 'FISH'], answer: 'TANK' },
      { clues: ['BIRTH', 'WORK', 'FIRE'], answer: 'PLACE' },
      { clues: ['BATTLE', 'AIR', 'WAR'], answer: 'SHIP' },
    ],
  },
  '2027-03-09': {
    triplets: [
      { clues: ['FLIP', 'FLOW', 'BAR'], answer: 'CHART' },
      { clues: ['MATCH', 'WATCH', 'MONEY'], answer: 'MAKER' },
      { clues: ['UP', 'DOWN', 'BLIND'], answer: 'SIDE' },
    ],
  },
  '2027-03-10': {
    triplets: [
      { clues: ['TEA', 'MAPLE', 'LOOSE'], answer: 'LEAF' },
      { clues: ['COVER', 'COW', 'FLOWER'], answer: 'GIRL' },
      { clues: ['PALM', 'CHRISTMAS', 'PEACH'], answer: 'TREE' },
    ],
  },
  '2027-03-11': {
    triplets: [
      { clues: ['DOG', 'FOOD', 'PRIZE'], answer: 'FIGHT' },
      { clues: ['FISH', 'EAGLE', 'RED'], answer: 'EYE' },
      { clues: ['POT', 'PLACE', 'TICKET'], answer: 'HOLDER' },
    ],
  },
  '2027-03-12': {
    triplets: [
      { clues: ['WORK', 'CASE', 'TRUCK'], answer: 'LOAD' },
      { clues: ['SECOND', 'DECK', 'FIRST'], answer: 'HAND' },
      { clues: ['MATCH', 'SHOE', 'BREAD'], answer: 'BOX' },
    ],
  },
  '2027-03-13': {
    triplets: [
      { clues: ['POP', 'KETTLE', 'PEPPER'], answer: 'CORN' },
      { clues: ['BUG', 'FLEA', 'FROST'], answer: 'BITE' },
      { clues: ['PEA', 'OVER', 'WINTER'], answer: 'COAT' },
    ],
  },
  '2027-03-14': {
    triplets: [
      { clues: ['STONE', 'GRAPE', 'STAR'], answer: 'FRUIT' },
      { clues: ['DATE', 'OPENING', 'SLEEPLESS'], answer: 'NIGHT' },
      { clues: ['BOARDING', 'SEASON', 'FORWARD'], answer: 'PASS' },
    ],
  },
  '2027-03-15': {
    triplets: [
      { clues: ['BRICK', 'COUNTRY', 'CROSS'], answer: 'ROAD' },
      { clues: ['SNOW', 'MID', 'GAME'], answer: 'DAY' },
      { clues: ['BATH', 'SPRING', 'BACK'], answer: 'WATER' },
    ],
  },
  '2027-03-16': {
    triplets: [
      { clues: ['TRIPLE', 'FAIR', 'WORD'], answer: 'PLAY' },
      { clues: ['SKI', 'FUN', 'DRY'], answer: 'RUN' },
      { clues: ['FLY', 'TOURIST', 'SAND'], answer: 'TRAP' },
    ],
  },
  '2027-03-17': {
    triplets: [
      { clues: ['SALAD', 'PUNCH', 'NOODLE'], answer: 'BOWL' },
      { clues: ['EAR', 'SLING', 'BIG'], answer: 'SHOT' },
      { clues: ['BROWNIE', 'MATCH', 'CHECK'], answer: 'POINT' },
    ],
  },
  '2027-03-18': {
    triplets: [
      { clues: ['FLOWER', 'FOSTER', 'GOD'], answer: 'CHILD' },
      { clues: ['SILK', 'RING', 'INCH'], answer: 'WORM' },
      { clues: ['CAP', 'GLUE', 'NAIL'], answer: 'GUN' },
    ],
  },
  '2027-03-19': {
    triplets: [
      { clues: ['TOLL', 'ROPE', 'RAINBOW'], answer: 'BRIDGE' },
      { clues: ['WINE', 'BIKE', 'SPICE'], answer: 'RACK' },
      { clues: ['CRUDE', 'COCONUT', 'BABY'], answer: 'OIL' },
    ],
  },
  '2027-03-20': {
    triplets: [
      { clues: ['CHECK', 'BUCKET', 'LAUNDRY'], answer: 'LIST' },
      { clues: ['STOMACH', 'HEART', 'TOOTH'], answer: 'ACHE' },
      { clues: ['WHISTLE', 'TRAFFIC', 'BACK'], answer: 'STOP' },
    ],
  },
  '2027-03-21': {
    triplets: [
      { clues: ['SECRET', 'AREA', 'ZIP'], answer: 'CODE' },
      { clues: ['BATH', 'DIVE', 'SMOKE'], answer: 'BOMB' },
      { clues: ['LAND', 'WATER', 'HALL'], answer: 'MARK' },
    ],
  },
  '2027-03-22': {
    triplets: [
      { clues: ['CRASH', 'ROAD', 'TASTE'], answer: 'TEST' },
      { clues: ['SEA', 'COCONUT', 'CLAM'], answer: 'SHELL' },
      { clues: ['HAIR', 'BOWLING', 'CLOTHES'], answer: 'PIN' },
    ],
  },
  '2027-03-23': {
    triplets: [
      { clues: ['PONY', 'LOBSTER', 'SHIRT'], answer: 'TAIL' },
      { clues: ['LONG', 'BROAD', 'SKI'], answer: 'JUMP' },
      { clues: ['COLD', 'HEAD', 'SHOW'], answer: 'CASE' },
    ],
  },
  '2027-03-24': {
    triplets: [
      { clues: ['FEED', 'MONEY', 'GOODY'], answer: 'BAG' },
      { clues: ['PICNIC', 'WASTE', 'LAUNDRY'], answer: 'BASKET' },
      { clues: ['TIRE', 'MOOD', 'ROPE'], answer: 'SWING' },
    ],
  },
  '2027-03-25': {
    triplets: [
      { clues: ['BLACK', 'FAN', 'SNAIL'], answer: 'MAIL' },
      { clues: ['GRILLED', 'SWISS', 'CREAM'], answer: 'CHEESE' },
      { clues: ['VIDEO', 'SCOTCH', 'DUCT'], answer: 'TAPE' },
    ],
  },
  '2027-03-26': {
    triplets: [
      { clues: ['DOG', 'LASER', 'NAME'], answer: 'TAG' },
      { clues: ['BANK', 'SPRING', 'BARREL'], answer: 'ROLL' },
      { clues: ['MOUSE', 'TOUCH', 'KEY'], answer: 'PAD' },
    ],
  },
  '2027-03-27': {
    triplets: [
      { clues: ['BLOOD', 'DATA', 'FOOD'], answer: 'BANK' },
      { clues: ['BATH', 'DOOR', 'FLOOR'], answer: 'MAT' },
      { clues: ['BUZZ', 'RIP', 'SEE'], answer: 'SAW' },
    ],
  },
  '2027-03-28': {
    triplets: [
      { clues: ['TOM', 'COW', 'BUS'], answer: 'BOY' },
      { clues: ['TIME', 'SHOP', 'GAME'], answer: 'KEEPER' },
      { clues: ['STOCK', 'TEA', 'JACK'], answer: 'POT' },
    ],
  },
  '2027-03-29': {
    triplets: [
      { clues: ['FISH', 'ANT', 'ANIMAL'], answer: 'FARM' },
      { clues: ['QUIZ', 'SIDE', 'ROAD'], answer: 'SHOW' },
      { clues: ['TEAM', 'HOUSE', 'ROOM'], answer: 'MATE' },
    ],
  },
  '2027-03-30': {
    triplets: [
      { clues: ['PEACE', 'DRAIN', 'BAG'], answer: 'PIPE' },
      { clues: ['CHALK', 'FAIRY', 'SAW'], answer: 'DUST' },
      { clues: ['PIN', 'PUMPKIN', 'KNUCKLE'], answer: 'HEAD' },
    ],
  },
  '2027-03-31': {
    triplets: [
      { clues: ['BIRTH', 'DOLLAR', 'NEON'], answer: 'SIGN' },
      { clues: ['CLOSE', 'LAST', 'PHONE'], answer: 'CALL' },
      { clues: ['RING', 'GRILL', 'STATION'], answer: 'MASTER' },
    ],
  },
  '2027-04-01': {
    triplets: [
      { clues: ['LIVE', 'HIGH', 'HAY'], answer: 'WIRE' },
      { clues: ['WORM', 'FOX', 'DONUT'], answer: 'HOLE' },
      { clues: ['ANGEL', 'CAT', 'SEA'], answer: 'FOOD' },
    ],
  },
  '2027-04-02': {
    triplets: [
      { clues: ['FLAT', 'GLASS', 'SILVER'], answer: 'WARE' },
      { clues: ['SECRET', 'SPORTS', 'TRAVEL'], answer: 'AGENT' },
      { clues: ['BOX', 'HOT', 'BUCKET'], answer: 'SEAT' },
    ],
  },
  '2027-04-03': {
    triplets: [
      { clues: ['HAM', 'APRON', 'DRAW'], answer: 'STRING' },
      { clues: ['STREET', 'STOCK', 'SQUAD'], answer: 'CAR' },
      { clues: ['BEAR', 'PIG', 'THIN'], answer: 'SKIN' },
    ],
  },
  '2027-04-04': {
    triplets: [
      { clues: ['BAR', 'BUTTER', 'FRUIT'], answer: 'FLY' },
      { clues: ['COFFEE', 'DAY', 'LUCKY'], answer: 'BREAK' },
      { clues: ['BACK', 'BARN', 'COURT'], answer: 'YARD' },
    ],
  },
  '2027-04-05': {
    triplets: [
      { clues: ['CORN', 'FORCE', 'OIL'], answer: 'FIELD' },
      { clues: ['HAIL', 'BIRTH', 'LIME'], answer: 'STONE' },
      { clues: ['CHRISTMAS', 'GREEN', 'BIRTHDAY'], answer: 'CARD' },
    ],
  },
  '2027-04-06': {
    triplets: [
      { clues: ['MACHINE', 'DONUT', 'SWEAT'], answer: 'SHOP' },
      { clues: ['BRASS', 'WEDDING', 'WATCH'], answer: 'BAND' },
      { clues: ['SNOW', 'RAIN', 'NIGHT'], answer: 'FALL' },
    ],
  },
  '2027-04-07': {
    triplets: [
      { clues: ['BOAT', 'HORSE', 'RELAY'], answer: 'RACE' },
      { clues: ['BOARDING', 'SUMMER', 'HOME'], answer: 'SCHOOL' },
      { clues: ['HAND', 'TAKE', 'BLAST'], answer: 'OFF' },
    ],
  },
  '2027-04-08': {
    triplets: [
      { clues: ['NAIL', 'PAINT', 'SCRUB'], answer: 'BRUSH' },
      { clues: ['GAME', 'LAY', 'TURN'], answer: 'OVER' },
      { clues: ['HALL', 'ROAD', 'WATER'], answer: 'WAY' },
    ],
  },
  '2027-04-09': {
    triplets: [
      { clues: ['DECK', 'ELECTRIC', 'OFFICE'], answer: 'CHAIR' },
      { clues: ['PLAY', 'PHONE', 'CHECK'], answer: 'BOOK' },
      { clues: ['BACK', 'HEAD', 'REST'], answer: 'ROOM' },
    ],
  },
  '2027-04-10': {
    triplets: [
      { clues: ['POINT', 'MUD', 'CROSSING'], answer: 'GUARD' },
      { clues: ['TOOL', 'SAFETY', 'RUST'], answer: 'BELT' },
      { clues: ['CUT', 'FALL', 'HALF'], answer: 'BACK' },
    ],
  },
  '2027-04-11': {
    triplets: [
      { clues: ['TRAILER', 'CAR', 'BALL'], answer: 'PARK' },
      { clues: ['WAITING', 'MIND', 'HOME'], answer: 'GAME' },
      { clues: ['GUIDE', 'UNDER', 'WATCH'], answer: 'DOG' },
    ],
  },
  '2027-04-12': {
    triplets: [
      { clues: ['CHARLEY', 'SAW', 'CLOTHES'], answer: 'HORSE' },
      { clues: ['SODA', 'CORN', 'WHITE'], answer: 'BREAD' },
      { clues: ['BACK', 'HIGH', 'CENTER'], answer: 'COURT' },
    ],
  },
  '2027-04-13': {
    triplets: [
      { clues: ['BLOCK', 'COCKTAIL', 'HOUSE'], answer: 'PARTY' },
      { clues: ['CHAMPAGNE', 'SAFETY', 'STAINED'], answer: 'GLASS' },
      { clues: ['HOT', 'LAKE', 'FLOWER'], answer: 'BED' },
    ],
  },
  '2027-04-14': {
    triplets: [
      { clues: ['RUBBER', 'KID', 'GOLF'], answer: 'GLOVE' },
      { clues: ['TEA', 'BUTTER', 'COFFEE'], answer: 'CUP' },
      { clues: ['HEAD', 'SUN', 'NIGHT'], answer: 'LIGHT' },
    ],
  },
  '2027-04-15': {
    triplets: [
      { clues: ['BARN', 'NEXT', 'STORM'], answer: 'DOOR' },
      { clues: ['BODY', 'SCHOOL', 'BRICK'], answer: 'WORK' },
      { clues: ['BACK', 'UNDER', 'BATTLE'], answer: 'GROUND' },
    ],
  },
  '2027-04-16': {
    triplets: [
      { clues: ['FOREST', 'CAMP', 'GRASS'], answer: 'FIRE' },
      { clues: ['DRAG', 'SAFETY', 'BUTTERFLY'], answer: 'NET' },
      { clues: ['SAND', 'JUICE', 'GRANOLA'], answer: 'BAR' },
    ],
  },
  '2027-04-17': {
    triplets: [
      { clues: ['PIRATE', 'STEAM', 'STAR'], answer: 'SHIP' },
      { clues: ['MARKET', 'HIDING', 'MEETING'], answer: 'PLACE' },
      { clues: ['COPY', 'ALLEY', 'FAT'], answer: 'CAT' },
    ],
  },
  '2027-04-18': {
    triplets: [
      { clues: ['SILVER', 'GREASY', 'SOUP'], answer: 'SPOON' },
      { clues: ['SHOW', 'HOUSE', 'LIFE'], answer: 'BOAT' },
      { clues: ['RING', 'BACK', 'OFF'], answer: 'SIDE' },
    ],
  },
  '2027-04-19': {
    triplets: [
      { clues: ['PLUM', 'PINE', 'WILLOW'], answer: 'TREE' },
      { clues: ['BALANCE', 'COOKIE', 'FACT'], answer: 'SHEET' },
      { clues: ['MATCH', 'CHECK', 'POP'], answer: 'UP' },
    ],
  },
  '2027-04-20': {
    triplets: [
      { clues: ['PILLOW', 'FIST', 'SNOWBALL'], answer: 'FIGHT' },
      { clues: ['BRICK', 'DOLL', 'FIRE'], answer: 'HOUSE' },
      { clues: ['COFFEE', 'HOT', 'CHEESE'], answer: 'CAKE' },
    ],
  },
  '2027-04-21': {
    triplets: [
      { clues: ['PIZZA', 'GLOVE', 'BREAKER'], answer: 'BOX' },
      { clues: ['HOUR', 'FREE', 'RIGHT'], answer: 'HAND' },
      { clues: ['BLACK', 'THUNDER', 'SNOW'], answer: 'BIRD' },
    ],
  },
  '2027-04-22': {
    triplets: [
      { clues: ['ELECTRIC', 'SECURITY', 'PICNIC'], answer: 'BLANKET' },
      { clues: ['SUGAR', 'UNDER', 'RAIN'], answer: 'COAT' },
      { clues: ['PARK', 'OVER', 'HOME'], answer: 'LAND' },
    ],
  },
  '2027-04-23': {
    triplets: [
      { clues: ['WORK', 'FIRE', 'ANCHOR'], answer: 'MAN' },
      { clues: ['MATCH', 'CARROT', 'BREAD'], answer: 'STICK' },
      { clues: ['GARDEN', 'WATER', 'CORN'], answer: 'SNAKE' },
    ],
  },
  '2027-04-24': {
    triplets: [
      { clues: ['PICTURE', 'GROUNDHOG', 'WEEK'], answer: 'DAY' },
      { clues: ['MOBILE', 'MICRO', 'EAR'], answer: 'PHONE' },
      { clues: ['HOLY', 'COCONUT', 'SEA'], answer: 'WATER' },
    ],
  },
  '2027-04-25': {
    triplets: [
      { clues: ['BOOBY', 'MOUSE', 'SPEED'], answer: 'TRAP' },
      { clues: ['SMART', 'BIRD', 'NEIGHBORHOOD'], answer: 'WATCH' },
      { clues: ['TAKE', 'DROP', 'HAND'], answer: 'OUT' },
    ],
  },
  '2027-04-26': {
    triplets: [
      { clues: ['NEEDLE', 'BALL', 'STAND'], answer: 'POINT' },
      { clues: ['GENE', 'SWIMMING', 'WAVE'], answer: 'POOL' },
      { clues: ['BLOOD', 'CHEAP', 'SCREEN'], answer: 'SHOT' },
    ],
  },
  '2027-04-27': {
    triplets: [
      { clues: ['RAY', 'WATER', 'STAPLE'], answer: 'GUN' },
      { clues: ['WOLF', 'FANNY', 'BACK'], answer: 'PACK' },
      { clues: ['HEAD', 'ARM', 'AIR'], answer: 'LOCK' },
    ],
  },
  '2027-04-28': {
    triplets: [
      { clues: ['SMALL', 'THUMB', 'HAND'], answer: 'PRINT' },
      { clues: ['STOP', 'SHOT', 'BODY'], answer: 'CLOCK' },
      { clues: ['BOWLING', 'GYM', 'TENNIS'], answer: 'SHOE' },
    ],
  },
  '2027-04-29': {
    triplets: [
      { clues: ['ICE', 'SHOWER', 'THINKING'], answer: 'CAP' },
      { clues: ['BULL', 'CAR', 'GREEN'], answer: 'HORN' },
      { clues: ['SNOW', 'FIRE', 'DUST'], answer: 'STORM' },
    ],
  },
  '2027-04-30': {
    triplets: [
      { clues: ['EAR', 'BEAUTY', 'SKID'], answer: 'MARK' },
      { clues: ['FOLK', 'TORCH', 'FIGHT'], answer: 'SONG' },
      { clues: ['SANTA', 'PARTY', 'SUN'], answer: 'HAT' },
    ],
  },
  '2027-05-01': {
    triplets: [
      { clues: ['BOMB', 'WALNUT', 'EGG'], answer: 'SHELL' },
      { clues: ['BOBBY', 'KING', 'ROLLING'], answer: 'PIN' },
      { clues: ['NIGHT', 'BAND', 'HEAD'], answer: 'STAND' },
    ],
  },
  '2027-05-02': {
    triplets: [
      { clues: ['COTTON', 'DOVE', 'FOX'], answer: 'TAIL' },
      { clues: ['VIOLIN', 'GUITAR', 'SUIT'], answer: 'CASE' },
      { clues: ['MARK', 'LOCK', 'TAKE'], answer: 'DOWN' },
    ],
  },
  '2027-05-03': {
    triplets: [
      { clues: ['STOMACH', 'LITTER', 'JUNE'], answer: 'BUG' },
      { clues: ['HAND', 'GOLF', 'PUNCHING'], answer: 'BAG' },
      { clues: ['OFF', 'BACK', 'TRAIN'], answer: 'TRACK' },
    ],
  },
  '2027-05-04': {
    triplets: [
      { clues: ['RED', 'DESERT', 'SILVER'], answer: 'FOX' },
      { clues: ['BUSY', 'BUMBLE', 'SPELLING'], answer: 'BEE' },
      { clues: ['AIR', 'PARKING', 'HEAD'], answer: 'SPACE' },
    ],
  },
  '2027-05-05': {
    triplets: [
      { clues: ['KNEE', 'LAUNCH', 'SHOULDER'], answer: 'PAD' },
      { clues: ['TOILET', 'DRUM', 'CINNAMON'], answer: 'ROLL' },
      { clues: ['BREAD', 'BUTTER', 'BUTTERFLY'], answer: 'KNIFE' },
    ],
  },
  '2027-05-06': {
    triplets: [
      { clues: ['STAR', 'BRAIN', 'FLOWER'], answer: 'POWER' },
      { clues: ['SEA', 'FIRE', 'BRICK'], answer: 'WALL' },
      { clues: ['DOWN', 'UP', 'CROSS'], answer: 'TOWN' },
    ],
  },
  '2027-05-07': {
    triplets: [
      { clues: ['PLANT', 'MELTING', 'LOBSTER'], answer: 'POT' },
      { clues: ['BROWN', 'GUMMY', 'BLACK'], answer: 'BEAR' },
      { clues: ['NOTE', 'SCRATCH', 'TRACING'], answer: 'PAPER' },
    ],
  },
  '2027-05-08': {
    triplets: [
      { clues: ['RADIO', 'TALK', 'PUPPET'], answer: 'SHOW' },
      { clues: ['CAVE', 'BUILT', 'CHECK'], answer: 'IN' },
      { clues: ['SHIP', 'SCHOOL', 'SOUL'], answer: 'MATE' },
    ],
  },
  '2027-05-09': {
    triplets: [
      { clues: ['KITCHEN', 'ROOF', 'ZEN'], answer: 'GARDEN' },
      { clues: ['ZIP', 'TONGUE', 'HOG'], answer: 'TIE' },
      { clues: ['OVER', 'ARROW', 'BED'], answer: 'HEAD' },
    ],
  },
  '2027-05-10': {
    triplets: [
      { clues: ['CLOTHES', 'PUNCH', 'AIR'], answer: 'LINE' },
      { clues: ['POLO', 'TEE', 'HAIR'], answer: 'SHIRT' },
      { clues: ['HALF', 'BATH', 'FULL'], answer: 'TIME' },
    ],
  },
  '2027-05-11': {
    triplets: [
      { clues: ['FAST', 'FISH', 'PLANT'], answer: 'FOOD' },
      { clues: ['PEEP', 'POT', 'PORT'], answer: 'HOLE' },
      { clues: ['TABLE', 'DESK', 'BLACK'], answer: 'TOP' },
    ],
  },
  '2027-05-12': {
    triplets: [
      { clues: ['PACK', 'LAB', 'GYM'], answer: 'RAT' },
      { clues: ['DINNER', 'POOL', 'COFFEE'], answer: 'TABLE' },
      { clues: ['BRASS', 'BOXING', 'WEDDING'], answer: 'RING' },
    ],
  },
  '2027-05-13': {
    triplets: [
      { clues: ['BOX', 'RACE', 'SUBWAY'], answer: 'CAR' },
      { clues: ['BUTTER', 'CHEST', 'PEA'], answer: 'NUT' },
      { clues: ['CROSS', 'WHIRL', 'DOWN'], answer: 'WIND' },
    ],
  },
  '2027-05-14': {
    triplets: [
      { clues: ['STAR', 'SWORD', 'GOLD'], answer: 'FISH' },
      { clues: ['SHIP', 'FARM', 'SCHOOL'], answer: 'YARD' },
      { clues: ['BEACH', 'LAKE', 'WATER'], answer: 'FRONT' },
    ],
  },
  '2027-05-15': {
    triplets: [
      { clues: ['GRAVE', 'KIDNEY', 'CORNER'], answer: 'STONE' },
      { clues: ['BUSINESS', 'GIFT', 'FLASH'], answer: 'CARD' },
      { clues: ['SIDE', 'SPACE', 'SKY'], answer: 'WALK' },
    ],
  },
  '2027-05-16': {
    triplets: [
      { clues: ['BAIT', 'BARBER', 'BEAUTY'], answer: 'SHOP' },
      { clues: ['FACTORY', 'FOREST', 'TRADING'], answer: 'FLOOR' },
      { clues: ['HAIR', 'MARCHING', 'SWEAT'], answer: 'BAND' },
    ],
  },
  '2027-05-17': {
    triplets: [
      { clues: ['SACK', 'ARMS', 'DRAG'], answer: 'RACE' },
      { clues: ['CUT', 'PLAY', 'TIP'], answer: 'OFF' },
      { clues: ['HIGH', 'AFTER', 'NIGHT'], answer: 'SCHOOL' },
    ],
  },
  '2027-05-18': {
    triplets: [
      { clues: ['GATE', 'RIGHT', 'WALK'], answer: 'WAY' },
      { clues: ['FREE', 'PIN', 'PADDLE'], answer: 'WHEEL' },
      { clues: ['HAND', 'CHANGE', 'TAKE'], answer: 'OVER' },
    ],
  },
  '2027-05-19': {
    triplets: [
      { clues: ['STEAM', 'MUD', 'MAIL'], answer: 'ROOM' },
      { clues: ['CAST', 'GET', 'HIDE'], answer: 'AWAY' },
      { clues: ['WORK', 'COOK', 'COMIC'], answer: 'BOOK' },
    ],
  },
  '2027-05-20': {
    triplets: [
      { clues: ['COTTON', 'ASTEROID', 'BLACK'], answer: 'BELT' },
      { clues: ['OIL', 'KETTLE', 'STEEL'], answer: 'DRUM' },
      { clues: ['FULL', 'PLAY', 'CALL'], answer: 'BACK' },
    ],
  },
  '2027-05-21': {
    triplets: [
      { clues: ['IVORY', 'CONTROL', 'WATER'], answer: 'TOWER' },
      { clues: ['BALL', 'BOARD', 'VIDEO'], answer: 'GAME' },
      { clues: ['SERVICE', 'PUPPY', 'POLICE'], answer: 'DOG' },
    ],
  },
  '2027-05-22': {
    triplets: [
      { clues: ['BANANA', 'FLAT', 'GARLIC'], answer: 'BREAD' },
      { clues: ['BREAK', 'LINE', 'SALSA'], answer: 'DANCE' },
      { clues: ['WORK', 'SEA', 'WAR'], answer: 'HORSE' },
    ],
  },
  '2027-05-23': {
    triplets: [
      { clues: ['HOLIDAY', 'KEG', 'PIZZA'], answer: 'PARTY' },
      { clues: ['HIGH', 'WHEEL', 'ROCKING'], answer: 'CHAIR' },
      { clues: ['FOOT', 'HAIR', 'TEE'], answer: 'BALL' },
    ],
  },
  '2027-05-24': {
    triplets: [
      { clues: ['RAISE', 'SHINGLE', 'TIN'], answer: 'ROOF' },
      { clues: ['MASTER', 'BUSINESS', 'ART'], answer: 'CLASS' },
      { clues: ['SKY', 'MOON', 'LIME'], answer: 'LIGHT' },
    ],
  },
  '2027-05-25': {
    triplets: [
      { clues: ['RAZOR', 'ROPE', 'SIDE'], answer: 'BURN' },
      { clues: ['DUMB', 'DINNER', 'WEDDING'], answer: 'BELL' },
      { clues: ['HEAD', 'BACK', 'SPRING'], answer: 'BOARD' },
    ],
  },
  '2027-05-26': {
    triplets: [
      { clues: ['SNACK', 'CROW', 'DIVE'], answer: 'BAR' },
      { clues: ['SUPREME', 'KANGAROO', 'FOOD'], answer: 'COURT' },
      { clues: ['GARAGE', 'FRONT', 'OUT'], answer: 'DOOR' },
    ],
  },
  '2027-05-27': {
    triplets: [
      { clues: ['SPACE', 'FLAG', 'GHOST'], answer: 'SHIP' },
      { clues: ['BOOK', 'DRUG', 'GENERAL'], answer: 'STORE' },
      { clues: ['TOM', 'WILD', 'SCAREDY'], answer: 'CAT' },
    ],
  },
  '2027-05-28': {
    triplets: [
      { clues: ['FRYING', 'BED', 'CAKE'], answer: 'PAN' },
      { clues: ['POOL', 'LAKE', 'RIVER'], answer: 'SIDE' },
      { clues: ['HOME', 'OVER', 'COURSE'], answer: 'WORK' },
    ],
  },
  '2027-05-29': {
    triplets: [
      { clues: ['COCONUT', 'GUM', 'MAPLE'], answer: 'TREE' },
      { clues: ['WATER', 'BUNK', 'DAY'], answer: 'BED' },
      { clues: ['FOOT', 'BLUE', 'LOVE'], answer: 'NOTE' },
    ],
  },
  '2027-05-30': {
    triplets: [
      { clues: ['EYE', 'SPY', 'LOOKING'], answer: 'GLASS' },
      { clues: ['SAIL', 'BANANA', 'GRAVY'], answer: 'BOAT' },
      { clues: ['DRYER', 'CHEAT', 'SPREAD'], answer: 'SHEET' },
    ],
  },
  '2027-05-31': {
    triplets: [
      { clues: ['BEAT', 'PILL', 'BALLOT'], answer: 'BOX' },
      { clues: ['SWEET', 'GREEN', 'HIGH'], answer: 'TEA' },
      { clues: ['GUIDE', 'FLAG', 'OUT'], answer: 'POST' },
    ],
  },
  '2027-06-01': {
    triplets: [
      { clues: ['JOB', 'SCIENCE', 'STATE'], answer: 'FAIR' },
      { clues: ['TRENCH', 'TOP', 'TURN'], answer: 'COAT' },
      { clues: ['AFTER', 'NIGHT', 'STILL'], answer: 'LIFE' },
    ],
  },
  '2027-06-02': {
    triplets: [
      { clues: ['UNION', 'LUMBER', 'JUMPING'], answer: 'JACK' },
      { clues: ['FAN', 'GLEE', 'CHESS'], answer: 'CLUB' },
      { clues: ['TREAD', 'WATER', 'WIND'], answer: 'MILL' },
    ],
  },
  '2027-06-03': {
    triplets: [
      { clues: ['ALMOND', 'WHOLE', 'BUTTER'], answer: 'MILK' },
      { clues: ['GUEST', 'GOLD', 'SUPER'], answer: 'STAR' },
      { clues: ['CROSS', 'BUZZ', 'PAPER'], answer: 'CUT' },
    ],
  },
  '2027-06-04': {
    triplets: [
      { clues: ['ROTTEN', 'EASTER', 'SCRAMBLED'], answer: 'EGG' },
      { clues: ['OFF', 'ROOM', 'HOUSE'], answer: 'KEY' },
      { clues: ['GUN', 'BACK', 'BRUSH'], answer: 'FIRE' },
    ],
  },
  '2027-06-05': {
    triplets: [
      { clues: ['MASTER', 'CHESS', 'CENTER'], answer: 'PIECE' },
      { clues: ['MUD', 'CREAM', 'CHERRY'], answer: 'PIE' },
      { clues: ['RAIN', 'UNDER', 'TAP'], answer: 'WATER' },
    ],
  },
  '2027-06-06': {
    triplets: [
      { clues: ['CHIP', 'LONG', 'PARTING'], answer: 'SHOT' },
      { clues: ['PAINT', 'DAY', 'ODD'], answer: 'JOB' },
      { clues: ['PAPER', 'NAME', 'HOME'], answer: 'PLATE' },
    ],
  },
  '2027-06-07': {
    triplets: [
      { clues: ['BEAN', 'CHEESE', 'TURKEY'], answer: 'BURGER' },
      { clues: ['NEW', 'RADIO', 'AIR'], answer: 'WAVE' },
      { clues: ['HAND', 'SHOT', 'SQUIRT'], answer: 'GUN' },
    ],
  },
  '2027-06-08': {
    triplets: [
      { clues: ['BALLPOINT', 'BULL', 'FOUNTAIN'], answer: 'PEN' },
      { clues: ['GAME', 'PIN', 'VIEW'], answer: 'POINT' },
      { clues: ['LOVE', 'JAIL', 'BLUE'], answer: 'BIRD' },
    ],
  },
  '2027-06-09': {
    triplets: [
      { clues: ['BENCH', 'BIRTH', 'QUESTION'], answer: 'MARK' },
      { clues: ['CELL', 'FLIP', 'HEAD'], answer: 'PHONE' },
      { clues: ['PLY', 'DOG', 'FIRE'], answer: 'WOOD' },
    ],
  },
  '2027-06-10': {
    triplets: [
      { clues: ['CAR', 'TIDE', 'WHIRL'], answer: 'POOL' },
      { clues: ['POPPY', 'BATTLE', 'AIR'], answer: 'FIELD' },
      { clues: ['TAIL', 'FUNNY', 'BACK'], answer: 'BONE' },
    ],
  },
  '2027-06-11': {
    triplets: [
      { clues: ['DUMP', 'TOW', 'FOOD'], answer: 'TRUCK' },
      { clues: ['EYE', 'EAR', 'COTTON'], answer: 'CANDY' },
      { clues: ['WATER', 'ROCK', 'LAND'], answer: 'SLIDE' },
    ],
  },
  '2027-06-12': {
    triplets: [
      { clues: ['BASKET', 'GLASSES', 'JEWEL'], answer: 'CASE' },
      { clues: ['SEA', 'RATTLE', 'CORAL'], answer: 'SNAKE' },
      { clues: ['TEA', 'PRETZEL', 'SCHOOL'], answer: 'BAG' },
    ],
  },
  '2027-06-13': {
    triplets: [
      { clues: ['ALARM', 'GRANDFATHER', 'BIOLOGICAL'], answer: 'CLOCK' },
      { clues: ['FRESH', 'POST', 'STRAW'], answer: 'MAN' },
      { clues: ['GAME', 'BABY', 'POKER'], answer: 'FACE' },
    ],
  },
  '2027-06-14': {
    triplets: [
      { clues: ['CRASH', 'LILY', 'SKETCH'], answer: 'PAD' },
      { clues: ['CRAB', 'CARROT', 'FISH'], answer: 'CAKE' },
      { clues: ['START', 'BACK', 'CLEAN'], answer: 'UP' },
    ],
  },
  '2027-06-15': {
    triplets: [
      { clues: ['KEG', 'HAND', 'NEWS'], answer: 'STAND' },
      { clues: ['LAW', 'HOME', 'RAIN'], answer: 'MAKER' },
      { clues: ['BULL', 'GUN', 'KNIFE'], answer: 'FIGHT' },
    ],
  },
  '2027-06-16': {
    triplets: [
      { clues: ['RIOT', 'DOUBLE', 'DISAPPEARING'], answer: 'ACT' },
      { clues: ['WORK', 'OUTER', 'DEEP'], answer: 'SPACE' },
      { clues: ['WIND', 'SAND', 'ICE'], answer: 'STORM' },
    ],
  },
  '2027-06-17': {
    triplets: [
      { clues: ['GRIZZLY', 'TEDDY', 'KOALA'], answer: 'BEAR' },
      { clues: ['BED', 'FIRE', 'JITTER'], answer: 'BUG' },
      { clues: ['WALK', 'DROP', 'PLUG'], answer: 'IN' },
    ],
  },
  '2027-06-18': {
    triplets: [
      { clues: ['SHOWER', 'EGG', 'BONE'], answer: 'HEAD' },
      { clues: ['DESK', 'STREET', 'TABLE'], answer: 'LAMP' },
      { clues: ['TREE', 'PLAY', 'BATH'], answer: 'HOUSE' },
    ],
  },
  '2027-06-19': {
    triplets: [
      { clues: ['CASTLE', 'DRY', 'PAY'], answer: 'WALL' },
      { clues: ['FOOT', 'OVER', 'DOOR'], answer: 'STEP' },
      { clues: ['SPACE', 'SERVICE', 'POLICE'], answer: 'STATION' },
    ],
  },
  '2027-06-20': {
    triplets: [
      { clues: ['FALSE', 'CAR', 'FIRE'], answer: 'ALARM' },
      { clues: ['KEY', 'BLACK', 'BUTTON'], answer: 'HOLE' },
      { clues: ['FIELD', 'POWER', 'ROAD'], answer: 'TRIP' },
    ],
  },
  '2027-06-21': {
    triplets: [
      { clues: ['DRESS', 'NIGHT', 'SWEAT'], answer: 'SHIRT' },
      { clues: ['ICE', 'TIE', 'WIND'], answer: 'BREAKER' },
      { clues: ['TIME', 'TURN', 'POKER'], answer: 'TABLE' },
    ],
  },
  '2027-06-22': {
    triplets: [
      { clues: ['MID', 'HOME', 'GHOST'], answer: 'TOWN' },
      { clues: ['TOP', 'COWBOY', 'BUCKET'], answer: 'HAT' },
      { clues: ['SUN', 'HEAD', 'WEDDING'], answer: 'DRESS' },
    ],
  },
  '2027-06-23': {
    triplets: [
      { clues: ['SCRAP', 'JUNK', 'GRAVE'], answer: 'YARD' },
      { clues: ['CUB', 'GIRL', 'BOY'], answer: 'SCOUT' },
      { clues: ['DOWN', 'BOAT', 'UP'], answer: 'LOAD' },
    ],
  },
  '2027-06-24': {
    triplets: [
      { clues: ['LIBRARY', 'POST', 'REPORT'], answer: 'CARD' },
      { clues: ['FIRE', 'HOUSE', 'HORSE'], answer: 'FLY' },
      { clues: ['UNDER', 'STAGE', 'BACK'], answer: 'HAND' },
    ],
  },
  '2027-06-25': {
    triplets: [
      { clues: ['WRIST', 'ROCK', 'RUBBER'], answer: 'BAND' },
      { clues: ['KEY', 'GEM', 'MILE'], answer: 'STONE' },
      { clues: ['BUS', 'PIT', 'TRUCK'], answer: 'STOP' },
    ],
  },
  '2027-06-26': {
    triplets: [
      { clues: ['HEAT', 'BRUSH', 'BUTTERFLY'], answer: 'STROKE' },
      { clues: ['BLACK', 'GLASS', 'PINK'], answer: 'EYE' },
      { clues: ['CAKE', 'COFFEE', 'FLOWER'], answer: 'SHOP' },
    ],
  },
  '2027-06-27': {
    triplets: [
      { clues: ['OLD', 'GRADE', 'FINISHING'], answer: 'SCHOOL' },
      { clues: ['LOVE', 'FORM', 'COVER'], answer: 'LETTER' },
      { clues: ['FREE', 'HIGH', 'RUN'], answer: 'WAY' },
    ],
  },
  '2027-06-28': {
    triplets: [
      { clues: ['TICKER', 'MASKING', 'MIX'], answer: 'TAPE' },
      { clues: ['KIWI', 'JACK', 'FORBIDDEN'], answer: 'FRUIT' },
      { clues: ['BATH', 'SUN', 'PLAY'], answer: 'ROOM' },
    ],
  },
  '2027-06-29': {
    triplets: [
      { clues: ['GUIDE', 'SCRAP', 'STORY'], answer: 'BOOK' },
      { clues: ['CROSS', 'SLEEP', 'ROLL'], answer: 'OVER' },
      { clues: ['DOWN', 'ANT', 'UP'], answer: 'HILL' },
    ],
  },
  '2027-06-30': {
    triplets: [
      { clues: ['GUN', 'OIL', 'RAIN'], answer: 'BARREL' },
      { clues: ['BLACK', 'GUEST', 'WISH'], answer: 'LIST' },
      { clues: ['CHESS', 'HEAD', 'BREW'], answer: 'MASTER' },
    ],
  },
  '2027-07-01': {
    triplets: [
      { clues: ['RUN', 'TAKE', 'STOW'], answer: 'AWAY' },
      { clues: ['FAIR', 'END', 'CARD'], answer: 'GAME' },
      { clues: ['BACK', 'DIRT', 'OFF'], answer: 'ROAD' },
    ],
  },
  '2027-07-02': {
    triplets: [
      { clues: ['LOBSTER', 'EGG', 'DICE'], answer: 'ROLL' },
      { clues: ['OVER', 'HALL', 'UNDER'], answer: 'PASS' },
      { clues: ['GAME', 'POKER', 'TWELFTH'], answer: 'NIGHT' },
    ],
  },
  '2027-07-03': {
    triplets: [
      { clues: ['FREEZE', 'PHONE', 'PRICE'], answer: 'TAG' },
      { clues: ['PAY', 'FIELD', 'SUN'], answer: 'DAY' },
      { clues: ['STAR', 'BRAKE', 'STOP'], answer: 'LIGHT' },
    ],
  },
  '2027-07-04': {
    triplets: [
      { clues: ['SCREEN', 'BLOOD', 'STRESS'], answer: 'TEST' },
      { clues: ['DINNER', 'SEARCH', 'WEDDING'], answer: 'PARTY' },
      { clues: ['SIGN', 'FACE', 'STAND'], answer: 'OFF' },
    ],
  },
  '2027-07-05': {
    triplets: [
      { clues: ['TIME', 'STINK', 'CHERRY'], answer: 'BOMB' },
      { clues: ['GOLD', 'MOON', 'PIXIE'], answer: 'DUST' },
      { clues: ['LUGGAGE', 'TOWEL', 'ROOF'], answer: 'RACK' },
    ],
  },
  '2027-07-06': {
    triplets: [
      { clues: ['SEAT', 'GREEN', 'CONVEYOR'], answer: 'BELT' },
      { clues: ['SPACE', 'SALAD', 'MONKEY'], answer: 'BAR' },
      { clues: ['HARD', 'KITCHEN', 'SOFT'], answer: 'WARE' },
    ],
  },
  '2027-07-07': {
    triplets: [
      { clues: ['KEY', 'CROSS', 'PASS'], answer: 'WORD' },
      { clues: ['NUT', 'OYSTER', 'PEANUT'], answer: 'SHELL' },
      { clues: ['BACK', 'EAR', 'HEAD'], answer: 'ACHE' },
    ],
  },
  '2027-07-08': {
    triplets: [
      { clues: ['YOGA', 'WELCOME', 'PLACE'], answer: 'MAT' },
      { clues: ['SHOE', 'LEMON', 'MONEY'], answer: 'TREE' },
      { clues: ['SEA', 'BED', 'FIRE'], answer: 'SIDE' },
    ],
  },
  '2027-07-09': {
    triplets: [
      { clues: ['CRAB', 'PINE', 'CANDY'], answer: 'APPLE' },
      { clues: ['GRAVY', 'WAGON', 'SUBWAY'], answer: 'TRAIN' },
      { clues: ['QUARTER', 'HARD', 'FLASH'], answer: 'BACK' },
    ],
  },
  '2027-07-10': {
    triplets: [
      { clues: ['SWEET', 'BACK', 'TRASH'], answer: 'TALK' },
      { clues: ['POCKET', 'KING', 'QUEEN'], answer: 'SIZE' },
      { clues: ['ICE', 'CHATTER', 'SAND'], answer: 'BOX' },
    ],
  },
  '2027-07-11': {
    triplets: [
      { clues: ['CHICKEN', 'EGG', 'FRUIT'], answer: 'SALAD' },
      { clues: ['SEA', 'BATH', 'EPSOM'], answer: 'SALT' },
      { clues: ['HEART', 'GUITAR', 'VIOLIN'], answer: 'STRING' },
    ],
  },
  '2027-07-12': {
    triplets: [
      { clues: ['BALLET', 'DRESS', 'HORSE'], answer: 'SHOE' },
      { clues: ['LAP', 'MAD', 'GUARD'], answer: 'DOG' },
      { clues: ['FLOWER', 'HOT', 'COFFEE'], answer: 'POT' },
    ],
  },
  '2027-07-13': {
    triplets: [
      { clues: ['FORE', 'FOAM', 'RING'], answer: 'FINGER' },
      { clues: ['DRAFT', 'HOBBY', 'DARK'], answer: 'HORSE' },
      { clues: ['BACK', 'OFF', 'BROW'], answer: 'BEAT' },
    ],
  },
  '2027-07-14': {
    triplets: [
      { clues: ['BOLT', 'BOX', 'COOKIE'], answer: 'CUTTER' },
      { clues: ['CURTAIN', 'CASTING', 'HOUSE'], answer: 'CALL' },
      { clues: ['HILL', 'STOVE', 'COOK'], answer: 'TOP' },
    ],
  },
  '2027-07-15': {
    triplets: [
      { clues: ['JOY', 'BROOM', 'POGO'], answer: 'STICK' },
      { clues: ['SODA', 'DISH', 'WHITE'], answer: 'WATER' },
      { clues: ['DOWN', 'OVER', 'WINTER'], answer: 'TIME' },
    ],
  },
  '2027-07-16': {
    triplets: [
      { clues: ['JUMP', 'HOT', 'MUG'], answer: 'SHOT' },
      { clues: ['BABY', 'JUNK', 'DOG'], answer: 'FOOD' },
      { clues: ['PAPER', 'BELL', 'SCHOOL'], answer: 'BOY' },
    ],
  },
  '2027-07-17': {
    triplets: [
      { clues: ['LOCK', 'LOOK', 'PRINT'], answer: 'OUT' },
      { clues: ['FACE', 'SHOW', 'SUN'], answer: 'DOWN' },
      { clues: ['SNOW', 'SWIM', 'NIGHT'], answer: 'CAP' },
    ],
  },
  '2027-07-18': {
    triplets: [
      { clues: ['TIDAL', 'BRAIN', 'SHOCK'], answer: 'WAVE' },
      { clues: ['LOVE', 'CAR', 'BACK'], answer: 'SEAT' },
      { clues: ['LAND', 'PIT', 'WATER'], answer: 'FALL' },
    ],
  },
  '2027-07-19': {
    triplets: [
      { clues: ['PEA', 'ONION', 'NOODLE'], answer: 'SOUP' },
      { clues: ['GATE', 'LAMP', 'SIGN'], answer: 'POST' },
      { clues: ['BOOK', 'CHECK', 'TRADE'], answer: 'MARK' },
    ],
  },
  '2027-07-20': {
    triplets: [
      { clues: ['CUTIE', 'HUMBLE', 'PUMPKIN'], answer: 'PIE' },
      { clues: ['NORTH', 'ROCK', 'POP'], answer: 'STAR' },
      { clues: ['FLY', 'SAND', 'TOILET'], answer: 'PAPER' },
    ],
  },
  '2027-07-21': {
    triplets: [
      { clues: ['HARD', 'DRIFT', 'RED'], answer: 'WOOD' },
      { clues: ['HOTEL', 'LOW', 'SKELETON'], answer: 'KEY' },
      { clues: ['PINE', 'HAZEL', 'WING'], answer: 'NUT' },
    ],
  },
  '2027-07-22': {
    triplets: [
      { clues: ['BOOK', 'COUNTRY', 'FIGHT'], answer: 'CLUB' },
      { clues: ['CHEEK', 'COLLAR', 'FISH'], answer: 'BONE' },
      { clues: ['COURT', 'TROPHY', 'BRIEF'], answer: 'CASE' },
    ],
  },
  '2027-07-23': {
    triplets: [
      { clues: ['ACID', 'BED', 'CLASSIC'], answer: 'ROCK' },
      { clues: ['CLOCK', 'ABOUT', 'TYPE'], answer: 'FACE' },
      { clues: ['SPRING', 'OUT', 'JAIL'], answer: 'BREAK' },
    ],
  },
  '2027-07-24': {
    triplets: [
      { clues: ['BUTTER', 'SHAVING', 'SOUR'], answer: 'CREAM' },
      { clues: ['THUMB', 'RUSTY', 'FINGER'], answer: 'NAIL' },
      { clues: ['ARM', 'HARD', 'ROCK'], answer: 'CANDY' },
    ],
  },
  '2027-07-25': {
    triplets: [
      { clues: ['CHERRY', 'TOOTH', 'DRAFT'], answer: 'PICK' },
      { clues: ['CAR', 'BLACK', 'APPLE'], answer: 'JACK' },
      { clues: ['RUMOR', 'STEEL', 'PEPPER'], answer: 'MILL' },
    ],
  },
  '2027-07-26': {
    triplets: [
      { clues: ['CORN', 'WALL', 'WILD'], answer: 'FLOWER' },
      { clues: ['BARE', 'BIG', 'FLAT'], answer: 'FOOT' },
      { clues: ['CIRCUS', 'CLASS', 'BALANCING'], answer: 'ACT' },
    ],
  },
  '2027-07-27': {
    triplets: [
      { clues: ['COFFEE', 'GREEN', 'JELLY'], answer: 'BEAN' },
      { clues: ['CASTLE', 'FLOOD', 'TAIL'], answer: 'GATE' },
      { clues: ['BACK', 'CENTER', 'OUT'], answer: 'FIELD' },
    ],
  },
  '2027-07-28': {
    triplets: [
      { clues: ['DINNER', 'PIE', 'LICENSE'], answer: 'PLATE' },
      { clues: ['DEW', 'GUM', 'LEMON'], answer: 'DROP' },
      { clues: ['AIR', 'HAIR', 'TOOTH'], answer: 'BRUSH' },
    ],
  },
  '2027-07-29': {
    triplets: [
      { clues: ['PICKUP', 'MONSTER', 'GARBAGE'], answer: 'TRUCK' },
      { clues: ['DAY', 'SUMMER', 'BAND'], answer: 'CAMP' },
      { clues: ['MOUTH', 'LIFE', 'COAST'], answer: 'GUARD' },
    ],
  },
  '2027-07-30': {
    triplets: [
      { clues: ['AMUSEMENT', 'STATE', 'SKATE'], answer: 'PARK' },
      { clues: ['AID', 'RADIO', 'TRAIN'], answer: 'STATION' },
      { clues: ['HIGH', 'FREE', 'DROP'], answer: 'KICK' },
    ],
  },
  '2027-07-31': {
    triplets: [
      { clues: ['BOX', 'DRUM', 'MIND'], answer: 'SET' },
      { clues: ['STEAM', 'BUBBLE', 'SUN'], answer: 'BATH' },
      { clues: ['HALF', 'FULL', 'HARVEST'], answer: 'MOON' },
    ],
  },
  '2027-08-01': {
    triplets: [
      { clues: ['GUILT', 'CLASS', 'CANOE'], answer: 'TRIP' },
      { clues: ['CARPET', 'SHOULDER', 'BROWN'], answer: 'BAG' },
      { clues: ['APPLE', 'CHEESE', 'HOT'], answer: 'SAUCE' },
    ],
  },
  '2027-08-02': {
    triplets: [
      { clues: ['SIPPY', 'EGG', 'PAPER'], answer: 'CUP' },
      { clues: ['THUMB', 'TEST', 'OVER'], answer: 'DRIVE' },
      { clues: ['WAR', 'AIR', 'BLOCK'], answer: 'HEAD' },
    ],
  },
  '2027-08-03': {
    triplets: [
      { clues: ['HAIR', 'BOWL', 'CLEAN'], answer: 'CUT' },
      { clues: ['FAIR', 'PLAY', 'COFFEE'], answer: 'GROUND' },
      { clues: ['BACK', 'WHITE', 'BRAIN'], answer: 'WASH' },
    ],
  },
  '2027-08-04': {
    triplets: [
      { clues: ['CHOCOLATE', 'MICRO', 'BLUE'], answer: 'CHIP' },
      { clues: ['BUSH', 'CANNON', 'CROSS'], answer: 'FIRE' },
      { clues: ['PIN', 'MAN', 'LOOP'], answer: 'HOLE' },
    ],
  },
  '2027-08-05': {
    triplets: [
      { clues: ['SEPTIC', 'THINK', 'GAS'], answer: 'TANK' },
      { clues: ['ROCKET', 'WAR', 'AIR'], answer: 'SHIP' },
      { clues: ['HEAD', 'GIRL', 'BOY'], answer: 'BAND' },
    ],
  },
  '2027-08-06': {
    triplets: [
      { clues: ['BAR', 'SEATING', 'FLIP'], answer: 'CHART' },
      { clues: ['LABEL', 'MATCH', 'MONEY'], answer: 'MAKER' },
      { clues: ['THRIFT', 'WOOD', 'BODY'], answer: 'SHOP' },
    ],
  },
  '2027-08-07': {
    triplets: [
      { clues: ['GOLD', 'FIG', 'LOOSE'], answer: 'LEAF' },
      { clues: ['PAPER', 'FLOWER', 'SCHOOL'], answer: 'GIRL' },
      { clues: ['CREDIT', 'NOTE', 'SCRATCH'], answer: 'CARD' },
    ],
  },
  '2027-08-08': {
    triplets: [
      { clues: ['SHUT', 'RED', 'PRIVATE'], answer: 'EYE' },
      { clues: ['DOG', 'SWORD', 'FOOD'], answer: 'FIGHT' },
      { clues: ['CUP', 'TICKET', 'CARD'], answer: 'HOLDER' },
    ],
  },
  '2027-08-09': {
    triplets: [
      { clues: ['CASE', 'OVER', 'TRUCK'], answer: 'LOAD' },
      { clues: ['FIRST', 'RANCH', 'SECOND'], answer: 'HAND' },
      { clues: ['GALL', 'HEAD', 'TOUCH'], answer: 'STONE' },
    ],
  },
  '2027-08-10': {
    triplets: [
      { clues: ['FROST', 'MOSQUITO', 'SOUND'], answer: 'BITE' },
      { clues: ['WINTER', 'LAB', 'PEA'], answer: 'COAT' },
      { clues: ['POP', 'BABY', 'SWEET'], answer: 'CORN' },
    ],
  },
  '2027-08-11': {
    triplets: [
      { clues: ['DATE', 'SLEEPLESS', 'MID'], answer: 'NIGHT' },
      { clues: ['BOARDING', 'BUS', 'FORWARD'], answer: 'PASS' },
      { clues: ['DRAGON', 'GRAPE', 'PASSION'], answer: 'FRUIT' },
    ],
  },
  '2027-08-12': {
    triplets: [
      { clues: ['RAIL', 'BRICK', 'TOLL'], answer: 'ROAD' },
      { clues: ['BIRTH', 'GAME', 'SNOW'], answer: 'DAY' },
      { clues: ['SHOW', 'STORE', 'COURT'], answer: 'ROOM' },
    ],
  },
  '2027-08-13': {
    triplets: [
      { clues: ['SCREEN', 'HORSE', 'WORD'], answer: 'PLAY' },
      { clues: ['LOBSTER', 'TOURIST', 'BEAR'], answer: 'TRAP' },
      { clues: ['OVER', 'HOME', 'SKI'], answer: 'RUN' },
    ],
  },
  '2027-08-14': {
    triplets: [
      { clues: ['NOODLE', 'PUNCH', 'SOUP'], answer: 'BOWL' },
      { clues: ['CHECK', 'KNIFE', 'MATCH'], answer: 'POINT' },
      { clues: ['HIGH', 'BACK', 'STAGE'], answer: 'LIGHT' },
    ],
  },
  '2027-08-15': {
    triplets: [
      { clues: ['INCH', 'BOOK', 'EARTH'], answer: 'WORM' },
      { clues: ['GLUE', 'POP', 'FLARE'], answer: 'GUN' },
      { clues: ['FLOWER', 'GRAND', 'STEP'], answer: 'CHILD' },
    ],
  },
  '2027-08-16': {
    triplets: [
      { clues: ['BABY', 'MOTOR', 'SNAKE'], answer: 'OIL' },
      { clues: ['DRAW', 'TOLL', 'FOOT'], answer: 'BRIDGE' },
      { clues: ['BIKE', 'COAT', 'WINE'], answer: 'RACK' },
    ],
  },
  '2027-08-17': {
    triplets: [
      { clues: ['BELLY', 'HEART', 'STOMACH'], answer: 'ACHE' },
      { clues: ['BACK', 'TRAFFIC', 'DOOR'], answer: 'STOP' },
      { clues: ['LAUNDRY', 'CHECK', 'PLAY'], answer: 'LIST' },
    ],
  },
  '2027-08-18': {
    triplets: [
      { clues: ['AREA', 'ZIP', 'MORSE'], answer: 'CODE' },
      { clues: ['BATH', 'PHOTO', 'SMOKE'], answer: 'BOMB' },
      { clues: ['POOL', 'TEA', 'THIRD'], answer: 'PARTY' },
    ],
  },
  '2027-08-19': {
    triplets: [
      { clues: ['TASTE', 'ROAD', 'ACID'], answer: 'TEST' },
      { clues: ['TURTLE', 'SEA', 'COCONUT'], answer: 'SHELL' },
      { clues: ['SAFETY', 'HAIR', 'BOWLING'], answer: 'PIN' },
    ],
  },
  '2027-08-20': {
    triplets: [
      { clues: ['BROAD', 'BUNGEE', 'HIGH'], answer: 'JUMP' },
      { clues: ['PEACH', 'CHRISTMAS', 'FAMILY'], answer: 'TREE' },
      { clues: ['COAT', 'FISH', 'LOBSTER'], answer: 'TAIL' },
    ],
  },
  '2027-08-21': {
    triplets: [
      { clues: ['BREAD', 'EASTER', 'WASTE'], answer: 'BASKET' },
      { clues: ['BACK', 'PORCH', 'TIRE'], answer: 'SWING' },
      { clues: ['UP', 'DOWN', 'CURB'], answer: 'SIDE' },
    ],
  },
  '2027-08-22': {
    triplets: [
      { clues: ['COTTAGE', 'STRING', 'CREAM'], answer: 'CHEESE' },
      { clues: ['AIR', 'FAN', 'BLACK'], answer: 'MAIL' },
      { clues: ['VIDEO', 'SCOTCH', 'RED'], answer: 'TAPE' },
    ],
  },
  '2027-08-23': {
    triplets: [
      { clues: ['LASER', 'TOE', 'DOG'], answer: 'TAG' },
      { clues: ['JELLY', 'HONOR', 'BARREL'], answer: 'ROLL' },
      { clues: ['NOTE', 'MOUSE', 'SCRATCH'], answer: 'PAD' },
    ],
  },
  '2027-08-24': {
    triplets: [
      { clues: ['FOOD', 'DATA', 'SNOW'], answer: 'BANK' },
      { clues: ['SEE', 'HACK', 'JIG'], answer: 'SAW' },
      { clues: ['BACK', 'BATH', 'FLOOD'], answer: 'WATER' },
    ],
  },
  '2027-08-25': {
    triplets: [
      { clues: ['COW', 'BUS', 'POSTER'], answer: 'BOY' },
      { clues: ['GOAL', 'SHOP', 'TIME'], answer: 'KEEPER' },
      { clues: ['CROCK', 'TEA', 'STOCK'], answer: 'POT' },
    ],
  },
  '2027-08-26': {
    triplets: [
      { clues: ['WIND', 'SERVER', 'FISH'], answer: 'FARM' },
      { clues: ['FLOOR', 'GAME', 'QUIZ'], answer: 'SHOW' },
      { clues: ['TEAM', 'CHECK', 'PLAY'], answer: 'MATE' },
    ],
  },
  '2027-08-27': {
    triplets: [
      { clues: ['MOUSE', 'BATH', 'DOOR'], answer: 'MAT' },
      { clues: ['STAR', 'SAW', 'FAIRY'], answer: 'DUST' },
      { clues: ['DRAIN', 'WATER', 'TAIL'], answer: 'PIPE' },
    ],
  },
  '2027-08-28': {
    triplets: [
      { clues: ['DOLLAR', 'NEON', 'PEACE'], answer: 'SIGN' },
      { clues: ['PHONE', 'ROLL', 'VIDEO'], answer: 'CALL' },
      { clues: ['ALPHABET', 'CHICKEN', 'TOMATO'], answer: 'SOUP' },
    ],
  },
  '2027-08-29': {
    triplets: [
      { clues: ['HIGH', 'LIVE', 'BARB'], answer: 'WIRE' },
      { clues: ['SCOUT', 'STATION', 'RING'], answer: 'MASTER' },
      { clues: ['ANGEL', 'CAT', 'FINGER'], answer: 'FOOD' },
    ],
  },
  '2027-08-30': {
    triplets: [
      { clues: ['SECRET', 'DOUBLE', 'TRAVEL'], answer: 'AGENT' },
      { clues: ['COOK', 'SILVER', 'FLAT'], answer: 'WARE' },
      { clues: ['WINDOW', 'HOT', 'BOX'], answer: 'SEAT' },
    ],
  },
  '2027-08-31': {
    triplets: [
      { clues: ['SQUAD', 'CABLE', 'STOCK'], answer: 'CAR' },
      { clues: ['KITE', 'SHOE', 'HAM'], answer: 'STRING' },
      { clues: ['THIN', 'POTATO', 'BANANA'], answer: 'SKIN' },
    ],
  },
  '2027-09-01': {
    triplets: [
      { clues: ['HARD', 'PUNK', 'MOON'], answer: 'ROCK' },
      { clues: ['BAR', 'MAY', 'BUTTER'], answer: 'FLY' },
      { clues: ['DAY', 'LUNCH', 'COFFEE'], answer: 'BREAK' },
    ],
  },
  '2027-09-02': {
    triplets: [
      { clues: ['ICE', 'WHIPPED', 'SUN'], answer: 'CREAM' },
      { clues: ['TRICK', 'EAR', 'BANK'], answer: 'SHOT' },
      { clues: ['WATER', 'POST', 'LAND'], answer: 'MARK' },
    ],
  },
  '2027-09-03': {
    triplets: [
      { clues: ['HEAD', 'SHOW', 'PHONE'], answer: 'CASE' },
      { clues: ['SNOW', 'FREE', 'RAIN'], answer: 'FALL' },
      { clues: ['TRAIN', 'BARN', 'BACK'], answer: 'YARD' },
    ],
  },
  '2027-09-04': {
    triplets: [
      { clues: ['RABBIT', 'LEAD', 'CLUB'], answer: 'FOOT' },
      { clues: ['RAT', 'HORSE', 'RELAY'], answer: 'RACE' },
      { clues: ['SIDE', 'CROSS', 'CANDY'], answer: 'BAR' },
    ],
  },
  '2027-09-05': {
    triplets: [
      { clues: ['BAKED', 'KIDNEY', 'STRING'], answer: 'BEAN' },
      { clues: ['GUITAR', 'HAND', 'ICE'], answer: 'PICK' },
      { clues: ['GARDEN', 'STARTING', 'WATER'], answer: 'GATE' },
    ],
  },
  '2027-09-06': {
    triplets: [
      { clues: ['MINE', 'CORN', 'FORCE'], answer: 'FIELD' },
      { clues: ['RAIN', 'NAME', 'BACK'], answer: 'DROP' },
      { clues: ['MATCH', 'BREAD', 'WINDOW'], answer: 'BOX' },
    ],
  },
  '2027-09-07': {
    triplets: [
      { clues: ['BOOT', 'BASE', 'SPACE'], answer: 'CAMP' },
      { clues: ['MUD', 'POINT', 'BODY'], answer: 'GUARD' },
      { clues: ['DECK', 'OFFICE', 'ARM'], answer: 'CHAIR' },
    ],
  },
  '2027-09-08': {
    triplets: [
      { clues: ['SCISSOR', 'CORNER', 'SIDE'], answer: 'KICK' },
      { clues: ['THEME', 'CAR', 'WATER'], answer: 'PARK' },
      { clues: ['CAST', 'PEEL', 'TAKE'], answer: 'OFF' },
    ],
  },
  '2027-09-09': {
    triplets: [
      { clues: ['BLUE', 'NEW', 'HONEY'], answer: 'MOON' },
      { clues: ['SUN', 'SWING', 'TRAIN'], answer: 'SET' },
      { clues: ['NAIL', 'BACK', 'PAINT'], answer: 'BRUSH' },
    ],
  },
  '2027-09-10': {
    triplets: [
      { clues: ['MUD', 'SPONGE', 'BIRD'], answer: 'BATH' },
      { clues: ['TOMATO', 'SOY', 'SECRET'], answer: 'SAUCE' },
      { clues: ['DOGGY', 'SADDLE', 'AIR'], answer: 'BAG' },
    ],
  },
  '2027-09-11': {
    triplets: [
      { clues: ['CATTLE', 'FLASH', 'HARD'], answer: 'DRIVE' },
      { clues: ['TEA', 'PUDDING', 'COFFEE'], answer: 'CUP' },
      { clues: ['PIN', 'KNUCKLE', 'FIGURE'], answer: 'HEAD' },
    ],
  },
  '2027-09-12': {
    triplets: [
      { clues: ['CAR', 'HOG', 'MOUTH'], answer: 'WASH' },
      { clues: ['HORSE', 'SUPER', 'SOLAR'], answer: 'POWER' },
      { clues: ['UNDER', 'CAMP', 'BACK'], answer: 'GROUND' },
    ],
  },
  '2027-09-13': {
    triplets: [
      { clues: ['COMPUTER', 'POTATO', 'POKER'], answer: 'CHIP' },
      { clues: ['PIE', 'PIGEON', 'SINK'], answer: 'HOLE' },
      { clues: ['WILD', 'FOREST', 'GRASS'], answer: 'FIRE' },
    ],
  },
  '2027-09-14': {
    triplets: [
      { clues: ['FISH', 'FUEL', 'SHARK'], answer: 'TANK' },
      { clues: ['STEAM', 'BATTLE', 'MOTHER'], answer: 'SHIP' },
      { clues: ['FIRE', 'WORK', 'MEETING'], answer: 'PLACE' },
    ],
  },
  '2027-09-15': {
    triplets: [
      { clues: ['FRENCH', 'FOG', 'SHOE'], answer: 'HORN' },
      { clues: ['HEAD', 'SECOND', 'TAIL'], answer: 'WIND' },
      { clues: ['TENNIS', 'BACK', 'CENTER'], answer: 'COURT' },
    ],
  },
  '2027-09-16': {
    triplets: [
      { clues: ['COVER', 'COW', 'VALLEY'], answer: 'GIRL' },
      { clues: ['STAR', 'PIE', 'FLOW'], answer: 'CHART' },
      { clues: ['MAPLE', 'TEA', 'BAY'], answer: 'LEAF' },
    ],
  },
  '2027-09-17': {
    triplets: [
      { clues: ['PLACE', 'POT', 'RECORD'], answer: 'HOLDER' },
      { clues: ['FIST', 'PILLOW', 'PRIZE'], answer: 'FIGHT' },
      { clues: ['SWEAT', 'SURF', 'WORK'], answer: 'SHOP' },
    ],
  },
  '2027-09-18': {
    triplets: [
      { clues: ['RIGHT', 'FREE', 'LONG'], answer: 'HAND' },
      { clues: ['LIFE', 'COAST', 'OFF'], answer: 'LINE' },
      { clues: ['HAIL', 'SAND', 'LIME'], answer: 'STONE' },
    ],
  },
  '2027-09-19': {
    triplets: [
      { clues: ['CANDY', 'KETTLE', 'PEPPER'], answer: 'CORN' },
      { clues: ['FLEA', 'BUG', 'SNAKE'], answer: 'BITE' },
      { clues: ['ELECTRIC', 'WET', 'PICNIC'], answer: 'BLANKET' },
    ],
  },
  '2027-09-20': {
    triplets: [
      { clues: ['ARM', 'WEDDING', 'BRASS'], answer: 'BAND' },
      { clues: ['SHORT', 'WHITE', 'SODA'], answer: 'BREAD' },
      { clues: ['OVER', 'RAIN', 'UNDER'], answer: 'COAT' },
    ],
  },
  '2027-09-21': {
    triplets: [
      { clues: ['GROUNDHOG', 'MID', 'PICTURE'], answer: 'DAY' },
      { clues: ['BOXING', 'GOLF', 'HOCKEY'], answer: 'GLOVE' },
      { clues: ['RIVER', 'COLD', 'STORE'], answer: 'FRONT' },
    ],
  },
  '2027-09-22': {
    triplets: [
      { clues: ['SWORD', 'FAIR', 'TRIPLE'], answer: 'PLAY' },
      { clues: ['TEST', 'DRY', 'FUN'], answer: 'RUN' },
      { clues: ['BOOBY', 'FLY', 'SAND'], answer: 'TRAP' },
    ],
  },
  '2027-09-23': {
    triplets: [
      { clues: ['DUST', 'FISH', 'SALAD'], answer: 'BOWL' },
      { clues: ['STAND', 'GUN', 'BROWNIE'], answer: 'POINT' },
      { clues: ['CLASS', 'TOE', 'KEY'], answer: 'RING' },
    ],
  },
  '2027-09-24': {
    triplets: [
      { clues: ['GOD', 'BRAIN', 'FOSTER'], answer: 'CHILD' },
      { clues: ['SILK', 'GLOW', 'RING'], answer: 'WORM' },
      { clues: ['RAY', 'NAIL', 'MACHINE'], answer: 'GUN' },
    ],
  },
  '2027-09-25': {
    triplets: [
      { clues: ['SUSPENSION', 'ROPE', 'RAINBOW'], answer: 'BRIDGE' },
      { clues: ['OLIVE', 'COCONUT', 'CRUDE'], answer: 'OIL' },
      { clues: ['TEXT', 'MATCH', 'CHECK'], answer: 'BOOK' },
    ],
  },
  '2027-09-26': {
    triplets: [
      { clues: ['HAIR', 'FISH', 'SAFETY'], answer: 'NET' },
      { clues: ['SPACE', 'MONKEY', 'SWIM'], answer: 'SUIT' },
      { clues: ['HAND', 'FINGER', 'THUMB'], answer: 'PRINT' },
    ],
  },
  '2027-09-27': {
    triplets: [
      { clues: ['DRESS', 'BAR', 'SECRET'], answer: 'CODE' },
      { clues: ['BASS', 'EAR', 'SNARE'], answer: 'DRUM' },
      { clues: ['SLEEP', 'CROSS', 'CAT'], answer: 'WALK' },
    ],
  },
  '2027-09-28': {
    triplets: [
      { clues: ['ROLLING', 'KING', 'CLOTHES'], answer: 'PIN' },
      { clues: ['BOMB', 'CLAM', 'WALNUT'], answer: 'SHELL' },
      { clues: ['CUT', 'FALL', 'SET'], answer: 'BACK' },
    ],
  },
  '2027-09-29': {
    triplets: [
      { clues: ['LONG', 'SKI', 'TRIPLE'], answer: 'JUMP' },
      { clues: ['SHIRT', 'COTTON', 'PONY'], answer: 'TAIL' },
      { clues: ['LAY', 'GAME', 'PULL'], answer: 'OVER' },
    ],
  },
  '2027-09-30': {
    triplets: [
      { clues: ['LAUNDRY', 'GIFT', 'PICNIC'], answer: 'BASKET' },
      { clues: ['GOLF', 'MOOD', 'ROPE'], answer: 'SWING' },
      { clues: ['GARDEN', 'COCKTAIL', 'SLUMBER'], answer: 'PARTY' },
    ],
  },
  '2027-10-01': {
    triplets: [
      { clues: ['VOICE', 'SNAIL', 'CHAIN'], answer: 'MAIL' },
      { clues: ['BLUE', 'GRILLED', 'SWISS'], answer: 'CHEESE' },
      { clues: ['OFF', 'BLIND', 'BACK'], answer: 'SIDE' },
    ],
  },
  '2027-10-02': {
    triplets: [
      { clues: ['BANK', 'SPRING', 'DRUM'], answer: 'ROLL' },
      { clues: ['KEY', 'KNEE', 'TOUCH'], answer: 'PAD' },
      { clues: ['HEAD', 'DAY', 'SUN'], answer: 'LIGHT' },
    ],
  },
  '2027-10-03': {
    triplets: [
      { clues: ['RIVER', 'PIGGY', 'BLOOD'], answer: 'BANK' },
      { clues: ['FIGHT', 'FOLK', 'LOVE'], answer: 'SONG' },
      { clues: ['AIR', 'ARM', 'DEAD'], answer: 'LOCK' },
    ],
  },
  '2027-10-04': {
    triplets: [
      { clues: ['BUZZ', 'RIP', 'CHAIN'], answer: 'SAW' },
      { clues: ['BEE', 'GAME', 'STORE'], answer: 'KEEPER' },
      { clues: ['JACK', 'MELTING', 'LOBSTER'], answer: 'POT' },
    ],
  },
  '2027-10-05': {
    triplets: [
      { clues: ['ANIMAL', 'ANT', 'DAIRY'], answer: 'FARM' },
      { clues: ['SIDE', 'RADIO', 'PUPPET'], answer: 'SHOW' },
      { clues: ['CLASS', 'SCHOOL', 'HOUSE'], answer: 'MATE' },
    ],
  },
  '2027-10-06': {
    triplets: [
      { clues: ['PEACE', 'WIND', 'BAG'], answer: 'PIPE' },
      { clues: ['OAK', 'PALM', 'APPLE'], answer: 'TREE' },
      { clues: ['HOME', 'GRASS', 'OVER'], answer: 'LAND' },
    ],
  },
  '2027-10-07': {
    triplets: [
      { clues: ['RED', 'DESERT', 'SLY'], answer: 'FOX' },
      { clues: ['JACK', 'BUTTERFLY', 'BUTTER'], answer: 'KNIFE' },
      { clues: ['STAR', 'BIRTH', 'STOP'], answer: 'SIGN' },
    ],
  },
  '2027-10-08': {
    triplets: [
      { clues: ['HAY', 'HARD', 'TRIP'], answer: 'WIRE' },
      { clues: ['PLANT', 'FISH', 'SEA'], answer: 'FOOD' },
      { clues: ['FAIR', 'BELT', 'PATH'], answer: 'WAY' },
    ],
  },
  '2027-10-09': {
    triplets: [
      { clues: ['FREE', 'ESTATE', 'SPORTS'], answer: 'AGENT' },
      { clues: ['GYM', 'LAB', 'MALL'], answer: 'RAT' },
      { clues: ['SIX', 'WOLF', 'JET'], answer: 'PACK' },
    ],
  },
  '2027-10-10': {
    triplets: [
      { clues: ['PIG', 'SNAKE', 'BEAR'], answer: 'SKIN' },
      { clues: ['RACE', 'BOX', 'STREET'], answer: 'CAR' },
      { clues: ['BACK', 'OFF', 'SOUND'], answer: 'TRACK' },
    ],
  },
  '2027-10-11': {
    triplets: [
      { clues: ['LUCKY', 'HEART', 'TIE'], answer: 'BREAK' },
      { clues: ['DESSERT', 'TEA', 'SOUP'], answer: 'SPOON' },
      { clues: ['GREEN', 'CHRISTMAS', 'PUNCH'], answer: 'CARD' },
    ],
  },
  '2027-10-12': {
    triplets: [
      { clues: ['BEAUTY', 'EAR', 'HALL'], answer: 'MARK' },
      { clues: ['SEA', 'COCONUT', 'SPRING'], answer: 'WATER' },
      { clues: ['LAW', 'SUMMER', 'HOME'], answer: 'SCHOOL' },
    ],
  },
  '2027-10-13': {
    triplets: [
      { clues: ['KITCHEN', 'ROCK', 'ROOF'], answer: 'GARDEN' },
      { clues: ['BOOK', 'VIOLIN', 'SUIT'], answer: 'CASE' },
      { clues: ['ZIP', 'NECK', 'HOG'], answer: 'TIE' },
    ],
  },
  '2027-10-14': {
    triplets: [
      { clues: ['SACK', 'DRAG', 'BOAT'], answer: 'RACE' },
      { clues: ['BLOOD', 'SNAP', 'SCREEN'], answer: 'SHOT' },
      { clues: ['SAND', 'JUICE', 'HANDLE'], answer: 'BAR' },
    ],
  },
  '2027-10-15': {
    triplets: [
      { clues: ['CAT', 'STAR', 'GOLD'], answer: 'FISH' },
      { clues: ['COURT', 'SHIP', 'SCHOOL'], answer: 'YARD' },
      { clues: ['HEAD', 'CLEAN', 'BACK'], answer: 'ROOM' },
    ],
  },
  '2027-10-16': {
    triplets: [
      { clues: ['KILLER', 'WORKER', 'BUSY'], answer: 'BEE' },
      { clues: ['STOP', 'POCKET', 'NIGHT'], answer: 'WATCH' },
      { clues: ['MAIL', 'PIZZA', 'LUNCH'], answer: 'BOX' },
    ],
  },
  '2027-10-17': {
    triplets: [
      { clues: ['BLACK', 'RUST', 'SAFETY'], answer: 'BELT' },
      { clues: ['CAST', 'WORN', 'HIDE'], answer: 'OUT' },
      { clues: ['SHOW', 'FULL', 'BATH'], answer: 'TIME' },
    ],
  },
  '2027-10-18': {
    triplets: [
      { clues: ['FOREST', 'TRADING', 'GROUND'], answer: 'FLOOR' },
      { clues: ['GRAND', 'FARM', 'CAKE'], answer: 'STAND' },
      { clues: ['BALL', 'MIND', 'WAITING'], answer: 'GAME' },
    ],
  },
  '2027-10-19': {
    triplets: [
      { clues: ['SNOW', 'TENNIS', 'BEACH'], answer: 'BALL' },
      { clues: ['GRASS', 'WATER', 'GARDEN'], answer: 'SNAKE' },
      { clues: ['BREAD', 'CANDLE', 'MATCH'], answer: 'STICK' },
    ],
  },
  '2027-10-20': {
    triplets: [
      { clues: ['ELECTRIC', 'ROCKING', 'WHEEL'], answer: 'CHAIR' },
      { clues: ['MUSHROOM', 'KNEE', 'THINKING'], answer: 'CAP' },
      { clues: ['GOODY', 'HAND', 'GOLF'], answer: 'BAG' },
    ],
  },
  '2027-10-21': {
    triplets: [
      { clues: ['ARROW', 'BED', 'PUMPKIN'], answer: 'HEAD' },
      { clues: ['MAGNIFYING', 'STAINED', 'WINE'], answer: 'GLASS' },
      { clues: ['ALLEY', 'BOB', 'FAT'], answer: 'CAT' },
    ],
  },
  '2027-10-22': {
    triplets: [
      { clues: ['CUCKOO', 'SHOT', 'STOP'], answer: 'CLOCK' },
      { clues: ['BRICK', 'BODY', 'FIRE'], answer: 'WORK' },
      { clues: ['DEATH', 'LAKE', 'RIVER'], answer: 'BED' },
    ],
  },
  '2027-10-23': {
    triplets: [
      { clues: ['DONUT', 'FOX', 'POT'], answer: 'HOLE' },
      { clues: ['POOL', 'WATER', 'DINNER'], answer: 'TABLE' },
      { clues: ['SNOW', 'RAIN', 'THUNDER'], answer: 'STORM' },
    ],
  },
  '2027-10-24': {
    triplets: [
      { clues: ['MARKET', 'HIDING', 'BIRTH'], answer: 'PLACE' },
      { clues: ['FLAG', 'GHOST', 'PIRATE'], answer: 'SHIP' },
      { clues: ['WAR', 'SEA', 'CLOTHES'], answer: 'HORSE' },
    ],
  },
  '2027-10-25': {
    triplets: [
      { clues: ['TIN', 'SUN', 'FLAT'], answer: 'ROOF' },
      { clues: ['SANTA', 'STRAW', 'BOWLER'], answer: 'HAT' },
      { clues: ['STEAM', 'SHOW', 'SPEED'], answer: 'BOAT' },
    ],
  },
  '2027-10-26': {
    triplets: [
      { clues: ['JUNE', 'LADY', 'LIGHTNING'], answer: 'BUG' },
      { clues: ['BLACK', 'BROWN', 'POLAR'], answer: 'BEAR' },
      { clues: ['BLUE', 'KEY', 'LOVE'], answer: 'NOTE' },
    ],
  },
  '2027-10-27': {
    triplets: [
      { clues: ['MICRO', 'MOBILE', 'SMART'], answer: 'PHONE' },
      { clues: ['IVORY', 'CLOCK', 'WATCH'], answer: 'TOWER' },
      { clues: ['SERVICE', 'GUIDE', 'POLICE'], answer: 'DOG' },
    ],
  },
  '2027-10-28': {
    triplets: [
      { clues: ['ICED', 'GREEN', 'HIGH'], answer: 'TEA' },
      { clues: ['GOAL', 'FLAG', 'OUT'], answer: 'POST' },
      { clues: ['SCRATCH', 'NOTE', 'WAX'], answer: 'PAPER' },
    ],
  },
  '2027-10-29': {
    triplets: [
      { clues: ['SCIENCE', 'CRAFT', 'STATE'], answer: 'FAIR' },
      { clues: ['SHELF', 'NIGHT', 'AFTER'], answer: 'LIFE' },
      { clues: ['SNOW', 'THUNDER', 'MOCKING'], answer: 'BIRD' },
    ],
  },
  '2027-10-30': {
    triplets: [
      { clues: ['GLEE', 'FAN', 'GOLF'], answer: 'CLUB' },
      { clues: ['JUMPING', 'UNION', 'FLAP'], answer: 'JACK' },
      { clues: ['WIND', 'WATER', 'SAW'], answer: 'MILL' },
    ],
  },
  '2027-10-31': {
    triplets: [
      { clues: ['COCONUT', 'OAT', 'BUTTER'], answer: 'MILK' },
      { clues: ['GOLD', 'SHOOTING', 'MOVIE'], answer: 'STAR' },
      { clues: ['BUZZ', 'COLD', 'CROSS'], answer: 'CUT' },
    ],
  },
  '2027-11-01': {
    triplets: [
      { clues: ['GOOSE', 'EASTER', 'SCRAMBLED'], answer: 'EGG' },
      { clues: ['MOUSE', 'RAT', 'SPEED'], answer: 'TRAP' },
      { clues: ['HOUSE', 'ROOM', 'PIANO'], answer: 'KEY' },
    ],
  },
  '2027-11-02': {
    triplets: [
      { clues: ['MOUTH', 'MASTER', 'SHOW'], answer: 'PIECE' },
      { clues: ['CHERRY', 'MUD', 'POT'], answer: 'PIE' },
      { clues: ['SUGAR', 'TOP', 'WAIST'], answer: 'COAT' },
    ],
  },
  '2027-11-03': {
    triplets: [
      { clues: ['CAP', 'STAPLE', 'WATER'], answer: 'GUN' },
      { clues: ['ODD', 'INSIDE', 'PAINT'], answer: 'JOB' },
      { clues: ['PAPER', 'HOME', 'HOT'], answer: 'PLATE' },
    ],
  },
  '2027-11-04': {
    triplets: [
      { clues: ['HAM', 'VEGGIE', 'CHEESE'], answer: 'BURGER' },
      { clues: ['RADIO', 'AIR', 'HEAT'], answer: 'WAVE' },
      { clues: ['BRUSH', 'CAMP', 'BACK'], answer: 'FIRE' },
    ],
  },
  '2027-11-05': {
    triplets: [
      { clues: ['PIG', 'FOUNTAIN', 'PLAY'], answer: 'PEN' },
      { clues: ['BALL', 'GAME', 'VIEW'], answer: 'POINT' },
      { clues: ['SNOW', 'BEST', 'FIRE'], answer: 'MAN' },
    ],
  },
  '2027-11-06': {
    triplets: [
      { clues: ['BOX', 'DOG', 'PLY'], answer: 'WOOD' },
      { clues: ['RECORD', 'GENERAL', 'DRUG'], answer: 'STORE' },
      { clues: ['OVER', 'SPRING', 'OUT'], answer: 'BOARD' },
    ],
  },
  '2027-11-07': {
    triplets: [
      { clues: ['AIR', 'BATTLE', 'OIL'], answer: 'FIELD' },
      { clues: ['CHECK', 'CLOSE', 'LAY'], answer: 'UP' },
      { clues: ['WISH', 'TAIL', 'BACK'], answer: 'BONE' },
    ],
  },
  '2027-11-08': {
    triplets: [
      { clues: ['LAND', 'MUD', 'ROCK'], answer: 'SLIDE' },
      { clues: ['DUMP', 'FIRE', 'TOW'], answer: 'TRUCK' },
      { clues: ['PIG', 'FOX', 'DOVE'], answer: 'TAIL' },
    ],
  },
  '2027-11-09': {
    triplets: [
      { clues: ['BIRTH', 'CORNER', 'TOMB'], answer: 'STONE' },
      { clues: ['DOWN', 'WOOD', 'CROSS'], answer: 'WIND' },
      { clues: ['SCHOOL', 'FIELD', 'COURT'], answer: 'HOUSE' },
    ],
  },
  '2027-11-10': {
    triplets: [
      { clues: ['DUST', 'SAUCE', 'CAKE'], answer: 'PAN' },
      { clues: ['BED', 'COOKIE', 'DRYER'], answer: 'SHEET' },
      { clues: ['POKER', 'STRAIGHT', 'GAME'], answer: 'FACE' },
    ],
  },
  '2027-11-11': {
    triplets: [
      { clues: ['LAUNCH', 'CRASH', 'BRAKE'], answer: 'PAD' },
      { clues: ['WATER', 'PADDLE', 'FREE'], answer: 'WHEEL' },
      { clues: ['CARROT', 'HOT', 'COFFEE'], answer: 'CAKE' },
    ],
  },
  '2027-11-12': {
    triplets: [
      { clues: ['WATCH', 'HOME', 'LAW'], answer: 'MAKER' },
      { clues: ['SNOWBALL', 'GUN', 'KNIFE'], answer: 'FIGHT' },
      { clues: ['BRICK', 'STONE', 'FIRE'], answer: 'WALL' },
    ],
  },
  '2027-11-13': {
    triplets: [
      { clues: ['RIOT', 'VANISHING', 'DOUBLE'], answer: 'ACT' },
      { clues: ['GRID', 'HEAD', 'PAD'], answer: 'LOCK' },
      { clues: ['HAIR', 'DATE', 'CLOTHES'], answer: 'LINE' },
    ],
  },
  '2027-11-14': {
    triplets: [
      { clues: ['SOUL', 'SHIP', 'ROOM'], answer: 'MATE' },
      { clues: ['TALK', 'SLIDE', 'ROAD'], answer: 'SHOW' },
      { clues: ['UNDER', 'TEE', 'POLO'], answer: 'SHIRT' },
    ],
  },
  '2027-11-15': {
    triplets: [
      { clues: ['SUPREME', 'HIGH', 'FOOD'], answer: 'COURT' },
      { clues: ['PEA', 'DOUGH', 'CHEST'], answer: 'NUT' },
      { clues: ['DESK', 'TABLE', 'LAVA'], answer: 'LAMP' },
    ],
  },
  '2027-11-16': {
    triplets: [
      { clues: ['BABY', 'FOOT', 'OVER'], answer: 'STEP' },
      { clues: ['SERVICE', 'POLICE', 'SUBWAY'], answer: 'STATION' },
      { clues: ['DINNER', 'ALARM', 'WEDDING'], answer: 'BELL' },
    ],
  },
  '2027-11-17': {
    triplets: [
      { clues: ['CAR', 'FIRE', 'BURGLAR'], answer: 'ALARM' },
      { clues: ['BREAD', 'PEN', 'POCKET'], answer: 'KNIFE' },
      { clues: ['FIELD', 'ROAD', 'EGO'], answer: 'TRIP' },
    ],
  },
  '2027-11-18': {
    triplets: [
      { clues: ['CODE', 'ICE', 'RECORD'], answer: 'BREAKER' },
      { clues: ['BOXING', 'WRESTLING', 'BRASS'], answer: 'RING' },
      { clues: ['SIDE', 'SKY', 'MOON'], answer: 'WALK' },
    ],
  },
  '2027-11-19': {
    triplets: [
      { clues: ['BEACH', 'FORE', 'LAKE'], answer: 'FRONT' },
      { clues: ['CHRISTMAS', 'FLASH', 'TORCH'], answer: 'LIGHT' },
      { clues: ['EVENING', 'HEAD', 'SUN'], answer: 'DRESS' },
    ],
  },
  '2027-11-20': {
    triplets: [
      { clues: ['EAGLE', 'CUB', 'TALENT'], answer: 'SCOUT' },
      { clues: ['PLUM', 'COCONUT', 'PINE'], answer: 'TREE' },
      { clues: ['UP', 'DOWN', 'WORK'], answer: 'LOAD' },
    ],
  },
  '2027-11-21': {
    triplets: [
      { clues: ['SUBWAY', 'SPORTS', 'SIDE'], answer: 'CAR' },
      { clues: ['HORSE', 'HOUSE', 'DRAGON'], answer: 'FLY' },
      { clues: ['STAGE', 'BACK', 'HOUR'], answer: 'HAND' },
    ],
  },
  '2027-11-22': {
    triplets: [
      { clues: ['CAR', 'GENE', 'WHIRL'], answer: 'POOL' },
      { clues: ['BUS', 'TRUCK', 'FULL'], answer: 'STOP' },
      { clues: ['NIGHT', 'HIGH', 'BOARDING'], answer: 'SCHOOL' },
    ],
  },
  '2027-11-23': {
    triplets: [
      { clues: ['BRUSH', 'HEAT', 'SUN'], answer: 'STROKE' },
      { clues: ['GLASS', 'FISH', 'EAGLE'], answer: 'EYE' },
      { clues: ['COMIC', 'SKETCH', 'NOTE'], answer: 'BOOK' },
    ],
  },
  '2027-11-24': {
    triplets: [
      { clues: ['SKID', 'QUESTION', 'BIRTH'], answer: 'MARK' },
      { clues: ['LOVE', 'NEWS', 'COVER'], answer: 'LETTER' },
      { clues: ['BLUE', 'FOOT', 'PAW'], answer: 'PRINT' },
    ],
  },
  '2027-11-25': {
    triplets: [
      { clues: ['MIX', 'DUCT', 'TICKER'], answer: 'TAPE' },
      { clues: ['STONE', 'FORBIDDEN', 'KIWI'], answer: 'FRUIT' },
      { clues: ['BIRD', 'WHALE', 'NEIGHBORHOOD'], answer: 'WATCH' },
    ],
  },
  '2027-11-26': {
    triplets: [
      { clues: ['BACK', 'FANNY', 'ICE'], answer: 'PACK' },
      { clues: ['LAP', 'ROOF', 'TANK'], answer: 'TOP' },
      { clues: ['MOLE', 'DOWN', 'UP'], answer: 'HILL' },
    ],
  },
  '2027-11-27': {
    triplets: [
      { clues: ['CRACKER', 'GUN', 'OAK'], answer: 'BARREL' },
      { clues: ['WISH', 'BUCKET', 'BLACK'], answer: 'LIST' },
      { clues: ['HEAD', 'GRILL', 'CHESS'], answer: 'MASTER' },
    ],
  },
  '2027-11-28': {
    triplets: [
      { clues: ['HOUSE', 'KEG', 'HOLIDAY'], answer: 'PARTY' },
      { clues: ['COUNTRY', 'DIRT', 'OFF'], answer: 'ROAD' },
      { clues: ['TAKE', 'RUN', 'CAST'], answer: 'AWAY' },
    ],
  },
  '2027-11-29': {
    triplets: [
      { clues: ['CINNAMON', 'DICE', 'EGG'], answer: 'ROLL' },
      { clues: ['POKER', 'GAME', 'OPENING'], answer: 'NIGHT' },
      { clues: ['UNDER', 'OVER', 'SEASON'], answer: 'PASS' },
    ],
  },
  '2027-11-30': {
    triplets: [
      { clues: ['NAME', 'PRICE', 'FREEZE'], answer: 'TAG' },
      { clues: ['PAY', 'FIELD', 'WEEK'], answer: 'DAY' },
      { clues: ['COFFEE', 'BARBER', 'FLOWER'], answer: 'SHOP' },
    ],
  },
  '2027-12-01': {
    triplets: [
      { clues: ['BANK', 'WILD', 'BIRTHDAY'], answer: 'CARD' },
      { clues: ['BLOOD', 'CRASH', 'SCREEN'], answer: 'TEST' },
      { clues: ['HAIR', 'JAZZ', 'SWEAT'], answer: 'BAND' },
    ],
  },
  '2027-12-02': {
    triplets: [
      { clues: ['CHERRY', 'DIVE', 'TIME'], answer: 'BOMB' },
      { clues: ['PIXIE', 'GOLD', 'CHALK'], answer: 'DUST' },
      { clues: ['LUGGAGE', 'ROOF', 'SPICE'], answer: 'RACK' },
    ],
  },
  '2027-12-03': {
    triplets: [
      { clues: ['ROSE', 'BEER', 'ZEN'], answer: 'GARDEN' },
      { clues: ['SOFT', 'GLASS', 'HARD'], answer: 'WARE' },
      { clues: ['SIGN', 'SHOW', 'PLAY'], answer: 'OFF' },
    ],
  },
  '2027-12-04': {
    triplets: [
      { clues: ['BUZZ', 'CODE', 'CROSS'], answer: 'WORD' },
      { clues: ['EGG', 'NUT', 'OYSTER'], answer: 'SHELL' },
      { clues: ['TOOTH', 'HEAD', 'BACK'], answer: 'ACHE' },
    ],
  },
  '2027-12-05': {
    triplets: [
      { clues: ['FLOOR', 'PLACE', 'YOGA'], answer: 'MAT' },
      { clues: ['QUEEN', 'HONEY', 'BUMBLE'], answer: 'BEE' },
      { clues: ['BOWLING', 'RUNNING', 'TENNIS'], answer: 'SHOE' },
    ],
  },
  '2027-12-06': {
    triplets: [
      { clues: ['BIG', 'CANDY', 'CRAB'], answer: 'APPLE' },
      { clues: ['SUBWAY', 'FREIGHT', 'BULLET'], answer: 'TRAIN' },
      { clues: ['BELLY', 'SLOW', 'BREAK'], answer: 'DANCE' },
    ],
  },
  '2027-12-07': {
    triplets: [
      { clues: ['BITE', 'DOWN', 'POCKET'], answer: 'SIZE' },
      { clues: ['SHOP', 'BACK', 'TRASH'], answer: 'TALK' },
      { clues: ['WHITE', 'TUNA', 'BLOW'], answer: 'FISH' },
    ],
  },
  '2027-12-08': {
    triplets: [
      { clues: ['POTATO', 'FRUIT', 'EGG'], answer: 'SALAD' },
      { clues: ['SEA', 'BATH', 'TABLE'], answer: 'SALT' },
      { clues: ['GUITAR', 'VIOLIN', 'DRAW'], answer: 'STRING' },
    ],
  },
  '2027-12-09': {
    triplets: [
      { clues: ['FARM', 'WOOD', 'WONDER'], answer: 'LAND' },
      { clues: ['TEA', 'GYM', 'SCHOOL'], answer: 'BAG' },
      { clues: ['PLANT', 'COFFEE', 'HOT'], answer: 'POT' },
    ],
  },
  '2027-12-10': {
    triplets: [
      { clues: ['RING', 'LADY', 'FORE'], answer: 'FINGER' },
      { clues: ['BLACK', 'KEY', 'PEEP'], answer: 'HOLE' },
      { clues: ['OFF', 'BACK', 'DRUM'], answer: 'BEAT' },
    ],
  },
  '2027-12-11': {
    triplets: [
      { clues: ['BOX', 'PIZZA', 'WIRE'], answer: 'CUTTER' },
      { clues: ['CLOSE', 'HOUSE', 'CASTING'], answer: 'CALL' },
      { clues: ['KID', 'OVEN', 'RUBBER'], answer: 'GLOVE' },
    ],
  },
  '2027-12-12': {
    triplets: [
      { clues: ['VINE', 'FARM', 'GRAVE'], answer: 'YARD' },
      { clues: ['BOARD', 'CARD', 'HOME'], answer: 'GAME' },
      { clues: ['BRAIN', 'FLOWER', 'GIRL'], answer: 'POWER' },
    ],
  },
  '2027-12-13': {
    triplets: [
      { clues: ['BABY', 'DOG', 'FAST'], answer: 'FOOD' },
      { clues: ['TOM', 'SCHOOL', 'PAPER'], answer: 'BOY' },
      { clues: ['LOCK', 'SLOW', 'BREAK'], answer: 'DOWN' },
    ],
  },
  '2027-12-14': {
    triplets: [
      { clues: ['BANANA', 'CORN', 'FLAT'], answer: 'BREAD' },
      { clues: ['SEAT', 'TOOL', 'ASTEROID'], answer: 'BELT' },
      { clues: ['HEAD', 'CLOSET', 'BACK'], answer: 'SPACE' },
    ],
  },
  '2027-12-15': {
    triplets: [
      { clues: ['SHOCK', 'NEW', 'TIDAL'], answer: 'WAVE' },
      { clues: ['LOVE', 'FRONT', 'CAR'], answer: 'SEAT' },
      { clues: ['NIGHT', 'WATER', 'LAND'], answer: 'FALL' },
    ],
  },
  '2027-12-16': {
    triplets: [
      { clues: ['SIGN', 'LAMP', 'GUIDE'], answer: 'POST' },
      { clues: ['TABLE', 'SILVER', 'GREASY'], answer: 'SPOON' },
      { clues: ['UP', 'HOME', 'DOWN'], answer: 'TOWN' },
    ],
  },
  '2027-12-17': {
    triplets: [
      { clues: ['APPLE', 'CUTIE', 'CREAM'], answer: 'PIE' },
      { clues: ['SUPER', 'ROCK', 'POP'], answer: 'STAR' },
      { clues: ['RIGHT', 'HATCH', 'FREE'], answer: 'WAY' },
    ],
  },
  '2027-12-18': {
    triplets: [
      { clues: ['OFF', 'SKELETON', 'HOTEL'], answer: 'KEY' },
      { clues: ['ROPE', 'SUN', 'WIND'], answer: 'BURN' },
      { clues: ['DRIFT', 'FIRE', 'HARD'], answer: 'WOOD' },
    ],
  },
  '2027-12-19': {
    triplets: [
      { clues: ['JAW', 'FUNNY', 'FISH'], answer: 'BONE' },
      { clues: ['NIGHT', 'FIGHT', 'COUNTRY'], answer: 'CLUB' },
      { clues: ['MASTER', 'ECONOMY', 'GYM'], answer: 'CLASS' },
    ],
  },
  '2027-12-20': {
    triplets: [
      { clues: ['TYPE', 'CLOCK', 'BABY'], answer: 'FACE' },
      { clues: ['BULL', 'LONG', 'GREEN'], answer: 'HORN' },
      { clues: ['FULL', 'FEED', 'PLAY'], answer: 'BACK' },
    ],
  },
  '2027-12-21': {
    triplets: [
      { clues: ['FINGER', 'TOE', 'HANG'], answer: 'NAIL' },
      { clues: ['WET', 'BIRTHDAY', 'BODY'], answer: 'SUIT' },
      { clues: ['HARD', 'EYE', 'ROCK'], answer: 'CANDY' },
    ],
  },
  '2027-12-22': {
    triplets: [
      { clues: ['STEEL', 'PAPER', 'TREAD'], answer: 'MILL' },
      { clues: ['LUMBER', 'APPLE', 'BLACK'], answer: 'JACK' },
      { clues: ['SHOULDER', 'SKETCH', 'LILY'], answer: 'PAD' },
    ],
  },
  '2027-12-23': {
    triplets: [
      { clues: ['WILD', 'WALL', 'SUN'], answer: 'FLOWER' },
      { clues: ['BALANCING', 'DISAPPEARING', 'CIRCUS'], answer: 'ACT' },
      { clues: ['FLASH', 'PIN', 'NEEDLE'], answer: 'POINT' },
    ],
  },
  '2027-12-24': {
    triplets: [
      { clues: ['HOT', 'BONE', 'HAMMER'], answer: 'HEAD' },
      { clues: ['RAIN', 'UNDER', 'HOLY'], answer: 'WATER' },
      { clues: ['MONKEY', 'GRANOLA', 'SPACE'], answer: 'BAR' },
    ],
  },
  '2027-12-25': {
    triplets: [
      { clues: ['NAME', 'PIE', 'DINNER'], answer: 'PLATE' },
      { clues: ['SCRUB', 'AIR', 'HAIR'], answer: 'BRUSH' },
      { clues: ['BACK', 'POPPY', 'OUT'], answer: 'FIELD' },
    ],
  },
  '2027-12-26': {
    triplets: [
      { clues: ['GARBAGE', 'PICKUP', 'FOOD'], answer: 'TRUCK' },
      { clues: ['COAST', 'CROSSING', 'LIFE'], answer: 'GUARD' },
      { clues: ['PUSH', 'HAND', 'TAKE'], answer: 'OVER' },
    ],
  },
  '2027-12-27': {
    triplets: [
      { clues: ['SPACE', 'TRAIN', 'RADIO'], answer: 'STATION' },
      { clues: ['BALL', 'AMUSEMENT', 'STATE'], answer: 'PARK' },
      { clues: ['TONGUE', 'BOW', 'BLACK'], answer: 'TIE' },
    ],
  },
  '2027-12-28': {
    triplets: [
      { clues: ['MUG', 'BIG', 'PARTING'], answer: 'SHOT' },
      { clues: ['SAND', 'ICE', 'BALLOT'], answer: 'BOX' },
      { clues: ['STOCK', 'LUNCH', 'BATH'], answer: 'ROOM' },
    ],
  },
  '2027-12-29': {
    triplets: [
      { clues: ['DAY', 'POWER', 'GUILT'], answer: 'TRIP' },
      { clues: ['JEWEL', 'COURT', 'BASKET'], answer: 'CASE' },
      { clues: ['BED', 'FIRE', 'LAKE'], answer: 'SIDE' },
    ],
  },
  '2027-12-30': {
    triplets: [
      { clues: ['WORLD', 'EGG', 'SIPPY'], answer: 'CUP' },
      { clues: ['WALK', 'CHECK', 'CAVE'], answer: 'IN' },
      { clues: ['OUT', 'FRONT', 'BACK'], answer: 'DOOR' },
    ],
  },
  '2027-12-31': {
    triplets: [
      { clues: ['PAPER', 'HAIR', 'CLEAN'], answer: 'CUT' },
      { clues: ['BATTLE', 'PLAY', 'COFFEE'], answer: 'GROUND' },
      { clues: ['UNDER', 'TOP', 'CORN'], answer: 'DOG' },
    ],
  },
  '2028-01-01': {
    triplets: [
      { clues: ['BUSH', 'GUN', 'CANNON'], answer: 'FIRE' },
      { clues: ['PINE', 'BUTTER', 'WING'], answer: 'NUT' },
      { clues: ['TIDE', 'WAVE', 'SWIMMING'], answer: 'POOL' },
    ],
  },
  '2028-01-02': {
    triplets: [
      { clues: ['WALL', 'FLY', 'SAND'], answer: 'PAPER' },
      { clues: ['LOOK', 'LAY', 'WASH'], answer: 'OUT' },
      { clues: ['SPACE', 'WAR', 'AIR'], answer: 'SHIP' },
    ],
  },
  '2028-01-03': {
    triplets: [
      { clues: ['RAIN', 'MONEY', 'MATCH'], answer: 'MAKER' },
      { clues: ['THATCH', 'SHINGLE', 'RAISE'], answer: 'ROOF' },
      { clues: ['ICE', 'WIND', 'HAIL'], answer: 'STORM' },
    ],
  },
  '2028-01-04': {
    triplets: [
      { clues: ['WING', 'FRESH', 'WORK'], answer: 'MAN' },
      { clues: ['TIME', 'PERIODIC', 'TURN'], answer: 'TABLE' },
      { clues: ['GUM', 'SHOE', 'LEMON'], answer: 'TREE' },
    ],
  },
  '2028-01-05': {
    triplets: [
      { clues: ['BLACK', 'PINK', 'PRIVATE'], answer: 'EYE' },
      { clues: ['WATER', 'SWORD', 'FOOD'], answer: 'FIGHT' },
      { clues: ['CORAL', 'RATTLE', 'CORN'], answer: 'SNAKE' },
    ],
  },
  '2028-01-06': {
    triplets: [
      { clues: ['BOAT', 'TRUCK', 'CASE'], answer: 'LOAD' },
      { clues: ['NOSE', 'MOOD', 'WEDDING'], answer: 'RING' },
      { clues: ['SECOND', 'FIRST', 'UNDER'], answer: 'HAND' },
    ],
  },
  '2028-01-07': {
    triplets: [
      { clues: ['STOW', 'HIDE', 'GET'], answer: 'AWAY' },
      { clues: ['TURN', 'WINTER', 'TRENCH'], answer: 'COAT' },
      { clues: ['CASTLE', 'DRY', 'SEA'], answer: 'WALL' },
    ],
  },
  '2028-01-08': {
    triplets: [
      { clues: ['BUS', 'FORWARD', 'HALL'], answer: 'PASS' },
      { clues: ['SLEEPLESS', 'OVER', 'TWELFTH'], answer: 'NIGHT' },
      { clues: ['PASSION', 'JACK', 'GRAPE'], answer: 'FRUIT' },
    ],
  },
  '2028-01-09': {
    triplets: [
      { clues: ['SUN', 'BIRTH', 'GAME'], answer: 'DAY' },
      { clues: ['LIFE', 'DRAGON', 'BASS'], answer: 'BOAT' },
      { clues: ['BACK', 'BRICK', 'CROSS'], answer: 'ROAD' },
    ],
  },
  '2028-01-10': {
    triplets: [
      { clues: ['BELL', 'CONTROL', 'WATER'], answer: 'TOWER' },
      { clues: ['CAKE', 'BOARD', 'JAY'], answer: 'WALK' },
      { clues: ['SOFA', 'HOT', 'FLOWER'], answer: 'BED' },
    ],
  },
  '2028-01-11': {
    triplets: [
      { clues: ['BALANCE', 'CHEAT', 'FACT'], answer: 'SHEET' },
      { clues: ['DINNER', 'PIZZA', 'WEDDING'], answer: 'PARTY' },
      { clues: ['PAN', 'CUP', 'CHEESE'], answer: 'CAKE' },
    ],
  },
  '2028-01-12': {
    triplets: [
      { clues: ['HAND', 'POP', 'FLARE'], answer: 'GUN' },
      { clues: ['FIRE', 'HARD', 'BOWLING'], answer: 'BALL' },
      { clues: ['BACK', 'HEAD', 'FLOOR'], answer: 'BOARD' },
    ],
  },
  '2028-01-13': {
    triplets: [
      { clues: ['WINE', 'TOWEL', 'COAT'], answer: 'RACK' },
      { clues: ['TOM', 'WILD', 'COPY'], answer: 'CAT' },
      { clues: ['DAY', 'NIGHT', 'LUNCH'], answer: 'TIME' },
    ],
  },
  '2028-01-14': {
    triplets: [
      { clues: ['STOMACH', 'HEART', 'EAR'], answer: 'ACHE' },
      { clues: ['WHISTLE', 'PIT', 'DOOR'], answer: 'STOP' },
      { clues: ['GUEST', 'LAUNDRY', 'CHECK'], answer: 'LIST' },
    ],
  },
  '2028-01-15': {
    triplets: [
      { clues: ['STINK', 'SMOKE', 'BATH'], answer: 'BOMB' },
      { clues: ['WOOD', 'BODY', 'GIFT'], answer: 'SHOP' },
      { clues: ['BOARDING', 'BRICK', 'FIRE'], answer: 'HOUSE' },
    ],
  },
  '2028-01-16': {
    triplets: [
      { clues: ['STRESS', 'ROAD', 'TASTE'], answer: 'TEST' },
      { clues: ['SAFETY', 'HAIR', 'BOBBY'], answer: 'PIN' },
      { clues: ['SEA', 'PEANUT', 'COCONUT'], answer: 'SHELL' },
    ],
  },
  '2028-01-17': {
    triplets: [
      { clues: ['JITTER', 'BED', 'LOVE'], answer: 'BUG' },
      { clues: ['CUT', 'HAND', 'BRUSH'], answer: 'OFF' },
      { clues: ['LIME', 'TAIL', 'BACK'], answer: 'LIGHT' },
    ],
  },
  '2028-01-18': {
    triplets: [
      { clues: ['LOOKING', 'HOUR', 'FIBER'], answer: 'GLASS' },
      { clues: ['EAR', 'HEAD', 'CELL'], answer: 'PHONE' },
      { clues: ['GIFT', 'NOTE', 'SCRATCH'], answer: 'CARD' },
    ],
  },
  '2028-01-19': {
    triplets: [
      { clues: ['MASKING', 'RED', 'SCOTCH'], answer: 'TAPE' },
      { clues: ['CRASH', 'MAIN', 'DREAM'], answer: 'LAND' },
      { clues: ['BLACK', 'BLUE', 'JAIL'], answer: 'BIRD' },
    ],
  },
  '2028-01-20': {
    triplets: [
      { clues: ['PHONE', 'DOG', 'LASER'], answer: 'TAG' },
      { clues: ['JELLY', 'HONOR', 'LOBSTER'], answer: 'ROLL' },
      { clues: ['GYM', 'HORSE', 'DRESS'], answer: 'SHOE' },
    ],
  },
  '2028-01-21': {
    triplets: [
      { clues: ['BOOK', 'BENCH', 'CHECK'], answer: 'MARK' },
      { clues: ['CARPET', 'PUNCHING', 'TRASH'], answer: 'BAG' },
      { clues: ['SHAKE', 'STICK', 'LOCK'], answer: 'UP' },
    ],
  },
  '2028-01-22': {
    triplets: [
      { clues: ['POSTER', 'ALTAR', 'BELL'], answer: 'BOY' },
      { clues: ['BODY', 'ALARM', 'GRANDFATHER'], answer: 'CLOCK' },
      { clues: ['STOCK', 'TEA', 'FLOWER'], answer: 'POT' },
    ],
  },
  '2028-01-23': {
    triplets: [
      { clues: ['VIDEO', 'FAIR', 'END'], answer: 'GAME' },
      { clues: ['SWEAT', 'NIGHT', 'HAIR'], answer: 'SHIRT' },
      { clues: ['SUN', 'PARTY', 'TOP'], answer: 'HAT' },
    ],
  },
  '2028-01-24': {
    triplets: [
      { clues: ['WELCOME', 'BATH', 'DOOR'], answer: 'MAT' },
      { clues: ['FAIRY', 'STAR', 'MOON'], answer: 'DUST' },
      { clues: ['NEWS', 'TAXI', 'HEAD'], answer: 'STAND' },
    ],
  },
  '2028-01-25': {
    triplets: [
      { clues: ['ONION', 'ALPHABET', 'CHICKEN'], answer: 'SOUP' },
      { clues: ['PHONE', 'LAST', 'ROLL'], answer: 'CALL' },
      { clues: ['AFTER', 'OLD', 'FINISHING'], answer: 'SCHOOL' },
    ],
  },
  '2028-01-26': {
    triplets: [
      { clues: ['BREW', 'STATION', 'RING'], answer: 'MASTER' },
      { clues: ['CAT', 'ANGEL', 'JUNK'], answer: 'FOOD' },
      { clues: ['COOK', 'DESK', 'TABLE'], answer: 'TOP' },
    ],
  },
  '2028-01-27': {
    triplets: [
      { clues: ['FLAT', 'KITCHEN', 'SILVER'], answer: 'WARE' },
      { clues: ['KOALA', 'GUMMY', 'GRIZZLY'], answer: 'BEAR' },
      { clues: ['BACK', 'HOT', 'BOX'], answer: 'SEAT' },
    ],
  },
  '2028-01-28': {
    triplets: [
      { clues: ['KITE', 'SHOE', 'HEART'], answer: 'STRING' },
      { clues: ['TAKE', 'SHOW', 'SUN'], answer: 'DOWN' },
      { clues: ['BOY', 'WRIST', 'GIRL'], answer: 'BAND' },
    ],
  },
  '2028-01-29': {
    triplets: [
      { clues: ['MOON', 'ACID', 'PUNK'], answer: 'ROCK' },
      { clues: ['FIRE', 'MAY', 'BUTTER'], answer: 'FLY' },
      { clues: ['OUT', 'COFFEE', 'SPRING'], answer: 'BREAK' },
    ],
  },
  '2028-01-30': {
    triplets: [
      { clues: ['WHIPPED', 'ICE', 'SHAVING'], answer: 'CREAM' },
      { clues: ['ARM', 'COTTON', 'EAR'], answer: 'CANDY' },
      { clues: ['DEEP', 'AIR', 'OUTER'], answer: 'SPACE' },
    ],
  },
  '2028-01-31': {
    triplets: [
      { clues: ['SHELL', 'SWORD', 'ANGEL'], answer: 'FISH' },
      { clues: ['TRACK', 'LAW', 'JUMP'], answer: 'SUIT' },
      { clues: ['SNOW', 'RAIN', 'PIT'], answer: 'FALL' },
    ],
  },
  '2028-02-01': {
    triplets: [
      { clues: ['BARE', 'BIG', 'CLUB'], answer: 'FOOT' },
      { clues: ['RAT', 'HORSE', 'ARMS'], answer: 'RACE' },
      { clues: ['SHOWER', 'NIGHT', 'SWIM'], answer: 'CAP' },
    ],
  },
  '2028-02-02': {
    triplets: [
      { clues: ['HAND', 'GUITAR', 'TOOTH'], answer: 'PICK' },
      { clues: ['KIDNEY', 'GREEN', 'COFFEE'], answer: 'BEAN' },
      { clues: ['GARDEN', 'WATER', 'TAIL'], answer: 'GATE' },
    ],
  },
  '2028-02-03': {
    triplets: [
      { clues: ['ART', 'MIDDLE', 'BUSINESS'], answer: 'CLASS' },
      { clues: ['RAIN', 'BACK', 'LEMON'], answer: 'DROP' },
      { clues: ['OVER', 'AIR', 'WAR'], answer: 'HEAD' },
    ],
  },
  '2028-02-04': {
    triplets: [
      { clues: ['BODY', 'MOUTH', 'MUD'], answer: 'GUARD' },
      { clues: ['OFFICE', 'HIGH', 'DECK'], answer: 'CHAIR' },
      { clues: ['SUMMER', 'DAY', 'SPACE'], answer: 'CAMP' },
    ],
  },
  '2028-02-05': {
    triplets: [
      { clues: ['FREE', 'SCISSOR', 'DROP'], answer: 'KICK' },
      { clues: ['SKATE', 'WATER', 'CAR'], answer: 'PARK' },
      { clues: ['CROSS', 'DIVE', 'SIDE'], answer: 'BAR' },
    ],
  },
  '2028-02-06': {
    triplets: [
      { clues: ['MIND', 'DRUM', 'TRAIN'], answer: 'SET' },
      { clues: ['TOOTH', 'NAIL', 'BACK'], answer: 'BRUSH' },
      { clues: ['FULL', 'HONEY', 'HALF'], answer: 'MOON' },
    ],
  },
  '2028-02-07': {
    triplets: [
      { clues: ['BIRD', 'MUD', 'SUN'], answer: 'BATH' },
      { clues: ['HOT', 'SOY', 'CHEESE'], answer: 'SAUCE' },
      { clues: ['DARK', 'WORK', 'ROCKING'], answer: 'HORSE' },
    ],
  },
  '2028-02-08': {
    triplets: [
      { clues: ['TAP', 'BARN', 'SQUARE'], answer: 'DANCE' },
      { clues: ['HARD', 'FLASH', 'OVER'], answer: 'DRIVE' },
      { clues: ['COFFEE', 'PAPER', 'TEA'], answer: 'CUP' },
    ],
  },
  '2028-02-09': {
    triplets: [
      { clues: ['CAMP', 'FAIR', 'UNDER'], answer: 'GROUND' },
      { clues: ['GHOST', 'CROSS', 'MID'], answer: 'TOWN' },
      { clues: ['WHITE', 'BACK', 'MOUTH'], answer: 'WASH' },
    ],
  },
  '2028-02-10': {
    triplets: [
      { clues: ['COMPUTER', 'MICRO', 'POTATO'], answer: 'CHIP' },
      { clues: ['SIT', 'PLUG', 'DROP'], answer: 'IN' },
      { clues: ['HOME', 'SCHOOL', 'BOARD'], answer: 'ROOM' },
    ],
  },
  '2028-02-11': {
    triplets: [
      { clues: ['GAS', 'FISH', 'THINK'], answer: 'TANK' },
      { clues: ['TRAIN', 'SCRAP', 'JUNK'], answer: 'YARD' },
      { clues: ['HALL', 'WATER', 'SUB'], answer: 'WAY' },
    ],
  },
  '2028-02-12': {
    triplets: [
      { clues: ['BOOK', 'CANDY', 'SUPER'], answer: 'STORE' },
      { clues: ['BEAT', 'SOAP', 'JUICE'], answer: 'BOX' },
      { clues: ['WHITE', 'BACK', 'BATH'], answer: 'WATER' },
    ],
  },
  '2028-02-13': {
    triplets: [
      { clues: ['GOLD', 'LOOSE', 'TEA'], answer: 'LEAF' },
      { clues: ['FLOW', 'SEATING', 'FLIP'], answer: 'CHART' },
      { clues: ['SCHOOL', 'COVER', 'PAPER'], answer: 'GIRL' },
    ],
  },
  '2028-02-14': {
    triplets: [
      { clues: ['BANK', 'TRICK', 'CHEAP'], answer: 'SHOT' },
      { clues: ['CARD', 'CUP', 'PLACE'], answer: 'HOLDER' },
      { clues: ['CARROT', 'JOY', 'FISH'], answer: 'STICK' },
    ],
  },
  '2028-02-15': {
    triplets: [
      { clues: ['HORSE', 'SOLAR', 'STAR'], answer: 'POWER' },
      { clues: ['ROCKET', 'STEAM', 'BATTLE'], answer: 'SHIP' },
      { clues: ['FORCE', 'CORN', 'WHEAT'], answer: 'FIELD' },
    ],
  },
  '2028-02-16': {
    triplets: [
      { clues: ['SNAKE', 'MOSQUITO', 'FROST'], answer: 'BITE' },
      { clues: ['SADDLE', 'PICNIC', 'SECURITY'], answer: 'BLANKET' },
      { clues: ['SWEET', 'KETTLE', 'BABY'], answer: 'CORN' },
    ],
  },
  '2028-02-17': {
    triplets: [
      { clues: ['FIST', 'DOG', 'PRIZE'], answer: 'FIGHT' },
      { clues: ['STORY', 'SONG', 'GUIDE'], answer: 'BOOK' },
      { clues: ['BACK', 'CENTER', 'KANGAROO'], answer: 'COURT' },
    ],
  },
  '2028-02-18': {
    triplets: [
      { clues: ['COLOR', 'FERRIS', 'WAGON'], answer: 'WHEEL' },
      { clues: ['UNDER', 'RAIN', 'LAB'], answer: 'COAT' },
      { clues: ['OCEAN', 'RIVER', 'WATER'], answer: 'FRONT' },
    ],
  },
  '2028-02-19': {
    triplets: [
      { clues: ['FAIR', 'HORSE', 'TRIPLE'], answer: 'PLAY' },
      { clues: ['BOOBY', 'BEAR', 'LOBSTER'], answer: 'TRAP' },
      { clues: ['HOME', 'OVER', 'FUN'], answer: 'RUN' },
    ],
  },
  '2028-02-20': {
    triplets: [
      { clues: ['PUNCH', 'NOODLE', 'FISH'], answer: 'BOWL' },
      { clues: ['FOREST', 'GRASS', 'CROSS'], answer: 'FIRE' },
      { clues: ['UP', 'HILL', 'DOWN'], answer: 'SIDE' },
    ],
  },
  '2028-02-21': {
    triplets: [
      { clues: ['BOOK', 'EARTH', 'RING'], answer: 'WORM' },
      { clues: ['DEAD', 'HEAD', 'SKY'], answer: 'LINE' },
      { clues: ['GRAND', 'FOSTER', 'STEP'], answer: 'CHILD' },
    ],
  },
  '2028-02-22': {
    triplets: [
      { clues: ['CRUDE', 'OLIVE', 'MOTOR'], answer: 'OIL' },
      { clues: ['FOOT', 'DRAW', 'RAINBOW'], answer: 'BRIDGE' },
      { clues: ['GUITAR', 'GLASSES', 'NUT'], answer: 'CASE' },
    ],
  },
  '2028-02-23': {
    triplets: [
      { clues: ['SECOND', 'TAIL', 'WHIRL'], answer: 'WIND' },
      { clues: ['HAIR', 'SAFETY', 'BUTTERFLY'], answer: 'NET' },
      { clues: ['SMALL', 'FINGER', 'THUMB'], answer: 'PRINT' },
    ],
  },
  '2028-02-24': {
    triplets: [
      { clues: ['MORSE', 'SECRET', 'ZIP'], answer: 'CODE' },
      { clues: ['KETTLE', 'EAR', 'STEEL'], answer: 'DRUM' },
      { clues: ['CONVEYOR', 'COTTON', 'GREEN'], answer: 'BELT' },
    ],
  },
  '2028-02-25': {
    triplets: [
      { clues: ['TIE', 'ROLLING', 'KING'], answer: 'PIN' },
      { clues: ['GARAGE', 'CELLAR', 'TRAP'], answer: 'DOOR' },
      { clues: ['MATCH', 'GUN', 'CHECK'], answer: 'POINT' },
    ],
  },
  '2028-02-26': {
    triplets: [
      { clues: ['BUNGEE', 'TRIPLE', 'BROAD'], answer: 'JUMP' },
      { clues: ['BUTTON', 'PIGEON', 'LOOP'], answer: 'HOLE' },
      { clues: ['PONY', 'COAT', 'FISH'], answer: 'TAIL' },
    ],
  },
  '2028-02-27': {
    triplets: [
      { clues: ['LAUNDRY', 'GIFT', 'WASTE'], answer: 'BASKET' },
      { clues: ['JINGLE', 'DUMB', 'DOOR'], answer: 'BELL' },
      { clues: ['ROPE', 'BACK', 'PORCH'], answer: 'SWING' },
    ],
  },
  '2028-02-28': {
    triplets: [
      { clues: ['SNAIL', 'VOICE', 'AIR'], answer: 'MAIL' },
      { clues: ['STRING', 'GRILLED', 'CREAM'], answer: 'CHEESE' },
      { clues: ['DRAW', 'OUT', 'SET'], answer: 'BACK' },
    ],
  },
  '2028-02-29': {
    triplets: [
      { clues: ['SHOT', 'MACHINE', 'SQUIRT'], answer: 'GUN' },
      { clues: ['CAR', 'FOG', 'FRENCH'], answer: 'HORN' },
      { clues: ['GRAVE', 'HAIL', 'SAND'], answer: 'STONE' },
    ],
  },
  '2028-03-01': {
    triplets: [
      { clues: ['BLOOD', 'PIGGY', 'FOOD'], answer: 'BANK' },
      { clues: ['FOLK', 'THEME', 'TORCH'], answer: 'SONG' },
      { clues: ['SPRING', 'TOILET', 'DRUM'], answer: 'ROLL' },
    ],
  },
  '2028-03-02': {
    triplets: [
      { clues: ['BUZZ', 'JIG', 'CHAIN'], answer: 'SAW' },
      { clues: ['RAZOR', 'HEART', 'SIDE'], answer: 'BURN' },
      { clues: ['BEE', 'GAME', 'TIME'], answer: 'KEEPER' },
    ],
  },
  '2028-03-03': {
    triplets: [
      { clues: ['WIND', 'ANIMAL', 'ANT'], answer: 'FARM' },
      { clues: ['RADIO', 'PUPPET', 'FLOOR'], answer: 'SHOW' },
      { clues: ['SCHOOL', 'CHECK', 'PLAY'], answer: 'MATE' },
    ],
  },
  '2028-03-04': {
    triplets: [
      { clues: ['MID', 'GROUNDHOG', 'SNOW'], answer: 'DAY' },
      { clues: ['WATER', 'TAIL', 'PEACE'], answer: 'PIPE' },
      { clues: ['WHITE', 'GARLIC', 'SODA'], answer: 'BREAD' },
    ],
  },
  '2028-03-05': {
    triplets: [
      { clues: ['NOODLE', 'TOMATO', 'PEA'], answer: 'SOUP' },
      { clues: ['ARCTIC', 'SILVER', 'SLY'], answer: 'FOX' },
      { clues: ['NEON', 'STAR', 'STOP'], answer: 'SIGN' },
    ],
  },
  '2028-03-06': {
    triplets: [
      { clues: ['BARB', 'HAY', 'HARD'], answer: 'WIRE' },
      { clues: ['FLY', 'SLEEP', 'CROSS'], answer: 'OVER' },
      { clues: ['CLOCK', 'PAPER', 'SCHOOL'], answer: 'WORK' },
    ],
  },
  '2028-03-07': {
    triplets: [
      { clues: ['DOUBLE', 'SECRET', 'ESTATE'], answer: 'AGENT' },
      { clues: ['PACK', 'MUSK', 'MALL'], answer: 'RAT' },
      { clues: ['BOMB', 'CLAM', 'TURTLE'], answer: 'SHELL' },
    ],
  },
  '2028-03-08': {
    triplets: [
      { clues: ['BOX', 'STOCK', 'STREET'], answer: 'CAR' },
      { clues: ['BANANA', 'POTATO', 'PIG'], answer: 'SKIN' },
      { clues: ['BACK', 'OFF', 'RACE'], answer: 'TRACK' },
    ],
  },
  '2028-03-09': {
    triplets: [
      { clues: ['CLASSIC', 'BED', 'HARD'], answer: 'ROCK' },
      { clues: ['STEAK', 'PALETTE', 'JACK'], answer: 'KNIFE' },
      { clues: ['LUCKY', 'DAY', 'LUNCH'], answer: 'BREAK' },
    ],
  },
  '2028-03-10': {
    triplets: [
      { clues: ['SUN', 'SOUR', 'BUTTER'], answer: 'CREAM' },
      { clues: ['FINGER', 'FISH', 'PLANT'], answer: 'FOOD' },
      { clues: ['CROCK', 'LOBSTER', 'MELTING'], answer: 'POT' },
    ],
  },
  '2028-03-11': {
    triplets: [
      { clues: ['DIAMOND', 'EAR', 'ONION'], answer: 'RING' },
      { clues: ['DECK', 'RIGHT', 'FREE'], answer: 'HAND' },
      { clues: ['SCRATCH', 'NOTE', 'TOUCH'], answer: 'PAD' },
    ],
  },
  '2028-03-12': {
    triplets: [
      { clues: ['RABBIT', 'LEAD', 'FLAT'], answer: 'FOOT' },
      { clues: ['RELAY', 'SACK', 'BOAT'], answer: 'RACE' },
      { clues: ['SPACE', 'SLEEP', 'CROSS'], answer: 'WALK' },
    ],
  },
  '2028-03-13': {
    triplets: [
      { clues: ['FLOOD', 'CASTLE', 'STARTING'], answer: 'GATE' },
      { clues: ['ICE', 'DRAFT', 'CHERRY'], answer: 'PICK' },
      { clues: ['BAKED', 'JELLY', 'STRING'], answer: 'BEAN' },
    ],
  },
  '2028-03-14': {
    triplets: [
      { clues: ['NAME', 'GUM', 'DEW'], answer: 'DROP' },
      { clues: ['KILLER', 'BUSY', 'SPELLING'], answer: 'BEE' },
      { clues: ['NIGHT', 'POCKET', 'SMART'], answer: 'WATCH' },
    ],
  },
  '2028-03-15': {
    triplets: [
      { clues: ['BASE', 'BOOT', 'BAND'], answer: 'CAMP' },
      { clues: ['SAND', 'BRAIN', 'DUST'], answer: 'STORM' },
      { clues: ['KICK', 'CAST', 'TAKE'], answer: 'OFF' },
    ],
  },
  '2028-03-16': {
    triplets: [
      { clues: ['CORNER', 'SIDE', 'HIGH'], answer: 'KICK' },
      { clues: ['GROUND', 'DANCE', 'FACTORY'], answer: 'FLOOR' },
      { clues: ['WATER', 'SEA', 'FEATHER'], answer: 'BED' },
    ],
  },
  '2028-03-17': {
    triplets: [
      { clues: ['SUN', 'BOX', 'SWING'], answer: 'SET' },
      { clues: ['BLUE', 'HARVEST', 'NEW'], answer: 'MOON' },
      { clues: ['BLOCK', 'TEA', 'POOL'], answer: 'PARTY' },
    ],
  },
  '2028-03-18': {
    triplets: [
      { clues: ['SPONGE', 'BUBBLE', 'STEAM'], answer: 'BATH' },
      { clues: ['APPLE', 'SECRET', 'TOMATO'], answer: 'SAUCE' },
      { clues: ['ARM', 'WHEEL', 'ROCKING'], answer: 'CHAIR' },
    ],
  },
  '2028-03-19': {
    triplets: [
      { clues: ['THUMB', 'TEST', 'CATTLE'], answer: 'DRIVE' },
      { clues: ['ANCHOR', 'CAVE', 'CHAIR'], answer: 'MAN' },
      { clues: ['OVER', 'HOME', 'HEART'], answer: 'LAND' },
    ],
  },
  '2028-03-20': {
    triplets: [
      { clues: ['BRAIN', 'HOG', 'CAR'], answer: 'WASH' },
      { clues: ['CHARLEY', 'DRAFT', 'SAW'], answer: 'HORSE' },
      { clues: ['SHOT', 'SPY', 'CHAMPAGNE'], answer: 'GLASS' },
    ],
  },
  '2028-03-21': {
    triplets: [
      { clues: ['POKER', 'BLUE', 'CHOCOLATE'], answer: 'CHIP' },
      { clues: ['PEG', 'BLACK', 'WASH'], answer: 'BOARD' },
      { clues: ['SUN', 'CHAT', 'BACK'], answer: 'ROOM' },
    ],
  },
  '2028-03-22': {
    triplets: [
      { clues: ['FUEL', 'SEPTIC', 'SHARK'], answer: 'TANK' },
      { clues: ['RAIN', 'LINE', 'SALSA'], answer: 'DANCE' },
      { clues: ['HIDING', 'WORK', 'FIRE'], answer: 'PLACE' },
    ],
  },
  '2028-03-23': {
    triplets: [
      { clues: ['HARD', 'BUCKET', 'COWBOY'], answer: 'HAT' },
      { clues: ['COUNT', 'MARK', 'SHAKE'], answer: 'DOWN' },
      { clues: ['GOLF', 'HAND', 'FEED'], answer: 'BAG' },
    ],
  },
  '2028-03-24': {
    triplets: [
      { clues: ['PIE', 'BAR', 'STAR'], answer: 'CHART' },
      { clues: ['COW', 'FLOWER', 'VALLEY'], answer: 'GIRL' },
      { clues: ['BAY', 'FIG', 'MAPLE'], answer: 'LEAF' },
    ],
  },
  '2028-03-25': {
    triplets: [
      { clues: ['POT', 'RECORD', 'TICKET'], answer: 'HOLDER' },
      { clues: ['TEDDY', 'POLAR', 'BROWN'], answer: 'BEAR' },
      { clues: ['BANK', 'BLUE', 'FOOT'], answer: 'NOTE' },
    ],
  },
  '2028-03-26': {
    triplets: [
      { clues: ['ICED', 'SWEET', 'HERBAL'], answer: 'TEA' },
      { clues: ['OUT', 'GATE', 'GOAL'], answer: 'POST' },
      { clues: ['WATER', 'BEAUTY', 'LAND'], answer: 'MARK' },
    ],
  },
  '2028-03-27': {
    triplets: [
      { clues: ['WILD', 'AFTER', 'STILL'], answer: 'LIFE' },
      { clues: ['COUNTY', 'CRAFT', 'STATE'], answer: 'FAIR' },
      { clues: ['POP', 'PEPPER', 'CANDY'], answer: 'CORN' },
    ],
  },
  '2028-03-28': {
    triplets: [
      { clues: ['FLEA', 'BUG', 'SOUND'], answer: 'BITE' },
      { clues: ['WIND', 'RUMOR', 'SAW'], answer: 'MILL' },
      { clues: ['CAR', 'UNION', 'FLAP'], answer: 'JACK' },
    ],
  },
  '2028-03-29': {
    triplets: [
      { clues: ['COCONUT', 'WHOLE', 'OAT'], answer: 'MILK' },
      { clues: ['MOVIE', 'NORTH', 'GUEST'], answer: 'STAR' },
      { clues: ['BOWL', 'BUZZ', 'COLD'], answer: 'CUT' },
    ],
  },
  '2028-03-30': {
    triplets: [
      { clues: ['EASTER', 'GOOSE', 'NEST'], answer: 'EGG' },
      { clues: ['TEST', 'SKI', 'DRY'], answer: 'RUN' },
      { clues: ['WORD', 'SWORD', 'SCREEN'], answer: 'PLAY' },
    ],
  },
  '2028-03-31': {
    triplets: [
      { clues: ['MASTER', 'CENTER', 'SHOW'], answer: 'PIECE' },
      { clues: ['DUST', 'SALAD', 'SOUP'], answer: 'BOWL' },
      { clues: ['ROOM', 'HOUSE', 'LOW'], answer: 'KEY' },
    ],
  },
};

export default puzzles;
