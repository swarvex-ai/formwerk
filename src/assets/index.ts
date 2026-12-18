// The catalogue: every asset of Formwerk. A new asset is one file in its category folder plus its import and its entry here,
// each on a line of its own (never two on one line: parallel tasks then merge cleanly, see .gitattributes).
import type { AnyAsset } from "./define";
import { chair } from "./furniture/chair";
import { throne } from "./furniture/throne";
import { barberChair } from "./furniture/barber-chair";
import { officeChair } from "./furniture/office-chair";
import { cinemaSeats } from "./furniture/cinema-seats";
import { gateSeats } from "./furniture/gate-seats";
import { examinationCouch } from "./furniture/examination-couch";
import { dentalChair } from "./furniture/dental-chair";
import { tattooChair } from "./furniture/tattoo-chair";
import { weightBench } from "./furniture/weight-bench";
import { saunaBench } from "./furniture/sauna-bench";
import { deckchair } from "./furniture/deckchair";
import { washstand } from "./furniture/washstand";
import { washingMachine } from "./furniture/washing-machine";
import { lectern } from "./furniture/lectern";
import { draftingTable } from "./furniture/drafting-table";
import { cardCatalogue } from "./furniture/card-catalogue";
import { filingCabinet } from "./furniture/filing-cabinet";
import { barCounter } from "./furniture/bar-counter";
import { iceCreamCounter } from "./furniture/ice-cream-counter";
import { candyBins } from "./furniture/candy-bins";
import { receptionDesk } from "./furniture/reception-desk";
import { piano } from "./furniture/piano";
import { table } from "./furniture/table";
import { bistroTable } from "./furniture/bistro-table";
import { poolTable } from "./furniture/pool-table";
import { cueRack } from "./furniture/cue-rack";
import { shelf } from "./furniture/shelf";
import { breadRack } from "./furniture/bread-rack";
import { workbench } from "./furniture/workbench";
import { crate } from "./furniture/crate";
import { serverRack } from "./furniture/server-rack";
import { typeCase } from "./furniture/type-case";
import { cobblersBench } from "./furniture/cobblers-bench";
import { glassblowerBench } from "./furniture/glassblower-bench";
import { stairs } from "./architecture/stairs";
import { climbingWall } from "./architecture/climbing-wall";
import { rinkBoard } from "./architecture/rink-board";
import { fence } from "./architecture/fence";
import { hitchingPost } from "./architecture/hitching-post";
import { tatami } from "./architecture/tatami";
import { horseStall } from "./architecture/horse-stall";
import { logCabin } from "./architecture/log-cabin";
import { bikeRack } from "./architecture/bike-rack";
import { canoeRack } from "./architecture/canoe-rack";
import { column } from "./architecture/column";
import { battlement } from "./architecture/battlement";
import { bridge } from "./architecture/bridge";
import { pier } from "./architecture/pier";
import { lighthouse } from "./architecture/lighthouse";
import { observatory } from "./architecture/observatory";
import { railTrack } from "./architecture/rail-track";
import { railwaySignal } from "./architecture/railway-signal";
import { stationPlatform } from "./architecture/station-platform";
import { carWash } from "./architecture/car-wash";
import { carousel } from "./architecture/carousel";
import { waterWheel } from "./architecture/water-wheel";
import { fireplace } from "./architecture/fireplace";
import { forge } from "./architecture/forge";
import { bufferStop } from "./architecture/buffer-stop";
import { breadOven } from "./architecture/bread-oven";
import { pizzaOven } from "./architecture/pizza-oven";
import { kiln } from "./architecture/kiln";
import { glassFurnace } from "./architecture/glass-furnace";
import { mineEntrance } from "./architecture/mine-entrance";
import { tree } from "./nature/tree";
import { rock } from "./nature/rock";
import { logPile } from "./nature/log-pile";
import { stump } from "./nature/stump";
import { reeds } from "./nature/reeds";
import { fern } from "./nature/fern";
import { bed } from "./furniture/bed";
import { sofa } from "./furniture/sofa";
import { wardrobe } from "./furniture/wardrobe";
import { medicineCabinet } from "./furniture/medicine-cabinet";
import { displayCase } from "./furniture/display-case";
import { aquarium } from "./furniture/aquarium";
import { longcaseClock } from "./furniture/longcase-clock";
import { desk } from "./furniture/desk";
import { stove } from "./furniture/stove";
import { sewingTable } from "./furniture/sewing-table";
import { bathtub } from "./furniture/bathtub";
import { door } from "./architecture/door";
import { stageCurtain } from "./architecture/stage-curtain";
import { windowAsset } from "./architecture/window";
import { bush } from "./nature/bush";
import { grapevine } from "./nature/grapevine";
import { flowers } from "./nature/flowers";
import { mushrooms } from "./nature/mushrooms";
import { palm } from "./nature/palm";
import { cactus } from "./nature/cactus";
import { coral } from "./nature/coral";
import { hayBale } from "./nature/hay-bale";
import { barrel } from "./props/barrel";
import { raisedBarrel } from "./props/raised-barrel";
import { washtub } from "./props/washtub";
import { trough } from "./props/trough";
import { giraffeFeeder } from "./props/giraffe-feeder";
import { doughTrough } from "./props/dough-trough";
import { buoy } from "./props/buoy";
import { vase } from "./props/vase";
import { mortar } from "./props/mortar";
import { chest } from "./props/chest";
import { toyBox } from "./props/toy-box";
import { tankard } from "./props/tankard";
import { meatSlicer } from "./props/meat-slicer";
import { jar } from "./props/jar";
import { cheese } from "./props/cheese";
import { hamStand } from "./props/ham-stand";
import { bucket } from "./props/bucket";
import { washboard } from "./props/washboard";
import { clothesline } from "./props/clothesline";
import { beehive } from "./props/beehive";
import { dogKennel } from "./props/dog-kennel";
import { birdCage } from "./props/bird-cage";
import { beeSmoker } from "./props/bee-smoker";
import { lampPost } from "./props/lamp-post";
import { hydrant } from "./props/hydrant";
import { trafficCone } from "./props/traffic-cone";
import { snowman } from "./props/snowman";
import { barberPole } from "./props/barber-pole";
import { bench } from "./props/bench";
import { swing } from "./props/swing";
import { punchingBag } from "./props/punching-bag";
import { makiwara } from "./props/makiwara";
import { seesaw } from "./props/seesaw";
import { slide } from "./props/slide";
import { divingBoard } from "./props/diving-board";
import { skateRamp } from "./props/skate-ramp";
import { headphones } from "./props/headphones";
import { basketballHoop } from "./props/basketball-hoop";
import { scoreboard } from "./props/scoreboard";
import { signpost } from "./props/signpost";
import { gravestone } from "./props/gravestone";
import { mailbox } from "./props/mailbox";
import { parcel } from "./props/parcel";
import { suitcase } from "./props/suitcase";
import { luggageTrolley } from "./props/luggage-trolley";
import { flowerStand } from "./props/flower-stand";
import { hangingBasket } from "./props/hanging-basket";
import { backpack } from "./props/backpack";
import { wateringCan } from "./props/watering-can";
import { raisedBed } from "./props/raised-bed";
import { marketStall } from "./props/market-stall";
import { noodleCart } from "./props/noodle-cart";
import { parasol } from "./props/parasol";
import { books } from "./props/books";
import { recordCrate } from "./props/record-crate";
import { tent } from "./props/tent";
import { toolbox } from "./props/toolbox";
import { jerrycan } from "./props/jerrycan";
import { fuelPump } from "./props/fuel-pump";
import { tyreStack } from "./props/tyre-stack";
import { highStriker } from "./props/high-striker";
import { cashRegister } from "./props/cash-register";
import { torch } from "./props/torch";
import { banner } from "./props/banner";
import { lantern } from "./props/lantern";
import { candleMould } from "./props/candle-mould";
import { plantPot } from "./props/plant-pot";
import { chalkboard } from "./props/chalkboard";
import { easel } from "./props/easel";
import { paintPots } from "./props/paint-pots";
import { globe } from "./props/globe";
import { satelliteDish } from "./props/satellite-dish";
import { stevensonScreen } from "./props/stevenson-screen";
import { testTubeRack } from "./props/test-tube-rack";
import { ladder } from "./props/ladder";
import { poolLadder } from "./props/pool-ladder";
import { laundryBasket } from "./props/laundry-basket";
import { peel } from "./props/peel";
import { dryingRack } from "./props/drying-rack";
import { netRack } from "./props/net-rack";
import { sawhorse } from "./props/sawhorse";
import { shavingHorse } from "./props/shaving-horse";
import { rockingHorse } from "./props/rocking-horse";
import { podium } from "./props/podium";
import { cameraTripod } from "./props/camera-tripod";
import { micStand } from "./props/mic-stand";
import { pinballMachine } from "./props/pinball-machine";
import { radio } from "./props/radio";
import { jukebox } from "./props/jukebox";
import { gumballMachine } from "./props/gumball-machine";
import { studioLight } from "./props/studio-light";
import { ropeBarrier } from "./props/rope-barrier";
import { windsock } from "./props/windsock";
import { weathervane } from "./props/weathervane";
import { safe } from "./props/safe";
import { atm } from "./props/atm";
import { arcadeCabinet } from "./props/arcade-cabinet";
import { television } from "./props/television";
import { pizzaBox } from "./props/pizza-box";
import { instrumentTray } from "./props/instrument-tray";
import { campfire } from "./props/campfire";
import { anvil } from "./props/anvil";
import { spinningWheel } from "./props/spinning-wheel";
import { ropeTwister } from "./props/rope-twister";
import { yarnBasket } from "./props/yarn-basket";
import { catTree } from "./props/cat-tree";
import { dressForm } from "./props/dress-form";
import { sewingFrame } from "./props/sewing-frame";
import { hatStand } from "./props/hat-stand";
import { hatBlocks } from "./props/hat-blocks";
import { alembic } from "./props/alembic";
import { perfumeOrgan } from "./furniture/perfume-organ";
import { eyeChart } from "./props/eye-chart";
import { phoropter } from "./props/phoropter";
import { flashStand } from "./props/flash-stand";
import { brewKettle } from "./props/brew-kettle";
import { fermenter } from "./props/fermenter";
import { padlock } from "./props/padlock";
import { keyCutter } from "./props/key-cutter";
import { bookPress } from "./props/book-press";
import { well } from "./props/well";
import { cart } from "./vehicles/cart";
import { mineCart } from "./vehicles/mine-cart";
import { car } from "./vehicles/car";
import { boat } from "./vehicles/boat";
import { canoe } from "./vehicles/canoe";
import { tank } from "./vehicles/tank";
import { rocket } from "./vehicles/rocket";
import { wheelbarrow } from "./vehicles/wheelbarrow";
import { shoppingCart } from "./vehicles/shopping-cart";
import { cementMixer } from "./vehicles/cement-mixer";
import { sled } from "./vehicles/sled";
import { skis } from "./props/skis";
import { sleepingBag } from "./props/sleeping-bag";
import { crashPad } from "./props/crash-pad";
import { tyres } from "./props/tyres";
import { unicycle } from "./vehicles/unicycle";
import { bicycle } from "./vehicles/bicycle";
import { iceCreamCart } from "./vehicles/ice-cream-cart";
import { anchor } from "./props/anchor";
import { candlestick } from "./props/candlestick";
import { dippingRack } from "./props/dipping-rack";
import { metronome } from "./props/metronome";
import { chessClock } from "./props/chess-clock";
import { scales } from "./props/scales";
import { grindstone } from "./props/grindstone";
import { printingPress } from "./props/printing-press";
import { throwingWheel } from "./props/throwing-wheel";
import { telescope } from "./props/telescope";
import { sextant } from "./props/sextant";
import { spotlight } from "./props/spotlight";
import { microscope } from "./props/microscope";
import { cauldron } from "./props/cauldron";
import { saunaStove } from "./props/sauna-stove";
import { teakettle } from "./props/teakettle";
import { stockPot } from "./props/stock-pot";
import { espressoMachine } from "./props/espresso-machine";
import { popcornMachine } from "./props/popcorn-machine";
import { gramophone } from "./props/gramophone";
import { milkChurn } from "./props/milk-churn";
import { honeyExtractor } from "./props/honey-extractor";
import { winePress } from "./props/wine-press";
import { saddleRack } from "./props/saddle-rack";
import { choppingBlock } from "./props/chopping-block";
import { hoseReel } from "./props/hose-reel";
import { ropeCoil } from "./props/rope-coil";
import { lobsterPot } from "./props/lobster-pot";
import { scarecrow } from "./props/scarecrow";
import { coffin } from "./props/coffin";
import { sack } from "./props/sack";
import { boots } from "./props/boots";
import { bust } from "./props/bust";
import { dartboard } from "./props/dartboard";
import { chessboard } from "./props/chessboard";
import { bowlingPins } from "./props/bowling-pins";
import { archeryTarget } from "./props/archery-target";
import { bowRack } from "./props/bow-rack";
import { cannon } from "./props/cannon";
import { shipWheel } from "./props/ship-wheel";
import { cask } from "./props/cask";
import { ballReturn } from "./props/ball-return";
import { golfFlag } from "./props/golf-flag";
import { golfBag } from "./props/golf-bag";
import { tennisNet } from "./props/tennis-net";
import { umpireChair } from "./furniture/umpire-chair";
import { skateboard } from "./vehicles/skateboard";
import { goKart } from "./vehicles/go-kart";
import { iceResurfacer } from "./vehicles/ice-resurfacer";

export const ASSETS: AnyAsset[] = [
  chair,
  throne,
  barberChair,
  officeChair,
  cinemaSeats,
  gateSeats,
  examinationCouch,
  dentalChair,
  tattooChair,
  weightBench,
  saunaBench,
  deckchair,
  washstand,
  washingMachine,
  lectern,
  draftingTable,
  cardCatalogue,
  filingCabinet,
  barCounter,
  iceCreamCounter,
  candyBins,
  receptionDesk,
  piano,
  table,
  bistroTable,
  poolTable,
  cueRack,
  shelf,
  breadRack,
  workbench,
  crate,
  serverRack,
  typeCase,
  cobblersBench,
  glassblowerBench,
  bed,
  sofa,
  wardrobe,
  medicineCabinet,
  displayCase,
  aquarium,
  longcaseClock,
  desk,
  stove,
  sewingTable,
  bathtub,
  stairs,
  climbingWall,
  rinkBoard,
  fence,
  hitchingPost,
  tatami,
  horseStall,
  logCabin,
  bikeRack,
  canoeRack,
  column,
  battlement,
  bridge,
  pier,
  lighthouse,
  observatory,
  railTrack,
  railwaySignal,
  stationPlatform,
  carWash,
  carousel,
  waterWheel,
  fireplace,
  forge,
  bufferStop,
  breadOven,
  pizzaOven,
  kiln,
  glassFurnace,
  mineEntrance,
  door,
  stageCurtain,
  windowAsset,
  tree,
  rock,
  logPile,
  stump,
  reeds,
  fern,
  bush,
  grapevine,
  flowers,
  mushrooms,
  palm,
  cactus,
  coral,
  hayBale,
  barrel,
  raisedBarrel,
  washtub,
  trough,
  giraffeFeeder,
  doughTrough,
  buoy,
  vase,
  mortar,
  chest,
  toyBox,
  tankard,
  meatSlicer,
  jar,
  cheese,
  hamStand,
  bucket,
  washboard,
  clothesline,
  beehive,
  dogKennel,
  birdCage,
  beeSmoker,
  lampPost,
  hydrant,
  trafficCone,
  snowman,
  barberPole,
  bench,
  swing,
  punchingBag,
  makiwara,
  seesaw,
  slide,
  divingBoard,
  skateRamp,
  headphones,
  basketballHoop,
  scoreboard,
  signpost,
  gravestone,
  mailbox,
  parcel,
  suitcase,
  luggageTrolley,
  flowerStand,
  hangingBasket,
  backpack,
  wateringCan,
  raisedBed,
  marketStall,
  noodleCart,
  parasol,
  books,
  recordCrate,
  tent,
  toolbox,
  jerrycan,
  fuelPump,
  tyreStack,
  highStriker,
  cashRegister,
  torch,
  banner,
  lantern,
  candleMould,
  plantPot,
  chalkboard,
  easel,
  paintPots,
  globe,
  satelliteDish,
  stevensonScreen,
  testTubeRack,
  ladder,
  poolLadder,
  laundryBasket,
  peel,
  dryingRack,
  netRack,
  sawhorse,
  shavingHorse,
  rockingHorse,
  podium,
  cameraTripod,
  micStand,
  pinballMachine,
  radio,
  jukebox,
  gumballMachine,
  studioLight,
  ropeBarrier,
  windsock,
  weathervane,
  safe,
  atm,
  arcadeCabinet,
  television,
  pizzaBox,
  instrumentTray,
  campfire,
  anvil,
  spinningWheel,
  ropeTwister,
  yarnBasket,
  catTree,
  dressForm,
  sewingFrame,
  hatStand,
  hatBlocks,
  alembic,
  perfumeOrgan,
  eyeChart,
  phoropter,
  flashStand,
  brewKettle,
  fermenter,
  padlock,
  keyCutter,
  bookPress,
  well,
  cart,
  mineCart,
  car,
  boat,
  canoe,
  tank,
  rocket,
  wheelbarrow,
  shoppingCart,
  cementMixer,
  sled,
  skis,
  sleepingBag,
  crashPad,
  tyres,
  unicycle,
  bicycle,
  iceCreamCart,
  anchor,
  candlestick,
  dippingRack,
  metronome,
  chessClock,
  scales,
  grindstone,
  printingPress,
  throwingWheel,
  telescope,
  sextant,
  spotlight,
  microscope,
  cauldron,
  saunaStove,
  teakettle,
  stockPot,
  espressoMachine,
  popcornMachine,
  gramophone,
  milkChurn,
  honeyExtractor,
  winePress,
  saddleRack,
  choppingBlock,
  hoseReel,
  ropeCoil,
  lobsterPot,
  scarecrow,
  coffin,
  sack,
  boots,
  bust,
  dartboard,
  chessboard,
  bowlingPins,
  archeryTarget,
  bowRack,
  cannon,
  shipWheel,
  cask,
  ballReturn,
  golfFlag,
  golfBag,
  tennisNet,
  umpireChair,
  skateboard,
  goKart,
  iceResurfacer,
];
export const assetById = (id: string) => ASSETS.find((a) => a.id === id);
