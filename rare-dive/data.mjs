// 本站原创答案与编辑稀有度，不是调查比例、搜索量或原版题库。
import { addedQuestions } from './added-questions.mjs';

export const DATA_VERSION = 'rare-dive-editorial-v2';
export const SCORE_BANDS = Object.freeze({ 10: 'Surface', 30: 'Drifter', 60: 'Rare find', 85: 'Deep discovery', 100: 'Trench treasure' });
const bandPoints = Object.keys(SCORE_BANDS).map(Number).reverse();

export function make(id, prompt, category, items) {
  const answers = items.split(';').map(item => {
    const [names, value] = item.split(':');
    const [label, ...aliases] = names.split('|');
    // 旧题的编辑分值映射到原有的档位，新增题直接使用新档位分值。
    const score = bandPoints.find(points => Number(value) >= points);
    if (!score) throw new Error(`Missing rarity tier for ${id}/${label}`);
    return { label, aliases, score };
  });
  return { id, prompt, category, answers };
}

export const questions = [
 make('instruments','Name a musical instrument.','MUSIC','piano|pianos:10;guitar|guitars:15;electric guitar|electric guitars:15;acoustic guitar|acoustic guitars:15;drums|drum kit|drum set:20;violin|violins:30;flute|flutes:36;trumpet|trumpets:42;saxophone|sax:48;cello:54;harp:60;clarinet:65;accordion:70;oboe:76;bassoon:82;theremin:88;nyckelharpa:94;ondes martenot:100'),
 make('flightless','Name a bird species or group that cannot fly.','NATURE','penguin|penguins:10;ostrich|ostriches:20;emu|emus:34;kiwi|kiwis|kiwi bird:48;cassowary|cassowaries:60;rhea|rheas:72;kakapo|kākāpō:85;takahe|takahē:92;flightless cormorant|galapagos cormorant:100'),
 make('nuts','Name a culinary nut.','FOOD','peanut|peanuts:10;almond|almonds:18;cashew|cashews:26;walnut|walnuts:34;pistachio|pistachios:42;hazelnut|hazelnuts:50;pecan|pecans:58;macadamia|macadamia nut:66;brazil nut|brazil nuts:73;pine nut|pine nuts:80;chestnut|chestnuts:86;pili nut|pili nuts:93;baru nut|baru nuts:100'),
 make('boats','Name a kind of watercraft.','TRAVEL','boat|boats:10;ship|ships:16;yacht|yachts:23;canoe|canoes:30;kayak|kayaks:37;ferry|ferries:43;sailboat|sailing boat:49;submarine|submarines:55;raft|rafts:61;gondola|gondolas:67;catamaran|catamarans:73;trimaran|trimarans:79;coracle|coracles:85;dhow|dhows:90;outrigger canoe:95;umiak|umiaks:100'),
 make('pasta','Name a pasta shape.','FOOD','spaghetti:10;penne:17;macaroni|elbow macaroni:24;fusilli:31;farfalle|bow tie|bow-tie pasta:38;linguine|linguini:45;rigatoni:52;fettuccine|fettucine:59;orzo:66;conchiglie|shells|pasta shells:73;bucatini:80;orecchiette:86;strozzapreti:93;casarecce:100'),
 make('moons','Name a natural moon in our Solar System.','SPACE','moon|the moon|luna:10;titan:20;europa:30;io:40;ganymede:50;callisto:60;phobos:65;deimos:70;enceladus:75;triton:80;oberon:85;miranda:90;iapetus:95;hyperion:100'),
 make('clouds','Name one of the ten main cloud genera.','SCIENCE','cumulus:10;stratus:20;cirrus:30;cumulonimbus:40;nimbostratus:50;stratocumulus:60;altocumulus:70;altostratus:80;cirrocumulus:90;cirrostratus:100'),
 make('gems','Name a gemstone used in jewellery.','NATURE','diamond:10;ruby:18;emerald:26;sapphire:34;amethyst:42;opal:50;topaz:57;garnet:63;aquamarine:69;peridot:75;tourmaline:81;tanzanite:87;alexandrite:93;benitoite:100'),
 make('percussion','Name a percussion instrument.','MUSIC','drum|drums:10;triangle:18;tambourine:26;cymbals|cymbal:34;xylophone:42;bongos|bongo:50;maracas|maraca:58;gong:66;timpani|kettledrums:73;marimba:80;vibraphone:86;guiro|güiro:93;waterphone:100'),
 make('marsupials','Name a marsupial.','NATURE','kangaroo|kangaroos:10;koala|koalas:22;wallaby|wallabies:34;wombat|wombats:46;opossum|opossums:58;tasmanian devil:68;quokka|quokkas:78;quoll|quolls:86;bandicoot|bandicoots:93;numbat|numbats:100'),
 make('citrus','Name a citrus fruit.','FOOD','orange|oranges:10;lemon|lemons:18;lime|limes:26;grapefruit:34;mandarin|mandarins:42;tangerine|tangerines:50;clementine|clementines:58;pomelo|pummelo:66;kumquat|kumquats:74;yuzu:82;bergamot:88;calamansi|calamondin:94;buddhas hand|buddha\'s hand:100'),
 make('chess','Name a chess opening.','GAMES','sicilian|sicilian defense|sicilian defence:10;queens gambit|queen\'s gambit:20;ruy lopez|spanish opening:30;italian game|italian:40;french defense|french defence:50;caro kann|caro-kann defense:60;kings indian defense|king\'s indian defence:70;scandinavian defense|scandinavian defence:80;alekhine defense|alekhine\'s defense:90;sokolsky|sokolsky opening|polish opening:100'),
 make('trees','Name a kind of tree.','NATURE','oak|oak tree:10;pine|pine tree:16;maple|maple tree:22;willow|willow tree:28;birch:34;elm:40;beech:46;cedar:52;redwood:58;cypress:64;ginkgo|gingko:70;baobab:76;monkey puzzle|monkey puzzle tree|araucaria araucana:82;kapok:88;wollemi pine:94;dragon blood tree|dragons blood tree:100'),
 make('metals','Name a metallic chemical element.','SCIENCE','iron:10;gold:16;silver:22;copper:28;aluminium|aluminum:34;tin:40;lead:46;zinc:52;nickel:58;titanium:64;platinum:70;tungsten|wolfram:76;osmium:82;iridium:88;rhenium:94;thulium:100'),
 make('shapes','Name a polygon by its number of sides.','MATH','triangle:10;quadrilateral:20;pentagon:30;hexagon:40;heptagon|septagon:50;octagon:60;nonagon|enneagon:70;decagon:80;hendecagon|undecagon:90;dodecagon:100'),
 make('dance','Name a dance style.','CULTURE','ballet:10;salsa:18;tango:26;waltz:34;hip hop|hip-hop:42;tap|tap dance:50;flamenco:58;samba:66;foxtrot:74;bachata:82;kathak:88;odissi:94;mazurka:100'),
 make('bread','Name a type of bread.','FOOD','white bread:10;sourdough:16;baguette:22;bagel:28;pita|pitta:34;naan:40;brioche:46;focaccia:52;ciabatta:58;challah:64;rye bread:70;pumpernickel:76;injera:82;lavash:88;roti:94;borodinsky:100'),
 make('writing','Name a writing system or script.','LANGUAGE','latin|latin alphabet:10;cyrillic:20;greek|greek alphabet:30;arabic|arabic script:40;hebrew:50;devanagari:60;hangul|hangeul:70;hiragana:75;katakana:80;geez|ge\'ez:85;ogham:90;glagolitic:95;tifinagh:100'),
 make('containers','Name something used to hold a liquid.','EVERYDAY','cup|cups:10;bottle|bottles:16;glass|drinking glass:22;mug|mugs:28;jug|pitcher:34;bucket|pail:40;bowl:46;jar:52;flask:58;canteen:64;carafe:70;decanter:76;urn:82;amphora:88;ewer:94;alembic:100'),
 make('cephalopods','Name a cephalopod species or group.','OCEAN','octopus:10;squid:25;cuttlefish:40;nautilus:55;giant squid:65;vampire squid:75;dumbo octopus:85;paper nautilus|argonaut:93;flamboyant cuttlefish:100'),
 make('wind','Name a named wind or regional wind system.','WEATHER','trade winds|trade wind:10;monsoon:20;westerlies:30;mistral:40;sirocco|scirocco:50;chinook:60;foehn|föhn|fohn:70;bora:80;harmattan:90;zonda:100'),
 ...addedQuestions.map(row => make(...row)),
];
