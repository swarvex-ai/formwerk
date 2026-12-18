// The sounds of the catalogue. A new sound is one file in its category folder plus its import and its entry here,
// each on a line of its own (never two on one line: parallel tasks then merge cleanly, see .gitattributes).
import type { AnySound } from "./define";
import { click } from "./ui/click";
import { chime } from "./ui/chime";
import { pop } from "./ui/pop";
import { toggle } from "./ui/toggle";
import { buzz } from "./ui/buzz";
import { alert } from "./ui/alert";
import { heartMonitor } from "./ui/heart-monitor";
import { scannerBeep } from "./ui/scanner-beep";
import { serviceBell } from "./ui/service-bell";
import { shutter } from "./ui/shutter";
import { hit } from "./impact/hit";
import { explosion } from "./impact/explosion";
import { footstep } from "./movement/footstep";
import { rustle } from "./movement/rustle";
import { chain } from "./movement/chain";
import { hooves } from "./movement/hooves";
import { cartWheels } from "./movement/cart-wheels";
import { jump } from "./movement/jump";
import { whoosh } from "./movement/whoosh";
import { pickup } from "./effects/pickup";
import { zap } from "./effects/zap";
import { laser } from "./effects/laser";
import { bow } from "./effects/bow";
import { effort } from "./voice/effort";
import { pain } from "./voice/pain";
import { creature } from "./voice/creature";
import { rooster } from "./voice/rooster";
import { whinny } from "./voice/whinny";
import { elephant } from "./voice/elephant";
import { moo } from "./voice/moo";
import { meow } from "./voice/meow";
import { crow } from "./voice/crow";
import { gull } from "./voice/gull";
import { croak } from "./voice/croak";
import { hoot } from "./voice/hoot";
import { babble } from "./voice/babble";
import { wind } from "./ambience/wind";
import { typing } from "./ui/typing";
import { page } from "./ui/page";
import { glass } from "./impact/glass";
import { iceCrack } from "./impact/ice-crack";
import { appleBite } from "./impact/apple-bite";
import { clang } from "./impact/clang";
import { clockStrike } from "./impact/clock-strike";
import { knock } from "./impact/knock";
import { stamp } from "./impact/stamp";
import { stapler } from "./impact/stapler";
import { mailSlot } from "./impact/mail-slot";
import { wedging } from "./impact/wedging";
import { oreTip } from "./impact/ore-tip";
import { letterpress } from "./impact/letterpress";
import { nailing } from "./impact/nailing";
import { lockTurn } from "./impact/lock-turn";
import { diceRoll } from "./impact/dice-roll";
import { chessMove } from "./impact/chess-move";
import { bowling } from "./impact/bowling";
import { golfPutt } from "./impact/golf-putt";
import { ballClack } from "./impact/ball-clack";
import { pinballBumper } from "./impact/pinball-bumper";
import { breakfall } from "./impact/breakfall";
import { tennisRally } from "./impact/tennis-rally";
import { ollie } from "./movement/ollie";
import { micCheck } from "./effects/mic-check";
import { dribble } from "./impact/dribble";
import { dive } from "./impact/dive";
import { cardShuffle } from "./effects/card-shuffle";
import { woodBreak } from "./impact/wood-break";
import { axeChop } from "./impact/axe-chop";
import { cleaverChop } from "./impact/cleaver-chop";
import { breadTear } from "./impact/bread-tear";
import { pickaxe } from "./impact/pickaxe";
import { woodpecker } from "./impact/woodpecker";
import { bones } from "./impact/bones";
import { portcullis } from "./impact/portcullis";
import { bookClose } from "./impact/book-close";
import { dartHit } from "./impact/dart-hit";
import { beachBall } from "./impact/beach-ball";
import { cannonShot } from "./impact/cannon-shot";
import { splash } from "./movement/splash";
import { rowing } from "./movement/rowing";
import { hullDrag } from "./movement/hull-drag";
import { skateGlide } from "./movement/skate-glide";
import { skippingRope } from "./movement/skipping-rope";
import { slideSqueak } from "./movement/slide-squeak";
import { zipper } from "./movement/zipper";
import { flop } from "./movement/flop";
import { creak } from "./movement/creak";
import { stoneSlide } from "./movement/stone-slide";
import { doorSwing } from "./movement/door-swing";
import { drawer } from "./movement/drawer";
import { magic } from "./effects/magic";
import { stir } from "./effects/stir";
import { engine } from "./effects/engine";
import { heartbeat } from "./effects/heartbeat";
import { schoolBell } from "./effects/school-bell";
import { kettle } from "./effects/kettle";
import { milkSteam } from "./effects/milk-steam";
import { noodleSlurp } from "./effects/noodle-slurp";
import { steamThrow } from "./effects/steam-throw";
import { steamWhistle } from "./effects/steam-whistle";
import { guardWhistle } from "./effects/guard-whistle";
import { rain } from "./ambience/rain";
import { fire } from "./ambience/fire";
import { bunsenBurner } from "./ambience/bunsen-burner";
import { furnaceRoar } from "./ambience/furnace-roar";
import { sizzle } from "./ambience/sizzle";
import { hum } from "./ambience/hum";
import { thunder } from "./ambience/thunder";
import { applause } from "./ambience/applause";
import { flyover } from "./ambience/flyover";
import { liftoff } from "./ambience/liftoff";
import { engineRev } from "./ambience/engine-rev";
import { noteCounter } from "./effects/note-counter";
import { pizzaCutter } from "./effects/pizza-cutter";
import { dentalDrill } from "./effects/dental-drill";
import { coins } from "./effects/coins";
import { sift } from "./effects/sift";
import { grind } from "./effects/grind";
import { nature } from "./ambience/nature";
import { stream } from "./ambience/stream";
import { bees } from "./ambience/bees";
import { bathFill } from "./ambience/bath-fill";
import { drum } from "./impact/drum";
import { reelMower } from "./ambience/reel-mower";
import { steamTrain } from "./ambience/steam-train";
import { millstone } from "./ambience/millstone";
import { spinning } from "./ambience/spinning";
import { sewingMachine } from "./ambience/sewing-machine";
import { pottersWheel } from "./ambience/potters-wheel";
import { spinCycle } from "./ambience/spin-cycle";
import { filmProjector } from "./ambience/film-projector";
import { domeTurn } from "./ambience/dome-turn";
import { anemometer } from "./ambience/anemometer";
import { drip } from "./ambience/drip";
import { bubbling } from "./ambience/bubbling";
import { airPump } from "./ambience/air-pump";
import { saw } from "./effects/saw";
import { planing } from "./effects/planing";
import { scrub } from "./effects/scrub";
import { grooming } from "./effects/grooming";
import { loom } from "./ambience/loom";
import { ticking } from "./ambience/ticking";
import { kneading } from "./effects/kneading";
import { grapeCrush } from "./effects/grape-crush";
import { butterChurn } from "./effects/butter-churn";
import { swordDraw } from "./effects/sword-draw";
import { pour } from "./effects/pour";
import { refuel } from "./effects/refuel";
import { strengthTest } from "./effects/strength-test";
import { watering } from "./effects/watering";
import { grainPour } from "./effects/grain-pour";
import { cork } from "./effects/cork";
import { hatbox } from "./effects/hatbox";
import { perfumeSpray } from "./effects/perfume-spray";
import { lensClick } from "./effects/lens-click";
import { tattooMachine } from "./effects/tattoo-machine";
import { bottleOpener } from "./effects/bottle-opener";
import { keyCutting } from "./effects/key-cutting";
import { paperFold } from "./effects/paper-fold";
import { wickSnuff } from "./effects/wick-snuff";
import { unroll } from "./effects/unroll";
import { cuckoo } from "./effects/cuckoo";
import { fizz } from "./effects/fizz";
import { blowOut } from "./effects/blow-out";
import { waves } from "./ambience/waves";
import { shipBell } from "./effects/ship-bell";
import { bikeBell } from "./effects/bike-bell";
import { cellophane } from "./effects/cellophane";
import { horn } from "./effects/horn";
import { foghorn } from "./effects/foghorn";
import { siren } from "./effects/siren";
import { hedgeShears } from "./effects/hedge-shears";
import { pencilSharpener } from "./effects/pencil-sharpener";
import { reel } from "./effects/reel";
import { belayRope } from "./effects/belay-rope";
import { ropeCreak } from "./effects/rope-creak";
import { spinningTop } from "./effects/spinning-top";
import { drumroll } from "./effects/drumroll";
import { jackhammer } from "./effects/jackhammer";
import { ratchet } from "./effects/ratchet";
import { writing } from "./effects/writing";
import { brushStroke } from "./effects/brush-stroke";
import { winding } from "./effects/winding";
import { sanding } from "./effects/sanding";
import { knitting } from "./effects/knitting";
import { snip } from "./effects/snip";
import { stitch } from "./effects/stitch";
import { dig } from "./effects/dig";
import { scoop } from "./effects/scoop";
import { rake } from "./effects/rake";
import { rollingPin } from "./effects/rolling-pin";
import { bellows } from "./effects/bellows";
import { strop } from "./effects/strop";
import { flashCharge } from "./effects/flash-charge";
import { radioTune } from "./effects/radio-tune";
import { recordScratch } from "./effects/record-scratch";
import { gumball } from "./effects/gumball";
import { quench } from "./ambience/quench";
import { sleighBells } from "./movement/sleigh-bells";

export const SOUNDS: AnySound[] = [
  click,
  chime,
  pop,
  toggle,
  buzz,
  alert,
  heartMonitor,
  scannerBeep,
  serviceBell,
  shutter,
  typing,
  page,
  hit,
  explosion,
  glass,
  iceCrack,
  appleBite,
  clang,
  clockStrike,
  knock,
  stamp,
  stapler,
  mailSlot,
  wedging,
  oreTip,
  letterpress,
  nailing,
  lockTurn,
  diceRoll,
  chessMove,
  bowling,
  golfPutt,
  ballClack,
  pinballBumper,
  breakfall,
  tennisRally,
  ollie,
  micCheck,
  dribble,
  dive,
  cardShuffle,
  woodBreak,
  axeChop,
  cleaverChop,
  breadTear,
  pickaxe,
  woodpecker,
  bones,
  portcullis,
  bookClose,
  dartHit,
  beachBall,
  cannonShot,
  footstep,
  rustle,
  chain,
  hooves,
  cartWheels,
  jump,
  whoosh,
  splash,
  rowing,
  hullDrag,
  skateGlide,
  skippingRope,
  slideSqueak,
  zipper,
  flop,
  creak,
  stoneSlide,
  doorSwing,
  drawer,
  pickup,
  zap,
  laser,
  bow,
  magic,
  stir,
  engine,
  heartbeat,
  schoolBell,
  kettle,
  milkSteam,
  noodleSlurp,
  steamThrow,
  steamWhistle,
  guardWhistle,
  effort,
  pain,
  creature,
  rooster,
  whinny,
  elephant,
  moo,
  meow,
  crow,
  gull,
  croak,
  hoot,
  babble,
  wind,
  rain,
  fire,
  bunsenBurner,
  furnaceRoar,
  sizzle,
  hum,
  thunder,
  applause,
  flyover,
  liftoff,
  engineRev,
  noteCounter,
  pizzaCutter,
  dentalDrill,
  coins,
  sift,
  grind,
  nature,
  stream,
  bees,
  bathFill,
  drum,
  reelMower,
  steamTrain,
  millstone,
  spinning,
  sewingMachine,
  pottersWheel,
  spinCycle,
  filmProjector,
  domeTurn,
  anemometer,
  drip,
  bubbling,
  airPump,
  saw,
  planing,
  scrub,
  grooming,
  loom,
  ticking,
  kneading,
  grapeCrush,
  butterChurn,
  swordDraw,
  pour,
  refuel,
  strengthTest,
  watering,
  grainPour,
  cork,
  hatbox,
  perfumeSpray,
  lensClick,
  tattooMachine,
  bottleOpener,
  keyCutting,
  paperFold,
  wickSnuff,
  unroll,
  cuckoo,
  fizz,
  blowOut,
  waves,
  shipBell,
  bikeBell,
  cellophane,
  horn,
  foghorn,
  siren,
  hedgeShears,
  pencilSharpener,
  reel,
  belayRope,
  ropeCreak,
  spinningTop,
  drumroll,
  jackhammer,
  ratchet,
  writing,
  brushStroke,
  winding,
  sanding,
  knitting,
  snip,
  stitch,
  dig,
  scoop,
  rake,
  rollingPin,
  bellows,
  strop,
  flashCharge,
  radioTune,
  recordScratch,
  gumball,
  quench,
  sleighBells,
];
export const soundById = (id: string) => SOUNDS.find((s) => s.id === id);
