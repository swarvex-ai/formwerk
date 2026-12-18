// The icons of the catalogue. A new icon is one file in its category folder plus its import and its entry here,
// each on a line of its own (never two on one line: parallel tasks then merge cleanly, see .gitattributes).
import type { AnyIcon } from "./define";
import { home } from "./navigation/home";
import { user } from "./navigation/user";
import { arrow } from "./navigation/arrow";
import { list } from "./navigation/list";
import { search } from "./actions/search";
import { close } from "./actions/close";
import { plus } from "./actions/plus";
import { check } from "./actions/check";
import { trash } from "./actions/trash";
import { pencil } from "./actions/pencil";
import { download } from "./actions/download";
import { play } from "./actions/play";
import { copy } from "./actions/copy";
import { scissors } from "./actions/scissors";
import { undo } from "./actions/undo";
import { redo } from "./actions/redo";
import { pause } from "./actions/pause";
import { volume } from "./actions/volume";
import { refresh } from "./actions/refresh";
import { bell } from "./status/bell";
import { mark } from "./status/mark";
import { heart } from "./status/heart";
import { star } from "./status/star";
import { lock } from "./status/lock";
import { eye } from "./status/eye";
import { clock } from "./status/clock";
import { warning } from "./status/warning";
import { info } from "./status/info";
import { wifi } from "./status/wifi";
import { battery } from "./status/battery";
import { gear } from "./objects/gear";
import { mail } from "./objects/mail";
import { basket } from "./objects/basket";
import { shirt } from "./objects/shirt";
import { laundry } from "./objects/laundry";
import { clapperboard } from "./objects/clapperboard";
import { bedIcon } from "./objects/bed-icon";
import { chart } from "./objects/chart";
import { sliders } from "./objects/sliders";
import { puzzle } from "./objects/puzzle";
import { chess } from "./objects/chess";
import { folder } from "./objects/folder";
import { fish } from "./objects/fish";
import { fishbowl } from "./objects/fishbowl";
import { calendar } from "./objects/calendar";
import { book } from "./objects/book";
import { bookmark } from "./objects/bookmark";
import { notebook } from "./objects/notebook";
import { cloud } from "./objects/cloud";
import { camera } from "./objects/camera";
import { microphone } from "./objects/microphone";
import { cup } from "./objects/cup";
import { ladle } from "./objects/ladle";
import { beer } from "./objects/beer";
import { barrelIcon } from "./objects/barrel-icon";
import { wine } from "./objects/wine";
import { flask } from "./objects/flask";
import { shower } from "./objects/shower";
import { pin } from "./objects/pin";
import { map } from "./objects/map";
import { bulb } from "./objects/bulb";
import { candleIcon } from "./objects/candle-icon";
import { pill } from "./objects/pill";
import { bread } from "./objects/bread";
import { cutlery } from "./objects/cutlery";
import { pizzaSlice } from "./objects/pizza-slice";
import { tooth } from "./objects/tooth";
import { flag } from "./status/flag";
import { tag } from "./objects/tag";
import { leaf } from "./objects/leaf";
import { hammer } from "./objects/hammer";
import { axe } from "./objects/axe";
import { wrench } from "./objects/wrench";
import { keyIcon } from "./objects/key-icon";
import { hardHat } from "./objects/hard-hat";
import { topHat } from "./objects/top-hat";
import { perfumeBottle } from "./objects/perfume-bottle";
import { glasses } from "./objects/glasses";
import { tattoo } from "./objects/tattoo";
import { ruler } from "./objects/ruler";
import { yarn } from "./objects/yarn";
import { paw } from "./objects/paw";
import { elephantIcon } from "./objects/elephant-icon";
import { aperture } from "./objects/aperture";
import { spool } from "./objects/spool";
import { razor } from "./objects/razor";
import { cleaver } from "./objects/cleaver";
import { chopsticks } from "./objects/chopsticks";
import { anchorIcon } from "./objects/anchor-icon";
import { hourglassIcon } from "./objects/hourglass-icon";
import { lighthouseIcon } from "./objects/lighthouse-icon";
import { vaseIcon } from "./objects/vase-icon";
import { typeSort } from "./objects/type-sort";
import { boot } from "./objects/boot";
import { pickaxeIcon } from "./objects/pickaxe-icon";
import { pitchfork } from "./objects/pitchfork";
import { postage } from "./objects/postage";
import { ticket } from "./objects/ticket";
import { receipt } from "./objects/receipt";
import { train } from "./objects/train";
import { milk } from "./objects/milk";
import { telescopeIcon } from "./objects/telescope-icon";
import { planet } from "./objects/planet";
import { microscopeIcon } from "./objects/microscope-icon";
import { umbrella } from "./objects/umbrella";
import { kite } from "./objects/kite";
import { megaphone } from "./objects/megaphone";
import { merryGoRound } from "./objects/merry-go-round";
import { target } from "./status/target";
import { skull } from "./status/skull";
import { stethoscope } from "./objects/stethoscope";
import { paperclip } from "./objects/paperclip";
import { extinguisher } from "./objects/extinguisher";
import { fuel } from "./objects/fuel";
import { fishhook } from "./objects/fishhook";
import { sprout } from "./objects/sprout";
import { flower } from "./objects/flower";
import { music } from "./objects/music";
import { palette } from "./objects/palette";
import { honeycomb } from "./objects/honeycomb";
import { bowlingIcon } from "./objects/bowling-icon";
import { golf } from "./objects/golf";
import { gamepad } from "./objects/gamepad";
import { stopwatch } from "./objects/stopwatch";
import { compass } from "./objects/compass";
import { carabiner } from "./objects/carabiner";
import { paddle } from "./objects/paddle";
import { coffeeBean } from "./objects/coffee-bean";
import { tennis } from "./objects/tennis";
import { basketballIcon } from "./objects/basketball-icon";
import { billiardBall } from "./objects/billiard-ball";
import { disc } from "./objects/disc";
import { candy } from "./objects/candy";
import { bottle } from "./objects/bottle";
import { martialBeltIcon } from "./objects/martial-belt-icon";
import { hockeyStick } from "./objects/hockey-stick";
import { skateboardIcon } from "./objects/skateboard-icon";
import { chequeredFlag } from "./objects/chequered-flag";
import { iceCreamIcon } from "./objects/ice-cream-icon";
import { museum } from "./objects/museum";
import { airplane } from "./objects/airplane";
import { piggyBank } from "./objects/piggy-bank";
import { pool } from "./objects/pool";
import { upload } from "./actions/upload";
import { share } from "./actions/share";
import { link } from "./actions/link";
import { sun } from "./status/sun";
import { snowflake } from "./status/snowflake";
import { thermometer } from "./status/thermometer";
import { moon } from "./status/moon";

export const ICONS: AnyIcon[] = [
  home,
  user,
  arrow,
  list,
  search,
  close,
  plus,
  check,
  trash,
  pencil,
  download,
  play,
  copy,
  scissors,
  undo,
  redo,
  pause,
  volume,
  refresh,
  bell,
  mark,
  heart,
  star,
  lock,
  eye,
  clock,
  warning,
  info,
  wifi,
  battery,
  gear,
  mail,
  basket,
  shirt,
  laundry,
  clapperboard,
  bedIcon,
  chart,
  sliders,
  puzzle,
  chess,
  folder,
  fish,
  fishbowl,
  calendar,
  book,
  bookmark,
  notebook,
  cloud,
  camera,
  microphone,
  cup,
  ladle,
  beer,
  barrelIcon,
  wine,
  flask,
  shower,
  pin,
  map,
  bulb,
  candleIcon,
  pill,
  bread,
  cutlery,
  pizzaSlice,
  tooth,
  flag,
  tag,
  leaf,
  hammer,
  axe,
  wrench,
  keyIcon,
  hardHat,
  topHat,
  perfumeBottle,
  glasses,
  tattoo,
  ruler,
  yarn,
  paw,
  elephantIcon,
  aperture,
  spool,
  razor,
  cleaver,
  chopsticks,
  anchorIcon,
  hourglassIcon,
  lighthouseIcon,
  vaseIcon,
  typeSort,
  boot,
  pickaxeIcon,
  pitchfork,
  postage,
  ticket,
  receipt,
  train,
  milk,
  telescopeIcon,
  planet,
  microscopeIcon,
  umbrella,
  kite,
  megaphone,
  merryGoRound,
  target,
  skull,
  stethoscope,
  paperclip,
  extinguisher,
  fuel,
  fishhook,
  sprout,
  flower,
  music,
  palette,
  honeycomb,
  bowlingIcon,
  golf,
  gamepad,
  stopwatch,
  compass,
  carabiner,
  paddle,
  coffeeBean,
  tennis,
  basketballIcon,
  billiardBall,
  disc,
  candy,
  bottle,
  martialBeltIcon,
  hockeyStick,
  skateboardIcon,
  chequeredFlag,
  iceCreamIcon,
  museum,
  airplane,
  piggyBank,
  pool,
  upload,
  share,
  link,
  sun,
  snowflake,
  thermometer,
  moon,
];
export const iconById = (id: string) => ICONS.find((i) => i.id === id);
