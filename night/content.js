/* Five Minutes of Night: a case for one player.
   What the player sees. No answers in this file: those live in SPOILERS/night/ and, encoded, in sealed.js */
globalThis.GAME = {
  title: 'Five Minutes of Night', where: 'Santa Perpétua, 29 May 1919', hero: 'eclipse',
  lead: 'A mystery for one. Everything the expedition wrote down that day is on your table, and the ship comes at dawn.',
  foot: 'Best on a laptop or tablet. Allow about an hour. It saves as you go, so you can stop and come back to it.',
  seats: { C: { name: 'The computing table', text: 'Every plate, trace and log of the expedition' } },
  order: ['night'], first: 'night',
  cases: {}
};

{
const A1 = [], A2 = [], stages = [];

/* ---------------- Act 1: the five minutes ---------------- */
A1.push(
  { id: 'what', name: 'What happened, as far as anyone knows', kind: 'paper', data: { html: '<h4>Written by you, for the officer of the <i>Carnation</i></h4><p>A little after two this afternoon the moon covered the sun and the island went dark. There are eight of us on this island: Sir Edward, the six at the instruments, and me. Every one of the six was alone at his own. Sir Edward was at none of them: he walked, as he always did, and we take it he walked down to the pier.</p><p>I was in the dark tent at the top of the camp, loading holders by touch, where there was nothing to see and nobody to see me. You may take my word for that or not. The officer of the Carnation has taken it, which is why these papers are in front of me and not in front of him.</p><p>When the light came back he was lying at the foot of the coelostat pier with his head broken, and the spare counterweight beside him.</p><p>Nobody saw anything. There was nothing to see. But every instrument on this island was writing while the dark lasted, and I am the one who reads them.</p>' } },
  { id: 'surgeon', name: 'The ship’s surgeon, at dawn', kind: 'paper', data: { html: '<h4>J. P. Caird, surgeon, S.S. Carnation</h4><p>A single blow to the back of the head, from above and behind. He was dead when he fell; there is no scraping on the palms.</p><p>The spare counterweight lies by the body, and the iron fits the wound. <b>It was carried there.</b> Its place is eleven feet up in the mirror frame, and had it come down from there of itself it would have marked the stones, and the stones are not marked.</p><p>From the warmth of him at six in the evening, he died between two and three in the afternoon. Closer than that I will not go.</p>' } },
  { id: 'tape', name: 'The wireless tape, with the Greenwich signal', kind: 'tape', data: { note: 'Three pens write on one tape, and the paper is ruled in ten-second divisions. The relay station’s beat comes in on the first pen; the camp clock strikes its own minute on the second, and Mr Dunne writes that minute against it; the third is Mr Dunne’s own key, which he presses every half minute to say that he is still there and awake. The station sends the rhythmic signal at two o’clock and again at a quarter past, and this is the quarter-past one: its first beat is 2 h 15 m 00 s at Greenwich, exactly.',
    from: 0, to: 600, rule: 10, lanes: ['Greenwich', 'camp clock', 'Mr Dunne'],
    beats: [[0, 'the quarter-past signal begins'], [60, ''], [120, ''], [180, ''], [240, ''], [300, ''], [360, ''], [420, ''], [480, ''], [540, ''], [600, 'and ends']],
    ticks: [[10, '2 h 17 m'], [70, '2 h 18'], [130, '2 h 19'], [190, '2 h 20'], [250, '2 h 21'], [310, '2 h 22'], [370, '2 h 23'], [430, '2 h 24'], [490, '2 h 25'], [550, '2 h 26']],
    out: [14, 44, 74, 104, 134, 164, 194, 224, 254, 284, 314, 344, 374, 404, 434, 464, 494, 524, 554, 584] } },
  { id: 'rate', name: 'The chronometers', kind: 'table', data: { head: ['Clock', 'Where it stands', 'What it has done since Lisbon'], note: 'You wind them and you keep their rates. Not one of them keeps time; that is not what they are for.', rows: [['The camp clock', 'the chronometer tent, and every log in this camp is written by it', 'it is set to nothing in particular and has never been put right'], ['Hoyt no. 4412', 'beside it, in the box, not opened since we landed', 'losing 0.3 s a day, steadily'], ['Sir Edward’s hunter', 'on the body', 'stopped at 2 h 24 m, and he wound it badly all his life']] } },
  { id: 'drum', name: 'The photometer drum', kind: 'trace', data: { note: 'A pen rides on the light and writes on a turning drum. Miss Lowe set it going at two o’clock and pricked the paper at her own hundredth and two hundredth call.', start: 1134, span: 420, dark: [1174, 1486], pricks: [[1278, 'her call of 100'], [1382, 'her call of 200']], marks: [[1174, 'the pen falls'], [1486, 'the pen rises']] } },
  { id: 'count', name: 'Miss Lowe’s count book', kind: 'table', data: { head: ['Her count', 'What she called'], note: 'Somebody must count the seconds aloud through totality, or nobody at an instrument knows where they are. Miss Lowe counted, and wrote down afterwards what she had called and what she heard answered.', rows: [['0', 'the pen falls. I called nought, and counted up from there'], ['40', 'Mrs Verrall: shutter open'], ['60', 'Dr Pike answered me from the 4-inch'], ['100', 'I pricked the drum'], ['120', 'Signor Rastelli: second strip'], ['150', 'Mr Veale answered me from the drive'], ['200', 'I pricked the drum again'], ['240', 'Mrs Verrall: shutter closed'], ['260', 'Mrs Verrall: shutter open again'], ['270', 'Mr Dunne called the half minute'], ['300', 'the light. I stopped counting']] } },
  { id: 'plan', name: 'The camp, drawn to scale', kind: 'campplan', data: { pace: 25, stations: [[1, 1, 1, 'astrographic'], [2, 6, 1, 'spectrograph'], [3, 9, 1, 'chronometers'], [4, 4, 2, '4-inch'], [5, 9, 3, 'drive'], [6, 3, 0, 'drum and count'], [7, 4, 5, 'the mirror pier'], [8, 8, 5, 'the landing pier']] } },
  { id: 'stations', name: 'Who was at which instrument', kind: 'table', data: { head: ['Station', 'Instrument', 'Who'], note: 'As it was settled a week before, and as it was on the day.', rows: [[1, 'the astrographic camera, fed by the mirror', 'Mrs Constance Verrall'], [2, 'the spectrograph', 'Signor Aldo Rastelli'], [3, 'the chronometer tent and the wireless', 'Mr Felix Dunne'], [4, 'the 4-inch camera', 'Dr Aubrey Pike'], [5, 'the coelostat drive', 'Mr Thomas Veale'], [6, 'the photometer drum, and the count', 'Miss Hester Lowe'], [7, 'the mirror pier, and the frame that carries the coelostat', 'nobody. Sir Edward walked there'], [8, 'the landing pier, where the ship’s boat comes in', 'nobody. It is the long way round from the camp'] ] } });

stages.push({
  id: 'n1', name: 'Act 1: the five minutes', boxNote: '',
  items: { C: A1.slice() },
  locks: [
    { id: 'gmt', name: 'The true time', rings: 1, ask: 'Every log in this camp is written by a clock nobody has ever put right. At what minute, by Greenwich, did the dark begin? Three figures: a quarter past two would be 215.' },
    { id: 'dark', name: 'How long the dark lasted', rings: 1, ask: 'In seconds. Mind who was counting, and what the drum says about her counting.' },
    { id: 'paces', name: 'There and back', rings: 1, ask: 'Of the six instruments, one stands nearer than the rest to the pier he died at. How many paces is it there and back again?' }]
});

/* ---------------- Act 2: the plates ---------------- */
A2.push(
  { id: 'pikelog', name: 'Dr Pike’s exposure log', kind: 'table', data: { head: ['Plate', 'Exposure', 'Begun at her count'], note: 'The 4-inch camera. Written up in his own hand after the light came back, as we all wrote ours.', rows: [['601', '2 s', '5'], ['602', '5 s', '45'], ['603', '10 s', '85'], ['604', '20 s', '125'], ['605', '40 s', '165'], ['606', '20 s', '205'], ['607', '10 s', '245'], ['608', '5 s', '285']] } },
  { id: 'maker', name: 'The maker’s card, screwed to the slide', kind: 'paper', data: { html: '<h4>Dallmeyer &amp; Sons, to the user of the double dark-slide</h4><p>To change a plate: draw the slide, lift out the holder, turn it, replace it, press the slide home. In the dark, and with gloves, <b>allow fifty seconds</b>. It cannot be hurried; the holder must be felt into its groove.</p><p>A plate once drawn cannot be put back in the same holder without fogging it.</p>' } },
  { id: 'band', name: 'The band from the coelostat drive', kind: 'tape', data: { note: 'Mr Veale’s. The drive runs by clockwork off a falling weight and would run three hours with nobody within a mile of it. But it wanders, and the mirror loses the sun, unless a hand nudges the worm. The band is ruled in ten-second divisions from the moment the pen fell, and every nudge cuts its own notch.',
    from: 0, to: 312, rule: 10, lanes: ['the drive', '', 'a hand'],
    beats: [[0, 'the pen falls'], [312, 'the light']], ticks: [], out: [90, 180, 270] } },
  { id: 'spectro', name: 'Signor Rastelli’s spectrogram', kind: 'spectro', data: { note: 'The slit stands open the whole time and the plate takes whatever comes. To bring a fresh strip under it the holder must be cranked across by hand, and the crank leaves its own mark on the edge.', strips: [[0, 118], [122, 208], [212, 312]], cranks: [120, 210] } },
  { id: 'vplate', name: 'Mrs Verrall’s plate, as I developed it', kind: 'vplate', data: { note: 'One plate, through the whole of the dark. The shutter is worked by hand: while it stands open the stars draw their trails, and while it is shut they draw nothing at all. There is no scale on a plate, but the trails can be measured against each other: the first is four times the second, and there is a clear gap between them.', open: [[40, 240], [260, 310]], total: 312 } },
  { id: 'plates', name: 'The eight plates from the 4-inch camera', after: 'slide', kind: 'plates', data: { note: 'Developed by me, in the tent, on the night of the 29th. Each plate carries the notch of the box it came out of: the May boxes are notched at the corner, the January boxes along the edge.', rows: [
    { n: 601, notch: 'corner', corona: 1, stars: 7 }, { n: 602, notch: 'corner', corona: 1, stars: 9 }, { n: 603, notch: 'edge', corona: 0, stars: 14 }, { n: 604, notch: 'corner', corona: 1, stars: 11 },
    { n: 605, notch: 'corner', corona: 1, stars: 13 }, { n: 606, notch: 'edge', corona: 0, stars: 14 }, { n: 607, notch: 'edge', corona: 0, stars: 13 }, { n: 608, notch: 'corner', corona: 1, stars: 6 }] } },
  { id: 'boxes', name: 'The plate boxes', kind: 'table', data: { head: ['Box', 'Filled', 'Notch', 'Numbers'], note: 'From the stores book. Every box of plates is notched so that it can be known in the dark.', rows: [['January, Greenwich', 'before we sailed, for the check field', 'along the edge', '101 to 160'], ['May, on the island', 'the week before the eclipse', 'at the corner', '601 to 680'] ] } },
  { id: 'cable', name: 'The cable that came in last night', kind: 'wire', data: { head: 'From the Royal Observatory, Greenwich, to Sir E. Harcourt. Received 28 May, 9:40 pm. Figures in the two-letter code', text: 'YOUR QUERY OF THE FOURTEENTH. THE CHECK PLATES NUMBERED CE BA CE TO CE JE BA WERE NOT EXPOSED WITH THE FOUR INCH OBJECT GLASS. THE PLATE BOOK HAS THEM AGAINST THE CE FU INCH. SIGNED DYSON. [the operator’s pencil: last group came in badly, wind on the line. I have left it as it came]' } },
  { id: 'code', name: 'The two-letter figure code', kind: 'table', data: { head: ['Figure', 'Word'], cls: 'tight', note: 'Every figure is two letters. The consonant carries the figure; the vowel is only there to keep two words from sounding alike on a bad line, which is why no two figures share a consonant and the vowels come round twice over. A group that arrives damaged can still be read, so long as the consonant came through.', rows: [[0, 'BA'], [1, 'CE'], [2, 'DI'], [3, 'FO'], [4, 'GU'], [5, 'HA'], [6, 'JE'], [7, 'KI'], [8, 'LO'], [9, 'MU'] ] } },
  { id: 'harcourt', name: 'Sir Edward’s pocket book, the last page', kind: 'paper', data: { html: '<p class="hand">14 May. Wired G. about the check plates. The field on them is not the field we measured in January, or else the scale is not the scale, and there is one star on them that I would swear has been moved. I will say nothing until they answer.</p><p class="hand">28 May. They have answered. I shall say it to him before the plates are measured, and I shall say it in the report whatever he says to me.</p>' } });

stages.push({
  id: 'n2', name: 'Act 2: the plates', boxNote: '',
  table: { kind: 'overlay', title: 'The two check plates, one over the other', note: 'The same patch of sky, photographed in January at Greenwich and again in May on this island. Lay one over the other. Three scales; move it until the stars sit on the stars.', under: 'checkmay', over: 'checkjan', scales: [0.78, 0.9, 1],
    stars: [[101, 96, 86], [102, 188, 192], [103, 262, 104], [104, 318, 268], [105, 150, 318], [106, 404, 158], [107, 470, 236], [108, 352, 352], [109, 236, 246], [110, 430, 62], [111, 92, 232], [112, 506, 322]],
    jan: { scale: 0.9, tx: 24, ty: 16, moved: { 103: [20, -14] } } },
  items: { C: A2.slice() },
  locks: [
    { id: 'slide', name: 'The dark-slide', rings: 1, ask: 'Dr Pike’s log claims eight plates. Taking his own exposures and the maker’s fifty seconds, how many of them could he really have made before the light came back?' },
    { id: 'star', name: 'The star that will not sit still', rings: 1, ask: 'Lay the January check plate over the May one, and find the scale at which the two fields agree. Every star then falls on its twin but one. Which number?' },
    { id: 'lens', name: 'What Greenwich answered', rings: 1, ask: 'The cable gives it in the two-letter code. Which object glass took the January check plates? Give the inches, as three figures.' }]
});

GAME.cases.night = {
  title: 'Five Minutes of Night', time: 'about an hour', hero: 'eclipse',
  blurb: 'An island, an eclipse, and a death in the dark. One player.',
  intro: ['Ilha de Santa Perpétua, off the coast of Africa. Thursday, 29 May 1919, nine at night.',
    'You are the computer of the Harcourt expedition: the one who does its arithmetic. You keep the chronometers, you measure the plates, and every trace and log on this island passes through your hands before it goes into the report.',
    'This afternoon the moon covered the sun for five minutes. When the light came back Sir Edward Harcourt was dead at the foot of the pier, and the six people who could have done it were each alone at an instrument in the dark.',
    'The relief ship lies off the point and her officer comes ashore at dawn. He will take one name. You have the whole night and everything the expedition wrote down.'],
  stages,
  verdict: {
    name: 'Six statements', roomWord: 'Station', ask: 'One name for the officer of the Carnation, and the paper that catches whoever it is.',
    q: [{ k: '', legend: 'Who killed Sir Edward Harcourt?', proof: 'Which paper catches this person out?' }],
    suspects: [
      { id: 'verrall', name: 'Mrs Constance Verrall', room: 1, job: 'the astrographic camera', says: 'I had the shutter in my hand the whole time. I opened at forty and closed at two hundred and forty, and opened again. One plate, and it is the plate this whole expedition came for.' },
      { id: 'rastelli', name: 'Signor Aldo Rastelli', room: 2, job: 'the spectrograph, and a rival', says: 'Three strips, and I cranked the holder between them with my own hands. Sir Edward did not like me. That is not a reason to kill a man; it is a reason to outlive him.' },
      { id: 'dunne', name: 'Mr Felix Dunne', room: 3, job: 'the chronometers and the wireless', says: 'I had Greenwich under my pen and I answered them every half minute, as I have done every day since we landed. Ask the tape.' },
      { id: 'pike', name: 'Dr Aubrey Pike', room: 4, job: 'deputy of the expedition', says: 'Eight plates in five minutes, and my hands shaking the whole time. If I had stopped to look at the corona I should have lost half of them.' },
      { id: 'veale', name: 'Mr Thomas Veale', room: 5, job: 'instrument maker', says: 'I stood at the drive and nudged her every ninety seconds, as I have done at four eclipses. The band will show it.' },
      { id: 'lowe', name: 'Miss Hester Lowe', room: 6, job: 'the count, and the photometer', says: 'I counted aloud from the first second to the last. Five of them answered me by name. I could not have walked ten paces without the whole camp hearing me stop.' }],
    proofs: { tape: 'The wireless tape', drum: 'The photometer drum', count: 'Miss Lowe’s count book', plan: 'The camp plan', pikelog: 'Dr Pike’s exposure log', maker: 'The maker’s card', plates: 'The eight plates', boxes: 'The plate boxes', cable: 'The cable from Greenwich', harcourt: 'Sir Edward’s pocket book', others: 'What the other five instruments wrote' },
    note: 'Eight of you on the island: Sir Edward, these six, and yourself. The crew of the Carnation were aboard her, eleven miles off, and the Portuguese keeper and his wife were at the light on the point, which is four miles away and a cliff besides.'
  }
};
}
