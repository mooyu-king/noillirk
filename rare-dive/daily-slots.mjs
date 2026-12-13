import { make } from './data.mjs?v=20261214';

// UTC 日期与原题单从 1 开始的题位。分档为本站编辑估计。
export const dailySlots = {
  '2026-12-14': {
    1: make('rd261214-ballet', 'Give the title of a ballet you might see on a theatre poster.', 'STAGE',
      'Swan Lake|the swan lake:10;The Nutcracker|nutcracker|the nut cracker:10;The Sleeping Beauty|sleeping beauty:10;Giselle:30;Romeo and Juliet|romeo & juliet|romeo + juliet:30;Cinderella:30;Don Quixote|don quijote:30;Coppélia:60;The Firebird|firebird|the fire bird:60;The Rite of Spring|rite of spring|le sacre du printemps:60;La Bayadère|bayadere|the temple dancer:60;Alice’s Adventures in Wonderland|alice in wonderland:60;The Red Shoes|red shoes:60;Sylvia:85;La Sylphide|the sylph:85;Les Sylphides:85;Le Corsaire|the corsair:85;Petrushka|petrouchka:85;Spartacus:85;Jewels:85;Manon:85;Raymonda:85;La Fille mal gardée|the wayward daughter:85;The Winter’s Tale|winters tale:85;The Dream:85;The Dying Swan|dying swan:85;Onegin:85;The Four Temperaments|four temperaments:100;Serenade:85;The Little Mermaid|little mermaid:85;Tales of Beatrix Potter:85'),
    5: make('rd261214-swing', 'Name a piece of sports equipment you swing to hit a ball.', 'SPORT',
      'baseball bat|baseball bats:10;bat|bats:10;tennis racket|tennis racquet|tennis rackets|tennis racquets:10;golf club|golf clubs|club|clubs:10;racket|racquet|rackets|racquets:30;cricket bat|cricket bats:30;hockey stick|field hockey stick|hockey sticks:30;table tennis paddle|ping pong paddle|table tennis bat|ping pong bat|table tennis racket|table tennis racquet:30;paddle|paddles:30;softball bat|softball bats:60;pickleball paddle|pickle ball paddle:60;squash racket|squash racquet:60;driver|golf driver:60;putter|golf putter:60;iron|golf iron:60;wedge|golf wedge|sand wedge:60;mallet|mallets:60;croquet mallet:85;polo mallet|polo stick:85;racquetball racquet|racquetball racket:85;padel racket|padel racquet|padel paddle:85;rounders bat:85;wood|fairway wood|golf wood:85;hurley|hurling stick|hurl:85;shinty stick|caman:85;gateball stick:100'),
    7: make('rd261214-element', 'Which element has a one-letter chemical symbol? Enter its name or symbol.', 'SCIENCE',
      'Hydrogen|H:10;Oxygen|O:10;Carbon|C:10;Nitrogen|N:30;Sulfur|sulphur|S:30;Potassium|K:30;Phosphorus|P:60;Fluorine|F:60;Iodine|I:60;Uranium|U:60;Boron|B:85;Tungsten|wolfram|W:85;Vanadium|V:85;Yttrium|Y:100'),
  },
};
