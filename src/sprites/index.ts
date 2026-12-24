// The sprites of the catalogue. A new sprite is one file in its category folder plus its import and its entry here,
// each on a line of its own (never two on one line: parallel tasks then merge cleanly, see .gitattributes).
import type { AnySprite } from "./define";
import { villager } from "./characters/villager";
import { barber } from "./characters/barber";
import { clockmaker } from "./characters/clockmaker";
import { chessPlayer } from "./characters/chess-player";
import { arcadeGamer } from "./characters/arcade-gamer";
import { radioRepairer } from "./characters/radio-repairer";
import { recordSeller } from "./characters/record-seller";
import { winemaker } from "./characters/winemaker";
import { stableHand } from "./characters/stable-hand";
import { zookeeper } from "./characters/zookeeper";
import { meteorologist } from "./characters/meteorologist";
import { climber } from "./characters/climber";
import { astronaut } from "./characters/astronaut";
import { racingDriver } from "./characters/racing-driver";
import { lumberjack } from "./characters/lumberjack";
import { butcher } from "./characters/butcher";
import { noodleCook } from "./characters/noodle-cook";
import { postman } from "./characters/postman";
import { teacher } from "./characters/teacher";
import { scientist } from "./characters/scientist";
import { librarian } from "./characters/librarian";
import { innkeeper } from "./characters/innkeeper";
import { painter } from "./characters/painter";
import { photographer } from "./characters/photographer";
import { conductor } from "./characters/conductor";
import { ringmaster } from "./characters/ringmaster";
import { showman } from "./characters/showman";
import { cobbler } from "./characters/cobbler";
import { keeper } from "./characters/keeper";
import { potter } from "./characters/potter";
import { miner } from "./characters/miner";
import { toymaker } from "./characters/toymaker";
import { traveller } from "./characters/traveller";
import { gardener } from "./characters/gardener";
import { carpenter } from "./characters/carpenter";
import { weaver } from "./characters/weaver";
import { printer } from "./characters/printer";
import { merchant } from "./characters/merchant";
import { blacksmith } from "./characters/blacksmith";
import { baker } from "./characters/baker";
import { laundress } from "./characters/laundress";
import { wizard } from "./characters/wizard";
import { astronomer } from "./characters/astronomer";
import { athlete } from "./characters/athlete";
import { child } from "./characters/child";
import { tailor } from "./characters/tailor";
import { herbalist } from "./characters/herbalist";
import { knight } from "./characters/knight";
import { firefighter } from "./characters/firefighter";
import { builder } from "./characters/builder";
import { mechanic } from "./characters/mechanic";
import { pumpAttendant } from "./characters/pump-attendant";
import { skier } from "./characters/skier";
import { cyclist } from "./characters/cyclist";
import { fisher } from "./characters/fisher";
import { shepherd } from "./characters/shepherd";
import { lifeguard } from "./characters/lifeguard";
import { saunaGoer } from "./characters/sauna-goer";
import { swimmer } from "./characters/swimmer";
import { martialArtist } from "./characters/martial-artist";
import { kayaker } from "./characters/kayaker";
import { archer } from "./characters/archer";
import { pirate } from "./characters/pirate";
import { doctor } from "./characters/doctor";
import { clerk } from "./characters/clerk";
import { cashier } from "./characters/cashier";
import { usher } from "./characters/usher";
import { museumGuard } from "./characters/museum-guard";
import { banker } from "./characters/banker";
import { pizzaiolo } from "./characters/pizzaiolo";
import { dentist } from "./characters/dentist";
import { bowler } from "./characters/bowler";
import { billiardPlayer } from "./characters/billiard-player";
import { skater } from "./characters/skater";
import { figureSkater } from "./characters/figure-skater";
import { pilot } from "./characters/pilot";
import { bellhop } from "./characters/bellhop";
import { florist } from "./characters/florist";
import { actor } from "./characters/actor";
import { hiker } from "./characters/hiker";
import { barista } from "./characters/barista";
import { iceCreamVendor } from "./characters/ice-cream-vendor";
import { confectioner } from "./characters/confectioner";
import { glassblower } from "./characters/glassblower";
import { milliner } from "./characters/milliner";
import { perfumer } from "./characters/perfumer";
import { optician } from "./characters/optician";
import { tattooist } from "./characters/tattooist";
import { brewer } from "./characters/brewer";
import { locksmith } from "./characters/locksmith";
import { bookbinder } from "./characters/bookbinder";
import { chandler } from "./characters/chandler";
import { ropemaker } from "./characters/ropemaker";
import { cartographer } from "./characters/cartographer";
import { cooper } from "./characters/cooper";
import { beekeeper } from "./characters/beekeeper";
import { golfer } from "./characters/golfer";
import { tennisPlayer } from "./characters/tennis-player";
import { singer } from "./characters/singer";
import { basketballPlayer } from "./characters/basketball-player";
import { slime } from "./creatures/slime";
import { potion } from "./items/potion";
import { beaker } from "./items/beaker";
import { seashell } from "./items/seashell";
import { starfish } from "./items/starfish";
import { quiver } from "./items/quiver";
import { treasureMap } from "./items/treasure-map";
import { bandage } from "./items/bandage";
import { rubberStamp } from "./items/rubber-stamp";
import { dumbbell } from "./items/dumbbell";
import { marbles } from "./items/marbles";
import { balloons } from "./items/balloons";
import { food } from "./items/food";
import { drinks } from "./items/drinks";
import { teddyBear } from "./items/teddy-bear";
import { rubberDuck } from "./items/rubber-duck";
import { soap } from "./items/soap";
import { brick } from "./items/brick";
import { mitten } from "./items/mitten";
import { martialBelt } from "./items/martial-belt";
import { croissant } from "./items/croissant";
import { grapes } from "./items/grapes";
import { horseshoe } from "./items/horseshoe";
import { pineCone } from "./items/pine-cone";
import { bone } from "./items/bone";
import { sausage } from "./items/sausage";
import { coatHanger } from "./items/coat-hanger";
import { roomKey } from "./items/room-key";
import { bouquet } from "./items/bouquet";
import { popcorn } from "./items/popcorn";
import { candyFloss } from "./items/candy-floss";
import { lollipop } from "./items/lollipop";
import { banana } from "./items/banana";
import { meteorite } from "./items/meteorite";
import { weatherBalloon } from "./items/weather-balloon";
import { trophy } from "./items/trophy";
import { iceCream } from "./items/ice-cream";
import { fossil } from "./items/fossil";
import { passport } from "./items/passport";
import { goldBars } from "./items/gold-bars";
import { pizza } from "./items/pizza";
import { ramenBowl } from "./items/ramen-bowl";
import { helmet } from "./items/helmet";
import { coin } from "./items/coin";
import { gem } from "./items/gem";
import { crown } from "./items/crown";
import { hat } from "./items/hat";
import { perfume } from "./items/perfume";
import { spectacles } from "./items/spectacles";
import { scroll } from "./items/scroll";
import { key } from "./items/key";
import { shavingBrush } from "./items/shaving-brush";
import { fishingRod } from "./items/fishing-rod";
import { honeyJar } from "./items/honey-jar";
import { quill } from "./items/quill";
import { inkRoller } from "./items/ink-roller";
import { inkBottle } from "./items/ink-bottle";
import { dividers } from "./items/dividers";
import { drawknife } from "./items/drawknife";
import { tome } from "./items/tome";
import { hops } from "./items/hops";
import { blowpipe } from "./items/blowpipe";
import { paintTube } from "./items/paint-tube";
import { toothbrush } from "./items/toothbrush";
import { oilCan } from "./items/oil-can";
import { fuelCan } from "./items/fuel-can";
import { priceTag } from "./items/price-tag";
import { theatreMask } from "./items/theatre-mask";
import { canteen } from "./items/canteen";
import { chest } from "./items/chest";
import { sword } from "./items/sword";
import { fireAxe } from "./items/fire-axe";
import { iceAxe } from "./items/ice-axe";
import { cueChalk } from "./items/cue-chalk";
import { shield } from "./items/shield";
import { life } from "./items/life";
import { bomb } from "./items/bomb";
import { tools } from "./items/tools";
import { torch } from "./items/torch";
import { candle } from "./items/candle";
import { tapers } from "./items/tapers";
import { cookware } from "./items/cookware";
import { hourglass } from "./items/hourglass";
import { orrery } from "./items/orrery";
import { lute } from "./items/lute";
import { sewingKit } from "./items/sewing-kit";
import { envelope } from "./items/envelope";
import { spikes } from "./items/spikes";
import { lever } from "./items/lever";
import { joystick } from "./items/joystick";
import { solderingIron } from "./items/soldering-iron";
import { pot } from "./items/pot";
import { herbs } from "./items/herbs";
import { birchWhisk } from "./items/birch-whisk";
import { sack } from "./items/sack";
import { shoe } from "./items/shoe";
import { iceSkate } from "./items/ice-skate";
import { die } from "./items/die";
import { chessPiece } from "./items/chess-piece";
import { card } from "./items/card";
import { bowlingBall } from "./items/bowling-ball";
import { golfBall } from "./items/golf-ball";
import { tennisBall } from "./items/tennis-ball";
import { basketball } from "./items/basketball";
import { swimRing } from "./items/swim-ring";
import { lifeJacket } from "./items/life-jacket";
import { sprayCan } from "./items/spray-can";
import { cassette } from "./items/cassette";
import { vinyl } from "./items/vinyl";
import { filmRoll } from "./items/film-roll";
import { bee } from "./creatures/bee";
import { bat } from "./creatures/bat";
import { bird } from "./creatures/bird";
import { fish } from "./creatures/fish";
import { jellyfish } from "./creatures/jellyfish";
import { ghost } from "./creatures/ghost";
import { spider } from "./creatures/spider";
import { snake } from "./creatures/snake";
import { crab } from "./creatures/crab";
import { skeleton } from "./creatures/skeleton";
import { rat } from "./creatures/rat";
import { mole } from "./creatures/mole";
import { frog } from "./creatures/frog";
import { chicken } from "./creatures/chicken";
import { pig } from "./creatures/pig";
import { goat } from "./creatures/goat";
import { cat } from "./creatures/cat";
import { hare } from "./creatures/hare";
import { owl } from "./creatures/owl";
import { wolf } from "./creatures/wolf";
import { dog } from "./creatures/dog";
import { deer } from "./creatures/deer";
import { horse } from "./creatures/horse";
import { cow } from "./creatures/cow";
import { duck } from "./creatures/duck";
import { seagull } from "./creatures/seagull";
import { penguin } from "./creatures/penguin";
import { snail } from "./creatures/snail";
import { moth } from "./creatures/moth";

export const SPRITES: AnySprite[] = [
  villager,
  barber,
  clockmaker,
  chessPlayer,
  arcadeGamer,
  radioRepairer,
  recordSeller,
  winemaker,
  stableHand,
  zookeeper,
  meteorologist,
  climber,
  astronaut,
  racingDriver,
  lumberjack,
  butcher,
  noodleCook,
  postman,
  teacher,
  scientist,
  librarian,
  innkeeper,
  painter,
  photographer,
  conductor,
  ringmaster,
  showman,
  cobbler,
  keeper,
  potter,
  miner,
  toymaker,
  traveller,
  gardener,
  carpenter,
  weaver,
  printer,
  merchant,
  blacksmith,
  baker,
  laundress,
  wizard,
  astronomer,
  athlete,
  child,
  tailor,
  herbalist,
  knight,
  firefighter,
  builder,
  mechanic,
  pumpAttendant,
  skier,
  cyclist,
  fisher,
  shepherd,
  lifeguard,
  saunaGoer,
  swimmer,
  martialArtist,
  kayaker,
  archer,
  pirate,
  doctor,
  clerk,
  cashier,
  usher,
  museumGuard,
  banker,
  pizzaiolo,
  dentist,
  bowler,
  billiardPlayer,
  skater,
  figureSkater,
  pilot,
  bellhop,
  florist,
  actor,
  hiker,
  barista,
  iceCreamVendor,
  confectioner,
  glassblower,
  milliner,
  perfumer,
  optician,
  tattooist,
  brewer,
  locksmith,
  bookbinder,
  chandler,
  ropemaker,
  cartographer,
  cooper,
  beekeeper,
  golfer,
  tennisPlayer,
  singer,
  basketballPlayer,
  slime,
  bee,
  bat,
  bird,
  fish,
  jellyfish,
  ghost,
  spider,
  snake,
  crab,
  skeleton,
  rat,
  mole,
  frog,
  chicken,
  pig,
  goat,
  cat,
  hare,
  owl,
  wolf,
  dog,
  deer,
  horse,
  cow,
  duck,
  seagull,
  penguin,
  snail,
  moth,
  potion,
  beaker,
  seashell,
  starfish,
  quiver,
  treasureMap,
  bandage,
  rubberStamp,
  dumbbell,
  marbles,
  balloons,
  food,
  drinks,
  teddyBear,
  rubberDuck,
  soap,
  brick,
  mitten,
  martialBelt,
  croissant,
  grapes,
  horseshoe,
  pineCone,
  bone,
  sausage,
  coatHanger,
  roomKey,
  bouquet,
  popcorn,
  candyFloss,
  lollipop,
  banana,
  meteorite,
  weatherBalloon,
  trophy,
  iceCream,
  fossil,
  passport,
  goldBars,
  pizza,
  ramenBowl,
  helmet,
  coin,
  gem,
  crown,
  hat,
  perfume,
  spectacles,
  scroll,
  key,
  shavingBrush,
  fishingRod,
  honeyJar,
  quill,
  inkRoller,
  inkBottle,
  dividers,
  drawknife,
  tome,
  hops,
  blowpipe,
  paintTube,
  toothbrush,
  oilCan,
  fuelCan,
  priceTag,
  theatreMask,
  canteen,
  chest,
  sword,
  fireAxe,
  iceAxe,
  cueChalk,
  shield,
  life,
  bomb,
  tools,
  torch,
  candle,
  tapers,
  cookware,
  hourglass,
  orrery,
  lute,
  sewingKit,
  envelope,
  spikes,
  lever,
  joystick,
  solderingIron,
  pot,
  herbs,
  birchWhisk,
  sack,
  shoe,
  iceSkate,
  die,
  chessPiece,
  card,
  bowlingBall,
  golfBall,
  tennisBall,
  basketball,
  swimRing,
  lifeJacket,
  sprayCan,
  cassette,
  vinyl,
  filmRoll,
];
export const spriteById = (id: string) => SPRITES.find((s) => s.id === id);
