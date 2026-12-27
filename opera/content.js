/* Murder for Fifty Centimes: a case for one player.
   What the player sees. No answers in this file: those live in SPOILERS/opera/ and, encoded, in sealed.js */
globalThis.GAME = {
  title: 'Murder for Fifty Centimes', where: 'Paris, 17 March 1898', hero: 'curtain',
  lead: 'A mystery for one. A tenor dies on stage in front of eleven hundred people, and the only witness who can prove how is a wire.',
  foot: 'Best on a laptop or tablet, and better with headphones, though every answer can be had without them. Allow about an hour. It saves as you go.',
  seats: { E: { name: 'The listening bureau', text: 'The wax cylinders, the line books, and everything the commissaire has sent round' } },
  order: ['opera'], first: 'opera',
  cases: {}, sounds: {}
};

{
const A1 = [], A2 = [], stages = [];

/* ---------------- Act 1: what the wire heard ---------------- */
A1.push(
  { id: 'what', name: 'What happened, as far as the house knows', kind: 'paper', data: { html: '<h4>Written by you, for M. le commissaire Trélat</h4><p>At the Salle Fontanes last night, in the third act of <i>Le Masque de Fer</i>, the tenor Hector Valbonne was run through in the duel, as he is run through six nights a week. He fell where the part says he falls. He sang the dying page from the floor, as the part says he must. The curtain came down, the house applauded for four minutes, and when the curtain went up again for him to take his call he did not get up, because he had been dead for some while.</p><p>I am the control listener of the Compagnie du Théâtrophone, and last night the line under test was the one that feeds post 14 at the Café Américain. I sat at the bureau in the rue Louis-le-Grand with an earpiece at each ear and the wax running on its rota, and I heard the whole of it.</p><p>I heard something eleven hundred people in that house did not. M. Trélat does not believe me yet, which is why he has sent round every paper the theatre keeps, and why I have until the morning.</p>' } },
  { id: 'surgeon', name: 'The police surgeon, at two in the morning', kind: 'paper', data: { html: '<h4>Dr É. Mauclerc, médecin de la Préfecture</h4><p>One wound, below the left collarbone, driven downward and inward to the heart. Eleven centimetres deep. <b>Nineteen millimetres across at its widest</b>, and clean on both edges, so the blade was two-edged and was not withdrawn and driven again.</p><p>He was dead inside a minute and could not have spoken after the first ten seconds of it, let alone sung. There is no second wound and no mark of a struggle. Whoever held the thing had only to hold it; the man walked onto it, as he does every night.</p>' } },
  { id: 'cyls', name: 'The wax from the control machine', kind: 'cyls', data: {
    note: 'The bureau takes two minutes of wax and then rests two, all evening, on whichever line is under test. Last night that was post 14. Three cylinders carry the end of the third act; the rest of it is in nobody’s keeping but my own ears. What you may put on the machine is the clerk’s cut of each cylinder, with the long quiet parts taken out, so listen to it for what is in it and for which ear it is in, and take your times from the papers.',
    rows: [['10 h 20 m to 10 h 22 m', 'cyl1', 'The duel is not yet come. M. Valbonne sings, and he is square between the two mouthpieces, as a man is when he stands at the prompt box.'],
      ['10 h 24 m to 10 h 26 m', 'cyl2', 'The blades, the fall, the bell for the lamps, and then the dying page. Note the ear that last one comes to, and the throat it comes out of.'],
      ['10 h 26 m to 10 h 28 m', '', 'The machine was resting. There is no wax at all for those two minutes, and whatever happened in them happened to nobody’s ear but a listener’s.'],
      ['10 h 28 m to 10 h 30 m', 'cyl3', 'The last bars, the curtain, and the house going off like a gun.']] } },
  { id: 'carvalho', name: 'Mme Carvalho’s turn, post 14, and what she wrote on her programme', kind: 'trace', data: {
    note: 'A subscriber of eleven years, and a teacher of singing. She paid her fifty centimes, listened out her five minutes, and wrote on the back of her programme before she left the café. The marks are counted from the moment the attendant let her in.',
    len: 300, rule: 30, ears: true,
    marks: [[12, 'both', 'the blades, and a fall'], [16, 'left', 'the régisseur’s bell, for the lamps'],
      [40, 'left', 'the dying page begins — and it is not his voice'], [188, 'left', 'the voice stops, mid-phrase'],
      [276, 'both', 'the curtain, and the house'], [300, 'both', 'my five minutes ran out']],
    hand: 'I have taught singing for thirty years. The voice that sang the dying page was not the voice that sang the duel. It was thinner and it sat higher in the throat, and it came to me <b>three times as strong in the left ear as in the right</b>, where before he had stood square between them. I said so to the attendant and he laughed at me.' } },
  { id: 'tariff', name: 'The Compagnie’s card, as it hangs in every bureau', kind: 'paper', data: { html: '<h4>Compagnie du Théâtrophone — to the control listener</h4><p>Fifty centimes the turn, and a turn is five minutes. The attendant admits one subscriber at a time and the box takes the coin; the box is emptied nightly and the takings are the count of turns.</p><p>Two mouthpieces stand at the footlights of each house we serve, one toward each side, and each carries its own wire to its own earpiece. <b>The strength of a voice in a mouthpiece falls off as its distance from it.</b> A voice twice as far away comes half as strong. The listener who knows the plan of a stage therefore knows where on it a man is standing, and the control listener is required to know both.</p>' } },
  { id: 'box', name: 'Post 14: the box, and the attendant’s slip', kind: 'paper', data: { html: '<h4>Café Américain, boulevard des Capucines — post 14</h4><p class="hand">Opened the post at 8 h 12 and let the first subscriber in at once. Full all evening, one turn after another with never a minute idle, except from <b>9 h 07 to 9 h 24</b>, when the post stood empty and nobody came.</p><p class="hand">Shut at the end of the turn that was running when the house let out. Box: <b>twelve francs exactly</b>.</p>' } },
  { id: 'stage', name: 'The stage of the Salle Fontanes, measured by the surveyor', kind: 'stage', data: {
    note: 'Drawn for the Compagnie when the mouthpieces were put in. The rule is in pieds, counted from the right-hand wall of the house as the audience sees it, so the numbers grow toward the prompt side. The shaded part is the boards; past either end of them are the wings, behind the proscenium cloth, where eleven hundred people cannot see. Everything but the rule is where the commissaire’s man found it.',
    wall: 60, floor: [8, 54], mics: [[20, 'the right-hand mouthpiece'], [44, 'the left-hand mouthpiece']],
    marks: [[32, 'the prompt box'], [38, 'where he was lying'], [54, 'the boards end, prompt side'], [8, 'the boards end, far side']] } },
  { id: 'tempi', name: 'The conductor’s time-sheet for the third act', kind: 'table', data: { head: ['', 'From', 'To', 'Beaten at'], note: 'M. Souvestre keeps a sheet for every act and hands it to the copyist. The curtain went up on the third act at 10 h 13 m exactly, and the act is in one piece with no break.', rows: [
    ['the storm and the garden', 'bar 1', 'bar 120', '24 bars a minute'],
    ['the duel, and what follows it', 'bar 121', 'bar 280', '15 bars a minute'] ] } },
  { id: 'cues', name: 'The régisseur’s cue book', kind: 'table', data: { head: ['Bar', 'Cue', 'By'], note: 'M. Dancourt stands in the prompt corner through every act of every night and rings his own bells. The bells are at his elbow, three feet from the left-hand mouthpiece, which is why the wire hears them so well.', rows: [
    ['100', 'bell: the garden lamps up', 'Dancourt'], ['215', 'bell: the lamps down for the death', 'Dancourt'],
    ['274', 'bell: warn the curtain', 'Dancourt'], ['280', 'bell: curtain', 'Dancourt'] ] } },
  { id: 'lock-turn', kind: 'lock', lock: 'turn' }, { id: 'lock-bar', kind: 'lock', lock: 'bar' }, { id: 'lock-mark', kind: 'lock', lock: 'mark' }
);
stages.push({ id: 'o1', name: 'Act 1: the four minutes', items: { E: A1 }, locks: [
  { id: 'turn', name: 'The turn that heard it', rings: 1, ask: 'Mme Carvalho’s turn is the one that carried the fall of the curtain. At what minute past ten did it begin? Three figures: twelve minutes past ten would be 012.' },
  { id: 'bar', name: 'The bar', rings: 1, ask: 'At which bar of the third act did the dying page begin — the first bar of the voice that was not his?' },
  { id: 'mark', name: 'The mark', rings: 1, ask: 'By the surveyor’s rule, at what mark did that voice stand? Three figures.' } ] });

/* ---------------- Act 2: the house ---------------- */
A2.push(
  { id: 'arms', name: 'The arms book of the Salle Fontanes', kind: 'table', data: { head: ['No.', 'Pattern', 'Where it was last night'], note: 'Kept by M. Gombault, who grinds, counts and issues them, and countersigned by the régisseur at every issue. The arms room is off the corridor behind the prompt side and has one door and one key. The blades hang by their numbers on the rack; the number itself is stamped on the tang, under the grip, where nobody looks once a blade is hilted, so a blade is known at the issue by its place and its pattern.', rows: [
    ['101', 'Klingenthal light', 'the rack'], ['102', 'Klingenthal light', 'the rack'],
    ['103', 'Solingen heavy', 'the rack'], ['104', 'Solingen heavy', 'issued to M. Prache for the duel, 9 h 40, returned 10 h 50'],
    ['105', 'Solingen heavy', 'the rack'], ['106', 'Solingen heavy', 'issued to M. Valbonne for the duel, 9 h 40, found by the body'],
    ['107', 'Klingenthal light', 'the rack'], ['108', 'Solingen heavy', 'the rack'],
    ['109', 'Solingen heavy', 'struck off the inventory in January — see the repair book'], ['110', 'Solingen heavy', 'the rack'],
    ['111', 'Klingenthal light', 'the rack'], ['112', 'Klingenthal light', 'the rack'] ] } },
  { id: 'maker', name: 'The maker’s card, from the lid of the arms chest', kind: 'paper', data: { html: '<h4>Maison Bertrand, fourbisseur, for the theatre</h4><p>Blades for the stage, of two patterns only, and no others are supplied to any house in Paris.</p><p><b>Klingenthal light:</b> sixteen millimetres at the shoulder, round at the point, one edge dulled and one blunt.<br><b>Solingen heavy:</b> twenty-two millimetres at the shoulder, two edges, buttoned for the stage.</p><p>A blade that has been reground is no longer of its pattern and must be entered afresh. We will not warrant a blade a house has ground.</p>' } },
  { id: 'repair', name: 'The repair book', kind: 'paper', data: { html: '<p class="hand">14 January. No. 109 broken at the point in the second act, M. Prache’s hand cut. Button gone.</p><p class="hand">16 January. No. 109 ground back and the shoulder taken down <b>three millimetres</b> to true it. Will do for a property, not for a duel. <b>Struck off the inventory</b> and put at the back of the arms room until it can go to the cutler to be made into something.</p><p class="hand">Signed, A. Gombault, and countersigned for the house.</p>' } },
  { id: 'cutler', name: 'The cutler’s book, rue du Faubourg-du-Temple', kind: 'paper', data: { html: '<h4>Sent round by the commissaire’s man at midnight</h4><p class="hand">Received from the Salle Fontanes, and work done for the same: 3 December, two foils rebuttoned. 11 December, one rapier blade set in a new hilt.</p><p class="hand">Since the eleventh of December, <b>nothing whatever has come to me from that house</b>, nor have I been asked for anything. I would know it; they are four streets away and they owe me eleven francs.</p>' } },
  { id: 'keys', name: 'The key board, and the concierge’s book', after: 'blade', kind: 'table', data: { head: ['Key', 'Opens', 'Who holds it, this week'], note: 'The board hangs in the concierge’s lodge by the stage door. A key off the board is signed for; a key held for the week is signed for on the Monday.', rows: [
    ['3', 'the stage door and the corridor', 'the concierge'], ['7', 'the property room', 'M. Dancourt, régisseur'],
    ['11', 'the arms room', 'signed out Monday for the week by M. Lebas, administrateur, and not returned'],
    ['12', 'the music library', 'M. Souvestre'], ['14', 'the administration, and the private corridor', 'M. Lebas, administrateur'],
    ['19', 'the lamp room', 'the chief of the lamps'] ] } },
  { id: 'doorbook', name: 'The stage-door keeper’s book', kind: 'table', data: { head: ['In', 'Out', 'Who'], note: 'Everybody who passes the lodge is written down, and the keeper swears nobody passed him unwritten. The arms room was locked at 9 h 40, after the issue for the duel, and he heard it locked.', rows: [
    ['6 h 50', '—', 'M. Gombault, armourer'], ['7 h 05', '—', 'M. Dancourt, régisseur'],
    ['7 h 30', '—', 'Mlle Reuilly'], ['7 h 40', '—', 'M. Prache'], ['7 h 55', '—', 'M. Valbonne'],
    ['9 h 10', '—', 'M. Lebas, administrateur'], ['10 h 05', '—', 'M. Crest, who is M. Valbonne’s understudy and was not called for'],
    ['—', '11 h 20', 'the company, together, when the commissaire had done with them'] ] } },
  { id: 'claque', name: 'The chef de claque’s account for the week', kind: 'bill', data: {
    note: 'The claque is a trade and keeps books like one. M. Bérard sends his account on the Saturday, and the commissaire has had this one off him tonight. The tariff is printed at the head of his paper and he does not vary it.',
    tariff: [['on an entrance', '10 fr'], ['after an air', '15 fr'], ['a recall before the curtain', '25 fr'], ['applause held at a curtain, by the minute', '20 fr']],
    rows: [['Monday', 'entrance of Mlle Reuilly; after her air in the second', '25 fr'],
      ['Tuesday', 'entrance of M. Valbonne; two recalls', '60 fr'],
      ['Wednesday', 'after the duet in the second; one recall', '40 fr'],
      ['Thursday', 'entrance of M. Valbonne; after his air in the second', '25 fr'],
      ['Thursday', 'at the curtain of the third act, as ordered and held', '—'],
      ['Friday', 'entrance of Mlle Reuilly; one recall', '35 fr'],
      ['Saturday matinée', 'after the duet', '15 fr']],
    total: '280 fr', foot: 'To be settled as usual, on the first of the month.' },
    },
  { id: 'ozanne', name: 'M. Ozanne’s evening, from the porter’s book at the Cercle', kind: 'trace', data: {
    note: 'The Cercle de la rue Royale pays the Compagnie by the year and has its own instrument in the little smoking room. The porter writes down who takes it and when. M. Ozanne took it at <b>10 h 25</b> and gave it up when the applause began to tire him. He is a bore and a bassoonist, and he writes down everything.',
    len: 300, rule: 30, ears: false,
    marks: [[173, 'one', 'a door, somewhere on the left, pulled to and latched'],
      [216, 'one', 'the curtain and the applause'], [300, 'one', 'I gave it up']],
    hand: 'A poor line and only one ear of it working, but what there was of it was loud. I heard the dying page end before its last bar, which no singer does by choice, and then nothing but the orchestra until a door was pulled to and latched, somewhere away on the left of the stage. Nobody in a theatre shuts a door during the music unless he is leaving.' } },
  { id: 'faults', name: 'The line-fault book of the bureau', kind: 'paper', data: { html: '<h4>Compagnie du Théâtrophone — faults, 17 March</h4><p class="hand">Post 31, the Cercle de la rue Royale: <b>the right-hand wire earthed</b> somewhere between the Opéra and the rue Royale since Tuesday. The subscriber has the left-hand mouthpiece in both ears and nothing of the right. Reported three times. A refund is owing and will not be paid.</p><p class="hand">Post 14, Café Américain: good. Post 9: good. Post 22: the usual hum.</p>' } },
  { id: 'house', name: 'Behind the prompt side, from the fire plan', kind: 'house', data: {
    note: 'The fire plan of 1894, which the commissaire’s man copied out for me. Only three doors open off the prompt side of the stage, and two of them were nailed when the scene dock was built.',
    rooms: [['the stage, prompt side', 0], ['the prompt corner', 1], ['the wing, behind the cloth', 2], ['the corridor', 3], ['the arms room', 4], ['the administration', 5], ['M. Lebas’s box', 6]],
    doors: [[2, 3, 'the only door that opens, and it latches'], [3, 4, 'key 11'], [3, 5, 'key 14'], [5, 6, 'the private stair']] } },
  { id: 'lock-blade', kind: 'lock', lock: 'blade' }, { id: 'lock-bill', kind: 'lock', lock: 'bill' }, { id: 'lock-door', kind: 'lock', lock: 'door' },
  { id: 'order', name: 'The order slip, found pinned in M. Bérard’s book', after: 'bill', kind: 'paper', data: { html: '<h4>In the chef de claque’s hand, on the house’s own paper</h4><p class="hand">Wednesday, 16 March. <b>For Thursday night:</b> at the curtain of the third act, applause to be held as long as it can be held, and not less than four minutes by the clock, whatever the house does.</p><p class="hand">Ordered this day at the administration and charged, as usual, to <b>the cabinet of M. l’administrateur</b>, who says it is for the press and not to go on the artists’ account.</p>' } }
);
stages.push({ id: 'o2', name: 'Act 2: the house', items: { E: A2 }, locks: [
  { id: 'blade', name: 'The blade', rings: 1, ask: 'The blade that made the wound is in the arms book. Which number?' },
  { id: 'bill', name: 'What the four minutes cost', rings: 1, ask: 'The Thursday curtain is the one item M. Bérard has not priced. From his tariff and his total, how many francs? Three figures.' },
  { id: 'door', name: 'The door', rings: 1, ask: 'How many seconds passed between the moment the voice stopped and the moment the door was latched? Three figures.' } ] });

/* ---------------- the sounds: everything here is made in the browser ---------------- */
const T = 294, orch = (t, d, ch, v) => ({ t, k: 'orch', d, ch, v: v ?? .3, pan: 0 });
GAME.sounds = {
  cyl1: { len: 20, events: [ { t: 0, k: 'hiss', d: 20, v: .05 }, orch(0, 19, [147, 185, 220]),
    { t: 1.2, k: 'voice', f: T, d: 2.4, pan: 0, who: 'dark', v: .6 }, { t: 4.2, k: 'voice', f: 247, d: 1.8, pan: 0, who: 'dark', v: .6 },
    { t: 6.6, k: 'voice', f: 330, d: 3.2, pan: 0, who: 'dark', v: .62 }, { t: 10.6, k: 'voice', f: 262, d: 2.2, pan: 0, who: 'dark', v: .55 },
    { t: 13.4, k: 'voice', f: 349, d: 4.4, pan: 0, who: 'dark', v: .64 } ] },
  cyl2: { len: 28, events: [ { t: 0, k: 'hiss', d: 28, v: .05 }, orch(0, 27, [110, 165, 208], .26),
    { t: 1, k: 'voice', f: 349, d: 1.4, pan: .15, who: 'dark', v: .55 },
    { t: 3, k: 'clash', pan: .2, v: .5 }, { t: 3.9, k: 'clash', pan: -.1, v: .5 }, { t: 5, k: 'clash', pan: .1, v: .6 },
    { t: 6, k: 'voice', f: 330, d: .6, pan: .1, who: 'dark', v: .45 }, { t: 6.9, k: 'door', pan: .1, v: .7 },
    { t: 8.4, k: 'bell', f: 1046, d: 1.6, pan: -.8, v: .45 },
    { t: 13, k: 'voice', f: 330, d: 2.6, pan: -1, who: 'bright', v: .6 }, { t: 16.2, k: 'voice', f: 294, d: 2.2, pan: -1, who: 'bright', v: .58 },
    { t: 19, k: 'voice', f: 392, d: 3.4, pan: -1, who: 'bright', v: .62 }, { t: 23, k: 'voice', f: 330, d: 3.6, pan: -1, who: 'bright', v: .6 } ] },
  cyl3: { len: 18, events: [ { t: 0, k: 'hiss', d: 18, v: .05 }, orch(0, 8, [147, 196, 233], .34),
    { t: 6.5, k: 'bell', f: 1046, d: 1.4, pan: -.8, v: .4 }, { t: 8.4, k: 'orch', d: 2.4, ch: [98, 147, 196], v: .4, pan: 0 },
    { t: 10.4, k: 'crowd', d: 7.4, v: .34, pan: 0 } ] },
};

GAME.cases.opera = {
  name: 'Murder for Fifty Centimes', blurb: 'A tenor dies on stage in front of eleven hundred people. One player.', time: 'about an hour',
  intro: ['The bureau of the Compagnie du Théâtrophone, 20 rue Louis-le-Grand, Paris. Friday, 18 March 1898, one in the morning.',
    'You are the Compagnie’s control listener. Six nights a week you sit here with an earpiece at each ear and judge the lines: which post is humming, which wire is earthed, which café attendant is letting two men in on one coin.',
    'Last night the line under test carried the third act of <i>Le Masque de Fer</i> from the Salle Fontanes, and at the end of it a tenor who was pretending to die was dead. Eleven hundred people watched it happen and applauded for four minutes.',
    'You heard what they could not: the stage has two mouthpieces, and you have two ears. The commissaire has sent round every paper the theatre keeps, because you are the only witness he has who was not in the building.'],
  stages,
  verdict: {
    ask: 'One name for M. le commissaire, and the paper that catches whoever it is.',
    roomWord: 'Station', suspects: [
      { id: 'prache', name: 'M. Lucien Prache', room: 1, job: 'baritone, who held the blade', says: 'I ran him through as I have run him through a hundred nights, and the blade in my hand came off the rack at a quarter to ten with the régisseur’s name against it. He walked onto it the way he always did. I was singing when he fell and I was singing after.' },
      { id: 'reuilly', name: 'Mlle Olympe Reuilly', room: 2, job: 'soprano, who knelt by him', says: 'I knelt and took his hand for the dying page, as I do every night, and his hand was warm and heavy and would not hold mine. I thought he was drunk. I sang over him and I have not slept.' },
      { id: 'crest', name: 'M. Théodore Crest', room: 3, job: 'the understudy, who was not called for', says: 'I came in at five past ten to collect my music and I stood in the wing because I always stand in the wing. When no voice came off the floor I sang the page. I have sung it four hundred times to the wall. I thought he had fainted and I thought I was saving the house.' },
      { id: 'gombault', name: 'M. Aristide Gombault', room: 4, job: 'armourer', says: 'Two blades out at a quarter to ten, both of the heavy pattern, both signed for by the régisseur and by me. I keep that book better than the house keeps its accounts, and the key to the room is not mine and has not been mine since Monday.' },
      { id: 'dancourt', name: 'M. Paul Dancourt', room: 5, job: 'régisseur, in the prompt corner', says: 'I stood in my corner from the first bar to the last and I rang four bells. Your own wire heard every one of them, three feet from my elbow. I never left the corner and the corner never left me.' },
      { id: 'lebas', name: 'M. Casimir Lebas', room: 6, job: 'administrateur of the house', says: 'I was in my box, as I am every night of a run. Valbonne was suing this house over your Compagnie’s money — he held that a voice sent down a wire is a performance sold twice — and he would have had the line cut out of the theatre and me out of my chair. I do not deny that. It is a motive and it is not a murder.' }],
    proofs: { cyls: 'The wax cylinders', carvalho: 'Mme Carvalho’s turn', stage: 'The stage plan', tempi: 'The conductor’s time-sheet', cues: 'The régisseur’s cue book', box: 'The box and the slip', arms: 'The arms book', maker: 'The maker’s card', repair: 'The repair book', cutler: 'The cutler’s book', keys: 'The key board', doorbook: 'The stage-door book', claque: 'The chef de claque’s account', order: 'The order slip', ozanne: 'M. Ozanne’s evening', faults: 'The line-fault book', house: 'The fire plan' },
    note: 'Six of the house, and nobody else was behind the curtain line. The stage-door keeper swears nobody passed his lodge unwritten, and the front of the house was eleven hundred people who stayed in their seats and applauded.'
  }
};
}
