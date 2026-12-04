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
      { clues: ['LIFE', 'BAD', 'COLD'], answer: 'BLOOD' },
      { clues: ['SUGAR', 'CAR', 'GATE'], answer: 'CRASH' },
      { clues: ['SUN', 'TOUCH', 'WIND'], answer: 'SCREEN' },
    ],
    knot: 'TEST',
  },
  '2026-12-06': {
    triplets: [
      { clues: ['FUNERAL', 'FOSTER', 'NURSING'], answer: 'HOME' },
      { clues: ['BED', 'OUT', 'FLAG'], answer: 'POST' },
      { clues: ['MONEY', 'MATCH', 'BREAD'], answer: 'BOX' },
    ],
    knot: 'OFFICE',
  },
  '2026-12-07': {
    triplets: [
      { clues: ['ZIP', 'BAR', 'DRESS'], answer: 'CODE' },
      { clues: ['ROOM', 'OFF', 'HOUSE'], answer: 'KEY' },
      { clues: ['BUS', 'UNDER', 'FORWARD'], answer: 'PASS' },
    ],
    knot: 'WORD',
  },
  '2026-12-08': {
    triplets: [
      { clues: ['STAR', 'MOON', 'GOLD'], answer: 'DUST' },
      { clues: ['PIN', 'SOFA', 'AIR'], answer: 'CUSHION' },
      { clues: ['FRONT', 'BACK', 'LOVE'], answer: 'SEAT' },
    ],
    knot: 'COVER',
  },
  '2026-12-09': {
    triplets: [
      { clues: ['STREET', 'NEUTRAL', 'BLIND'], answer: 'CORNER' },
      { clues: ['GUM', 'NAME', 'LEMON'], answer: 'DROP' },
      { clues: ['OUT', 'LAKE', 'SEA'], answer: 'SIDE' },
    ],
    knot: 'KICK',
  },
  '2026-12-10': {
    triplets: [
      { clues: ['WHEAT', 'BLUE', 'CRAB'], answer: 'GRASS' },
      { clues: ['HAND', 'NAIL', 'RAY'], answer: 'GUN' },
      { clues: ['BAND', 'DAY', 'SUMMER'], answer: 'CAMP' },
    ],
    knot: 'FIRE',
  },
  '2026-12-11': {
    triplets: [
      { clues: ['SPARE', 'FLAT', 'SNOW'], answer: 'TIRE' },
      { clues: ['JUMP', 'TIGHT', 'VELVET'], answer: 'ROPE' },
      { clues: ['BACK', 'FRONT', 'SUN'], answer: 'PORCH' },
    ],
    knot: 'SWING',
  },
  '2026-12-12': {
    triplets: [
      { clues: ['TOFFEE', 'CANDY', 'PINE'], answer: 'APPLE' },
      { clues: ['WHIPPED', 'COLD', 'BUTTER'], answer: 'CREAM' },
      { clues: ['FLOWER', 'LOBSTER', 'HOT'], answer: 'POT' },
    ],
    knot: 'PIE',
  },
  '2026-12-13': {
    triplets: [
      { clues: ['RICE', 'BLOOD', 'BREAD'], answer: 'PUDDING' },
      { clues: ['BLACK', 'ICED', 'INSTANT'], answer: 'COFFEE' },
      { clues: ['HIGH', 'HERBAL', 'GREEN'], answer: 'TEA' },
    ],
    knot: 'CUP',
  },
  '2026-12-14': {
    triplets: [
      { clues: ['EASTER', 'PICNIC', 'LAUNDRY'], answer: 'BASKET' },
      { clues: ['FLOOR', 'ROAD', 'GAME'], answer: 'SHOW' },
      { clues: ['AIR', 'WAR', 'PIN'], answer: 'HEAD' },
    ],
    knot: 'CASE',
  },
  '2026-12-15': {
    triplets: [
      { clues: ['POWER', 'SPIDER', 'FACE'], answer: 'PLANT' },
      { clues: ['SNOW', 'GUARDIAN', 'FALLEN'], answer: 'ANGEL' },
      { clues: ['FISH', 'RING', 'BUTTER'], answer: 'FINGER' },
    ],
    knot: 'FOOD',
  },
  '2026-12-16': {
    triplets: [
      { clues: ['SUCKER', 'HOLE', 'FRUIT'], answer: 'PUNCH' },
      { clues: ['EVER', 'FOREST', 'SEA'], answer: 'GREEN' },
      { clues: ['DATA', 'RIVER', 'PIGGY'], answer: 'BANK' },
    ],
    knot: 'CARD',
  },
  '2026-12-17': {
    triplets: [
      { clues: ['FILM', 'SUPER', 'LUCKY'], answer: 'STAR' },
      { clues: ['JOB', 'BUILDING', 'WEB'], answer: 'SITE' },
      { clues: ['HIGH', 'BACK', 'MAIN'], answer: 'STREET' },
    ],
    knot: 'MAP',
  },
  '2026-12-18': {
    triplets: [
      { clues: ['OIL', 'RAIN', 'OAK'], answer: 'BARREL' },
      { clues: ['DEVILED', 'GOOSE', 'ROTTEN'], answer: 'EGG' },
      { clues: ['HOT', 'BOX', 'HAND'], answer: 'SPRING' },
    ],
    knot: 'ROLL',
  },
  '2026-12-19': {
    triplets: [
      { clues: ['AIR', 'PICK', 'SHIRT'], answer: 'POCKET' },
      { clues: ['SNAKE', 'BUG', 'FLEA'], answer: 'BITE' },
      { clues: ['DRAMA', 'SNOW', 'ICE'], answer: 'QUEEN' },
    ],
    knot: 'SIZE',
  },
  '2026-12-20': {
    triplets: [
      { clues: ['CHAMPAGNE', 'MOP', 'RUST'], answer: 'BUCKET' },
      { clues: ['REALITY', 'DOUBLE', 'BODY'], answer: 'CHECK' },
      { clues: ['HORSE', 'WORD', 'TRIPLE'], answer: 'PLAY' },
    ],
    knot: 'LIST',
  },
  '2026-12-21': {
    triplets: [
      { clues: ['ROCKET', 'PIRATE', 'STEAM'], answer: 'SHIP' },
      { clues: ['DREAM', 'HOME', 'TAG'], answer: 'TEAM' },
      { clues: ['GREEN', 'BACK', 'WASH'], answer: 'ROOM' },
    ],
    knot: 'MATE',
  },
  '2026-12-22': {
    triplets: [
      { clues: ['MID', 'LABOR', 'GAME'], answer: 'DAY' },
      { clues: ['COUNTRY', 'HIGH', 'OFF'], answer: 'ROAD' },
      { clues: ['OUT', 'AIR', 'POPPY'], answer: 'FIELD' },
    ],
    knot: 'TRIP',
  },
  '2026-12-23': {
    triplets: [
      { clues: ['FORBIDDEN', 'JACK', 'DRIED'], answer: 'FRUIT' },
      { clues: ['SHEA', 'PEANUT', 'APPLE'], answer: 'BUTTER' },
      { clues: ['CROSS', 'SPACE', 'CROW'], answer: 'BAR' },
    ],
    knot: 'FLY',
  },
  '2026-12-24': {
    triplets: [
      { clues: ['CREAM', 'GRILLED', 'STRING'], answer: 'CHEESE' },
      { clues: ['SOAP', 'SIDE', 'DEEP'], answer: 'DISH' },
      { clues: ['WHITE', 'BACK', 'EYE'], answer: 'WASH' },
    ],
    knot: 'CLOTH',
  },
  '2026-12-25': {
    triplets: [
      { clues: ['CENTER', 'SHOW', 'PUZZLE'], answer: 'PIECE' },
      { clues: ['TAIL', 'WISH', 'COLLAR'], answer: 'BONE' },
      { clues: ['PEPPER', 'BABY', 'SWEET'], answer: 'CORN' },
    ],
    knot: 'MEAL',
  },
  '2026-12-26': {
    triplets: [
      { clues: ['CUBE', 'SQUARE', 'TAP'], answer: 'ROOT' },
      { clues: ['UP', 'FIRST', 'OVER'], answer: 'DRAFT' },
      { clues: ['AIR', 'SPACE', 'WATER'], answer: 'CRAFT' },
    ],
    knot: 'BEER',
  },
  '2026-12-27': {
    triplets: [
      { clues: ['TRASH', 'GARBAGE', 'TUNA'], answer: 'CAN' },
      { clues: ['COVER', 'LOVE', 'CHAIN'], answer: 'LETTER' },
      { clues: ['EVIL', 'FISH', 'BLACK'], answer: 'EYE' },
    ],
    knot: 'OPENER',
  },
  '2026-12-28': {
    triplets: [
      { clues: ['HIGH', 'BUNGEE', 'LONG'], answer: 'JUMP' },
      { clues: ['BLUE', 'CHOCOLATE', 'POKER'], answer: 'CHIP' },
      { clues: ['COAT', 'LEFT', 'RIGHT'], answer: 'HOOK' },
    ],
    knot: 'SHOT',
  },
  '2026-12-29': {
    triplets: [
      { clues: ['FLOWER', 'BRAIN', 'FOSTER'], answer: 'CHILD' },
      { clues: ['SCHOOL', 'ALTAR', 'PAPER'], answer: 'BOY' },
      { clues: ['DEN', 'GRAND', 'STEP'], answer: 'MOTHER' },
    ],
    knot: 'HOOD',
  },
  '2026-12-30': {
    triplets: [
      { clues: ['PUSH', 'MOUNTAIN', 'TRAIL'], answer: 'BIKE' },
      { clues: ['PALM', 'RED', 'WHITE'], answer: 'WINE' },
      { clues: ['BEACH', 'TEA', 'BATH'], answer: 'TOWEL' },
    ],
    knot: 'RACK',
  },
  '2026-12-31': {
    triplets: [
      { clues: ['PARTY', 'TOUR', 'CITY'], answer: 'BUS' },
      { clues: ['FIRE', 'GARBAGE', 'DUMP'], answer: 'TRUCK' },
      { clues: ['SNAKE', 'OLIVE', 'PEACH'], answer: 'PIT' },
    ],
    knot: 'STOP',
  },
  '2027-01-01': {
    triplets: [
      { clues: ['POINT', 'MOUTH', 'SHIN'], answer: 'GUARD' },
      { clues: ['MID', 'SLEEPLESS', 'GAME'], answer: 'NIGHT' },
      { clues: ['BACK', 'HIGH', 'SEARCH'], answer: 'LIGHT' },
    ],
    knot: 'DUTY',
  },
  '2027-01-02': {
    triplets: [
      { clues: ['LIP', 'FOOD', 'ROOM'], answer: 'SERVICE' },
      { clues: ['FOREST', 'CROSS', 'RAPID'], answer: 'FIRE' },
      { clues: ['GRAVY', 'STEAM', 'BULLET'], answer: 'TRAIN' },
    ],
    knot: 'STATION',
  },
  '2027-01-03': {
    triplets: [
      { clues: ['BOOK', 'WEEK', 'TAIL'], answer: 'END' },
      { clues: ['FLAME', 'COLD', 'TRADE'], answer: 'WAR' },
      { clues: ['GIRL', 'BOY', 'BEST'], answer: 'FRIEND' },
    ],
    knot: 'ZONE',
  },
  '2027-01-04': {
    triplets: [
      { clues: ['LOTTERY', 'PLANE', 'PARKING'], answer: 'TICKET' },
      { clues: ['GIFT', 'BIRTHDAY', 'HOLIDAY'], answer: 'CARD' },
      { clues: ['MEETING', 'MARKET', 'WORK'], answer: 'PLACE' },
    ],
    knot: 'HOLDER',
  },
  '2027-01-05': {
    triplets: [
      { clues: ['THUNDER', 'LIGHTNING', 'DEAD'], answer: 'BOLT' },
      { clues: ['HAY', 'LIVE', 'HARD'], answer: 'WIRE' },
      { clues: ['SMART', 'SUGAR', 'BUTTER'], answer: 'COOKIE' },
    ],
    knot: 'CUTTER',
  },
  '2027-01-06': {
    triplets: [
      { clues: ['HACK', 'SEE', 'JIG'], answer: 'SAW' },
      { clues: ['BELL', 'CAYENNE', 'GHOST'], answer: 'PEPPER' },
      { clues: ['SEA', 'BACK', 'UNDER'], answer: 'WATER' },
    ],
    knot: 'MILL',
  },
  '2027-01-07': {
    triplets: [
      { clues: ['CHERRY', 'MUD', 'MEAT'], answer: 'PIE' },
      { clues: ['SILK', 'BOOK', 'GLOW'], answer: 'WORM' },
      { clues: ['BELLY', 'POWER', 'HOT'], answer: 'BUTTON' },
    ],
    knot: 'HOLE',
  },
  '2027-01-08': {
    triplets: [
      { clues: ['BLACK', 'DRY', 'CRUSHED'], answer: 'ICE' },
      { clues: ['STEAM', 'TIRE', 'WAFFLE'], answer: 'IRON' },
      { clues: ['MILE', 'TOUCH', 'HEAD'], answer: 'STONE' },
    ],
    knot: 'AGE',
  },
  '2027-01-09': {
    triplets: [
      { clues: ['HAIR', 'BUG', 'PEPPER'], answer: 'SPRAY' },
      { clues: ['TYPE', 'POKER', 'GAME'], answer: 'FACE' },
      { clues: ['BABY', 'SNAKE', 'OLIVE'], answer: 'OIL' },
    ],
    knot: 'PAINT',
  },
  '2027-01-10': {
    triplets: [
      { clues: ['SALE', 'MARKET', 'LIST'], answer: 'PRICE' },
      { clues: ['STEEL', 'HAMMER', 'PIGEON'], answer: 'TOE' },
      { clues: ['DEEP', 'BRAIN', 'WAGE'], answer: 'FREEZE' },
    ],
    knot: 'TAG',
  },
  '2027-01-11': {
    triplets: [
      { clues: ['ANIMAL', 'FISH', 'SERVER'], answer: 'FARM' },
      { clues: ['RUSH', 'MAGIC', 'HAPPY'], answer: 'HOUR' },
      { clues: ['UP', 'BIRTH', 'DOWN'], answer: 'RIGHT' },
    ],
    knot: 'HAND',
  },
  '2027-01-12': {
    triplets: [
      { clues: ['POOL', 'MUSIC', 'DANCE'], answer: 'HALL' },
      { clues: ['WATER', 'FLOOD', 'TAIL'], answer: 'GATE' },
      { clues: ['BLIND', 'BACK', 'DARK'], answer: 'ALLEY' },
    ],
    knot: 'WAY',
  },
  '2027-01-13': {
    triplets: [
      { clues: ['LAMB', 'KARATE', 'PORK'], answer: 'CHOP' },
      { clues: ['TIME', 'SEWING', 'VENDING'], answer: 'MACHINE' },
      { clues: ['CHANNEL', 'COUCH', 'KITE'], answer: 'SURF' },
    ],
    knot: 'SHOP',
  },
  '2027-01-14': {
    triplets: [
      { clues: ['UNDER', 'FIRST', 'UPPER'], answer: 'HAND' },
      { clues: ['STAR', 'CALL', 'STREET'], answer: 'SIGN' },
      { clues: ['OUT', 'OVER', 'NEWS'], answer: 'CAST' },
    ],
    knot: 'OFF',
  },
  '2027-01-15': {
    triplets: [
      { clues: ['CLOTHES', 'LAPEL', 'SAFETY'], answer: 'PIN' },
      { clues: ['CALORIE', 'KITCHEN', 'BEAN'], answer: 'COUNTER' },
      { clues: ['BALL', 'WAITING', 'FAIR'], answer: 'GAME' },
    ],
    knot: 'POINT',
  },
  '2027-01-16': {
    triplets: [
      { clues: ['MILK', 'HAND', 'PROTEIN'], answer: 'SHAKE' },
      { clues: ['WITCH', 'JOB', 'TREASURE'], answer: 'HUNT' },
      { clues: ['OFF', 'BACK', 'HEART'], answer: 'BEAT' },
    ],
    knot: 'DOWN',
  },
  '2027-01-17': {
    triplets: [
      { clues: ['TRADE', 'SECOND', 'WOOD'], answer: 'WIND' },
      { clues: ['SCHOOL', 'GYM', 'BROWN'], answer: 'BAG' },
      { clues: ['FISH', 'DOVE', 'COAT'], answer: 'TAIL' },
    ],
    knot: 'PIPE',
  },
  '2027-01-18': {
    triplets: [
      { clues: ['CHICKEN', 'FRUIT', 'POTATO'], answer: 'SALAD' },
      { clues: ['ONION', 'PEA', 'ALPHABET'], answer: 'SOUP' },
      { clues: ['BLOW', 'WHITE', 'STAR'], answer: 'FISH' },
    ],
    knot: 'BOWL',
  },
  '2027-01-19': {
    triplets: [
      { clues: ['BIG', 'CAPITAL', 'INNER'], answer: 'CITY' },
      { clues: ['FAKE', 'GOOD', 'BAD'], answer: 'NEWS' },
      { clues: ['LAKE', 'RIVER', 'WARM'], answer: 'FRONT' },
    ],
    knot: 'DESK',
  },
  '2027-01-20': {
    triplets: [
      { clues: ['UNDER', 'HARD', 'BED'], answer: 'COVER' },
      { clues: ['DAIRY', 'MILK', 'SEA'], answer: 'COW' },
      { clues: ['SCRATCH', 'TOILET', 'NOTE'], answer: 'PAPER' },
    ],
    knot: 'GIRL',
  },
  '2027-01-21': {
    triplets: [
      { clues: ['BALANCING', 'DISAPPEARING', 'CLASS'], answer: 'ACT' },
      { clues: ['LUCKY', 'SPRING', 'LUNCH'], answer: 'BREAK' },
      { clues: ['BUZZ', 'HAIR', 'PAPER'], answer: 'CUT' },
    ],
    knot: 'OUT',
  },
  '2027-01-22': {
    triplets: [
      { clues: ['BUTTERFLY', 'PALETTE', 'BUTTER'], answer: 'KNIFE' },
      { clues: ['STREET', 'BABY', 'CAT'], answer: 'FOOD' },
      { clues: ['SERVICE', 'GUIDE', 'POLICE'], answer: 'DOG' },
    ],
    knot: 'FIGHT',
  },
  '2027-01-23': {
    triplets: [
      { clues: ['BIRD', 'MUD', 'STEAM'], answer: 'BATH' },
      { clues: ['POOL', 'ROUND', 'DINNER'], answer: 'TABLE' },
      { clues: ['MOON', 'SOFT', 'HARD'], answer: 'ROCK' },
    ],
    knot: 'SALT',
  },
  '2027-01-24': {
    triplets: [
      { clues: ['HORSESHOE', 'KING', 'BLUE'], answer: 'CRAB' },
      { clues: ['WHITE', 'WILD', 'STICKY'], answer: 'RICE' },
      { clues: ['DARK', 'MILK', 'HOT'], answer: 'CHOCOLATE' },
    ],
    knot: 'CAKE',
  },
  '2027-01-25': {
    triplets: [
      { clues: ['CAMP', 'LAKE', 'BUNK'], answer: 'BED' },
      { clues: ['FIRE', 'YARD', 'FORE'], answer: 'ARM' },
      { clues: ['BIG', 'CLUB', 'FLAT'], answer: 'FOOT' },
    ],
    knot: 'REST',
  },
  '2027-01-26': {
    triplets: [
      { clues: ['LAWN', 'ELECTRIC', 'EASY'], answer: 'CHAIR' },
      { clues: ['RIGHT', 'LEFT', 'BUFFALO'], answer: 'WING' },
      { clues: ['BLACK', 'AIR', 'FAN'], answer: 'MAIL' },
    ],
    knot: 'MAN',
  },
  '2027-01-27': {
    triplets: [
      { clues: ['BEACH', 'POWER', 'FIELD'], answer: 'HOUSE' },
      { clues: ['ENGINE', 'CHOPPING', 'SUN'], answer: 'BLOCK' },
      { clues: ['FRONT', 'BACK', 'HEAD'], answer: 'OFFICE' },
    ],
    knot: 'PARTY',
  },
  '2027-01-28': {
    triplets: [
      { clues: ['SWEET', 'CHICK', 'SNOW'], answer: 'PEA' },
      { clues: ['TANK', 'COUNTER', 'SPINNING'], answer: 'TOP' },
      { clues: ['SCIENCE', 'CRIME', 'COMPUTER'], answer: 'LAB' },
    ],
    knot: 'COAT',
  },
  '2027-01-29': {
    triplets: [
      { clues: ['WRESTLING', 'DIAMOND', 'BRASS'], answer: 'RING' },
      { clues: ['POLICE', 'GAS', 'SUBWAY'], answer: 'STATION' },
      { clues: ['GIRL', 'CUB', 'BOY'], answer: 'SCOUT' },
    ],
    knot: 'MASTER',
  },
  '2027-01-30': {
    triplets: [
      { clues: ['HOLD', 'SET', 'PICK'], answer: 'UP' },
      { clues: ['MARK', 'FACE', 'TAKE'], answer: 'DOWN' },
      { clues: ['VIOLIN', 'GUITAR', 'JEWEL'], answer: 'CASE' },
    ],
    knot: 'LOAD',
  },
  '2027-01-31': {
    triplets: [
      { clues: ['FANNY', 'BACK', 'WOLF'], answer: 'PACK' },
      { clues: ['WEDDING', 'DINNER', 'SEARCH'], answer: 'PARTY' },
      { clues: ['WEATHER', 'WATER', 'SPEECH'], answer: 'BALLOON' },
    ],
    knot: 'ANIMAL',
  },
  '2027-02-01': {
    triplets: [
      { clues: ['SCHOOL', 'VALLEY', 'FLOWER'], answer: 'GIRL' },
      { clues: ['POCKET', 'BLOOD', 'SEED'], answer: 'MONEY' },
      { clues: ['SMART', 'BIRD', 'NEIGHBORHOOD'], answer: 'WATCH' },
    ],
    knot: 'BAND',
  },
  '2027-02-02': {
    triplets: [
      { clues: ['DUE', 'BLIND', 'DOUBLE'], answer: 'DATE' },
      { clues: ['NAME', 'DOG', 'PHONE'], answer: 'TAG' },
      { clues: ['HALF', 'AFTER', 'NIGHT'], answer: 'LIFE' },
    ],
    knot: 'LINE',
  },
  '2027-02-03': {
    triplets: [
      { clues: ['BAD', 'AMERICAN', 'PIPE'], answer: 'DREAM' },
      { clues: ['STATE', 'WATER', 'SKATE'], answer: 'PARK' },
      { clues: ['PLY', 'SOFT', 'FIRE'], answer: 'WOOD' },
    ],
    knot: 'LAND',
  },
  '2027-02-04': {
    triplets: [
      { clues: ['STORM', 'SHOP', 'BAY'], answer: 'WINDOW' },
      { clues: ['FRONT', 'SCREEN', 'GARAGE'], answer: 'DOOR' },
      { clues: ['LUNCH', 'PLAY', 'FULL'], answer: 'TIME' },
    ],
    knot: 'FRAME',
  },
  '2027-02-05': {
    triplets: [
      { clues: ['BODY', 'OVER', 'HOUSE'], answer: 'WORK' },
      { clues: ['TAKE', 'CAST', 'TURN'], answer: 'OUT' },
      { clues: ['SEA', 'HOT', 'MOUNTAIN'], answer: 'AIR' },
    ],
    knot: 'FLOW',
  },
  '2027-02-06': {
    triplets: [
      { clues: ['FALL', 'TALK', 'PIGGY'], answer: 'BACK' },
      { clues: ['PORK', 'BEER', 'YELLOW'], answer: 'BELLY' },
      { clues: ['SWEET', 'WISDOM', 'BABY'], answer: 'TOOTH' },
    ],
    knot: 'ACHE',
  },
  '2027-02-07': {
    triplets: [
      { clues: ['MOBILE', 'FLIP', 'EAR'], answer: 'PHONE' },
      { clues: ['FIGHT', 'FOLK', 'TORCH'], answer: 'SONG' },
      { clues: ['BED', 'SHORT', 'BACK'], answer: 'STORY' },
    ],
    knot: 'BOOK',
  },
  '2027-02-08': {
    triplets: [
      { clues: ['CANOE', 'KAYAK', 'DOG'], answer: 'PADDLE' },
      { clues: ['PHONE', 'GAS', 'PLAY'], answer: 'BILL' },
      { clues: ['AIR', 'HOME', 'FAN'], answer: 'BASE' },
    ],
    knot: 'BOARD',
  },
  '2027-02-09': {
    triplets: [
      { clues: ['BOTTLE', 'RUBBER', 'TURTLE'], answer: 'NECK' },
      { clues: ['COWBOY', 'SKI', 'COMBAT'], answer: 'BOOT' },
      { clues: ['BALLET', 'BOWLING', 'TENNIS'], answer: 'SHOE' },
    ],
    knot: 'LACE',
  },
  '2027-02-10': {
    triplets: [
      { clues: ['WORD', 'CROSSWORD', 'JIGSAW'], answer: 'PUZZLE' },
      { clues: ['LETTER', 'DRILL', 'BENCH'], answer: 'PRESS' },
      { clues: ['TOMATO', 'LEMON', 'APPLE'], answer: 'JUICE' },
    ],
    knot: 'BOX',
  },
  '2027-02-11': {
    triplets: [
      { clues: ['MARBLE', 'FISH', 'CARROT'], answer: 'CAKE' },
      { clues: ['FULL', 'NEW', 'HALF'], answer: 'MOON' },
      { clues: ['OPEN', 'BACK', 'HEAD'], answer: 'SPACE' },
    ],
    knot: 'WALK',
  },
  '2027-02-12': {
    triplets: [
      { clues: ['SHEET', 'COUNTRY', 'FOLK'], answer: 'MUSIC' },
      { clues: ['SUN', 'BUCKET', 'PARTY'], answer: 'HAT' },
      { clues: ['WEDDING', 'SWEAT', 'BRASS'], answer: 'BAND' },
    ],
    knot: 'STAND',
  },
  '2027-02-13': {
    triplets: [
      { clues: ['NOTE', 'SKETCH', 'COOK'], answer: 'BOOK' },
      { clues: ['PIANO', 'WORK', 'WEIGHT'], answer: 'BENCH' },
      { clues: ['GRASS', 'HOME', 'OVER'], answer: 'LAND' },
    ],
    knot: 'MARK',
  },
  '2027-02-14': {
    triplets: [
      { clues: ['RECORD', 'CANDY', 'GENERAL'], answer: 'STORE' },
      { clues: ['COFFEE', 'PAWN', 'BEAUTY'], answer: 'SHOP' },
      { clues: ['WORKER', 'BUSY', 'QUEEN'], answer: 'BEE' },
    ],
    knot: 'KEEPER',
  },
  '2027-02-15': {
    triplets: [
      { clues: ['APPLE', 'UNION', 'LUMBER'], answer: 'JACK' },
      { clues: ['HOUSE', 'RUBBER', 'EGG'], answer: 'PLANT' },
      { clues: ['BLACK', 'ICED', 'SWEET'], answer: 'TEA' },
    ],
    knot: 'POT',
  },
  '2027-02-16': {
    triplets: [
      { clues: ['HIKING', 'PAPER', 'BIKE'], answer: 'TRAIL' },
      { clues: ['EASTER', 'NEST', 'POACHED'], answer: 'EGG' },
      { clues: ['TAKE', 'TURN', 'COMB'], answer: 'OVER' },
    ],
    knot: 'HEAD',
  },
  '2027-02-17': {
    triplets: [
      { clues: ['HORSE', 'RELAY', 'BOAT'], answer: 'RACE' },
      { clues: ['IN', 'ICE', 'SAND'], answer: 'BOX' },
      { clues: ['DOWN', 'UP', 'CLIFF'], answer: 'SIDE' },
    ],
    knot: 'CAR',
  },
  '2027-02-18': {
    triplets: [
      { clues: ['SCIENCE', 'CRAFT', 'JOB'], answer: 'FAIR' },
      { clues: ['FLAT', 'SILVER', 'SPLIT'], answer: 'SCREEN' },
      { clues: ['BRAIN', 'SOLAR', 'FIRE'], answer: 'POWER' },
    ],
    knot: 'PLAY',
  },
  '2027-02-19': {
    triplets: [
      { clues: ['SOCK', 'HAND', 'FINGER'], answer: 'PUPPET' },
      { clues: ['BABY', 'BACK', 'SWEET'], answer: 'TALK' },
      { clues: ['LAND', 'WATER', 'MUD'], answer: 'SLIDE' },
    ],
    knot: 'SHOW',
  },
  '2027-02-20': {
    triplets: [
      { clues: ['HOG', 'TONGUE', 'ZIP'], answer: 'TIE' },
      { clues: ['MORSE', 'SECRET', 'AREA'], answer: 'CODE' },
      { clues: ['RAW', 'BIG', 'PACKAGE'], answer: 'DEAL' },
    ],
    knot: 'BREAKER',
  },
  '2027-02-21': {
    triplets: [
      { clues: ['CHILI', 'BAKING', 'TALCUM'], answer: 'POWDER' },
      { clues: ['BOW', 'BOOT', 'FROG'], answer: 'LEG' },
      { clues: ['DEAD', 'HEAVY', 'LIGHT'], answer: 'WEIGHT' },
    ],
    knot: 'ROOM',
  },
  '2027-02-22': {
    triplets: [
      { clues: ['ROLE', 'PASSION', 'SWORD'], answer: 'PLAY' },
      { clues: ['RAIN', 'CROSS', 'SPOT'], answer: 'CHECK' },
      { clues: ['MASTER', 'WORKING', 'BUSINESS'], answer: 'CLASS' },
    ],
    knot: 'MATE',
  },
  '2027-02-23': {
    triplets: [
      { clues: ['BRICK', 'PAY', 'CASTLE'], answer: 'WALL' },
      { clues: ['CANDY', 'KETTLE', 'POP'], answer: 'CORN' },
      { clues: ['ALARM', 'DINNER', 'WEDDING'], answer: 'BELL' },
    ],
    knot: 'FLOWER',
  },
  '2027-02-24': {
    triplets: [
      { clues: ['HEAT', 'COUNTER', 'KITCHEN'], answer: 'SINK' },
      { clues: ['WEATHER', 'POLICE', 'FIRE'], answer: 'MAN' },
      { clues: ['SPACE', 'SEA', 'AIR'], answer: 'PORT' },
    ],
    knot: 'HOLE',
  },
  '2027-02-25': {
    triplets: [
      { clues: ['GLASS', 'PINK', 'EAGLE'], answer: 'EYE' },
      { clues: ['THIN', 'POTATO', 'BANANA'], answer: 'SKIN' },
      { clues: ['BLAST', 'TAKE', 'FACE'], answer: 'OFF' },
    ],
    knot: 'COLOR',
  },
  '2027-02-26': {
    triplets: [
      { clues: ['CYCLE', 'FLIGHT', 'FOOT'], answer: 'PATH' },
      { clues: ['HAND', 'TOWEL', 'GUARD'], answer: 'RAIL' },
      { clues: ['JAY', 'SLEEP', 'CROSS'], answer: 'WALK' },
    ],
    knot: 'WAY',
  },
  '2027-02-27': {
    triplets: [
      { clues: ['PINE', 'BRAZIL', 'CHEST'], answer: 'NUT' },
      { clues: ['DIET', 'CLUB', 'CREAM'], answer: 'SODA' },
      { clues: ['BRUSH', 'SURE', 'BACK'], answer: 'FIRE' },
    ],
    knot: 'CRACKER',
  },
  '2027-02-28': {
    triplets: [
      { clues: ['RICE', 'ICE', 'HOUSE'], answer: 'WINE' },
      { clues: ['DEEP', 'SKY', 'HIGH'], answer: 'DIVE' },
      { clues: ['ARM', 'EAR', 'ROCK'], answer: 'CANDY' },
    ],
    knot: 'BAR',
  },
  '2027-03-01': {
    triplets: [
      { clues: ['GOLF', 'HAIR', 'KNUCKLE'], answer: 'BALL' },
      { clues: ['STAPLE', 'POP', 'FLARE'], answer: 'GUN' },
      { clues: ['HEAD', 'NIGHT', 'TAXI'], answer: 'STAND' },
    ],
    knot: 'POINT',
  },
  '2027-03-02': {
    triplets: [
      { clues: ['GOOD', 'TWELFTH', 'LATE'], answer: 'NIGHT' },
      { clues: ['BELLY', 'LINE', 'SALSA'], answer: 'DANCE' },
      { clues: ['OUT', 'BY', 'IN'], answer: 'LAW' },
    ],
    knot: 'SCHOOL',
  },
  '2027-03-03': {
    triplets: [
      { clues: ['SUBWAY', 'WAGON', 'FREIGHT'], answer: 'TRAIN' },
      { clues: ['CHARTER', 'BOARDING', 'SUMMER'], answer: 'SCHOOL' },
      { clues: ['WAR', 'BATTLE', 'AIR'], answer: 'SHIP' },
    ],
    knot: 'YARD',
  },
  '2027-03-04': {
    triplets: [
      { clues: ['OFF', 'MAIN', 'SOUND'], answer: 'STAGE' },
      { clues: ['HOT', 'SWEET', 'BLIND'], answer: 'SPOT' },
      { clues: ['BACK', 'TRAFFIC', 'FULL'], answer: 'STOP' },
    ],
    knot: 'LIGHT',
  },
  '2027-03-05': {
    triplets: [
      { clues: ['CUTIE', 'PUMPKIN', 'PECAN'], answer: 'PIE' },
      { clues: ['SAND', 'JUICE', 'HANDLE'], answer: 'BAR' },
      { clues: ['SEA', 'NORTH', 'ROCK'], answer: 'STAR' },
    ],
    knot: 'CHART',
  },
  '2027-03-06': {
    triplets: [
      { clues: ['COCONUT', 'CRUDE', 'MOTOR'], answer: 'OIL' },
      { clues: ['DIAMOND', 'COAL', 'GOLD'], answer: 'MINE' },
      { clues: ['WORK', 'POLICE', 'AIR'], answer: 'FORCE' },
    ],
    knot: 'FIELD',
  },
  '2027-03-07': {
    triplets: [
      { clues: ['ROUGH', 'FINAL', 'BACK'], answer: 'DRAFT' },
      { clues: ['CHAIN', 'RIP', 'BUZZ'], answer: 'SAW' },
      { clues: ['CIVIL', 'TURF', 'PRICE'], answer: 'WAR' },
    ],
    knot: 'HORSE',
  },
  '2027-03-08': {
    triplets: [
      { clues: ['GARDEN', 'CASTLE', 'STARTING'], answer: 'GATE' },
      { clues: ['SNOW', 'ELECTRIC', 'PICKET'], answer: 'FENCE' },
      { clues: ['DESK', 'TABLE', 'LAVA'], answer: 'LAMP' },
    ],
    knot: 'POST',
  },
  '2027-03-09': {
    triplets: [
      { clues: ['MASTER', 'PIANO', 'HOTEL'], answer: 'KEY' },
      { clues: ['EXERCISE', 'MOTOR', 'DIRT'], answer: 'BIKE' },
      { clues: ['DOG', 'JUNK', 'FAST'], answer: 'FOOD' },
    ],
    knot: 'CHAIN',
  },
  '2027-03-10': {
    triplets: [
      { clues: ['SECOND', 'MOBILE', 'STARTER'], answer: 'HOME' },
      { clues: ['FLASH', 'NOTE', 'LIBRARY'], answer: 'CARD' },
      { clues: ['BACK', 'CHEESE', 'HEAD'], answer: 'BOARD' },
    ],
    knot: 'GAME',
  },
  '2027-03-11': {
    triplets: [
      { clues: ['BRICK', 'TOLL', 'CROSS'], answer: 'ROAD' },
      { clues: ['HOME', 'BEACH', 'OCEAN'], answer: 'FRONT' },
      { clues: ['KITCHEN', 'COFFEE', 'POKER'], answer: 'TABLE' },
    ],
    knot: 'RUNNER',
  },
  '2027-03-12': {
    triplets: [
      { clues: ['PITCH', 'TUNING', 'SALAD'], answer: 'FORK' },
      { clues: ['CLOCK', 'STRAIGHT', 'BABY'], answer: 'FACE' },
      { clues: ['ROCKING', 'DECK', 'OFFICE'], answer: 'CHAIR' },
    ],
    knot: 'LIFT',
  },
  '2027-03-13': {
    triplets: [
      { clues: ['FIGHT', 'GOLF', 'NIGHT'], answer: 'CLUB' },
      { clues: ['CHAMPAGNE', 'SHOT', 'STAINED'], answer: 'GLASS' },
      { clues: ['BACK', 'HIGH', 'CENTER'], answer: 'COURT' },
    ],
    knot: 'HOUSE',
  },
  '2027-03-14': {
    triplets: [
      { clues: ['COMMON', 'HEAD', 'CHEST'], answer: 'COLD' },
      { clues: ['SKELETON', 'FLIGHT', 'GROUND'], answer: 'CREW' },
      { clues: ['NOODLE', 'PUNCH', 'DUST'], answer: 'BOWL' },
    ],
    knot: 'CUT',
  },
  '2027-03-15': {
    triplets: [
      { clues: ['TOOTHPASTE', 'INNER', 'TEST'], answer: 'TUBE' },
      { clues: ['SHOE', 'MONEY', 'WILLOW'], answer: 'TREE' },
      { clues: ['MOLE', 'DOWN', 'UP'], answer: 'HILL' },
    ],
    knot: 'TOP',
  },
  '2027-03-16': {
    triplets: [
      { clues: ['SHELL', 'SWORD', 'TUNA'], answer: 'FISH' },
      { clues: ['SODA', 'WHITE', 'BANANA'], answer: 'BREAD' },
      { clues: ['BARN', 'BACK', 'FARM'], answer: 'YARD' },
    ],
    knot: 'STICK',
  },
  '2027-03-17': {
    triplets: [
      { clues: ['END', 'VIDEO', 'MIND'], answer: 'GAME' },
      { clues: ['FOREST', 'FACTORY', 'OCEAN'], answer: 'FLOOR' },
      { clues: ['HEAD', 'GRILL', 'CHESS'], answer: 'MASTER' },
    ],
    knot: 'PLAN',
  },
  '2027-03-18': {
    triplets: [
      { clues: ['GUARD', 'TOP', 'PUPPY'], answer: 'DOG' },
      { clues: ['NAVY', 'BABY', 'ELECTRIC'], answer: 'BLUE' },
      { clues: ['HAIR', 'UNDER', 'TEE'], answer: 'SHIRT' },
    ],
    knot: 'COLLAR',
  },
  '2027-03-19': {
    triplets: [
      { clues: ['TAR', 'FIRE', 'SAND'], answer: 'PIT' },
      { clues: ['TAP', 'RAIN', 'DEEP'], answer: 'WATER' },
      { clues: ['SLOW', 'COUNT', 'BREAK'], answer: 'DOWN' },
    ],
    knot: 'FALL',
  },
  '2027-03-20': {
    triplets: [
      { clues: ['RADIO', 'QUIZ', 'SIDE'], answer: 'SHOW' },
      { clues: ['LOVE', 'REAL', 'SHELF'], answer: 'LIFE' },
      { clues: ['SUMMER', 'BATH', 'SCHOOL'], answer: 'HOUSE' },
    ],
    knot: 'BOAT',
  },
  '2027-03-21': {
    triplets: [
      { clues: ['BUTTER', 'SATELLITE', 'PETRI'], answer: 'DISH' },
      { clues: ['GRAPH', 'WRAPPING', 'RICE'], answer: 'PAPER' },
      { clues: ['BACK', 'STAGE', 'SECOND'], answer: 'HAND' },
    ],
    knot: 'TOWEL',
  },
  '2027-03-22': {
    triplets: [
      { clues: ['JOY', 'BIKE', 'CAR'], answer: 'RIDE' },
      { clues: ['SUPER', 'BLACK', 'FISH'], answer: 'MARKET' },
      { clues: ['DAY', 'SHOW', 'TEA'], answer: 'TIME' },
    ],
    knot: 'SHARE',
  },
  '2027-03-23': {
    triplets: [
      { clues: ['PIG', 'LOBSTER', 'PONY'], answer: 'TAIL' },
      { clues: ['DESK', 'TABLE', 'COOK'], answer: 'TOP' },
      { clues: ['HALF', 'FULL', 'OUT'], answer: 'BACK' },
    ],
    knot: 'SPIN',
  },
  '2027-03-24': {
    triplets: [
      { clues: ['FLY', 'RAT', 'SAND'], answer: 'TRAP' },
      { clues: ['WALK', 'DROP', 'CAVE'], answer: 'IN' },
      { clues: ['ICE', 'SNOW', 'FIRE'], answer: 'STORM' },
    ],
    knot: 'DOOR',
  },
  '2027-03-25': {
    triplets: [
      { clues: ['CELLAR', 'CLOSET', 'BARN'], answer: 'DOOR' },
      { clues: ['BUBBLE', 'SUN', 'SPONGE'], answer: 'BATH' },
      { clues: ['HIDING', 'BIRTH', 'COMMON'], answer: 'PLACE' },
    ],
    knot: 'MAT',
  },
  '2027-03-26': {
    triplets: [
      { clues: ['BRIAR', 'NICOTINE', 'CABBAGE'], answer: 'PATCH' },
      { clues: ['PICTURE', 'BED', 'FREEZE'], answer: 'FRAME' },
      { clues: ['RUMOR', 'TREAD', 'STEEL'], answer: 'MILL' },
    ],
    knot: 'WORK',
  },
  '2027-03-27': {
    triplets: [
      { clues: ['MINT', 'LIME', 'OLIVE'], answer: 'GREEN' },
      { clues: ['RUNNING', 'GYM', 'DRESS'], answer: 'SHOE' },
      { clues: ['SPORTS', 'ELECTRIC', 'CABLE'], answer: 'CAR' },
    ],
    knot: 'HORN',
  },
  '2027-03-28': {
    triplets: [
      { clues: ['HOME', 'HAND', 'TAILOR'], answer: 'MADE' },
      { clues: ['PANCAKE', 'CAKE', 'TRAIL'], answer: 'MIX' },
      { clues: ['HEAD', 'ARM', 'AIR'], answer: 'LOCK' },
    ],
    knot: 'UP',
  },
  '2027-03-29': {
    triplets: [
      { clues: ['SITTING', 'LAME', 'RUBBER'], answer: 'DUCK' },
      { clues: ['GREASY', 'SILVER', 'SOUP'], answer: 'SPOON' },
      { clues: ['FOG', 'LONG', 'BULL'], answer: 'HORN' },
    ],
    knot: 'BILL',
  },
  '2027-03-30': {
    triplets: [
      { clues: ['NIGHT', 'MID', 'FRESH'], answer: 'AIR' },
      { clues: ['PIN', 'HUSH', 'PRIZE'], answer: 'MONEY' },
      { clues: ['JELLY', 'GREEN', 'COFFEE'], answer: 'BEAN' },
    ],
    knot: 'BAG',
  },
  '2027-03-31': {
    triplets: [
      { clues: ['SHINGLE', 'RAISE', 'TIN'], answer: 'ROOF' },
      { clues: ['WILD', 'DESERT', 'TEA'], answer: 'ROSE' },
      { clues: ['PUNK', 'CLASSIC', 'BED'], answer: 'ROCK' },
    ],
    knot: 'GARDEN',
  },
  '2027-04-01': {
    triplets: [
      { clues: ['PEACE', 'DRAIN', 'WATER'], answer: 'PIPE' },
      { clues: ['POOL', 'DANCE', 'COCKTAIL'], answer: 'PARTY' },
      { clues: ['DOWN', 'UP', 'TROUT'], answer: 'STREAM' },
    ],
    knot: 'LINE',
  },
  '2027-04-02': {
    triplets: [
      { clues: ['ROAD', 'CITY', 'STUMBLING'], answer: 'BLOCK' },
      { clues: ['CHEEK', 'BACK', 'JAW'], answer: 'BONE' },
      { clues: ['FEATHER', 'HOT', 'AIR'], answer: 'BED' },
    ],
    knot: 'HEAD',
  },
  '2027-04-03': {
    triplets: [
      { clues: ['SHORT', 'SMALL', 'CLIMATE'], answer: 'CHANGE' },
      { clues: ['DRUM', 'LOBSTER', 'BANK'], answer: 'ROLL' },
      { clues: ['HOUSE', 'DRAGON', 'FIRE'], answer: 'FLY' },
    ],
    knot: 'OVER',
  },
  '2027-04-04': {
    triplets: [
      { clues: ['LEAD', 'BARE', 'RABBIT'], answer: 'FOOT' },
      { clues: ['RING', 'OFF', 'COUNTRY'], answer: 'SIDE' },
      { clues: ['LAY', 'PULL', 'HAND'], answer: 'OVER' },
    ],
    knot: 'STEP',
  },
  '2027-04-05': {
    triplets: [
      { clues: ['BACK', 'MOOD', 'GOLF'], answer: 'SWING' },
      { clues: ['BASS', 'OIL', 'STEEL'], answer: 'DRUM' },
      { clues: ['MUSIC', 'BREAKER', 'HAT'], answer: 'BOX' },
    ],
    knot: 'SET',
  },
  '2027-04-06': {
    triplets: [
      { clues: ['GOOD', 'TRAFFIC', 'BAD'], answer: 'COP' },
      { clues: ['TIME', 'DEAD', 'DROP'], answer: 'ZONE' },
      { clues: ['NIGHT', 'SNOW', 'RAIN'], answer: 'FALL' },
    ],
    knot: 'OUT',
  },
  '2027-04-07': {
    triplets: [
      { clues: ['TOW', 'FOOD', 'PICKUP'], answer: 'TRUCK' },
      { clues: ['STEAM', 'GRAVY', 'MOTOR'], answer: 'BOAT' },
      { clues: ['BRICK', 'FOOT', 'SCHOOL'], answer: 'WORK' },
    ],
    knot: 'LOAD',
  },
  '2027-04-08': {
    triplets: [
      { clues: ['DIESEL', 'JET', 'SEARCH'], answer: 'ENGINE' },
      { clues: ['CROWD', 'REMOTE', 'DAMAGE'], answer: 'CONTROL' },
      { clues: ['WAIST', 'OVER', 'WINTER'], answer: 'COAT' },
    ],
    knot: 'ROOM',
  },
  '2027-04-09': {
    triplets: [
      { clues: ['DATA', 'SECOND', 'WHEEL'], answer: 'BASE' },
      { clues: ['CLOSET', 'DEEP', 'WHITE'], answer: 'SPACE' },
      { clues: ['ANKLE', 'SNOW', 'RAIN'], answer: 'BOOT' },
    ],
    knot: 'CAMP',
  },
  '2027-04-10': {
    triplets: [
      { clues: ['PEPPER', 'CROCK', 'COFFEE'], answer: 'POT' },
      { clues: ['ARCTIC', 'SILVER', 'DESERT'], answer: 'FOX' },
      { clues: ['HAT', 'BOWLING', 'HAIR'], answer: 'PIN' },
    ],
    knot: 'HOLE',
  },
  '2027-04-11': {
    triplets: [
      { clues: ['BEAR', 'SNAKE', 'PIG'], answer: 'SKIN' },
      { clues: ['OPENING', 'SUN', 'WEDDING'], answer: 'DAY' },
      { clues: ['STEP', 'GRAND', 'WILD'], answer: 'CHILD' },
    ],
    knot: 'CARE',
  },
  '2027-04-12': {
    triplets: [
      { clues: ['HARD', 'FLASH', 'THUMB'], answer: 'DRIVE' },
      { clues: ['TOOL', 'MONEY', 'GREEN'], answer: 'BELT' },
      { clues: ['TEST', 'OVER', 'HOME'], answer: 'RUN' },
    ],
    knot: 'WAY',
  },
  '2027-04-13': {
    triplets: [
      { clues: ['FAIRY', 'SAW', 'CHALK'], answer: 'DUST' },
      { clues: ['BIRTHDAY', 'COFFEE', 'SPONGE'], answer: 'CAKE' },
      { clues: ['HOT', 'CHEESE', 'SOY'], answer: 'SAUCE' },
    ],
    knot: 'PAN',
  },
  '2027-04-14': {
    triplets: [
      { clues: ['DOOR', 'DUMB', 'JINGLE'], answer: 'BELL' },
      { clues: ['BIOLOGICAL', 'SHOT', 'BODY'], answer: 'CLOCK' },
      { clues: ['POCKET', 'STOP', 'NIGHT'], answer: 'WATCH' },
    ],
    knot: 'TOWER',
  },
  '2027-04-15': {
    triplets: [
      { clues: ['PADDLE', 'TABLE', 'LAWN'], answer: 'TENNIS' },
      { clues: ['PRIVATE', 'RED', 'NAKED'], answer: 'EYE' },
      { clues: ['QUICK', 'CEASE', 'WILD'], answer: 'FIRE' },
    ],
    knot: 'BALL',
  },
  '2027-04-16': {
    triplets: [
      { clues: ['CELL', 'SMART', 'MICRO'], answer: 'PHONE' },
      { clues: ['TRACK', 'SNOW', 'SWIM'], answer: 'SUIT' },
      { clues: ['GUEST', 'PLAY', 'RULE'], answer: 'BOOK' },
    ],
    knot: 'CASE',
  },
  '2027-04-17': {
    triplets: [
      { clues: ['CAP', 'WATER', 'MACHINE'], answer: 'GUN' },
      { clues: ['SILK', 'SMOKE', 'HOME'], answer: 'SCREEN' },
      { clues: ['SAND', 'BLOOD', 'FOOD'], answer: 'BANK' },
    ],
    knot: 'SHOT',
  },
  '2027-04-18': {
    triplets: [
      { clues: ['RED', 'PUMPKIN', 'ARROW'], answer: 'HEAD' },
      { clues: ['WALL', 'EASY', 'SIDE'], answer: 'STREET' },
      { clues: ['HARVEST', 'BLUE', 'HONEY'], answer: 'MOON' },
    ],
    knot: 'LIGHT',
  },
  '2027-04-19': {
    triplets: [
      { clues: ['SUN', 'METEOR', 'BABY'], answer: 'SHOWER' },
      { clues: ['POKER', 'PROM', 'DATE'], answer: 'NIGHT' },
      { clues: ['THIN', 'SEA', 'PACK'], answer: 'ICE' },
    ],
    knot: 'CAP',
  },
  '2027-04-20': {
    triplets: [
      { clues: ['POP', 'MOVIE', 'SHOOTING'], answer: 'STAR' },
      { clues: ['THUNDER', 'STORM', 'DUST'], answer: 'CLOUD' },
      { clues: ['WHITE', 'STAKE', 'WASH'], answer: 'OUT' },
    ],
    knot: 'BURST',
  },
  '2027-04-21': {
    triplets: [
      { clues: ['CAR', 'SUGAR', 'PLANE'], answer: 'CRASH' },
      { clues: ['HOUSE', 'COMPUTER', 'FIELD'], answer: 'MOUSE' },
      { clues: ['FOOT', 'BLUE', 'LOVE'], answer: 'NOTE' },
    ],
    knot: 'PAD',
  },
  '2027-04-22': {
    triplets: [
      { clues: ['PAY', 'SOUND', 'BLANK'], answer: 'CHECK' },
      { clues: ['MESS', 'TOWN', 'CITY'], answer: 'HALL' },
      { clues: ['BED', 'GUIDE', 'OUT'], answer: 'POST' },
    ],
    knot: 'MARK',
  },
  '2027-04-23': {
    triplets: [
      { clues: ['BAR', 'SOURCE', 'ZIP'], answer: 'CODE' },
      { clues: ['SKELETON', 'SPARE', 'ENTER'], answer: 'KEY' },
      { clues: ['UNDER', 'OVER', 'MOUNTAIN'], answer: 'PASS' },
    ],
    knot: 'WORD',
  },
  '2027-04-24': {
    triplets: [
      { clues: ['PIN', 'AIR', 'WHOOPEE'], answer: 'CUSHION' },
      { clues: ['BOX', 'AISLE', 'HOT'], answer: 'SEAT' },
      { clues: ['PLAY', 'COFFEE', 'BACK'], answer: 'GROUND' },
    ],
    knot: 'COVER',
  },
  '2027-04-25': {
    triplets: [
      { clues: ['CAKE', 'FARM', 'KEG'], answer: 'STAND' },
      { clues: ['TOILET', 'PAINT', 'HAIR'], answer: 'BRUSH' },
      { clues: ['HIGH', 'FREE', 'SIDE'], answer: 'KICK' },
    ],
    knot: 'OFF',
  },
  '2027-04-26': {
    triplets: [
      { clues: ['SUCTION', 'SIPPY', 'MEASURING'], answer: 'CUP' },
      { clues: ['HOG', 'BRAIN', 'MOUTH'], answer: 'WASH' },
      { clues: ['MONEY', 'TIE', 'BINDER'], answer: 'CLIP' },
    ],
    knot: 'BOARD',
  },
  '2027-04-27': {
    triplets: [
      { clues: ['GOLD', 'MAPLE', 'BAY'], answer: 'LEAF' },
      { clues: ['TIN', 'PENNY', 'SLIDE'], answer: 'WHISTLE' },
      { clues: ['LOOKING', 'MAGNIFYING', 'WINE'], answer: 'GLASS' },
    ],
    knot: 'BLOWER',
  },
  '2027-04-28': {
    triplets: [
      { clues: ['FOSTER', 'FUNERAL', 'MOTOR'], answer: 'HOME' },
      { clues: ['HUMBLE', 'POT', 'APPLE'], answer: 'PIE' },
      { clues: ['FIRST', 'STAGE', 'CODE'], answer: 'NAME' },
    ],
    knot: 'PLATE',
  },
  '2027-04-29': {
    triplets: [
      { clues: ['BAND', 'STATION', 'CHUCK'], answer: 'WAGON' },
      { clues: ['FOOD', 'GOLF', 'SHOPPING'], answer: 'CART' },
      { clues: ['SPRING', 'BATH', 'HOLY'], answer: 'WATER' },
    ],
    knot: 'WHEEL',
  },
  '2027-04-30': {
    triplets: [
      { clues: ['SKIP', 'TOW', 'JUMP'], answer: 'ROPE' },
      { clues: ['BABY', 'DOOR', 'GOOSE'], answer: 'STEP' },
      { clues: ['JELLY', 'CAT', 'ANGEL'], answer: 'FISH' },
    ],
    knot: 'LADDER',
  },
  '2027-05-01': {
    triplets: [
      { clues: ['BALLPOINT', 'BULL', 'PLAY'], answer: 'PEN' },
      { clues: ['FLAT', 'CORN', 'GARLIC'], answer: 'BREAD' },
      { clues: ['BLACK', 'JUMPING', 'FLAP'], answer: 'JACK' },
    ],
    knot: 'KNIFE',
  },
  '2027-05-02': {
    triplets: [
      { clues: ['EAR', 'BIRTH', 'WATER'], answer: 'MARK' },
      { clues: ['CHIMNEY', 'HAY', 'SMOKE'], answer: 'STACK' },
      { clues: ['TIME', 'START', 'BEE'], answer: 'LINE' },
    ],
    knot: 'UP',
  },
  '2027-05-03': {
    triplets: [
      { clues: ['SCRAMBLED', 'BOILED', 'ROTTEN'], answer: 'EGG' },
      { clues: ['STINK', 'PHOTO', 'CHERRY'], answer: 'BOMB' },
      { clues: ['BUTTER', 'HAZEL', 'PEA'], answer: 'NUT' },
    ],
    knot: 'SHELL',
  },
  '2027-05-04': {
    triplets: [
      { clues: ['SNACK', 'SIDE', 'MONKEY'], answer: 'BAR' },
      { clues: ['OAT', 'WHOLE', 'CHOCOLATE'], answer: 'MILK' },
      { clues: ['OUT', 'FARM', 'LAKE'], answer: 'HOUSE' },
    ],
    knot: 'MAID',
  },
  '2027-05-05': {
    triplets: [
      { clues: ['ROYAL', 'ICE', 'SKY'], answer: 'BLUE' },
      { clues: ['FORE', 'FOAM', 'LADY'], answer: 'FINGER' },
      { clues: ['LONG', 'RANCH', 'FREE'], answer: 'HAND' },
    ],
    knot: 'PRINT',
  },
  '2027-05-06': {
    triplets: [
      { clues: ['POOL', 'CARD', 'LOAN'], answer: 'SHARK' },
      { clues: ['GARDEN', 'WATER', 'CORN'], answer: 'SNAKE' },
      { clues: ['LOVE', 'FIRE', 'BED'], answer: 'BUG' },
    ],
    knot: 'BITE',
  },
  '2027-05-07': {
    triplets: [
      { clues: ['GUITAR', 'HAND', 'TOOTH'], answer: 'PICK' },
      { clues: ['NIGHT', 'SWEAT', 'POLO'], answer: 'SHIRT' },
      { clues: ['CUT', 'PLAY', 'PAPER'], answer: 'BACK' },
    ],
    knot: 'POCKET',
  },
  '2027-05-08': {
    triplets: [
      { clues: ['COVER', 'HORROR', 'FAIRY'], answer: 'STORY' },
      { clues: ['SUN', 'SHUT', 'LOCK'], answer: 'DOWN' },
      { clues: ['BOX', 'OFF', 'HOT'], answer: 'SPRING' },
    ],
    knot: 'TIME',
  },
  '2027-05-09': {
    triplets: [
      { clues: ['KITE', 'APRON', 'HAM'], answer: 'STRING' },
      { clues: ['MOUNTAIN', 'NANNY', 'BILLY'], answer: 'GOAT' },
      { clues: ['ICE', 'SHAVING', 'SOUR'], answer: 'CREAM' },
    ],
    knot: 'CHEESE',
  },
  '2027-05-10': {
    triplets: [
      { clues: ['FLOWER', 'NUCLEAR', 'STAR'], answer: 'POWER' },
      { clues: ['FIRST', 'ECONOMY', 'UPPER'], answer: 'CLASS' },
      { clues: ['BATTLE', 'BACK', 'OUT'], answer: 'FIELD' },
    ],
    knot: 'TRIP',
  },
  '2027-05-11': {
    triplets: [
      { clues: ['HEAT', 'NEW', 'SHOCK'], answer: 'WAVE' },
      { clues: ['SUBWAY', 'POLICE', 'STOCK'], answer: 'CAR' },
      { clues: ['LOW', 'HIGH', 'RIP'], answer: 'TIDE' },
    ],
    knot: 'POOL',
  },
  '2027-05-12': {
    triplets: [
      { clues: ['PUTTING', 'VILLAGE', 'EVER'], answer: 'GREEN' },
      { clues: ['HOLE', 'SUCKER', 'RABBIT'], answer: 'PUNCH' },
      { clues: ['SUMMER', 'WINTER', 'BATH'], answer: 'TIME' },
    ],
    knot: 'CARD',
  },
  '2027-05-13': {
    triplets: [
      { clues: ['STAR', 'FLAG', 'GHOST'], answer: 'SHIP' },
      { clues: ['OLD', 'MIDDLE', 'FINISHING'], answer: 'SCHOOL' },
      { clues: ['COURT', 'STAFF', 'TROPHY'], answer: 'ROOM' },
    ],
    knot: 'MATE',
  },
  '2027-05-14': {
    triplets: [
      { clues: ['OPEN', 'DEAD', 'THIN'], answer: 'AIR' },
      { clues: ['BLACK', 'STOVE', 'HIGH'], answer: 'TOP' },
      { clues: ['WHIRL', 'TAIL', 'HEAD'], answer: 'WIND' },
    ],
    knot: 'SPEED',
  },
  '2027-05-15': {
    triplets: [
      { clues: ['COPY', 'OUT', 'ALL'], answer: 'RIGHT' },
      { clues: ['AMUSEMENT', 'DOG', 'TRAILER'], answer: 'PARK' },
      { clues: ['STATE', 'BOOK', 'COUNTY'], answer: 'FAIR' },
    ],
    knot: 'WAY',
  },
  '2027-05-16': {
    triplets: [
      { clues: ['SCHOOL', 'SHUTTLE', 'CITY'], answer: 'BUS' },
      { clues: ['CHERRY', 'SNAKE', 'OLIVE'], answer: 'PIT' },
      { clues: ['SLIDING', 'BACK', 'STAGE'], answer: 'DOOR' },
    ],
    knot: 'STOP',
  },
  '2027-05-17': {
    triplets: [
      { clues: ['PEG', 'TURKEY', 'LAST'], answer: 'LEG' },
      { clues: ['COVER', 'NEWS', 'LOVE'], answer: 'LETTER' },
      { clues: ['PARK', 'WORK', 'WEIGHT'], answer: 'BENCH' },
    ],
    knot: 'PRESS',
  },
  '2027-05-18': {
    triplets: [
      { clues: ['RAT', 'DRAG', 'SACK'], answer: 'RACE' },
      { clues: ['TIP', 'PEEL', 'RIP'], answer: 'OFF' },
      { clues: ['TOY', 'GRAVY', 'STEAM'], answer: 'TRAIN' },
    ],
    knot: 'TRACK',
  },
  '2027-05-19': {
    triplets: [
      { clues: ['GENE', 'WADING', 'SWIMMING'], answer: 'POOL' },
      { clues: ['MID', 'AIR', 'WATER'], answer: 'WAY' },
      { clues: ['OFF', 'BACK', 'HIGH'], answer: 'ROAD' },
    ],
    knot: 'SIDE',
  },
  '2027-05-20': {
    triplets: [
      { clues: ['LEAP', 'FISCAL', 'SCHOOL'], answer: 'YEAR' },
      { clues: ['STORE', 'FORE', 'COLD'], answer: 'FRONT' },
      { clues: ['SHIRT', 'FOX', 'COTTON'], answer: 'TAIL' },
    ],
    knot: 'END',
  },
  '2027-05-21': {
    triplets: [
      { clues: ['KIWI', 'STONE', 'DRAGON'], answer: 'FRUIT' },
      { clues: ['CASHEW', 'ALMOND', 'COCOA'], answer: 'BUTTER' },
      { clues: ['ROCKING', 'DARK', 'WORK'], answer: 'HORSE' },
    ],
    knot: 'FLY',
  },
  '2027-05-22': {
    triplets: [
      { clues: ['FIRE', 'MEETING', 'MARKET'], answer: 'PLACE' },
      { clues: ['SCORE', 'REPORT', 'BUSINESS'], answer: 'CARD' },
      { clues: ['RAFFLE', 'MEAL', 'SEASON'], answer: 'TICKET' },
    ],
    knot: 'HOLDER',
  },
  '2027-05-23': {
    triplets: [
      { clues: ['WINDOW', 'TOY', 'GLOVE'], answer: 'BOX' },
      { clues: ['SUGAR', 'TOUGH', 'FORTUNE'], answer: 'COOKIE' },
      { clues: ['HIGH', 'BARB', 'TRIP'], answer: 'WIRE' },
    ],
    knot: 'CUTTER',
  },
  '2027-05-24': {
    triplets: [
      { clues: ['STEAM', 'WAFFLE', 'CAST'], answer: 'IRON' },
      { clues: ['SAND', 'BIRTH', 'HAIL'], answer: 'STONE' },
      { clues: ['PARKING', 'WORK', 'AIR'], answer: 'SPACE' },
    ],
    knot: 'AGE',
  },
  '2027-05-25': {
    triplets: [
      { clues: ['ALLEY', 'FAT', 'SCAREDY'], answer: 'CAT' },
      { clues: ['PLASTER', 'DART', 'OUT'], answer: 'BOARD' },
      { clues: ['BED', 'BACK', 'IN'], answer: 'SIDE' },
    ],
    knot: 'WALK',
  },
  '2027-05-26': {
    triplets: [
      { clues: ['BRAIN', 'FLOWER', 'GOD'], answer: 'CHILD' },
      { clues: ['SCHOOL', 'PAPER', 'BUS'], answer: 'BOY' },
      { clues: ['STEP', 'FOUNDING', 'GRAND'], answer: 'FATHER' },
    ],
    knot: 'HOOD',
  },
  '2027-05-27': {
    triplets: [
      { clues: ['MOUTH', 'CHESS', 'MASTER'], answer: 'PIECE' },
      { clues: ['HAIR', 'FISH', 'SAFETY'], answer: 'NET' },
      { clues: ['MAIN', 'GOLF', 'CRASH'], answer: 'COURSE' },
    ],
    knot: 'WORK',
  },
  '2027-05-28': {
    triplets: [
      { clues: ['DOG', 'SANDAL', 'RED'], answer: 'WOOD' },
      { clues: ['FIRE', 'ROAD', 'WAX'], answer: 'WORK' },
      { clues: ['CHEESE', 'SHEET', 'HOT'], answer: 'CAKE' },
    ],
    knot: 'SHOP',
  },
  '2027-05-29': {
    triplets: [
      { clues: ['WAR', 'FINGER', 'OIL'], answer: 'PAINT' },
      { clues: ['GIFT', 'WASTE', 'BREAD'], answer: 'BASKET' },
      { clues: ['BOBBY', 'ROLLING', 'TIE'], answer: 'PIN' },
    ],
    knot: 'BALL',
  },
  '2027-05-30': {
    triplets: [
      { clues: ['BAD', 'LIFE', 'BLUE'], answer: 'BLOOD' },
      { clues: ['SKI', 'TRIPLE', 'BROAD'], answer: 'JUMP' },
      { clues: ['LEFT', 'CROCHET', 'RIGHT'], answer: 'HOOK' },
    ],
    knot: 'SHOT',
  },
  '2027-05-31': {
    triplets: [
      { clues: ['BEAN', 'KITCHEN', 'LUNCH'], answer: 'COUNTER' },
      { clues: ['TISSUE', 'TRACING', 'FLY'], answer: 'PAPER' },
      { clues: ['SLEEP', 'PASS', 'CROSS'], answer: 'OVER' },
    ],
    knot: 'WEIGHT',
  },
  '2027-06-01': {
    triplets: [
      { clues: ['CREAM', 'BAKING', 'DIET'], answer: 'SODA' },
      { clues: ['MILK', 'HOT', 'WHITE'], answer: 'CHOCOLATE' },
      { clues: ['BACK', 'COCONUT', 'SEA'], answer: 'WATER' },
    ],
    knot: 'FOUNTAIN',
  },
  '2027-06-02': {
    triplets: [
      { clues: ['CHECK', 'SIT', 'PLUG'], answer: 'IN' },
      { clues: ['COURT', 'BRIEF', 'TROPHY'], answer: 'CASE' },
      { clues: ['HAND', 'LOOK', 'COOK'], answer: 'OUT' },
    ],
    knot: 'LAW',
  },
  '2027-06-03': {
    triplets: [
      { clues: ['SICK', 'PICTURE', 'WEEK'], answer: 'DAY' },
      { clues: ['CANDLE', 'PRETZEL', 'SLAP'], answer: 'STICK' },
      { clues: ['MID', 'OPENING', 'MOVIE'], answer: 'NIGHT' },
    ],
    knot: 'SHIFT',
  },
  '2027-06-04': {
    triplets: [
      { clues: ['BROWN', 'FRIED', 'WHITE'], answer: 'RICE' },
      { clues: ['SHAVED', 'CRUSHED', 'DRY'], answer: 'ICE' },
      { clues: ['GATE', 'HAUNTED', 'BIRD'], answer: 'HOUSE' },
    ],
    knot: 'WINE',
  },
  '2027-06-05': {
    triplets: [
      { clues: ['TEXT', 'HAND', 'WORK'], answer: 'BOOK' },
      { clues: ['TWIN', 'SEA', 'WATER'], answer: 'BED' },
      { clues: ['STAR', 'PIXIE', 'GOLD'], answer: 'DUST' },
    ],
    knot: 'COVER',
  },
  '2027-06-06': {
    triplets: [
      { clues: ['CHAMPAGNE', 'RUST', 'ICE'], answer: 'BUCKET' },
      { clues: ['DOUBLE', 'WORD', 'FOUL'], answer: 'PLAY' },
      { clues: ['BACKGROUND', 'SECURITY', 'BODY'], answer: 'CHECK' },
    ],
    knot: 'LIST',
  },
  '2027-06-07': {
    triplets: [
      { clues: ['ARMY', 'STEAK', 'POCKET'], answer: 'KNIFE' },
      { clues: ['GUIDE', 'MAD', 'UNDER'], answer: 'DOG' },
      { clues: ['PLANT', 'CAT', 'ANGEL'], answer: 'FOOD' },
    ],
    knot: 'FIGHT',
  },
  '2027-06-08': {
    triplets: [
      { clues: ['FOOT', 'STEAM', 'MUD'], answer: 'BATH' },
      { clues: ['END', 'PERIODIC', 'TIME'], answer: 'TABLE' },
      { clues: ['HARD', 'SOFT', 'ACID'], answer: 'ROCK' },
    ],
    knot: 'SALT',
  },
  '2027-06-09': {
    triplets: [
      { clues: ['EARTH', 'INCH', 'RING'], answer: 'WORM' },
      { clues: ['PUSH', 'START', 'PANIC'], answer: 'BUTTON' },
      { clues: ['ROOM', 'HOUSE', 'CAR'], answer: 'KEY' },
    ],
    knot: 'HOLE',
  },
  '2027-06-10': {
    triplets: [
      { clues: ['KING', 'DOWN', 'QUEEN'], answer: 'SIZE' },
      { clues: ['HAND', 'UMBRELLA', 'GRAND'], answer: 'STAND' },
      { clues: ['EXIT', 'STREET', 'STAR'], answer: 'SIGN' },
    ],
    knot: 'UP',
  },
  '2027-06-11': {
    triplets: [
      { clues: ['RIGHT', 'CHICKEN', 'LEFT'], answer: 'WING' },
      { clues: ['FAN', 'JUNK', 'AIR'], answer: 'MAIL' },
      { clues: ['EASY', 'ARM', 'HIGH'], answer: 'CHAIR' },
    ],
    knot: 'MAN',
  },
  '2027-06-12': {
    triplets: [
      { clues: ['VEGETABLE', 'HERB', 'ZEN'], answer: 'GARDEN' },
      { clues: ['CINDER', 'ENGINE', 'SUN'], answer: 'BLOCK' },
      { clues: ['BACK', 'HEAD', 'BOX'], answer: 'OFFICE' },
    ],
    knot: 'PARTY',
  },
  '2027-06-13': {
    triplets: [
      { clues: ['MAN', 'ELEVENTH', 'ZERO'], answer: 'HOUR' },
      { clues: ['SLING', 'TRICK', 'SNAP'], answer: 'SHOT' },
      { clues: ['BLACK', 'FISH', 'SHUT'], answer: 'EYE' },
    ],
    knot: 'GLASS',
  },
  '2027-06-14': {
    triplets: [
      { clues: ['BRASS', 'WEDDING', 'TOE'], answer: 'RING' },
      { clues: ['POLICE', 'BUS', 'SERVICE'], answer: 'STATION' },
      { clues: ['BOY', 'EAGLE', 'GIRL'], answer: 'SCOUT' },
    ],
    knot: 'MASTER',
  },
  '2027-06-15': {
    triplets: [
      { clues: ['POTATO', 'TUNA', 'EGG'], answer: 'SALAD' },
      { clues: ['NOODLE', 'CHICKEN', 'TOMATO'], answer: 'SOUP' },
      { clues: ['GOLD', 'WHITE', 'STAR'], answer: 'FISH' },
    ],
    knot: 'BOWL',
  },
  '2027-06-16': {
    triplets: [
      { clues: ['KEG', 'HOLIDAY', 'TEA'], answer: 'PARTY' },
      { clues: ['JET', 'WOLF', 'SIX'], answer: 'PACK' },
      { clues: ['TRIAL', 'WEATHER', 'WATER'], answer: 'BALLOON' },
    ],
    knot: 'ANIMAL',
  },
  '2027-06-17': {
    triplets: [
      { clues: ['WRIST', 'BIRD', 'WHALE'], answer: 'WATCH' },
      { clues: ['FIRE', 'YARD', 'STRONG'], answer: 'ARM' },
      { clues: ['HOT', 'AIR', 'PIN'], answer: 'HEAD' },
    ],
    knot: 'BAND',
  },
  '2027-06-18': {
    triplets: [
      { clues: ['CREW', 'GOOSE', 'TURKEY'], answer: 'NECK' },
      { clues: ['TOE', 'LASER', 'PRICE'], answer: 'TAG' },
      { clues: ['PLAY', 'SPEED', 'DINNER'], answer: 'DATE' },
    ],
    knot: 'LINE',
  },
  '2027-06-19': {
    triplets: [
      { clues: ['EASTER', 'DEVILED', 'POACHED'], answer: 'EGG' },
      { clues: ['BRAIN', 'SOLAR', 'WILL'], answer: 'POWER' },
      { clues: ['GAME', 'ABOUT', 'POKER'], answer: 'FACE' },
    ],
    knot: 'PLANT',
  },
  '2027-06-20': {
    triplets: [
      { clues: ['COME', 'QUARTER', 'CALL'], answer: 'BACK' },
      { clues: ['SNARE', 'KETTLE', 'EAR'], answer: 'DRUM' },
      { clues: ['HAND', 'LIFT', 'CUT'], answer: 'OFF' },
    ],
    knot: 'BEAT',
  },
  '2027-06-21': {
    triplets: [
      { clues: ['STARTER', 'MOBILE', 'NURSING'], answer: 'HOME' },
      { clues: ['MARK', 'SHAKE', 'HUNT'], answer: 'DOWN' },
      { clues: ['LAY', 'LOOK', 'SHAPE'], answer: 'UP' },
    ],
    knot: 'TOWN',
  },
  '2027-06-22': {
    triplets: [
      { clues: ['SMOKE', 'CAR', 'BURGLAR'], answer: 'ALARM' },
      { clues: ['GRANOLA', 'CHOCOLATE', 'SALAD'], answer: 'BAR' },
      { clues: ['CASH', 'MILK', 'SEA'], answer: 'COW' },
    ],
    knot: 'BELL',
  },
  '2027-06-23': {
    triplets: [
      { clues: ['BREATHING', 'STORAGE', 'OFFICE'], answer: 'SPACE' },
      { clues: ['COLD', 'TRADE', 'WORLD'], answer: 'WAR' },
      { clues: ['GOD', 'DEN', 'GRAND'], answer: 'MOTHER' },
    ],
    knot: 'SHIP',
  },
  '2027-06-24': {
    triplets: [
      { clues: ['BEER', 'POT', 'YELLOW'], answer: 'BELLY' },
      { clues: ['ZIP', 'BREAD', 'UNDER'], answer: 'LINE' },
      { clues: ['COFFEE', 'HEART', 'OUT'], answer: 'BREAK' },
    ],
    knot: 'DANCE',
  },
  '2027-06-25': {
    triplets: [
      { clues: ['SUN', 'DRIP', 'BONE'], answer: 'DRY' },
      { clues: ['GRAVE', 'GEM', 'STEPPING'], answer: 'STONE' },
      { clues: ['RAPID', 'BACK', 'CAMP'], answer: 'FIRE' },
    ],
    knot: 'WALL',
  },
  '2027-06-26': {
    triplets: [
      { clues: ['CORN', 'OAT', 'PIECE'], answer: 'MEAL' },
      { clues: ['NIGHT', 'HALF', 'WILD'], answer: 'LIFE' },
      { clues: ['LOCK', 'TOUCH', 'WIND'], answer: 'SCREEN' },
    ],
    knot: 'TIME',
  },
  '2027-06-27': {
    triplets: [
      { clues: ['CHAIN', 'TOY', 'CORNER'], answer: 'STORE' },
      { clues: ['SCHOOL', 'FOOT', 'GYM'], answer: 'LOCKER' },
      { clues: ['ARM', 'BED', 'HEAD'], answer: 'REST' },
    ],
    knot: 'ROOM',
  },
  '2027-06-28': {
    triplets: [
      { clues: ['SEA', 'WINTER', 'FOREST'], answer: 'GREEN' },
      { clues: ['LUCKY', 'GOLD', 'GUEST'], answer: 'STAR' },
      { clues: ['BACK', 'SUN', 'SCREEN'], answer: 'PORCH' },
    ],
    knot: 'LIGHT',
  },
  '2027-06-29': {
    triplets: [
      { clues: ['LEMON', 'CRAB', 'WHEAT'], answer: 'GRASS' },
      { clues: ['ANT', 'WIND', 'DAIRY'], answer: 'FARM' },
      { clues: ['AMERICAN', 'FEVER', 'DAY'], answer: 'DREAM' },
    ],
    knot: 'LAND',
  },
  '2027-06-30': {
    triplets: [
      { clues: ['BAIT', 'SWEAT', 'CORNER'], answer: 'SHOP' },
      { clues: ['KILLER', 'HONEY', 'SPELLING'], answer: 'BEE' },
      { clues: ['FULL', 'PLAY', 'BED'], answer: 'TIME' },
    ],
    knot: 'KEEPER',
  },
  '2027-07-01': {
    triplets: [
      { clues: ['APPLE', 'UNION', 'CAR'], answer: 'JACK' },
      { clues: ['SPIDER', 'RUBBER', 'HOUSE'], answer: 'PLANT' },
      { clues: ['GREEN', 'HIGH', 'BLACK'], answer: 'TEA' },
    ],
    knot: 'POT',
  },
  '2027-07-02': {
    triplets: [
      { clues: ['SLIME', 'FOUL', 'MIRROR'], answer: 'BALL' },
      { clues: ['WHITE', 'SODA', 'MINERAL'], answer: 'WATER' },
      { clues: ['BOX', 'SPORTS', 'CABLE'], answer: 'CAR' },
    ],
    knot: 'PARK',
  },
  '2027-07-03': {
    triplets: [
      { clues: ['COUNTRY', 'DIRT', 'RAIL'], answer: 'ROAD' },
      { clues: ['STUDY', 'MUSIC', 'POOL'], answer: 'HALL' },
      { clues: ['OUT', 'REVOLVING', 'FRONT'], answer: 'DOOR' },
    ],
    knot: 'WAY',
  },
  '2027-07-04': {
    triplets: [
      { clues: ['CROSSING', 'BODY', 'SECURITY'], answer: 'GUARD' },
      { clues: ['DECK', 'UNDER', 'BACK'], answer: 'HAND' },
      { clues: ['TEA', 'BATH', 'DISH'], answer: 'TOWEL' },
    ],
    knot: 'RAIL',
  },
  '2027-07-05': {
    triplets: [
      { clues: ['SHADOW', 'HAND', 'FINGER'], answer: 'PUPPET' },
      { clues: ['PEP', 'SWEET', 'BABY'], answer: 'TALK' },
      { clues: ['ROCK', 'LAND', 'WATER'], answer: 'SLIDE' },
    ],
    knot: 'SHOW',
  },
  '2027-07-06': {
    triplets: [
      { clues: ['LIGHT', 'HEAVY', 'JURY'], answer: 'DUTY' },
      { clues: ['STRIKE', 'HOLD', 'DROP'], answer: 'OUT' },
      { clues: ['COFFEE', 'GUEST', 'PLAY'], answer: 'HOUSE' },
    ],
    knot: 'BOUND',
  },
  '2027-07-07': {
    triplets: [
      { clues: ['SLEEPING', 'SUGAR', 'BITTER'], answer: 'PILL' },
      { clues: ['GRAPE', 'APPLE', 'LEMON'], answer: 'JUICE' },
      { clues: ['AIR', 'RAIN', 'BACK'], answer: 'DROP' },
    ],
    knot: 'BOX',
  },
  '2027-07-08': {
    triplets: [
      { clues: ['MORSE', 'DRESS', 'SECRET'], answer: 'CODE' },
      { clues: ['BLACK', 'NECK', 'ZIP'], answer: 'TIE' },
      { clues: ['CROSS', 'NORTH', 'DOWN'], answer: 'WIND' },
    ],
    knot: 'BREAKER',
  },
  '2027-07-09': {
    triplets: [
      { clues: ['SEA', 'BRICK', 'CASTLE'], answer: 'WALL' },
      { clues: ['DINNER', 'BLUE', 'WEDDING'], answer: 'BELL' },
      { clues: ['SWEET', 'KETTLE', 'BABY'], answer: 'CORN' },
    ],
    knot: 'FLOWER',
  },
  '2027-07-10': {
    triplets: [
      { clues: ['BODY', 'WIND', 'CHANNEL'], answer: 'SURF' },
      { clues: ['POTATO', 'MICRO', 'COMPUTER'], answer: 'CHIP' },
      { clues: ['PHONE', 'DOLLAR', 'PLAY'], answer: 'BILL' },
    ],
    knot: 'BOARD',
  },
  '2027-07-11': {
    triplets: [
      { clues: ['CORAL', 'RATTLE', 'GRASS'], answer: 'SNAKE' },
      { clues: ['POLAR', 'GRIZZLY', 'GUMMY'], answer: 'BEAR' },
      { clues: ['BAKED', 'HOT', 'COUCH'], answer: 'POTATO' },
    ],
    knot: 'SKIN',
  },
  '2027-07-12': {
    triplets: [
      { clues: ['GRAPE', 'PASSION', 'STAR'], answer: 'FRUIT' },
      { clues: ['KING', 'HERMIT', 'SAND'], answer: 'CRAB' },
      { clues: ['PAPER', 'TEA', 'PUDDING'], answer: 'CUP' },
    ],
    knot: 'CAKE',
  },
  '2027-07-13': {
    triplets: [
      { clues: ['CAMP', 'FAIR', 'BATTLE'], answer: 'GROUND' },
      { clues: ['STOP', 'ALARM', 'GRANDFATHER'], answer: 'CLOCK' },
      { clues: ['CENTER', 'WHEAT', 'CORN'], answer: 'FIELD' },
    ],
    knot: 'WORK',
  },
  '2027-07-14': {
    triplets: [
      { clues: ['GOAL', 'SIGN', 'FLAG'], answer: 'POST' },
      { clues: ['ALMOND', 'BUTTER', 'COCONUT'], answer: 'MILK' },
      { clues: ['HOME', 'BODY', 'OVER'], answer: 'WORK' },
    ],
    knot: 'MAN',
  },
  '2027-07-15': {
    triplets: [
      { clues: ['STRAW', 'DOOR', 'FRESH'], answer: 'MAN' },
      { clues: ['BATHROOM', 'KITCHEN', 'HEAT'], answer: 'SINK' },
      { clues: ['SPACE', 'AIR', 'CAR'], answer: 'PORT' },
    ],
    knot: 'HOLE',
  },
  '2027-07-16': {
    triplets: [
      { clues: ['EVIL', 'PINK', 'GLASS'], answer: 'EYE' },
      { clues: ['STONE', 'ICE', 'COMMON'], answer: 'COLD' },
      { clues: ['RIVER', 'SICK', 'LAKE'], answer: 'BED' },
    ],
    knot: 'SORE',
  },
  '2027-07-17': {
    triplets: [
      { clues: ['BATTLE', 'STEAM', 'PIRATE'], answer: 'SHIP' },
      { clues: ['SUPREME', 'KANGAROO', 'FOOD'], answer: 'COURT' },
      { clues: ['PUBLIC', 'AFTER', 'NIGHT'], answer: 'SCHOOL' },
    ],
    knot: 'YARD',
  },
  '2027-07-18': {
    triplets: [
      { clues: ['FREE', 'COLOR', 'STEERING'], answer: 'WHEEL' },
      { clues: ['POOL', 'TAPE', 'SUN'], answer: 'DECK' },
      { clues: ['HOME', 'POST', 'FRONT'], answer: 'OFFICE' },
    ],
    knot: 'CHAIR',
  },
  '2027-07-19': {
    triplets: [
      { clues: ['STOCK', 'FISH', 'BLACK'], answer: 'MARKET' },
      { clues: ['WISH', 'LAUNDRY', 'GUEST'], answer: 'LIST' },
      { clues: ['YARD', 'GARAGE', 'FIRE'], answer: 'SALE' },
    ],
    knot: 'PRICE',
  },
  '2027-07-20': {
    triplets: [
      { clues: ['SAFE', 'OYSTER', 'NUT'], answer: 'CRACKER' },
      { clues: ['SNAKE', 'MOTOR', 'OLIVE'], answer: 'OIL' },
      { clues: ['POP', 'GLUE', 'FLARE'], answer: 'GUN' },
    ],
    knot: 'BARREL',
  },
  '2027-07-21': {
    triplets: [
      { clues: ['ARROW', 'TAP', 'SQUARE'], answer: 'ROOT' },
      { clues: ['UP', 'BACK', 'OVER'], answer: 'DRAFT' },
      { clues: ['WITCH', 'AIR', 'WATER'], answer: 'CRAFT' },
    ],
    knot: 'BEER',
  },
  '2027-07-22': {
    triplets: [
      { clues: ['FISH', 'FINGER', 'SEA'], answer: 'FOOD' },
      { clues: ['DAIRY', 'OLD', 'CHAMBER'], answer: 'MAID' },
      { clues: ['STEAM', 'TEA', 'MUD'], answer: 'ROOM' },
    ],
    knot: 'SERVICE',
  },
  '2027-07-23': {
    triplets: [
      { clues: ['BUZZ', 'JIG', 'HACK'], answer: 'SAW' },
      { clues: ['GHOST', 'BLACK', 'CHILI'], answer: 'PEPPER' },
      { clues: ['SCRATCH', 'TERM', 'NOTE'], answer: 'PAPER' },
    ],
    knot: 'MILL',
  },
  '2027-07-24': {
    triplets: [
      { clues: ['COTTAGE', 'BLUE', 'SWISS'], answer: 'CHEESE' },
      { clues: ['POOL', 'DINNER', 'WATER'], answer: 'TABLE' },
      { clues: ['CAR', 'WHITE', 'BACK'], answer: 'WASH' },
    ],
    knot: 'CLOTH',
  },
  '2027-07-25': {
    triplets: [
      { clues: ['BACKGROUND', 'SOUL', 'ROCK'], answer: 'MUSIC' },
      { clues: ['PARTY', 'SUN', 'COWBOY'], answer: 'HAT' },
      { clues: ['BOY', 'JAZZ', 'GIRL'], answer: 'BAND' },
    ],
    knot: 'STAND',
  },
  '2027-07-26': {
    triplets: [
      { clues: ['MOBILE', 'EAR', 'HEAD'], answer: 'PHONE' },
      { clues: ['CROSS', 'FACT', 'RAIN'], answer: 'CHECK' },
      { clues: ['BED', 'LOVE', 'SOB'], answer: 'STORY' },
    ],
    knot: 'BOOK',
  },
  '2027-07-27': {
    triplets: [
      { clues: ['GUN', 'SNOWBALL', 'BULL'], answer: 'FIGHT' },
      { clues: ['POCKET', 'LIBRARY', 'LOG'], answer: 'BOOK' },
      { clues: ['SLEEPLESS', 'GAME', 'OVER'], answer: 'NIGHT' },
    ],
    knot: 'CLUB',
  },
  '2027-07-28': {
    triplets: [
      { clues: ['KING', 'CLOTHES', 'LAPEL'], answer: 'PIN' },
      { clues: ['TAXI', 'NIGHT', 'NEWS'], answer: 'STAND' },
      { clues: ['CARD', 'WAITING', 'BALL'], answer: 'GAME' },
    ],
    knot: 'POINT',
  },
  '2027-07-29': {
    triplets: [
      { clues: ['FUEL', 'SHARK', 'SEPTIC'], answer: 'TANK' },
      { clues: ['LEMON', 'APPLE', 'PALM'], answer: 'TREE' },
      { clues: ['DOWN', 'ANT', 'UP'], answer: 'HILL' },
    ],
    knot: 'TOP',
  },
  '2027-07-30': {
    triplets: [
      { clues: ['DRAGON', 'BANANA', 'DREAM'], answer: 'BOAT' },
      { clues: ['TUNA', 'SWORD', 'BLOW'], answer: 'FISH' },
      { clues: ['RAIN', 'SUGAR', 'UNDER'], answer: 'COAT' },
    ],
    knot: 'HOOK',
  },
  '2027-07-31': {
    triplets: [
      { clues: ['KARATE', 'PORK', 'MUTTON'], answer: 'CHOP' },
      { clues: ['TRAIN', 'SCRAP', 'BACK'], answer: 'YARD' },
      { clues: ['SODA', 'WHITE', 'GINGER'], answer: 'BREAD' },
    ],
    knot: 'STICK',
  },
  '2027-08-01': {
    triplets: [
      { clues: ['NATIONAL', 'THEME', 'SKATE'], answer: 'PARK' },
      { clues: ['GAME', 'TAKE', 'TURN'], answer: 'OVER' },
      { clues: ['HARD', 'SOFT', 'BOX'], answer: 'WOOD' },
    ],
    knot: 'LAND',
  },
  '2027-08-02': {
    triplets: [
      { clues: ['TRUCK', 'WHISTLE', 'FULL'], answer: 'STOP' },
      { clues: ['CENTER', 'SOUND', 'OFF'], answer: 'STAGE' },
      { clues: ['SWEET', 'BEAUTY', 'HOT'], answer: 'SPOT' },
    ],
    knot: 'LIGHT',
  },
  '2027-08-03': {
    triplets: [
      { clues: ['CHEST', 'WING', 'DOUGH'], answer: 'NUT' },
      { clues: ['FLOOR', 'SIDE', 'ROAD'], answer: 'SHOW' },
      { clues: ['SHOWER', 'HAMMER', 'KNUCKLE'], answer: 'HEAD' },
    ],
    knot: 'CASE',
  },
  '2027-08-04': {
    triplets: [
      { clues: ['BUCK', 'BABY', 'WISDOM'], answer: 'TOOTH' },
      { clues: ['THUMB', 'HANG', 'FINGER'], answer: 'NAIL' },
      { clues: ['FLASH', 'HARD', 'SET'], answer: 'BACK' },
    ],
    knot: 'BRUSH',
  },
  '2027-08-05': {
    triplets: [
      { clues: ['FLARE', 'BUCKLE', 'PULL'], answer: 'UP' },
      { clues: ['TYPE', 'CLOCK', 'STRAIGHT'], answer: 'FACE' },
      { clues: ['LAWN', 'ELECTRIC', 'ROCKING'], answer: 'CHAIR' },
    ],
    knot: 'LIFT',
  },
  '2027-08-06': {
    triplets: [
      { clues: ['CREAM', 'MUD', 'MEAT'], answer: 'PIE' },
      { clues: ['CROSS', 'CANDY', 'SPACE'], answer: 'BAR' },
      { clues: ['AIR', 'OUT', 'OVER'], answer: 'FLOW' },
    ],
    knot: 'CHART',
  },
  '2027-08-07': {
    triplets: [
      { clues: ['KITCHEN', 'TEA', 'BEER'], answer: 'GARDEN' },
      { clues: ['TRAIL', 'MOUNTAIN', 'DIRT'], answer: 'BIKE' },
      { clues: ['PRICE', 'FLAME', 'TURF'], answer: 'WAR' },
    ],
    knot: 'PATH',
  },
  '2027-08-08': {
    triplets: [
      { clues: ['SHOW', 'BEAT', 'TAKE'], answer: 'DOWN' },
      { clues: ['FIRE', 'ARM', 'SAND'], answer: 'PIT' },
      { clues: ['WONDER', 'CRASH', 'MAIN'], answer: 'LAND' },
    ],
    knot: 'FALL',
  },
  '2027-08-09': {
    triplets: [
      { clues: ['BUSH', 'FRIENDLY', 'CANNON'], answer: 'FIRE' },
      { clues: ['HOBBY', 'WAR', 'SEA'], answer: 'HORSE' },
      { clues: ['PAPER', 'COVER', 'SCHOOL'], answer: 'GIRL' },
    ],
    knot: 'POWER',
  },
  '2027-08-10': {
    triplets: [
      { clues: ['TRADING', 'GROUND', 'DANCE'], answer: 'FLOOR' },
      { clues: ['HIDING', 'BIRTH', 'WORK'], answer: 'PLACE' },
      { clues: ['ICE', 'SUN', 'BUBBLE'], answer: 'BATH' },
    ],
    knot: 'MAT',
  },
  '2027-08-11': {
    triplets: [
      { clues: ['POWER', 'TRIPLE', 'HORSE'], answer: 'PLAY' },
      { clues: ['TAIL', 'TOP', 'BACK'], answer: 'SPIN' },
      { clues: ['OVER', 'BROAD', 'OUT'], answer: 'CAST' },
    ],
    knot: 'OFF',
  },
  '2027-08-12': {
    triplets: [
      { clues: ['TOW', 'CYCLE', 'FLIGHT'], answer: 'PATH' },
      { clues: ['BOWLING', 'BLIND', 'DARK'], answer: 'ALLEY' },
      { clues: ['SKY', 'SPACE', 'MOON'], answer: 'WALK' },
    ],
    knot: 'WAY',
  },
  '2027-08-13': {
    triplets: [
      { clues: ['POCKET', 'SEED', 'PRIZE'], answer: 'MONEY' },
      { clues: ['COFFEE', 'BAKED', 'GREEN'], answer: 'BEAN' },
      { clues: ['MID', 'SEA', 'HOT'], answer: 'AIR' },
    ],
    knot: 'BAG',
  },
  '2027-08-14': {
    triplets: [
      { clues: ['CHAIN', 'SNAIL', 'VOICE'], answer: 'MAIL' },
      { clues: ['WALK', 'DROP', 'BUILT'], answer: 'IN' },
      { clues: ['TENNIS', 'HORSE', 'SNOW'], answer: 'SHOE' },
    ],
    knot: 'BOX',
  },
  '2027-08-15': {
    triplets: [
      { clues: ['FAN', 'CUSTOMER', 'AIR'], answer: 'BASE' },
      { clues: ['OUT', 'FIRE', 'DOWN'], answer: 'SIDE' },
      { clues: ['RIVER', 'BEACH', 'LAKE'], answer: 'FRONT' },
    ],
    knot: 'LINE',
  },
  '2027-08-16': {
    triplets: [
      { clues: ['SADDLE', 'GOODY', 'CARPET'], answer: 'BAG' },
      { clues: ['FISH', 'COAT', 'PIG'], answer: 'TAIL' },
      { clues: ['UNDER', 'HOT', 'SPARKLING'], answer: 'WATER' },
    ],
    knot: 'PIPE',
  },
  '2027-08-17': {
    triplets: [
      { clues: ['BEAR', 'LOBSTER', 'SPEED'], answer: 'TRAP' },
      { clues: ['SUN', 'SILVER', 'FLAT'], answer: 'SCREEN' },
      { clues: ['SNOW', 'RAIN', 'ICE'], answer: 'STORM' },
    ],
    knot: 'DOOR',
  },
  '2027-08-18': {
    triplets: [
      { clues: ['SECRET', 'LIP', 'CIVIL'], answer: 'SERVICE' },
      { clues: ['TABLE', 'ROOF', 'DESK'], answer: 'TOP' },
      { clues: ['LIFE', 'MUD', 'COAST'], answer: 'GUARD' },
    ],
    knot: 'DOG',
  },
  '2027-08-19': {
    triplets: [
      { clues: ['BULLET', 'WAGON', 'FREIGHT'], answer: 'TRAIN' },
      { clues: ['BACK', 'PORCH', 'TIRE'], answer: 'SWING' },
      { clues: ['TOOL', 'MONEY', 'LUNCH'], answer: 'BOX' },
    ],
    knot: 'SET',
  },
  '2027-08-20': {
    triplets: [
      { clues: ['RAG', 'PAPER', 'BABY'], answer: 'DOLL' },
      { clues: ['CROSS', 'GHOST', 'MID'], answer: 'TOWN' },
      { clues: ['HARD', 'SILVER', 'SOFT'], answer: 'WARE' },
    ],
    knot: 'HOUSE',
  },
  '2027-08-21': {
    triplets: [
      { clues: ['DEAD', 'SPLIT', 'LOOSE'], answer: 'END' },
      { clues: ['GUM', 'LEMON', 'TEAR'], answer: 'DROP' },
      { clues: ['NIGHT', 'PRIME', 'DAY'], answer: 'TIME' },
    ],
    knot: 'ZONE',
  },
  '2027-08-22': {
    triplets: [
      { clues: ['THUMB', 'SMALL', 'SCREEN'], answer: 'PRINT' },
      { clues: ['VANISHING', 'DOUBLE', 'RIOT'], answer: 'ACT' },
      { clues: ['SIDE', 'WIND', 'SUN'], answer: 'BURN' },
    ],
    knot: 'OUT',
  },
  '2027-08-23': {
    triplets: [
      { clues: ['PAY', 'SNOW', 'GROUNDHOG'], answer: 'DAY' },
      { clues: ['ANKLE', 'COWBOY', 'SKI'], answer: 'BOOT' },
      { clues: ['CLOSET', 'BACK', 'HEAD'], answer: 'SPACE' },
    ],
    knot: 'CAMP',
  },
  '2027-08-24': {
    triplets: [
      { clues: ['FIRST', 'FINAL', 'ROUGH'], answer: 'DRAFT' },
      { clues: ['SEA', 'BLACK', 'THIN'], answer: 'ICE' },
      { clues: ['FREE', 'LONG', 'RIGHT'], answer: 'HAND' },
    ],
    knot: 'PICK',
  },
  '2027-08-25': {
    triplets: [
      { clues: ['NAVY', 'SKY', 'ELECTRIC'], answer: 'BLUE' },
      { clues: ['THEME', 'FIGHT', 'FOLK'], answer: 'SONG' },
      { clues: ['SELF', 'PUPPY', 'TRUE'], answer: 'LOVE' },
    ],
    knot: 'BIRD',
  },
  '2027-08-26': {
    triplets: [
      { clues: ['HOVER', 'STATE', 'STAGE'], answer: 'CRAFT' },
      { clues: ['MATCH', 'FLIP', 'PICTURE'], answer: 'BOOK' },
      { clues: ['ODD', 'PAINT', 'DAY'], answer: 'JOB' },
    ],
    knot: 'FAIR',
  },
  '2027-08-27': {
    triplets: [
      { clues: ['LAYER', 'WEDDING', 'PATTY'], answer: 'CAKE' },
      { clues: ['CHALK', 'SAW', 'MOON'], answer: 'DUST' },
      { clues: ['SECRET', 'APPLE', 'TOMATO'], answer: 'SAUCE' },
    ],
    knot: 'PAN',
  },
  '2027-08-28': {
    triplets: [
      { clues: ['PICKET', 'SNOW', 'GARDEN'], answer: 'FENCE' },
      { clues: ['STREET', 'HEAT', 'TABLE'], answer: 'LAMP' },
      { clues: ['TAIL', 'CASTLE', 'WATER'], answer: 'GATE' },
    ],
    knot: 'POST',
  },
  '2027-08-29': {
    triplets: [
      { clues: ['PEST', 'SELF', 'MISSION'], answer: 'CONTROL' },
      { clues: ['SHOT', 'BIOLOGICAL', 'CUCKOO'], answer: 'CLOCK' },
      { clues: ['NIGHT', 'SMART', 'STOP'], answer: 'WATCH' },
    ],
    knot: 'TOWER',
  },
  '2027-08-30': {
    triplets: [
      { clues: ['PIG', 'THIN', 'BANANA'], answer: 'SKIN' },
      { clues: ['EAGLE', 'NAKED', 'RED'], answer: 'EYE' },
      { clues: ['FACE', 'SIGN', 'TAKE'], answer: 'OFF' },
    ],
    knot: 'COLOR',
  },
  '2027-08-31': {
    triplets: [
      { clues: ['MONSTER', 'FIRE', 'DUMP'], answer: 'TRUCK' },
      { clues: ['VIOLIN', 'BOOK', 'GUITAR'], answer: 'CASE' },
      { clues: ['HOUSE', 'TEAM', 'IRON'], answer: 'WORK' },
    ],
    knot: 'LOAD',
  },
  '2027-09-01': {
    triplets: [
      { clues: ['CAMP', 'BUILDING', 'WEB'], answer: 'SITE' },
      { clues: ['FILM', 'ROCK', 'SEA'], answer: 'STAR' },
      { clues: ['HIGH', 'BACK', 'SIDE'], answer: 'STREET' },
    ],
    knot: 'MAP',
  },
  '2027-09-02': {
    triplets: [
      { clues: ['INNER', 'SISTER', 'TENT'], answer: 'CITY' },
      { clues: ['GRADE', 'LAW', 'HOME'], answer: 'SCHOOL' },
      { clues: ['SLUMBER', 'DINNER', 'WEDDING'], answer: 'PARTY' },
    ],
    knot: 'BUS',
  },
  '2027-09-03': {
    triplets: [
      { clues: ['SLOT', 'TIME', 'WASHING'], answer: 'MACHINE' },
      { clues: ['EAR', 'PARTING', 'CHEAP'], answer: 'SHOT' },
      { clues: ['SNOW', 'THINKING', 'SWIM'], answer: 'CAP' },
    ],
    knot: 'GUN',
  },
  '2027-09-04': {
    triplets: [
      { clues: ['BLOOD', 'BROWN', 'CANE'], answer: 'SUGAR' },
      { clues: ['MUSCLE', 'DINING', 'STREET'], answer: 'CAR' },
      { clues: ['AIR', 'WAR', 'SEA'], answer: 'PLANE' },
    ],
    knot: 'CRASH',
  },
  '2027-09-05': {
    triplets: [
      { clues: ['RIVER', 'SAND', 'DATA'], answer: 'BANK' },
      { clues: ['MASTER', 'OFF', 'LOW'], answer: 'KEY' },
      { clues: ['RABBIT', 'FLAT', 'BIG'], answer: 'FOOT' },
    ],
    knot: 'NOTE',
  },
  '2027-09-06': {
    triplets: [
      { clues: ['LAND', 'STRIP', 'SALT'], answer: 'MINE' },
      { clues: ['COCONUT', 'CRUDE', 'BABY'], answer: 'OIL' },
      { clues: ['POLICE', 'LABOR', 'WORK'], answer: 'FORCE' },
    ],
    knot: 'FIELD',
  },
  '2027-09-07': {
    triplets: [
      { clues: ['HEAD', 'CHEST', 'BITTER'], answer: 'COLD' },
      { clues: ['WAX', 'SCRAP', 'CREPE'], answer: 'PAPER' },
      { clues: ['STAGE', 'CAMERA', 'GROUND'], answer: 'CREW' },
    ],
    knot: 'CUT',
  },
  '2027-09-08': {
    triplets: [
      { clues: ['AIR', 'COUCH', 'SOFA'], answer: 'CUSHION' },
      { clues: ['LOVE', 'CAR', 'WINDOW'], answer: 'SEAT' },
      { clues: ['UNDER', 'COFFEE', 'BACK'], answer: 'GROUND' },
    ],
    knot: 'COVER',
  },
  '2027-09-09': {
    triplets: [
      { clues: ['CINNAMON', 'TOILET', 'HONOR'], answer: 'ROLL' },
      { clues: ['OPERA', 'BOARDING', 'BOAT'], answer: 'HOUSE' },
      { clues: ['FLIP', 'MICRO', 'SMART'], answer: 'PHONE' },
    ],
    knot: 'CALL',
  },
  '2027-09-10': {
    triplets: [
      { clues: ['SLIDE', 'DOG', 'WOLF'], answer: 'WHISTLE' },
      { clues: ['LOOSE', 'FIG', 'TEA'], answer: 'LEAF' },
      { clues: ['FIBER', 'SAFETY', 'SPY'], answer: 'GLASS' },
    ],
    knot: 'BLOWER',
  },
  '2027-09-11': {
    triplets: [
      { clues: ['FIRE', 'JET', 'STEAM'], answer: 'ENGINE' },
      { clues: ['CHILI', 'GUN', 'BAKING'], answer: 'POWDER' },
      { clues: ['LIGHT', 'HEAVY', 'BODY'], answer: 'WEIGHT' },
    ],
    knot: 'ROOM',
  },
  '2027-09-12': {
    triplets: [
      { clues: ['GUT', 'SPELL', 'DOUBLE'], answer: 'CHECK' },
      { clues: ['HAND', 'WATER', 'NAIL'], answer: 'GUN' },
      { clues: ['BOWLING', 'CANNON', 'FAST'], answer: 'BALL' },
    ],
    knot: 'POINT',
  },
  '2027-09-13': {
    triplets: [
      { clues: ['GARLIC', 'BROWN', 'APPLE'], answer: 'BUTTER' },
      { clues: ['CLASS', 'KEY', 'MOOD'], answer: 'RING' },
      { clues: ['SHELL', 'ANGEL', 'CAT'], answer: 'FISH' },
    ],
    knot: 'FINGER',
  },
  '2027-09-14': {
    triplets: [
      { clues: ['PIG', 'FOUNTAIN', 'BULL'], answer: 'PEN' },
      { clues: ['LUMBER', 'BLACK', 'FLAP'], answer: 'JACK' },
      { clues: ['FLAT', 'BANANA', 'SHORT'], answer: 'BREAD' },
    ],
    knot: 'KNIFE',
  },
  '2027-09-15': {
    triplets: [
      { clues: ['FOSTER', 'SECOND', 'FUNERAL'], answer: 'HOME' },
      { clues: ['LAY', 'HAND', 'COMB'], answer: 'OVER' },
      { clues: ['CRASH', 'BLOOD', 'SCREEN'], answer: 'TEST' },
    ],
    knot: 'RUN',
  },
  '2027-09-16': {
    triplets: [
      { clues: ['FOOD', 'APPLE', 'SHOPPING'], answer: 'CART' },
      { clues: ['HOUSE', 'DRAGON', 'BAR'], answer: 'FLY' },
      { clues: ['HAIR', 'SAFETY', 'BOWLING'], answer: 'PIN' },
    ],
    knot: 'WHEEL',
  },
  '2027-09-17': {
    triplets: [
      { clues: ['CHOPPING', 'ROAD', 'STUMBLING'], answer: 'BLOCK' },
      { clues: ['NATURE', 'VAPOR', 'PAPER'], answer: 'TRAIL' },
      { clues: ['BACK', 'COLLAR', 'TAIL'], answer: 'BONE' },
    ],
    knot: 'HEAD',
  },
  '2027-09-18': {
    triplets: [
      { clues: ['SMALL', 'TRASH', 'SHOP'], answer: 'TALK' },
      { clues: ['BLOW', 'WORN', 'FOLD'], answer: 'OUT' },
      { clues: ['RAIN', 'FREE', 'WATER'], answer: 'FALL' },
    ],
    knot: 'BACK',
  },
  '2027-09-19': {
    triplets: [
      { clues: ['POOL', 'TIGER', 'REEF'], answer: 'SHARK' },
      { clues: ['GARDEN', 'CORN', 'SEA'], answer: 'SNAKE' },
      { clues: ['LADY', 'LOVE', 'JUNE'], answer: 'BUG' },
    ],
    knot: 'BITE',
  },
  '2027-09-20': {
    triplets: [
      { clues: ['TOP', 'WINTER', 'OVER'], answer: 'COAT' },
      { clues: ['PAPER', 'HAND', 'BEACH'], answer: 'TOWEL' },
      { clues: ['SUN', 'FLAT', 'TIN'], answer: 'ROOF' },
    ],
    knot: 'RACK',
  },
  '2027-09-21': {
    triplets: [
      { clues: ['HAZEL', 'BRAZIL', 'PINE'], answer: 'NUT' },
      { clues: ['BOILED', 'NEST', 'GOOSE'], answer: 'EGG' },
      { clues: ['SMOKE', 'BATH', 'DIVE'], answer: 'BOMB' },
    ],
    knot: 'SHELL',
  },
  '2027-09-22': {
    triplets: [
      { clues: ['BOW', 'HOG', 'TONGUE'], answer: 'TIE' },
      { clues: ['SPRING', 'DAY', 'JAIL'], answer: 'BREAK' },
      { clues: ['PAD', 'HEAD', 'ARM'], answer: 'LOCK' },
    ],
    knot: 'DOWN',
  },
  '2027-09-23': {
    triplets: [
      { clues: ['CHERRY', 'GUITAR', 'TOOTH'], answer: 'PICK' },
      { clues: ['NIGHT', 'HAIR', 'TEE'], answer: 'SHIRT' },
      { clues: ['FULL', 'HALF', 'PIGGY'], answer: 'BACK' },
    ],
    knot: 'POCKET',
  },
  '2027-09-24': {
    triplets: [
      { clues: ['SUPER', 'STAR', 'FLOWER'], answer: 'POWER' },
      { clues: ['BUSINESS', 'ART', 'MASTER'], answer: 'CLASS' },
      { clues: ['AIR', 'OUT', 'BACK'], answer: 'FIELD' },
    ],
    knot: 'TRIP',
  },
  '2027-09-25': {
    triplets: [
      { clues: ['SUN', 'MIND', 'DRUM'], answer: 'SET' },
      { clues: ['SELF', 'READY', 'CUSTOM'], answer: 'MADE' },
      { clues: ['NECK', 'SHOE', 'BOOT'], answer: 'LACE' },
    ],
    knot: 'UP',
  },
  '2027-09-26': {
    triplets: [
      { clues: ['PASSION', 'SWORD', 'FAIR'], answer: 'PLAY' },
      { clues: ['ROCKET', 'FLAG', 'GHOST'], answer: 'SHIP' },
      { clues: ['BOARD', 'WAITING', 'MEETING'], answer: 'ROOM' },
    ],
    knot: 'MATE',
  },
  '2027-09-27': {
    triplets: [
      { clues: ['AFTER', 'REAL', 'STILL'], answer: 'LIFE' },
      { clues: ['GAME', 'QUIZ', 'RADIO'], answer: 'SHOW' },
      { clues: ['AIR', 'WARP', 'HIGH'], answer: 'SPEED' },
    ],
    knot: 'BOAT',
  },
  '2027-09-28': {
    triplets: [
      { clues: ['CREDIT', 'CHRISTMAS', 'SCRATCH'], answer: 'CARD' },
      { clues: ['OFF', 'HOT', 'HAND'], answer: 'SPRING' },
      { clues: ['TIE', 'PAPER', 'HAIR'], answer: 'CLIP' },
    ],
    knot: 'BOARD',
  },
  '2027-09-29': {
    triplets: [
      { clues: ['SWAN', 'NOSE', 'SCUBA'], answer: 'DIVE' },
      { clues: ['PRUNE', 'ORANGE', 'TOMATO'], answer: 'JUICE' },
      { clues: ['RIVER', 'MOUNTAIN', 'SEA'], answer: 'SIDE' },
    ],
    knot: 'BAR',
  },
  '2027-09-30': {
    triplets: [
      { clues: ['GHOST', 'SUCCESS', 'SHORT'], answer: 'STORY' },
      { clues: ['PLUM', 'GUM', 'PINE'], answer: 'TREE' },
      { clues: ['JET', 'UP', 'DOWN'], answer: 'STREAM' },
    ],
    knot: 'LINE',
  },
  '2027-10-01': {
    triplets: [
      { clues: ['FOREST', 'GRASS', 'GUN'], answer: 'FIRE' },
      { clues: ['FLOOD', 'RAIN', 'TAP'], answer: 'WATER' },
      { clues: ['FOSTER', 'STEP', 'GRAND'], answer: 'CHILD' },
    ],
    knot: 'PROOF',
  },
  '2027-10-02': {
    triplets: [
      { clues: ['DRIFT', 'PLY', 'FIRE'], answer: 'WOOD' },
      { clues: ['LOBSTER', 'PONY', 'DOVE'], answer: 'TAIL' },
      { clues: ['BED', 'EGG', 'OVER'], answer: 'HEAD' },
    ],
    knot: 'WIND',
  },
  '2027-10-03': {
    triplets: [
      { clues: ['SAW', 'CLOTHES', 'CHARLEY'], answer: 'HORSE' },
      { clues: ['ROW', 'BASS', 'PADDLE'], answer: 'BOAT' },
      { clues: ['GYM', 'MALL', 'PACK'], answer: 'RAT' },
    ],
    knot: 'RACE',
  },
  '2027-10-04': {
    triplets: [
      { clues: ['TRAY', 'TURN', 'PICNIC'], answer: 'TABLE' },
      { clues: ['WARM', 'WATER', 'HOME'], answer: 'FRONT' },
      { clues: ['BACK', 'CROSS', 'HIGH'], answer: 'ROAD' },
    ],
    knot: 'RUNNER',
  },
  '2027-10-05': {
    triplets: [
      { clues: ['VAULT', 'NEXT', 'GARAGE'], answer: 'DOOR' },
      { clues: ['LUNCH', 'SHOW', 'HALF'], answer: 'TIME' },
      { clues: ['CANOPY', 'AIR', 'SOFA'], answer: 'BED' },
    ],
    knot: 'FRAME',
  },
  '2027-10-06': {
    triplets: [
      { clues: ['SCIENCE', 'STATE', 'COUNTY'], answer: 'FAIR' },
      { clues: ['FRONT', 'BOOK', 'WEEK'], answer: 'END' },
      { clues: ['BLACK', 'FLOOR', 'WHITE'], answer: 'BOARD' },
    ],
    knot: 'GAME',
  },
  '2027-10-07': {
    triplets: [
      { clues: ['BALLET', 'BOWLING', 'DRESS'], answer: 'SHOE' },
      { clues: ['HARVEST', 'NEW', 'FULL'], answer: 'MOON' },
      { clues: ['SNOW', 'RAIN', 'COMBAT'], answer: 'BOOT' },
    ],
    knot: 'SHINE',
  },
  '2027-10-08': {
    triplets: [
      { clues: ['PARK', 'WEIGHT', 'PIANO'], answer: 'BENCH' },
      { clues: ['BOOT', 'DOG', 'BOW'], answer: 'LEG' },
      { clues: ['LOVE', 'FORM', 'COVER'], answer: 'LETTER' },
    ],
    knot: 'PRESS',
  },
  '2027-10-09': {
    triplets: [
      { clues: ['PUMPKIN', 'CHERRY', 'CUTIE'], answer: 'PIE' },
      { clues: ['SILVER', 'RED', 'SLY'], answer: 'FOX' },
      { clues: ['HOT', 'LOBSTER', 'COFFEE'], answer: 'POT' },
    ],
    knot: 'HOLE',
  },
  '2027-10-10': {
    triplets: [
      { clues: ['RAFFLE', 'PLANE', 'LOTTERY'], answer: 'TICKET' },
      { clues: ['MARKET', 'COMMON', 'FIRE'], answer: 'PLACE' },
      { clues: ['BUTTER', 'SIPPY', 'EGG'], answer: 'CUP' },
    ],
    knot: 'HOLDER',
  },
  '2027-10-11': {
    triplets: [
      { clues: ['SKI', 'FUN', 'DRY'], answer: 'RUN' },
      { clues: ['TEST', 'CATTLE', 'OVER'], answer: 'DRIVE' },
      { clues: ['BLACK', 'GREEN', 'COTTON'], answer: 'BELT' },
    ],
    knot: 'WAY',
  },
  '2027-10-12': {
    triplets: [
      { clues: ['HAY', 'LIVE', 'HIGH'], answer: 'WIRE' },
      { clues: ['FORTUNE', 'TOUGH', 'SMART'], answer: 'COOKIE' },
      { clues: ['GEAR', 'BREAD', 'MATCH'], answer: 'BOX' },
    ],
    knot: 'CUTTER',
  },
  '2027-10-13': {
    triplets: [
      { clues: ['BUNGEE', 'TRIPLE', 'LONG'], answer: 'JUMP' },
      { clues: ['WHITE', 'AIR', 'WORK'], answer: 'SPACE' },
      { clues: ['RACE', 'BACK', 'OFF'], answer: 'TRACK' },
    ],
    knot: 'SUIT',
  },
  '2027-10-14': {
    triplets: [
      { clues: ['SCISSOR', 'DROP', 'CORNER'], answer: 'KICK' },
      { clues: ['CAKE', 'KEG', 'HEAD'], answer: 'STAND' },
      { clues: ['PAINT', 'HAIR', 'SCRUB'], answer: 'BRUSH' },
    ],
    knot: 'OFF',
  },
  '2027-10-15': {
    triplets: [
      { clues: ['PUSH', 'MOTOR', 'EXERCISE'], answer: 'BIKE' },
      { clues: ['PAN', 'CARROT', 'FISH'], answer: 'CAKE' },
      { clues: ['ART', 'FOOT', 'SCHOOL'], answer: 'WORK' },
    ],
    knot: 'SHOP',
  },
  '2027-10-16': {
    triplets: [
      { clues: ['EASTER', 'GIFT', 'LAUNDRY'], answer: 'BASKET' },
      { clues: ['SNOW', 'SWIM', 'MONKEY'], answer: 'SUIT' },
      { clues: ['TENNIS', 'HIGH', 'BACK'], answer: 'COURT' },
    ],
    knot: 'CASE',
  },
  '2027-10-17': {
    triplets: [
      { clues: ['LATE', 'TWELFTH', 'DATE'], answer: 'NIGHT' },
      { clues: ['MATCH', 'DIP', 'CUE'], answer: 'STICK' },
      { clues: ['GAME', 'MID', 'BIRTH'], answer: 'DAY' },
    ],
    knot: 'SHIFT',
  },
  '2027-10-18': {
    triplets: [
      { clues: ['CAST', 'TIRE', 'STEAM'], answer: 'IRON' },
      { clues: ['SHAVED', 'CRUSHED', 'PACK'], answer: 'ICE' },
      { clues: ['MILL', 'KEY', 'TOUCH'], answer: 'STONE' },
    ],
    knot: 'AGE',
  },
  '2027-10-19': {
    triplets: [
      { clues: ['BLUE', 'LIFE', 'COLD'], answer: 'BLOOD' },
      { clues: ['BIG', 'SPLIT', 'SILK'], answer: 'SCREEN' },
      { clues: ['BARGAINING', 'POKER', 'CHOCOLATE'], answer: 'CHIP' },
    ],
    knot: 'SHOT',
  },
  '2027-10-20': {
    triplets: [
      { clues: ['DOOR', 'SIDE', 'OVER'], answer: 'STEP' },
      { clues: ['WINE', 'SAND', 'CROW'], answer: 'BAR' },
      { clues: ['BARE', 'CLUB', 'LEAD'], answer: 'FOOT' },
    ],
    knot: 'STOOL',
  },
  '2027-10-21': {
    triplets: [
      { clues: ['WALL', 'EASY', 'MAIN'], answer: 'STREET' },
      { clues: ['TOM', 'COPY', 'BOB'], answer: 'CAT' },
      { clues: ['HOT', 'PUPPY', 'UNDER'], answer: 'DOG' },
    ],
    knot: 'FOOD',
  },
  '2027-10-22': {
    triplets: [
      { clues: ['BOARDING', 'SEASON', 'HALL'], answer: 'PASS' },
      { clues: ['ZIP', 'AREA', 'SOURCE'], answer: 'CODE' },
      { clues: ['PIANO', 'HOTEL', 'SPARE'], answer: 'KEY' },
    ],
    knot: 'WORD',
  },
  '2027-10-23': {
    triplets: [
      { clues: ['ICED', 'SWEET', 'HERBAL'], answer: 'TEA' },
      { clues: ['MIDDLE', 'SUMMER', 'OLD'], answer: 'SCHOOL' },
      { clues: ['STAGE', 'FIRST', 'UPPER'], answer: 'HAND' },
    ],
    knot: 'BAG',
  },
  '2027-10-24': {
    triplets: [
      { clues: ['VIDEO', 'LAST', 'CASTING'], answer: 'CALL' },
      { clues: ['SHOOTING', 'NORTH', 'SUPER'], answer: 'STAR' },
      { clues: ['BACK', 'TRAFFIC', 'PIT'], answer: 'STOP' },
    ],
    knot: 'SIGN',
  },
  '2027-10-25': {
    triplets: [
      { clues: ['FROST', 'SOUND', 'MOSQUITO'], answer: 'BITE' },
      { clues: ['SUN', 'TOUCH', 'SLOW'], answer: 'DOWN' },
      { clues: ['PROM', 'ICE', 'SNOW'], answer: 'QUEEN' },
    ],
    knot: 'SIZE',
  },
  '2027-10-26': {
    triplets: [
      { clues: ['CAR', 'WHIRL', 'TIDE'], answer: 'POOL' },
      { clues: ['HEAD', 'TICKET', 'CORNER'], answer: 'OFFICE' },
      { clues: ['SQUARE', 'RAIN', 'TAP'], answer: 'DANCE' },
    ],
    knot: 'PARTY',
  },
  '2027-10-27': {
    triplets: [
      { clues: ['DANCE', 'MESS', 'CITY'], answer: 'HALL' },
      { clues: ['SKETCH', 'NOTE', 'GUIDE'], answer: 'BOOK' },
      { clues: ['SECURITY', 'BLANK', 'BODY'], answer: 'CHECK' },
    ],
    knot: 'MARK',
  },
  '2027-10-28': {
    triplets: [
      { clues: ['RUSH', 'MAGIC', 'LUNCH'], answer: 'HOUR' },
      { clues: ['PRIVATE', 'FISH', 'BLACK'], answer: 'EYE' },
      { clues: ['RED', 'WHITE', 'RICE'], answer: 'WINE' },
    ],
    knot: 'GLASS',
  },
  '2027-10-29': {
    triplets: [
      { clues: ['BRASS', 'WEDDING', 'ONION'], answer: 'RING' },
      { clues: ['SUBWAY', 'FIRE', 'POLICE'], answer: 'STATION' },
      { clues: ['BOY', 'TALENT', 'GIRL'], answer: 'SCOUT' },
    ],
    knot: 'MASTER',
  },
  '2027-10-30': {
    triplets: [
      { clues: ['ICE', 'FANNY', 'BACK'], answer: 'PACK' },
      { clues: ['SPEECH', 'WATER', 'TRIAL'], answer: 'BALLOON' },
      { clues: ['THIRD', 'PIZZA', 'HOUSE'], answer: 'PARTY' },
    ],
    knot: 'ANIMAL',
  },
  '2027-10-31': {
    triplets: [
      { clues: ['NEIGHBORHOOD', 'POCKET', 'WRIST'], answer: 'WATCH' },
      { clues: ['HUSH', 'PIN', 'BLOOD'], answer: 'MONEY' },
      { clues: ['CASE', 'IN', 'OUT'], answer: 'LAW' },
    ],
    knot: 'MAKER',
  },
  '2027-11-01': {
    triplets: [
      { clues: ['DICE', 'JELLY', 'EGG'], answer: 'ROLL' },
      { clues: ['LANE', 'LOOSE', 'SEA'], answer: 'CHANGE' },
      { clues: ['HORSE', 'FRUIT', 'FIRE'], answer: 'FLY' },
    ],
    knot: 'OVER',
  },
  '2027-11-02': {
    triplets: [
      { clues: ['CALORIE', 'LUNCH', 'BEAN'], answer: 'COUNTER' },
      { clues: ['CROSS', 'PASS', 'PUSH'], answer: 'OVER' },
      { clues: ['FLY', 'SAND', 'RICE'], answer: 'PAPER' },
    ],
    knot: 'WEIGHT',
  },
  '2027-11-03': {
    triplets: [
      { clues: ['ROLLING', 'TIE', 'HAT'], answer: 'PIN' },
      { clues: ['OIL', 'SPRAY', 'FACE'], answer: 'PAINT' },
      { clues: ['FIRST', 'ARMY', 'SECOND'], answer: 'BASE' },
    ],
    knot: 'BALL',
  },
  '2027-11-04': {
    triplets: [
      { clues: ['MOTOR', 'NURSING', 'MOBILE'], answer: 'HOME' },
      { clues: ['FRESH', 'NIGHT', 'MOUNTAIN'], answer: 'AIR' },
      { clues: ['POLICE', 'SIDE', 'SUBWAY'], answer: 'CAR' },
    ],
    knot: 'SICK',
  },
  '2027-11-05': {
    triplets: [
      { clues: ['SPRING', 'ROAST', 'BUTTER'], answer: 'CHICKEN' },
      { clues: ['POACHED', 'ROTTEN', 'SCRAMBLED'], answer: 'EGG' },
      { clues: ['KIWI', 'DRIED', 'FORBIDDEN'], answer: 'FRUIT' },
    ],
    knot: 'SALAD',
  },
  '2027-11-06': {
    triplets: [
      { clues: ['ONION', 'CHICKEN', 'ALPHABET'], answer: 'SOUP' },
      { clues: ['FRUIT', 'RABBIT', 'SUCKER'], answer: 'PUNCH' },
      { clues: ['GOLD', 'STAR', 'FAIRY'], answer: 'DUST' },
    ],
    knot: 'BOWL',
  },
  '2027-11-07': {
    triplets: [
      { clues: ['OIL', 'SNARE', 'STEEL'], answer: 'DRUM' },
      { clues: ['HORSE', 'HATCH', 'DRAW'], answer: 'BACK' },
      { clues: ['SEND', 'CUT', 'HAND'], answer: 'OFF' },
    ],
    knot: 'BEAT',
  },
  '2027-11-08': {
    triplets: [
      { clues: ['CHESS', 'GLEE', 'FAN'], answer: 'CLUB' },
      { clues: ['SNOW', 'BLACK', 'JAIL'], answer: 'BIRD' },
      { clues: ['NIGHT', 'DAY', 'FLOOD'], answer: 'LIGHT' },
    ],
    knot: 'HOUSE',
  },
  '2027-11-09': {
    triplets: [
      { clues: ['CANDY', 'POP', 'PEPPER'], answer: 'CORN' },
      { clues: ['MASTER', 'CENTER', 'PUZZLE'], answer: 'PIECE' },
      { clues: ['FUNNY', 'FISH', 'WISH'], answer: 'BONE' },
    ],
    knot: 'MEAL',
  },
  '2027-11-10': {
    triplets: [
      { clues: ['BASE', 'BAND', 'SUMMER'], answer: 'CAMP' },
      { clues: ['BUZZ', 'CROSS', 'CLEAN'], answer: 'CUT' },
      { clues: ['RED', 'WAR', 'COMFORT'], answer: 'ZONE' },
    ],
    knot: 'OUT',
  },
  '2027-11-11': {
    triplets: [
      { clues: ['VILLAGE', 'LIME', 'MINT'], answer: 'GREEN' },
      { clues: ['DOLLAR', 'BOOK', 'SUPER'], answer: 'STORE' },
      { clues: ['HEAD', 'FOOT', 'BACK'], answer: 'REST' },
    ],
    knot: 'ROOM',
  },
  '2027-11-12': {
    triplets: [
      { clues: ['SECOND', 'TRADE', 'WHIRL'], answer: 'WIND' },
      { clues: ['TRUNK', 'BUS', 'BOTTOM'], answer: 'LINE' },
      { clues: ['BENCH', 'WATER', 'LAND'], answer: 'MARK' },
    ],
    knot: 'UP',
  },
  '2027-11-13': {
    triplets: [
      { clues: ['CHECK', 'SIT', 'CAVE'], answer: 'IN' },
      { clues: ['MEASURE', 'RISE', 'PILE'], answer: 'UP' },
      { clues: ['HIGH', 'FREE', 'SUB'], answer: 'WAY' },
    ],
    knot: 'SIDE',
  },
  '2027-11-14': {
    triplets: [
      { clues: ['NUCLEAR', 'BRAIN', 'SOLAR'], answer: 'POWER' },
      { clues: ['BABY', 'POKER', 'GAME'], answer: 'FACE' },
      { clues: ['TREE', 'BRICK', 'FIELD'], answer: 'HOUSE' },
    ],
    knot: 'PLANT',
  },
  '2027-11-15': {
    triplets: [
      { clues: ['SOAP', 'SIDE', 'BUTTER'], answer: 'DISH' },
      { clues: ['CLUB', 'BAKING', 'CREAM'], answer: 'SODA' },
      { clues: ['BATH', 'SEA', 'ROCK'], answer: 'SALT' },
    ],
    knot: 'WATER',
  },
  '2027-11-16': {
    triplets: [
      { clues: ['BUTTERFLY', 'PALETTE', 'ARMY'], answer: 'KNIFE' },
      { clues: ['JUNK', 'ANGEL', 'FAST'], answer: 'FOOD' },
      { clues: ['BACK', 'COCONUT', 'WHITE'], answer: 'WATER' },
    ],
    knot: 'FIGHT',
  },
  '2027-11-17': {
    triplets: [
      { clues: ['BELL', 'COW', 'SCHOOL'], answer: 'BOY' },
      { clues: ['FLOWER', 'WILD', 'BRAIN'], answer: 'CHILD' },
      { clues: ['FOUNDING', 'STEP', 'GOD'], answer: 'FATHER' },
    ],
    knot: 'HOOD',
  },
  '2027-11-18': {
    triplets: [
      { clues: ['HARD', 'PUNK', 'BED'], answer: 'ROCK' },
      { clues: ['YARD', 'UNDER', 'FIRE'], answer: 'ARM' },
      { clues: ['RED', 'AIR', 'WAR'], answer: 'HEAD' },
    ],
    knot: 'BAND',
  },
  '2027-11-19': {
    triplets: [
      { clues: ['FALSE', 'BURGLAR', 'SMOKE'], answer: 'ALARM' },
      { clues: ['MILK', 'CASH', 'DAIRY'], answer: 'COW' },
      { clues: ['STAGE', 'BACK', 'IN'], answer: 'DOOR' },
    ],
    knot: 'BELL',
  },
  '2027-11-20': {
    triplets: [
      { clues: ['SCREEN', 'ROLE', 'WORD'], answer: 'PLAY' },
      { clues: ['SHELF', 'NIGHT', 'HALF'], answer: 'LIFE' },
      { clues: ['MUD', 'STEAM', 'SPONGE'], answer: 'BATH' },
    ],
    knot: 'TIME',
  },
  '2027-11-21': {
    triplets: [
      { clues: ['GIFT', 'BARBER', 'FLOWER'], answer: 'SHOP' },
      { clues: ['BUMBLE', 'WORKER', 'QUEEN'], answer: 'BEE' },
      { clues: ['VIDEO', 'HOME', 'MIND'], answer: 'GAME' },
    ],
    knot: 'KEEPER',
  },
  '2027-11-22': {
    triplets: [
      { clues: ['ICED', 'BLACK', 'TURKISH'], answer: 'COFFEE' },
      { clues: ['NOON', 'DOWN', 'OVER'], answer: 'TIME' },
      { clues: ['TAIL', 'YEAR', 'BACK'], answer: 'END' },
    ],
    knot: 'TABLE',
  },
  '2027-11-23': {
    triplets: [
      { clues: ['APPLE', 'CAR', 'JUMPING'], answer: 'JACK' },
      { clues: ['SUN', 'WILD', 'CORN'], answer: 'FLOWER' },
      { clues: ['SPIDER', 'EGG', 'RUBBER'], answer: 'PLANT' },
    ],
    knot: 'POT',
  },
  '2027-11-24': {
    triplets: [
      { clues: ['WATER', 'CORAL', 'RATTLE'], answer: 'SNAKE' },
      { clues: ['TEDDY', 'BROWN', 'KOALA'], answer: 'BEAR' },
      { clues: ['MASHED', 'SWEET', 'HOT'], answer: 'POTATO' },
    ],
    knot: 'SKIN',
  },
  '2027-11-25': {
    triplets: [
      { clues: ['SHADOW', 'FINGER', 'SOCK'], answer: 'PUPPET' },
      { clues: ['BABY', 'PILLOW', 'BACK'], answer: 'TALK' },
      { clues: ['MUD', 'ROCK', 'LAND'], answer: 'SLIDE' },
    ],
    knot: 'SHOW',
  },
  '2027-11-26': {
    triplets: [
      { clues: ['PIZZA', 'BALLOT', 'LETTER'], answer: 'BOX' },
      { clues: ['OCEAN', 'FORE', 'STORE'], answer: 'FRONT' },
      { clues: ['RUST', 'MOP', 'ICE'], answer: 'BUCKET' },
    ],
    knot: 'SEAT',
  },
  '2027-11-27': {
    triplets: [
      { clues: ['TRADE', 'COLD', 'CIVIL'], answer: 'WAR' },
      { clues: ['OPEN', 'CRAWL', 'OUTER'], answer: 'SPACE' },
      { clues: ['STEP', 'GOD', 'DEN'], answer: 'MOTHER' },
    ],
    knot: 'SHIP',
  },
  '2027-11-28': {
    triplets: [
      { clues: ['CHOCOLATE', 'ALMOND', 'OAT'], answer: 'MILK' },
      { clues: ['RIGHT', 'BUFFALO', 'BAT'], answer: 'WING' },
      { clues: ['OUT', 'GOAL', 'BED'], answer: 'POST' },
    ],
    knot: 'MAN',
  },
  '2027-11-29': {
    triplets: [
      { clues: ['BLIND', 'OFF', 'COUNTRY'], answer: 'SIDE' },
      { clues: ['STORY', 'MOTHER', 'CHALK'], answer: 'BOARD' },
      { clues: ['HOT', 'CHEESE', 'COFFEE'], answer: 'CAKE' },
    ],
    knot: 'WALK',
  },
  '2027-11-30': {
    triplets: [
      { clues: ['DAIRY', 'SERVER', 'ANIMAL'], answer: 'FARM' },
      { clues: ['CENTER', 'SUPREME', 'KANGAROO'], answer: 'COURT' },
      { clues: ['AIR', 'STAR', 'BATTLE'], answer: 'SHIP' },
    ],
    knot: 'YARD',
  },
  '2027-12-01': {
    triplets: [
      { clues: ['PEACE', 'DRAIN', 'WIND'], answer: 'PIPE' },
      { clues: ['CABIN', 'YELLOW', 'SCARLET'], answer: 'FEVER' },
      { clues: ['WEDDING', 'SUN', 'FIELD'], answer: 'DAY' },
    ],
    knot: 'DREAM',
  },
  '2027-12-02': {
    triplets: [
      { clues: ['BLOW', 'TUMBLE', 'DRIP'], answer: 'DRY' },
      { clues: ['HEAD', 'LIME', 'KIDNEY'], answer: 'STONE' },
      { clues: ['BRUSH', 'CROSS', 'BACK'], answer: 'FIRE' },
    ],
    knot: 'WALL',
  },
  '2027-12-03': {
    triplets: [
      { clues: ['BLACK', 'FLEA', 'FISH'], answer: 'MARKET' },
      { clues: ['FIRE', 'WHOLE', 'YARD'], answer: 'SALE' },
      { clues: ['PLAY', 'CHECK', 'LAUNDRY'], answer: 'LIST' },
    ],
    knot: 'PRICE',
  },
  '2027-12-04': {
    triplets: [
      { clues: ['TIGHT', 'VELVET', 'TOW'], answer: 'ROPE' },
      { clues: ['GOOSE', 'BABY', 'FOOT'], answer: 'STEP' },
      { clues: ['GOLD', 'JELLY', 'STAR'], answer: 'FISH' },
    ],
    knot: 'LADDER',
  },
  '2027-12-05': {
    triplets: [
      { clues: ['WINDOW', 'PICTURE', 'FREEZE'], answer: 'FRAME' },
      { clues: ['PUMPKIN', 'EYE', 'CABBAGE'], answer: 'PATCH' },
      { clues: ['WATER', 'WIND', 'TREAD'], answer: 'MILL' },
    ],
    knot: 'WORK',
  },
  '2027-12-06': {
    triplets: [
      { clues: ['BIG', 'TIP', 'STEEL'], answer: 'TOE' },
      { clues: ['LAP', 'SHEEP', 'CORN'], answer: 'DOG' },
      { clues: ['NICK', 'FIRST', 'STAGE'], answer: 'NAME' },
    ],
    knot: 'TAG',
  },
  '2027-12-07': {
    triplets: [
      { clues: ['ROYAL', 'ICE', 'BABY'], answer: 'BLUE' },
      { clues: ['COLD', 'SUN', 'BUTTER'], answer: 'CREAM' },
      { clues: ['DRAW', 'GUITAR', 'VIOLIN'], answer: 'STRING' },
    ],
    knot: 'CHEESE',
  },
  '2027-12-08': {
    triplets: [
      { clues: ['HOUSE', 'COMPUTER', 'CHURCH'], answer: 'MOUSE' },
      { clues: ['GLOW', 'SILK', 'INCH'], answer: 'WORM' },
      { clues: ['POWER', 'HOT', 'SNOOZE'], answer: 'BUTTON' },
    ],
    knot: 'HOLE',
  },
  '2027-12-09': {
    triplets: [
      { clues: ['FRENCH', 'CAR', 'GREEN'], answer: 'HORN' },
      { clues: ['DESSERT', 'SOUP', 'TABLE'], answer: 'SPOON' },
      { clues: ['CELL', 'HEAD', 'EAR'], answer: 'PHONE' },
    ],
    knot: 'BILL',
  },
  '2027-12-10': {
    triplets: [
      { clues: ['MOVIE', 'POP', 'GOLD'], answer: 'STAR' },
      { clues: ['MUSHROOM', 'RAIN', 'THUNDER'], answer: 'CLOUD' },
      { clues: ['WALK', 'LOCK', 'CHECK'], answer: 'OUT' },
    ],
    knot: 'BURST',
  },
  '2027-12-11': {
    triplets: [
      { clues: ['COUNTRY', 'CHAMBER', 'FOLK'], answer: 'MUSIC' },
      { clues: ['WAVE', 'GENE', 'SWIMMING'], answer: 'POOL' },
      { clues: ['UP', 'DOWN', 'HOME'], answer: 'TOWN' },
    ],
    knot: 'HALL',
  },
  '2027-12-12': {
    triplets: [
      { clues: ['PIGGY', 'BLOOD', 'SNOW'], answer: 'BANK' },
      { clues: ['SQUIRT', 'RAY', 'STAPLE'], answer: 'GUN' },
      { clues: ['BROAD', 'SKI', 'HIGH'], answer: 'JUMP' },
    ],
    knot: 'SHOT',
  },
  '2027-12-13': {
    triplets: [
      { clues: ['POOL', 'SUN', 'POOP'], answer: 'DECK' },
      { clues: ['FREE', 'WAGON', 'WATER'], answer: 'WHEEL' },
      { clues: ['POST', 'FRONT', 'BACK'], answer: 'OFFICE' },
    ],
    knot: 'CHAIR',
  },
  '2027-12-14': {
    triplets: [
      { clues: ['LAB', 'TURN', 'TRENCH'], answer: 'COAT' },
      { clues: ['FERRY', 'RIVER', 'SAIL'], answer: 'BOAT' },
      { clues: ['UP', 'DOWN', 'ALL'], answer: 'RIGHT' },
    ],
    knot: 'HOOK',
  },
  '2027-12-15': {
    triplets: [
      { clues: ['THINK', 'GAS', 'FISH'], answer: 'TANK' },
      { clues: ['ANT', 'MOLE', 'FOOT'], answer: 'HILL' },
      { clues: ['SHOE', 'MONEY', 'APPLE'], answer: 'TREE' },
    ],
    knot: 'TOP',
  },
  '2027-12-16': {
    triplets: [
      { clues: ['NEW', 'GAP', 'LEAP'], answer: 'YEAR' },
      { clues: ['RAIN', 'CROSS', 'SOUND'], answer: 'CHECK' },
      { clues: ['SECOND', 'BACK', 'UNDER'], answer: 'HAND' },
    ],
    knot: 'BOOK',
  },
  '2027-12-17': {
    triplets: [
      { clues: ['MUTTON', 'LAMB', 'PORK'], answer: 'CHOP' },
      { clues: ['VINE', 'JUNK', 'GRAVE'], answer: 'YARD' },
      { clues: ['CORN', 'SODA', 'WHITE'], answer: 'BREAD' },
    ],
    knot: 'STICK',
  },
  '2027-12-18': {
    triplets: [
      { clues: ['GOOD', 'MID', 'OPENING'], answer: 'NIGHT' },
      { clues: ['SUN', 'HARD', 'PARTY'], answer: 'HAT' },
      { clues: ['HAIR', 'WRIST', 'MONEY'], answer: 'BAND' },
    ],
    knot: 'STAND',
  },
  '2027-12-19': {
    triplets: [
      { clues: ['SHUT', 'GLASS', 'EVIL'], answer: 'EYE' },
      { clues: ['GROUND', 'HEDGE', 'ROAD'], answer: 'HOG' },
      { clues: ['SPORTS', 'SQUAD', 'CABLE'], answer: 'CAR' },
    ],
    knot: 'WASH',
  },
  '2027-12-20': {
    triplets: [
      { clues: ['POT', 'PECAN', 'APPLE'], answer: 'PIE' },
      { clues: ['CROSS', 'MONKEY', 'SPACE'], answer: 'BAR' },
      { clues: ['WORK', 'OVER', 'OUT'], answer: 'FLOW' },
    ],
    knot: 'CHART',
  },
  '2027-12-21': {
    triplets: [
      { clues: ['GRILLED', 'GOAT', 'COTTAGE'], answer: 'CHEESE' },
      { clues: ['POOL', 'PERIODIC', 'DINNER'], answer: 'TABLE' },
      { clues: ['BACK', 'WHITE', 'BRAIN'], answer: 'WASH' },
    ],
    knot: 'CLOTH',
  },
  '2027-12-22': {
    triplets: [
      { clues: ['DUST', 'UNDER', 'HARD'], answer: 'COVER' },
      { clues: ['PLAY', 'FEED', 'CUT'], answer: 'BACK' },
      { clues: ['WATER', 'HOT', 'SEA'], answer: 'BED' },
    ],
    knot: 'STORY',
  },
  '2027-12-23': {
    triplets: [
      { clues: ['MOSH', 'SAND', 'FIRE'], answer: 'PIT' },
      { clues: ['MARK', 'SHAKE', 'MELT'], answer: 'DOWN' },
      { clues: ['OVER', 'HEART', 'HOME'], answer: 'LAND' },
    ],
    knot: 'FALL',
  },
  '2027-12-24': {
    triplets: [
      { clues: ['SOFT', 'TROUBLE', 'BLIND'], answer: 'SPOT' },
      { clues: ['SCREEN', 'SUN', 'FRONT'], answer: 'PORCH' },
      { clues: ['BACK', 'OFF', 'CENTER'], answer: 'STAGE' },
    ],
    knot: 'LIGHT',
  },
  '2027-12-25': {
    triplets: [
      { clues: ['SHOW', 'BLAST', 'TIP'], answer: 'OFF' },
      { clues: ['HEAD', 'BREW', 'CHESS'], answer: 'MASTER' },
      { clues: ['PLAY', 'DARK', 'LUNCH'], answer: 'ROOM' },
    ],
    knot: 'KEY',
  },
  '2027-12-26': {
    triplets: [
      { clues: ['SKETCH', 'BRAKE', 'KEY'], answer: 'PAD' },
      { clues: ['PIN', 'FIGURE', 'KNUCKLE'], answer: 'HEAD' },
      { clues: ['HOT', 'THIN', 'SEA'], answer: 'AIR' },
    ],
    knot: 'LOCK',
  },
  '2027-12-27': {
    triplets: [
      { clues: ['YELLOW', 'POT', 'PORK'], answer: 'BELLY' },
      { clues: ['SHORE', 'PICKUP', 'CLOTHES'], answer: 'LINE' },
      { clues: ['COFFEE', 'OUT', 'LUCKY'], answer: 'BREAK' },
    ],
    knot: 'DANCE',
  },
  '2027-12-28': {
    triplets: [
      { clues: ['GARDEN', 'WAR', 'FOOT'], answer: 'PATH' },
      { clues: ['BOWLING', 'BACK', 'BLIND'], answer: 'ALLEY' },
      { clues: ['WATER', 'STATE', 'DOG'], answer: 'PARK' },
    ],
    knot: 'WAY',
  },
  '2027-12-29': {
    triplets: [
      { clues: ['CLOCK', 'ABOUT', 'TYPE'], answer: 'FACE' },
      { clues: ['COVER', 'SHAKE', 'POP'], answer: 'UP' },
      { clues: ['HIGH', 'EASY', 'ROCKING'], answer: 'CHAIR' },
    ],
    knot: 'LIFT',
  },
  '2027-12-30': {
    triplets: [
      { clues: ['MAGNIFYING', 'CHAMPAGNE', 'STAINED'], answer: 'GLASS' },
      { clues: ['PUTTING', 'EVER', 'OLIVE'], answer: 'GREEN' },
      { clues: ['NIGHT', 'BOARDING', 'AFTER'], answer: 'SCHOOL' },
    ],
    knot: 'HOUSE',
  },
  '2027-12-31': {
    triplets: [
      { clues: ['CLOTHES', 'BOBBY', 'KING'], answer: 'PIN' },
      { clues: ['POCKET', 'BUTTER', 'STEAK'], answer: 'KNIFE' },
      { clues: ['GRAND', 'NEWS', 'MUSIC'], answer: 'STAND' },
    ],
    knot: 'POINT',
  },
  '2028-01-01': {
    triplets: [
      { clues: ['HORSE', 'DOUBLE', 'FOUL'], answer: 'PLAY' },
      { clues: ['DAY', 'BOOT', 'SPACE'], answer: 'CAMP' },
      { clues: ['JOB', 'CRAFT', 'BOOK'], answer: 'FAIR' },
    ],
    knot: 'GROUND',
  },
  '2028-01-02': {
    triplets: [
      { clues: ['ROCK', 'ROOF', 'ROSE'], answer: 'GARDEN' },
      { clues: ['COTTON', 'PIG', 'SHIRT'], answer: 'TAIL' },
      { clues: ['SEA', 'SPRING', 'BATH'], answer: 'WATER' },
    ],
    knot: 'GATE',
  },
  '2028-01-03': {
    triplets: [
      { clues: ['DANCE', 'FACTORY', 'FOREST'], answer: 'FLOOR' },
      { clues: ['HIDING', 'WORK', 'MEETING'], answer: 'PLACE' },
      { clues: ['FRONT', 'SCREEN', 'OUT'], answer: 'DOOR' },
    ],
    knot: 'MAT',
  },
  '2028-01-04': {
    triplets: [
      { clues: ['PIXIE', 'SAW', 'CHALK'], answer: 'DUST' },
      { clues: ['DRY', 'BLACK', 'THIN'], answer: 'ICE' },
      { clues: ['TAIL', 'DOWN', 'CROSS'], answer: 'WIND' },
    ],
    knot: 'STORM',
  },
  '2028-01-05': {
    triplets: [
      { clues: ['SURE', 'QUICK', 'WILD'], answer: 'FIRE' },
      { clues: ['CHATTER', 'BEAT', 'JUKE'], answer: 'BOX' },
      { clues: ['BULL', 'SERVICE', 'POLICE'], answer: 'DOG' },
    ],
    knot: 'WOOD',
  },
  '2028-01-06': {
    triplets: [
      { clues: ['MALL', 'LAB', 'MUSK'], answer: 'RAT' },
      { clues: ['HOUSE', 'BUTTER', 'BAR'], answer: 'FLY' },
      { clues: ['HIGH', 'AIR', 'WIND'], answer: 'SPEED' },
    ],
    knot: 'TRAP',
  },
  '2028-01-07': {
    triplets: [
      { clues: ['ARMS', 'FOOT', 'RELAY'], answer: 'RACE' },
      { clues: ['FIRST', 'BACK', 'UP'], answer: 'DRAFT' },
      { clues: ['FIRE', 'BRICK', 'PIECE'], answer: 'WORK' },
    ],
    knot: 'HORSE',
  },
  '2028-01-08': {
    triplets: [
      { clues: ['DIESEL', 'SEARCH', 'STEAM'], answer: 'ENGINE' },
      { clues: ['CAPITAL', 'SISTER', 'BIG'], answer: 'CITY' },
      { clues: ['COUNTRY', 'OFF', 'TOLL'], answer: 'ROAD' },
    ],
    knot: 'BLOCK',
  },
  '2028-01-09': {
    triplets: [
      { clues: ['ICE', 'SUN', 'BIRD'], answer: 'BATH' },
      { clues: ['SPRING', 'PART', 'STORY'], answer: 'TIME' },
      { clues: ['SWAN', 'SKY', 'HIGH'], answer: 'DIVE' },
    ],
    knot: 'BOMB',
  },
  '2028-01-10': {
    triplets: [
      { clues: ['COUNTER', 'HEAT', 'BATHROOM'], answer: 'SINK' },
      { clues: ['CAVE', 'WEATHER', 'FIRE'], answer: 'MAN' },
      { clues: ['PASS', 'SEA', 'AIR'], answer: 'PORT' },
    ],
    knot: 'HOLE',
  },
  '2028-01-11': {
    triplets: [
      { clues: ['FOOD', 'MAID', 'ROOM'], answer: 'SERVICE' },
      { clues: ['SUBWAY', 'STEAM', 'GRAVY'], answer: 'TRAIN' },
      { clues: ['CLOSET', 'DEEP', 'BACK'], answer: 'SPACE' },
    ],
    knot: 'STATION',
  },
  '2028-01-12': {
    triplets: [
      { clues: ['DAMAGE', 'CROWD', 'BIRTH'], answer: 'CONTROL' },
      { clues: ['GRANDFATHER', 'BODY', 'ALARM'], answer: 'CLOCK' },
      { clues: ['WEDDING', 'DINNER', 'DUMB'], answer: 'BELL' },
    ],
    knot: 'TOWER',
  },
  '2028-01-13': {
    triplets: [
      { clues: ['ANSWER', 'BALANCE', 'DRYER'], answer: 'SHEET' },
      { clues: ['WILD', 'BROWN', 'STICKY'], answer: 'RICE' },
      { clues: ['HOT', 'WHITE', 'DARK'], answer: 'CHOCOLATE' },
    ],
    knot: 'CAKE',
  },
  '2028-01-14': {
    triplets: [
      { clues: ['PEACE', 'DOLLAR', 'PLUS'], answer: 'SIGN' },
      { clues: ['FLOOD', 'STARTING', 'CASTLE'], answer: 'GATE' },
      { clues: ['TABLE', 'STREET', 'DESK'], answer: 'LAMP' },
    ],
    knot: 'POST',
  },
  '2028-01-15': {
    triplets: [
      { clues: ['TOW', 'PICKUP', 'GARBAGE'], answer: 'TRUCK' },
      { clues: ['TAKE', 'TURN', 'PULL'], answer: 'OVER' },
      { clues: ['PHONE', 'TROPHY', 'HEAD'], answer: 'CASE' },
    ],
    knot: 'LOAD',
  },
  '2028-01-16': {
    triplets: [
      { clues: ['WIND', 'COUCH', 'KITE'], answer: 'SURF' },
      { clues: ['GAS', 'PLAY', 'DUCK'], answer: 'BILL' },
      { clues: ['TEA', 'SUCTION', 'PAPER'], answer: 'CUP' },
    ],
    knot: 'BOARD',
  },
  '2028-01-17': {
    triplets: [
      { clues: ['UNION', 'LUMBER', 'FLAP'], answer: 'JACK' },
      { clues: ['STEPPING', 'HAIL', 'SAND'], answer: 'STONE' },
      { clues: ['ROCK', 'SEA', 'GUEST'], answer: 'STAR' },
    ],
    knot: 'FRUIT',
  },
  '2028-01-18': {
    triplets: [
      { clues: ['TRUCK', 'DOOR', 'BUS'], answer: 'STOP' },
      { clues: ['THUNDER', 'LADY', 'LOVE'], answer: 'BIRD' },
      { clues: ['POKER', 'SLEEPLESS', 'GAME'], answer: 'NIGHT' },
    ],
    knot: 'WATCH',
  },
  '2028-01-19': {
    triplets: [
      { clues: ['SEE', 'RIP', 'CHAIN'], answer: 'SAW' },
      { clues: ['BLACK', 'CAYENNE', 'BELL'], answer: 'PEPPER' },
      { clues: ['WALL', 'NEWS', 'TOILET'], answer: 'PAPER' },
    ],
    knot: 'MILL',
  },
  '2028-01-20': {
    triplets: [
      { clues: ['GOLD', 'COAL', 'LAND'], answer: 'MINE' },
      { clues: ['OLIVE', 'COCONUT', 'SNAKE'], answer: 'OIL' },
      { clues: ['AIR', 'BRUTE', 'WORK'], answer: 'FORCE' },
    ],
    knot: 'FIELD',
  },
  '2028-01-21': {
    triplets: [
      { clues: ['STAGE', 'SKELETON', 'FLIGHT'], answer: 'CREW' },
      { clues: ['SALAD', 'NOODLE', 'FISH'], answer: 'BOWL' },
      { clues: ['ICE', 'STONE', 'HEAD'], answer: 'COLD' },
    ],
    knot: 'CUT',
  },
  '2028-01-22': {
    triplets: [
      { clues: ['SHE', 'ARCTIC', 'TIMBER'], answer: 'WOLF' },
      { clues: ['RED', 'SILVER', 'DESERT'], answer: 'FOX' },
      { clues: ['COLD', 'BLUE', 'BAD'], answer: 'BLOOD' },
    ],
    knot: 'HOUND',
  },
  '2028-01-23': {
    triplets: [
      { clues: ['BARREL', 'SPRING', 'DRUM'], answer: 'ROLL' },
      { clues: ['SMART', 'MOBILE', 'MICRO'], answer: 'PHONE' },
      { clues: ['FIRE', 'HOT', 'POWER'], answer: 'HOUSE' },
    ],
    knot: 'CALL',
  },
  '2028-01-24': {
    triplets: [
      { clues: ['MALL', 'GOOD', 'TRAFFIC'], answer: 'COP' },
      { clues: ['BALANCING', 'DISAPPEARING', 'CIRCUS'], answer: 'ACT' },
      { clues: ['PLASTER', 'OVER', 'FORE'], answer: 'CAST' },
    ],
    knot: 'OUT',
  },
  '2028-01-25': {
    triplets: [
      { clues: ['BRICK', 'PAY', 'SEA'], answer: 'WALL' },
      { clues: ['FLASH', 'CALL', 'HARD'], answer: 'BACK' },
      { clues: ['DOWN', 'OUT', 'POOL'], answer: 'SIDE' },
    ],
    knot: 'STREET',
  },
  '2028-01-26': {
    triplets: [
      { clues: ['FENCE', 'FLAG', 'GUIDE'], answer: 'POST' },
      { clues: ['FOOD', 'DATA', 'SAND'], answer: 'BANK' },
      { clues: ['BLUE', 'LOVE', 'KEY'], answer: 'NOTE' },
    ],
    knot: 'CARD',
  },
  '2028-01-27': {
    triplets: [
      { clues: ['SEWING', 'SLOT', 'VENDING'], answer: 'MACHINE' },
      { clues: ['THUMB', 'RUSTY', 'FINGER'], answer: 'NAIL' },
      { clues: ['ICE', 'SNOW', 'THINKING'], answer: 'CAP' },
    ],
    knot: 'GUN',
  },
  '2028-01-28': {
    triplets: [
      { clues: ['CASHEW', 'PEANUT', 'SHEA'], answer: 'BUTTER' },
      { clues: ['EAR', 'NOSE', 'BOXING'], answer: 'RING' },
      { clues: ['BLOW', 'WHITE', 'TUNA'], answer: 'FISH' },
    ],
    knot: 'FINGER',
  },
  '2028-01-29': {
    triplets: [
      { clues: ['STARTER', 'FOSTER', 'SECOND'], answer: 'HOME' },
      { clues: ['HEAVY', 'LIGHT', 'GUARD'], answer: 'DUTY' },
      { clues: ['TURN', 'MOVE', 'TAKE'], answer: 'OUT' },
    ],
    knot: 'BOUND',
  },
  '2028-01-30': {
    triplets: [
      { clues: ['WIND', 'ANT', 'FISH'], answer: 'FARM' },
      { clues: ['OUT', 'COPY', 'BIRTH'], answer: 'RIGHT' },
      { clues: ['HAPPY', 'ZERO', 'ELEVENTH'], answer: 'HOUR' },
    ],
    knot: 'HAND',
  },
  '2028-01-31': {
    triplets: [
      { clues: ['TURKEY', 'BOTTLE', 'TURTLE'], answer: 'NECK' },
      { clues: ['RED', 'EAGLE', 'PINK'], answer: 'EYE' },
      { clues: ['FLAT', 'LEAD', 'BIG'], answer: 'FOOT' },
    ],
    knot: 'WEAR',
  },
  '2028-02-01': {
    triplets: [
      { clues: ['OPEN', 'DEAD', 'MID'], answer: 'AIR' },
      { clues: ['SOUND', 'MAIN', 'ON'], answer: 'STAGE' },
      { clues: ['FREE', 'FIRST', 'LONG'], answer: 'HAND' },
    ],
    knot: 'CRAFT',
  },
  '2028-02-02': {
    triplets: [
      { clues: ['LOAN', 'CARD', 'TIGER'], answer: 'SHARK' },
      { clues: ['GARDEN', 'CORN', 'GRASS'], answer: 'SNAKE' },
      { clues: ['JITTER', 'BED', 'FIRE'], answer: 'BUG' },
    ],
    knot: 'BITE',
  },
  '2028-02-03': {
    triplets: [
      { clues: ['HOUSE', 'ICE', 'PALM'], answer: 'WINE' },
      { clues: ['FLAT', 'SHINGLE', 'SUN'], answer: 'ROOF' },
      { clues: ['PAPER', 'TEA', 'BATH'], answer: 'TOWEL' },
    ],
    knot: 'RACK',
  },
  '2028-02-04': {
    triplets: [
      { clues: ['DEVILED', 'EASTER', 'NEST'], answer: 'EGG' },
      { clues: ['PEA', 'BUTTER', 'DOUGH'], answer: 'NUT' },
      { clues: ['CHERRY', 'STINK', 'SMOKE'], answer: 'BOMB' },
    ],
    knot: 'SHELL',
  },
  '2028-02-05': {
    triplets: [
      { clues: ['SHORT', 'MARBLE', 'BIRTHDAY'], answer: 'CAKE' },
      { clues: ['DAY', 'DEATH', 'HOSPITAL'], answer: 'BED' },
      { clues: ['TOMATO', 'HOT', 'CHEESE'], answer: 'SAUCE' },
    ],
    knot: 'PAN',
  },
  '2028-02-06': {
    triplets: [
      { clues: ['GATE', 'PLANE', 'SUGAR'], answer: 'CRASH' },
      { clues: ['LEMON', 'BLUE', 'CRAB'], answer: 'GRASS' },
      { clues: ['SOFT', 'HARD', 'RED'], answer: 'WOOD' },
    ],
    knot: 'LAND',
  },
  '2028-02-07': {
    triplets: [
      { clues: ['DEAD', 'GRID', 'ARM'], answer: 'LOCK' },
      { clues: ['NECK', 'ZIP', 'BOW'], answer: 'TIE' },
      { clues: ['WITCH', 'TREASURE', 'MAN'], answer: 'HUNT' },
    ],
    knot: 'DOWN',
  },
  '2028-02-08': {
    triplets: [
      { clues: ['UPPER', 'FIRST', 'GYM'], answer: 'CLASS' },
      { clues: ['WILL', 'HORSE', 'FIRE'], answer: 'POWER' },
      { clues: ['CENTER', 'AIR', 'BACK'], answer: 'FIELD' },
    ],
    knot: 'TRIP',
  },
  '2028-02-09': {
    triplets: [
      { clues: ['SUN', 'CHOPPING', 'CINDER'], answer: 'BLOCK' },
      { clues: ['BIKE', 'HIKING', 'NATURE'], answer: 'TRAIL' },
      { clues: ['METEOR', 'BABY', 'BRIDAL'], answer: 'SHOWER' },
    ],
    knot: 'HEAD',
  },
  '2028-02-10': {
    triplets: [
      { clues: ['COUCH', 'PIN', 'WHOOPEE'], answer: 'CUSHION' },
      { clues: ['UNDER', 'COFFEE', 'BATTLE'], answer: 'GROUND' },
      { clues: ['AISLE', 'LOVE', 'CAR'], answer: 'SEAT' },
    ],
    knot: 'COVER',
  },
  '2028-02-11': {
    triplets: [
      { clues: ['PAY', 'SPOT', 'REALITY'], answer: 'CHECK' },
      { clues: ['STEAM', 'PIRATE', 'FLAG'], answer: 'SHIP' },
      { clues: ['HOME', 'HEAD', 'MUSIC'], answer: 'ROOM' },
    ],
    knot: 'MATE',
  },
  '2028-02-12': {
    triplets: [
      { clues: ['FREEZE', 'PHONE', 'LASER'], answer: 'TAG' },
      { clues: ['FIRST', 'BLIND', 'DUE'], answer: 'DATE' },
      { clues: ['FAN', 'WHEEL', 'AIR'], answer: 'BASE' },
    ],
    knot: 'LINE',
  },
  '2028-02-13': {
    triplets: [
      { clues: ['WOLF', 'TIN', 'PENNY'], answer: 'WHISTLE' },
      { clues: ['GOLD', 'TEA', 'MAPLE'], answer: 'LEAF' },
      { clues: ['LOOKING', 'SPY', 'SHOT'], answer: 'GLASS' },
    ],
    knot: 'BLOWER',
  },
  '2028-02-14': {
    triplets: [
      { clues: ['FOOD', 'APPLE', 'GOLF'], answer: 'CART' },
      { clues: ['LAPEL', 'SAFETY', 'HAIR'], answer: 'PIN' },
      { clues: ['EYE', 'OFF', 'WATER'], answer: 'COLOR' },
    ],
    knot: 'WHEEL',
  },
  '2028-02-15': {
    triplets: [
      { clues: ['HORROR', 'FAIRY', 'LOVE'], answer: 'STORY' },
      { clues: ['THEME', 'FOLK', 'TORCH'], answer: 'SONG' },
      { clues: ['BACK', 'PICK', 'AIR'], answer: 'POCKET' },
    ],
    knot: 'BOOK',
  },
  '2028-02-16': {
    triplets: [
      { clues: ['HOT', 'DEEP', 'UNDER'], answer: 'WATER' },
      { clues: ['BEAN', 'SAND', 'MONEY'], answer: 'BAG' },
      { clues: ['COAT', 'FISH', 'FOX'], answer: 'TAIL' },
    ],
    knot: 'PIPE',
  },
  '2028-02-17': {
    triplets: [
      { clues: ['ROUND', 'KITCHEN', 'POKER'], answer: 'TABLE' },
      { clues: ['SHOT', 'POP', 'FLARE'], answer: 'GUN' },
      { clues: ['LAKE', 'RIVER', 'COLD'], answer: 'FRONT' },
    ],
    knot: 'RUNNER',
  },
  '2028-02-18': {
    triplets: [
      { clues: ['TAILOR', 'MAN', 'HAND'], answer: 'MADE' },
      { clues: ['TRAIN', 'SWING', 'BOX'], answer: 'SET' },
      { clues: ['ICE', 'DRAFT', 'GUITAR'], answer: 'PICK' },
    ],
    knot: 'UP',
  },
  '2028-02-19': {
    triplets: [
      { clues: ['GOLF', 'KID', 'RUBBER'], answer: 'GLOVE' },
      { clues: ['SLEEPING', 'BITTER', 'POISON'], answer: 'PILL' },
      { clues: ['RECORD', 'DEAL', 'CODE'], answer: 'BREAKER' },
    ],
    knot: 'BOX',
  },
  '2028-02-20': {
    triplets: [
      { clues: ['ANKLE', 'RAIN', 'COWBOY'], answer: 'BOOT' },
      { clues: ['TENNIS', 'SNOW', 'GYM'], answer: 'SHOE' },
      { clues: ['HALF', 'FULL', 'BLUE'], answer: 'MOON' },
    ],
    knot: 'SHINE',
  },
  '2028-02-21': {
    triplets: [
      { clues: ['TRAILER', 'AMUSEMENT', 'CAR'], answer: 'PARK' },
      { clues: ['LIGHT', 'DEAD', 'FEATHER'], answer: 'WEIGHT' },
      { clues: ['HOME', 'OVER', 'PAPER'], answer: 'WORK' },
    ],
    knot: 'BENCH',
  },
  '2028-02-22': {
    triplets: [
      { clues: ['HARD', 'TEE', 'COTTON'], answer: 'BALL' },
      { clues: ['BIRTHDAY', 'FLASH', 'GREEN'], answer: 'CARD' },
      { clues: ['PEG', 'CHESS', 'HEAD'], answer: 'BOARD' },
    ],
    knot: 'GAME',
  },
  '2028-02-23': {
    triplets: [
      { clues: ['LOOSE', 'SPLIT', 'BOOK'], answer: 'END' },
      { clues: ['BACK', 'NAME', 'RAIN'], answer: 'DROP' },
      { clues: ['MEAL', 'DAY', 'NIGHT'], answer: 'TIME' },
    ],
    knot: 'ZONE',
  },
  '2028-02-24': {
    triplets: [
      { clues: ['FINAL', 'OVER', 'ROUGH'], answer: 'DRAFT' },
      { clues: ['BEET', 'GINGER', 'UP'], answer: 'ROOT' },
      { clues: ['STATE', 'SPACE', 'WATER'], answer: 'CRAFT' },
    ],
    knot: 'BEER',
  },
  '2028-02-25': {
    triplets: [
      { clues: ['NOSE', 'DEEP', 'SCUBA'], answer: 'DIVE' },
      { clues: ['APPLE', 'ORANGE', 'TOMATO'], answer: 'JUICE' },
      { clues: ['ARM', 'HARD', 'EYE'], answer: 'CANDY' },
    ],
    knot: 'BAR',
  },
  '2028-02-26': {
    triplets: [
      { clues: ['LIFT', 'RIP', 'PEEL'], answer: 'OFF' },
      { clues: ['BULLET', 'FREIGHT', 'TOY'], answer: 'TRAIN' },
      { clues: ['HORSE', 'RAT', 'SACK'], answer: 'RACE' },
    ],
    knot: 'TRACK',
  },
  '2028-02-27': {
    triplets: [
      { clues: ['BIRTH', 'MARKET', 'COMMON'], answer: 'PLACE' },
      { clues: ['MEAL', 'PARKING', 'SEASON'], answer: 'TICKET' },
      { clues: ['HOT', 'COFFEE', 'MELTING'], answer: 'POT' },
    ],
    knot: 'HOLDER',
  },
  '2028-02-28': {
    triplets: [
      { clues: ['DIRT', 'PUSH', 'TRAIL'], answer: 'BIKE' },
      { clues: ['PLANT', 'BABY', 'FISH'], answer: 'FOOD' },
      { clues: ['SKELETON', 'ENTER', 'CAR'], answer: 'KEY' },
    ],
    knot: 'CHAIN',
  },
  '2028-02-29': {
    triplets: [
      { clues: ['MATCH', 'TOSS', 'BATTER'], answer: 'UP' },
      { clues: ['FACE', 'COUNT', 'TAKE'], answer: 'DOWN' },
      { clues: ['STEAM', 'GRAVY', 'BANANA'], answer: 'BOAT' },
    ],
    knot: 'LOAD',
  },
  '2028-03-01': {
    triplets: [
      { clues: ['FORTUNE', 'SUGAR', 'BUTTER'], answer: 'COOKIE' },
      { clues: ['TRIP', 'BARB', 'HARD'], answer: 'WIRE' },
      { clues: ['ICE', 'SOAP', 'SAND'], answer: 'BOX' },
    ],
    knot: 'CUTTER',
  },
  '2028-03-02': {
    triplets: [
      { clues: ['SEA', 'CRUSHED', 'SHAVED'], answer: 'ICE' },
      { clues: ['TIRE', 'CAST', 'WAFFLE'], answer: 'IRON' },
      { clues: ['AIR', 'WORK', 'HEAD'], answer: 'SPACE' },
    ],
    knot: 'AGE',
  },
  '2028-03-03': {
    triplets: [
      { clues: ['MOVIE', 'PROM', 'OVER'], answer: 'NIGHT' },
      { clues: ['FIST', 'PRIZE', 'SWORD'], answer: 'FIGHT' },
      { clues: ['PLAY', 'GUEST', 'COMIC'], answer: 'BOOK' },
    ],
    knot: 'CLUB',
  },
  '2028-03-04': {
    triplets: [
      { clues: ['MUD', 'CREAM', 'HUMBLE'], answer: 'PIE' },
      { clues: ['PEN', 'USER', 'FILE'], answer: 'NAME' },
      { clues: ['NOTE', 'SCRATCH', 'GRAPH'], answer: 'PAPER' },
    ],
    knot: 'PLATE',
  },
  '2028-03-05': {
    triplets: [
      { clues: ['CAMP', 'JOB', 'BUILDING'], answer: 'SITE' },
      { clues: ['MAIN', 'HIGH', 'EASY'], answer: 'STREET' },
      { clues: ['BACK', 'CROSS', 'DIRT'], answer: 'ROAD' },
    ],
    knot: 'MAP',
  },
  '2028-03-06': {
    triplets: [
      { clues: ['WASTE', 'PICNIC', 'BREAD'], answer: 'BASKET' },
      { clues: ['QUIZ', 'FLOOR', 'GAME'], answer: 'SHOW' },
      { clues: ['SPACE', 'MONKEY', 'TRACK'], answer: 'SUIT' },
    ],
    knot: 'CASE',
  },
  '2028-03-07': {
    triplets: [
      { clues: ['ARM', 'LAWN', 'ELECTRIC'], answer: 'CHAIR' },
      { clues: ['CELLAR', 'CLOSET', 'SLIDING'], answer: 'DOOR' },
      { clues: ['FAN', 'AIR', 'CHAIN'], answer: 'MAIL' },
    ],
    knot: 'MAN',
  },
  '2028-03-08': {
    triplets: [
      { clues: ['WHOLE', 'COCONUT', 'BUTTER'], answer: 'MILK' },
      { clues: ['SNACK', 'GRANOLA', 'HANDLE'], answer: 'BAR' },
      { clues: ['BATH', 'COURT', 'STEAK'], answer: 'HOUSE' },
    ],
    knot: 'MAID',
  },
  '2028-03-09': {
    triplets: [
      { clues: ['CLOSE', 'CURTAIN', 'LAST'], answer: 'CALL' },
      { clues: ['SHOOTING', 'FILM', 'LUCKY'], answer: 'STAR' },
      { clues: ['FULL', 'WHISTLE', 'BACK'], answer: 'STOP' },
    ],
    knot: 'SIGN',
  },
  '2028-03-10': {
    triplets: [
      { clues: ['THROW', 'COME', 'PAPER'], answer: 'BACK' },
      { clues: ['BED', 'OVER', 'HOT'], answer: 'HEAD' },
      { clues: ['BUCK', 'BABY', 'SWEET'], answer: 'TOOTH' },
    ],
    knot: 'ACHE',
  },
  '2028-03-11': {
    triplets: [
      { clues: ['CITY', 'SHUTTLE', 'TOUR'], answer: 'BUS' },
      { clues: ['STUDY', 'MESS', 'DANCE'], answer: 'HALL' },
      { clues: ['LAY', 'HAND', 'GAME'], answer: 'OVER' },
    ],
    knot: 'PASS',
  },
  '2028-03-12': {
    triplets: [
      { clues: ['RAIN', 'SLOW', 'TAP'], answer: 'DANCE' },
      { clues: ['CORNER', 'HEAD', 'HOME'], answer: 'OFFICE' },
      { clues: ['ICED', 'HIGH', 'BLACK'], answer: 'TEA' },
    ],
    knot: 'PARTY',
  },
  '2028-03-13': {
    triplets: [
      { clues: ['TRADING', 'OCEAN', 'GROUND'], answer: 'FLOOR' },
      { clues: ['END', 'FAIR', 'WAITING'], answer: 'GAME' },
      { clues: ['GRILL', 'RING', 'STATION'], answer: 'MASTER' },
    ],
    knot: 'PLAN',
  },
  '2028-03-14': {
    triplets: [
      { clues: ['COCKTAIL', 'GARDEN', 'SEARCH'], answer: 'PARTY' },
      { clues: ['SPEECH', 'TRIAL', 'WEATHER'], answer: 'BALLOON' },
      { clues: ['JET', 'FANNY', 'WOLF'], answer: 'PACK' },
    ],
    knot: 'ANIMAL',
  },
  '2028-03-15': {
    triplets: [
      { clues: ['HIDE', 'BRANCH', 'READ'], answer: 'OUT' },
      { clues: ['PENCIL', 'PILLOW', 'COLD'], answer: 'CASE' },
      { clues: ['WALK', 'DROP', 'PLUG'], answer: 'IN' },
    ],
    knot: 'LAW',
  },
  '2028-03-16': {
    triplets: [
      { clues: ['SODA', 'BEER', 'WATERING'], answer: 'CAN' },
      { clues: ['COVER', 'NEWS', 'CHAIN'], answer: 'LETTER' },
      { clues: ['NAKED', 'FISH', 'BLACK'], answer: 'EYE' },
    ],
    knot: 'OPENER',
  },
  '2028-03-17': {
    triplets: [
      { clues: ['RABBIT', 'CLUB', 'BARE'], answer: 'FOOT' },
      { clues: ['UPPER', 'RANCH', 'DECK'], answer: 'HAND' },
      { clues: ['WIND', 'FLAT', 'SUN'], answer: 'SCREEN' },
    ],
    knot: 'PRINT',
  },
  '2028-03-18': {
    triplets: [
      { clues: ['FINGER', 'WAR', 'FACE'], answer: 'PAINT' },
      { clues: ['HELP', 'CITY', 'SPORTS'], answer: 'DESK' },
      { clues: ['MID', 'OPENING', 'PAY'], answer: 'DAY' },
    ],
    knot: 'JOB',
  },
  '2028-03-19': {
    triplets: [
      { clues: ['DARK', 'ROCKING', 'HOBBY'], answer: 'HORSE' },
      { clues: ['PASSION', 'GRAPE', 'DRAGON'], answer: 'FRUIT' },
      { clues: ['CEASE', 'CAMP', 'RAPID'], answer: 'FIRE' },
    ],
    knot: 'FLY',
  },
  '2028-03-20': {
    triplets: [
      { clues: ['WHALE', 'SMART', 'NEIGHBORHOOD'], answer: 'WATCH' },
      { clues: ['LAP', 'CARROT', 'MUFFIN'], answer: 'TOP' },
      { clues: ['SECURITY', 'BODY', 'MOUTH'], answer: 'GUARD' },
    ],
    knot: 'DOG',
  },
  '2028-03-21': {
    triplets: [
      { clues: ['FUNERAL', 'NURSING', 'MOBILE'], answer: 'HOME' },
      { clues: ['PUPPY', 'FIRST', 'TOUGH'], answer: 'LOVE' },
      { clues: ['MUSCLE', 'DINING', 'STOCK'], answer: 'CAR' },
    ],
    knot: 'SICK',
  },
  '2028-03-22': {
    triplets: [
      { clues: ['HOLE', 'FRUIT', 'RABBIT'], answer: 'PUNCH' },
      { clues: ['PEA', 'TOMATO', 'NOODLE'], answer: 'SOUP' },
      { clues: ['MOON', 'FAIRY', 'STAR'], answer: 'DUST' },
    ],
    knot: 'BOWL',
  },
  '2028-03-23': {
    triplets: [
      { clues: ['MEASURING', 'COFFEE', 'WORLD'], answer: 'CUP' },
      { clues: ['HERMIT', 'BLUE', 'HORSESHOE'], answer: 'CRAB' },
      { clues: ['SWORD', 'CAT', 'ANGEL'], answer: 'FISH' },
    ],
    knot: 'CAKE',
  },
  '2028-03-24': {
    triplets: [
      { clues: ['SHOW', 'CHESS', 'MOUTH'], answer: 'PIECE' },
      { clues: ['BABY', 'SWEET', 'POP'], answer: 'CORN' },
      { clues: ['TAIL', 'FUNNY', 'BACK'], answer: 'BONE' },
    ],
    knot: 'MEAL',
  },
  '2028-03-25': {
    triplets: [
      { clues: ['KILLER', 'BUSY', 'SPELLING'], answer: 'BEE' },
      { clues: ['LOVE', 'WILD', 'REAL'], answer: 'LIFE' },
      { clues: ['UP', 'GULF', 'DOWN'], answer: 'STREAM' },
    ],
    knot: 'LINE',
  },
  '2028-03-26': {
    triplets: [
      { clues: ['RUST', 'ASTEROID', 'SAFETY'], answer: 'BELT' },
      { clues: ['FLASH', 'TEST', 'HARD'], answer: 'DRIVE' },
      { clues: ['SLEEP', 'CROSS', 'SPACE'], answer: 'WALK' },
    ],
    knot: 'WAY',
  },
  '2028-03-27': {
    triplets: [
      { clues: ['TALCUM', 'GUN', 'CHILI'], answer: 'POWDER' },
      { clues: ['FROG', 'TURKEY', 'LAST'], answer: 'LEG' },
      { clues: ['ARM', 'HEAD', 'BACK'], answer: 'REST' },
    ],
    knot: 'ROOM',
  },
  '2028-03-28': {
    triplets: [
      { clues: ['DIAMOND', 'TOE', 'WRESTLING'], answer: 'RING' },
      { clues: ['GANG', 'HATCH', 'ARCH'], answer: 'WAY' },
      { clues: ['LAKE', 'FEATHER', 'RIVER'], answer: 'BED' },
    ],
    knot: 'SIDE',
  },
  '2028-03-29': {
    triplets: [
      { clues: ['SEA', 'CASH', 'DAIRY'], answer: 'COW' },
      { clues: ['PREP', 'PRIVATE', 'SUNDAY'], answer: 'SCHOOL' },
      { clues: ['JINGLE', 'BAR', 'BLUE'], answer: 'BELL' },
    ],
    knot: 'BOY',
  },
  '2028-03-30': {
    triplets: [
      { clues: ['VILLAGE', 'WINTER', 'FOREST'], answer: 'GREEN' },
      { clues: ['KITE', 'HEART', 'SHOE'], answer: 'STRING' },
      { clues: ['IRISH', 'BLACK', 'ICED'], answer: 'COFFEE' },
    ],
    knot: 'BEAN',
  },
  '2028-03-31': {
    triplets: [
      { clues: ['TAP', 'RAIN', 'MINERAL'], answer: 'WATER' },
      { clues: ['OVER', 'HOME', 'WONDER'], answer: 'LAND' },
      { clues: ['SOFT', 'HARD', 'CLASSIC'], answer: 'ROCK' },
    ],
    knot: 'SLIDE',
  },
};

export default puzzles;
