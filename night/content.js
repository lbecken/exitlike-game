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
  { id: 'what', name: 'What happened, as far as anyone knows', kind: 'paper', data: { html: '<h4>Written by you, for the officer of the <i>Carnation</i></h4><p>At seventeen minutes past two the moon covered the sun and the island went dark. Every one of the seven of us was alone at an instrument. Sir Edward Harcourt was not at an instrument: he walked, as he always did, and we take it he walked down to the pier.</p><p>When the light came back he was lying at the foot of the coelostat pier with his head broken, and the spare counterweight beside him.</p><p>Nobody saw anything. There was nothing to see. But every instrument on this island was writing while the dark lasted, and I am the one who reads them.</p>' } },
  { id: 'surgeon', name: 'The ship’s surgeon, at dawn', kind: 'paper', data: { html: '<h4>J. P. Caird, surgeon, S.S. Carnation</h4><p>A single blow to the back of the head, from above and behind. He was dead when he fell; there is no scraping on the palms.</p><p>The spare counterweight lies by the body, and the iron fits the wound. <b>It was carried there.</b> It stands eleven feet under the mirror frame, and had it fallen from the frame it would have marked the stones, and it has not.</p><p>From the warmth of him at six in the evening, he died between two and three in the afternoon. Closer than that I will not go.</p>' } },
  { id: 'tape', name: 'The wireless tape, with the Greenwich signal', kind: 'tape', data: { note: 'The relay station sends the rhythmic signal at two o’clock, Greenwich. Mr Dunne pens the camp clock against it as it comes in, and keys an answering stroke of his own every half minute.', from: 0, to: 300, inmarks: [[0, '2 h 00 m'], [60, '2 h 01'], [120, '2 h 02'], [180, '2 h 03'], [240, '2 h 04'], [300, '2 h 05']], stamp: 'Camp clock at the first stroke of the signal: 2 h 01 m 48 s', out: [14, 44, 74, 104, 134, 164, 194, 224, 254, 284] } },
  { id: 'rate', name: 'The chronometers', kind: 'table', data: { head: ['Clock', 'Where it stands', 'What it has done since Lisbon'], note: 'You wind them and you keep their rates. Not one of them keeps time; that is not what they are for.', rows: [['The camp clock', 'the chronometer tent, and every log in this camp is written by it', 'it is set to nothing in particular and has never been put right'], ['Hoyt no. 4412', 'beside it, in the box, not opened since we landed', 'losing 0.3 s a day, steadily'], ['Sir Edward’s hunter', 'on the body', 'stopped at 2 h 24 m, and he wound it badly all his life']] } },
  { id: 'drum', name: 'The photometer drum', kind: 'trace', data: { note: 'A pen rides on the light and writes on a turning drum. Miss Lowe set it going at two o’clock and pricked the paper at her own hundredth and two hundredth call.', start: 1134, span: 420, dark: [1174, 1486], pricks: [[1278, 'her call of 100'], [1382, 'her call of 200']], marks: [[1174, 'the pen falls'], [1486, 'the pen rises']] } },
  { id: 'count', name: 'Miss Lowe’s count book', kind: 'table', data: { head: ['Her count', 'What she called'], note: 'Somebody must count the seconds aloud through totality, or nobody at an instrument knows where they are. Miss Lowe counted, and wrote down afterwards what she had called and what she heard answered.', rows: [['0', 'the pen falls. I called nought, and counted up from there'], ['40', 'Mrs Verrall: shutter open'], ['60', 'Dr Pike answered me from the 4-inch'], ['100', 'I pricked the drum'], ['120', 'Signor Rastelli: second strip'], ['150', 'Mr Veale answered me from the drive'], ['200', 'I pricked the drum again'], ['240', 'Mrs Verrall: shutter closed, and open again'], ['270', 'Mr Dunne called the half minute'], ['300', 'the light. I stopped counting']] } },
  { id: 'plan', name: 'The camp, drawn to scale', kind: 'campplan', data: { pace: 25, stations: [[1, 1, 1, 'astrographic'], [2, 6, 1, 'spectrograph'], [3, 9, 1, 'chronometers'], [4, 4, 2, '4-inch'], [5, 9, 3, 'drive'], [6, 3, 0, 'drum and count'], [7, 4, 5, 'pier']] } },
  { id: 'stations', name: 'Who was at which instrument', kind: 'table', data: { head: ['Station', 'Instrument', 'Who'], note: 'As it was settled a week before, and as it was on the day.', rows: [[1, 'the astrographic camera, fed by the mirror', 'Mrs Constance Verrall'], [2, 'the spectrograph', 'Signor Aldo Rastelli'], [3, 'the chronometer tent and the wireless', 'Mr Felix Dunne'], [4, 'the 4-inch camera', 'Dr Aubrey Pike'], [5, 'the coelostat drive', 'Mr Thomas Veale'], [6, 'the photometer drum, and the count', 'Miss Hester Lowe'], [7, 'the pier and the mirror frame', 'nobody. Sir Edward walked there'] ] } });

stages.push({
  id: 'n1', name: 'Act 1: the five minutes', boxNote: '',
  items: { C: A1.slice() },
  locks: [
    { id: 'gmt', name: 'The true time', rings: 1, ask: 'Every log in this camp is written by a clock nobody has ever put right. At what minute, by Greenwich, did the dark begin? Three figures: a quarter past two would be 215.' },
    { id: 'dark', name: 'How long the dark lasted', rings: 1, ask: 'In seconds. Mind who was counting, and what the drum says about her counting.' },
    { id: 'paces', name: 'There and back', rings: 1, ask: 'Of the six instruments, one stands nearer the pier than the rest. How many paces is it to the pier and back again?' }]
});

/* ---------------- Act 2: the plates ---------------- */
A2.push(
  { id: 'pikelog', name: 'Dr Pike’s exposure log', kind: 'table', data: { head: ['Plate', 'Exposure', 'Begun at her count'], note: 'The 4-inch camera. Written up in his own hand after the light came back, as we all wrote ours.', rows: [['601', '2 s', '5'], ['602', '5 s', '45'], ['603', '10 s', '85'], ['604', '20 s', '125'], ['605', '40 s', '165'], ['606', '20 s', '205'], ['607', '10 s', '245'], ['608', '5 s', '285']] } },
  { id: 'maker', name: 'The maker’s card, screwed to the slide', kind: 'paper', data: { html: '<h4>Dallmeyer &amp; Sons, to the user of the double dark-slide</h4><p>To change a plate: draw the slide, lift out the holder, turn it, replace it, press the slide home. In the dark, and with gloves, <b>allow fifty seconds</b>. It cannot be hurried; the holder must be felt into its groove.</p><p>Do not attempt to change a plate while the drive is running.</p>' } },
  { id: 'others', name: 'What the other five instruments wrote', kind: 'table', data: { head: ['Who', 'What the instrument wrote by itself', 'What it could not write without a hand'], note: 'This is the part that matters. An instrument that runs on clockwork proves nothing about the man beside it. An instrument that must be touched proves everything.', rows: [
    ['Mrs Verrall', 'one long plate, stars and corona', 'the shutter was opened by hand at the count of 40, closed and opened again at 240; her plate carries the two trails, long and short'],
    ['Signor Rastelli', 'three strips on one plate', 'the holder was cranked by hand between the strips, at the counts of 120 and 210'],
    ['Mr Dunne', 'the Greenwich signal, pen on tape', 'his own answering stroke, keyed every half minute: ten of them across the dark'],
    ['Mr Veale', 'the drive band ran the whole time by clockwork', 'the drive wanders unless it is nudged; the band carries his nudge at 90, at 180 and at 270'],
    ['Miss Lowe', 'the photometer drum', 'she counted aloud from first to last, and five of them answered her by name at one time or another'] ] } },
  { id: 'plates', name: 'The eight plates from the 4-inch camera', kind: 'plates', data: { note: 'Developed by me, in the tent, on the night of the 29th. Each plate carries the notch of the box it came out of: the May boxes are notched at the corner, the January boxes along the edge.', rows: [
    { n: 601, notch: 'corner', corona: 1, stars: 7 }, { n: 602, notch: 'corner', corona: 1, stars: 9 }, { n: 603, notch: 'edge', corona: 0, stars: 14 }, { n: 604, notch: 'corner', corona: 1, stars: 11 },
    { n: 605, notch: 'corner', corona: 1, stars: 13 }, { n: 606, notch: 'edge', corona: 0, stars: 14 }, { n: 607, notch: 'edge', corona: 0, stars: 13 }, { n: 608, notch: 'corner', corona: 1, stars: 6 }] } },
  { id: 'boxes', name: 'The plate boxes', kind: 'table', data: { head: ['Box', 'Filled', 'Notch', 'Numbers'], note: 'From the stores book. Every box of plates is notched so that it can be known in the dark.', rows: [['January, Greenwich', 'before we sailed, for the check field', 'along the edge', '101 to 160'], ['May, on the island', 'the week before the eclipse', 'at the corner', '601 to 680'] ] } },
  { id: 'cable', name: 'The cable that came in last night', kind: 'wire', data: { head: 'From the Royal Observatory, Greenwich, to Sir E. Harcourt. Received 28 May, 9:40 pm. Figures in the two-letter code', text: 'YOUR QUERY OF THE FOURTEENTH. THE CHECK PLATES NUMBERED CE BA CE TO CE JE BA WERE NOT EXPOSED WITH THE FOUR INCH OBJECT GLASS. THE PLATE BOOK HAS THEM AGAINST THE CE FO INCH. SIGNED DYSON' } },
  { id: 'code', name: 'The two-letter figure code', kind: 'table', data: { head: ['Figure', 'Word'], cls: 'tight', note: 'Every figure is two letters, and every consonant keeps its own vowel, so that a word damaged on the wire cannot be read as another.', rows: [[0, 'BA'], [1, 'CE'], [2, 'DI'], [3, 'FO'], [4, 'GU'], [5, 'HA'], [6, 'JE'], [7, 'KI'], [8, 'LO'], [9, 'MU'] ] } },
  { id: 'harcourt', name: 'Sir Edward’s pocket book, the last page', kind: 'paper', data: { html: '<p class="hand">14 May. Wired G. about the check plates. The field on 103 is not the field we measured in January, or else the scale is not the scale. I will say nothing until they answer.</p><p class="hand">28 May. They have answered. I shall say it to him before the plates are measured, and I shall say it in the report whatever he says to me.</p>' } });

stages.push({
  id: 'n2', name: 'Act 2: the plates', boxNote: '',
  table: { kind: 'overlay', title: 'The two check plates, one over the other', note: 'The same patch of sky, photographed in January at Greenwich and again in May on this island. Lay one over the other. Three scales; move it until the stars sit on the stars.', under: 'checkmay', over: 'checkjan', scales: [0.78, 0.9, 1],
    stars: [[101, 96, 86], [102, 188, 192], [103, 262, 104], [104, 318, 268], [105, 150, 318], [106, 404, 158], [107, 470, 236], [108, 352, 352], [109, 236, 246], [110, 430, 62], [111, 92, 232], [112, 506, 322]],
    jan: { scale: 0.9, tx: 24, ty: 16, moved: { 103: [20, -14] } } },
  items: { C: A2.slice() },
  locks: [
    { id: 'slide', name: 'The dark-slide', rings: 1, ask: 'Dr Pike’s log claims eight plates. Taking his own exposures and the maker’s fifty seconds, how many of them could he really have made before the light came back?' },
    { id: 'star', name: 'The star that will not sit still', rings: 1, ask: 'Lay the January check plate over the May one. Every star falls on its own but one. Which number?' },
    { id: 'lens', name: 'What Greenwich answered', rings: 1, ask: 'The cable gives it in the two-letter code. Which object glass took the January check plates? Give the inches, as three figures.' }]
});

GAME.cases.night = {
  title: 'Five Minutes of Night', time: 'about an hour', hero: 'eclipse',
  blurb: 'An island, an eclipse, and a death in the dark. One player.',
  intro: ['Ilha de Santa Perpétua, off the coast of Africa. Thursday, 29 May 1919, nine at night.',
    'You are the computer of the Harcourt expedition. You keep the chronometers, you reduce the measurements, and every plate and trace on this island passes through your hands.',
    'This afternoon the moon covered the sun for five minutes. When the light came back Sir Edward Harcourt was dead at the foot of the pier, and the six people who could have done it were each alone at an instrument.',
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
    note: 'There were seven of you on the island and one of you is dead. The crew of the Carnation were aboard, eleven miles off, and the Portuguese keeper and his wife were at the light on the point, which is four miles and a cliff away.'
  }
};
}
