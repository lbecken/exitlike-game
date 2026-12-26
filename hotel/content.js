/* What the players see. No answers in this file: those live in SPOILERS/ and, encoded, in sealed.js */
globalThis.GAME = {
  title: 'The Dead Man Rang Twice', where: 'Grand Hotel Altenfels, 1910 and 1911', hero: 'hall',
  order: ['main', 'prologue', 'practice'], first: 'prologue',
  lead: 'A mystery for three people in three places, talking on a call. Each of you sees different papers. Nobody can solve it alone.',
  foot: 'Best on a laptop or tablet. Have your call running before you start, and keep the sound on.',
  seats: {
    F: { name: 'Front desk', text: 'Guest papers, house plans, prices and keys.' },
    B: { name: 'Bell room', text: 'Bells, the watchman’s clock and the call book.' },
    T: { name: 'Telegraph office', text: 'Down in the valley: the wire, the codes and the registers.' }
  },
  cases: {
    practice: {
      title: 'Practice room', time: 'about 5 minutes', blurb: 'One easy puzzle to test your connection. Spoils nothing.',
      intro: ['This is a short exercise to test your connection and to learn how the game works. It is not part of the story.',
        'Each of you sits at a different desk and sees different papers. Talk to each other. The lock on the right has three rings, and each of you can turn only one.'],
      stages: [{
        id: 'p1', name: 'The late guest',
        items: {
          F: [{ id: 'rooms', name: 'Room list', kind: 'rooms', data: { note: 'The house always gives exactly the room that was ordered. Mr Holm has signed in and has his key, but nobody wrote down his room.', rows: [[104, 'two beds', 'yes', 'handed out'], [107, 'two beds', 'no', 'handed out'], [203, 'double bed', 'yes', 'handed out'], [206, 'two beds', 'yes', 'on its hook'], [211, 'two beds', 'yes', 'handed out'], [215, 'two beds', 'yes', 'handed out'], [302, 'single bed', 'yes', 'handed out'], [308, 'two beds', 'yes', 'handed out']] } }],
          B: [{ id: 'board', name: 'Bell board', kind: 'board', data: { note: 'A needle that has moved stays there until the board is cleared by hand. It was last cleared at 7 pm.', rooms: [[104, 0], [107, 1], [203, 1], [206, 0], [211, 1], [215, 0], [302, 1], [308, 0]] } }],
          T: [{ id: 'holm', name: 'Telegram', kind: 'wire', data: { head: 'From Holm, received 2:10 pm', text: 'ARAB BAT GRANSERA PASS' } }, { id: 'code', name: 'Hotel code book', kind: 'code' }]
        },
        locks: [{ id: 'holm', name: 'The night safe', rings: 1, ask: 'Mr Holm has rung the bell since he arrived. Which room is he in?' }]
      }]
    },

    prologue: {
      title: 'The Altenfels Star', time: '30 to 45 minutes', blurb: 'The prologue: a small complete case with six locks and a verdict.',
      intro: ['Grand Hotel Altenfels, high above the valley. Christmas Eve, 1910.',
        'Since 1874 the Altenfels Star has hung on top of the tree in the great hall: forty-one diamonds on silver wire. Tonight the night porter came back from his round, looked up, and the star was gone.',
        'Most of the house is at church in the valley. Six guests stayed behind. The mountain railway runs again at six in the morning, and one of them means to be on the first car with the star. The owner, Madame Carrel, does not want the police at Christmas. She wants a name.',
        'You three came on duty at ten, after it had happened. Until then the front desk and the bell room stood empty. One telephone line connects your posts, and none of you can leave yours. Tell each other what you see.'],
      stages: [{
        id: 's1', name: 'The night round',
        items: {
          F: [
            { id: 'plan', name: 'Plan of the house', kind: 'plan' },
            { id: 'round', name: 'Rieder’s round book', kind: 'paper', data: { hand: 1, html: '<p>Christmas Eve, second round. At every station I turn the key that hangs there, and it stamps its sign on the paper disc in my clock. I write this down by station number, not in the order I walked.</p><p><b>1.</b> Lamp out. Nobody.<br><b>2.</b> A lady behind the palms, singing very softly in Italian. I did not disturb her. I could still hear her from the cellar stairs.<br><b>3.</b> I pass here twice. The first time: star in its place on the tree, candles out. The second time: <b>the star is gone!</b><br><b>4.</b> Nobody here. Fire low, so I banked it.<br><b>5.</b> Cat on the table.<br><b>6.</b> Bolted. No tracks in the snow. I kept my eyes on the floor, looking for wet footprints.</p>' } }],
          B: [
            { id: 'disc', name: 'The watchman’s disc', kind: 'disc', data: { stamps: [[8, 'moon'], [13, 'cup'], [20, 'fish'], [24, 'anchor'], [30, 'crown'], [33, 'key'], [39, 'moon'], [43, 'cup'], [48, 'fish']] } },
            { id: 'tag', name: 'Tag on the clock', kind: 'paper', data: { hand: 1, html: '<p>When the valley gave its signal tonight, this clock showed 8:06. I will put it right after Christmas.</p><p>Rieder</p>' } }],
          T: [
            { id: 'signs', name: 'Station signs', kind: 'signs', data: { rows: [[1, 'anchor'], [2, 'crown'], [3, 'fish'], [4, 'key'], [5, 'moon'], [6, 'cup'], [7, 'arrow'], [8, 'leaf']] } },
            { id: 'signal', name: 'Signal book', kind: 'paper', data: { html: '<h4>Time signal</h4><p>The observatory sends the exact time down the wire every evening. We pass it on to the hotel at once, at <b>8:00</b> precisely.</p><p>24 December: sent, and acknowledged by the hotel.</p>' } }]
        },
        locks: [{ id: 'd1', name: 'Madame Carrel’s top drawer', rings: 1, ask: '“When was my star last seen on the tree? The true time, to the minute, please.” Three figures: five past eight would be 805.' }]
      }, {
        id: 's2', name: 'Three locked boxes',
        items: {
          F: [
            { id: 'cash', name: 'Cash box', kind: 'lock', lock: 'cash' },
            { id: 'tariff', name: 'Christmas tariff', kind: 'table', data: { note: 'Prices in francs for one night.', rows: [['Very good room, with one bed', 60], ['Good room, with one bed', 45], ['Plain room, with one bed', 30], ['Each further bed in a room', 12], ['Child’s bed', 6], ['Private sitting room', 30], ['Bath', 10], ['Servant’s room', 15], ['Arrival after 7 in the evening: sledge and lantern, once per party', 8]] } },
            { id: 'rack', name: 'Letter rack', kind: 'rack', data: { grid: ['27461', '50928', '13575', '86042', '79831'] } }],
          B: [
            { id: 'callbox', name: 'Call book, locked', kind: 'lock', lock: 'calls' },
            { id: 'plate', name: 'Brass plate', kind: 'plate', data: { holes: [[1, 0], [3, 2], [2, 4]] } },
            { id: 'bells', name: 'Two bells on the wall', kind: 'bells' }],
          T: [
            { id: 'dispatch', name: 'Dispatch box', kind: 'lock', lock: 'disp' },
            { id: 'hofer', name: 'Telegram', kind: 'wire', data: { head: 'From Hofer, received 11:40 am. Wind on the line.', text: 'BIRAB SAL SERV BON GRANSERA PASS' } },
            { id: 'code', name: 'Hotel code book', kind: 'code' },
            { id: 'alphabet', name: 'Telegraph figures', kind: 'morse' }]
        },
        locks: [
          { id: 'cash', name: 'Cash box', owner: 'F', ask: 'Set to what the Hofer party owes for tonight, in francs. They wired ahead.' },
          { id: 'calls', name: 'Call book', owner: 'B', ask: 'Lay the brass plate on the letter rack, the right way up. Read the three numbers like a page.' },
          { id: 'disp', name: 'Dispatch box', owner: 'T', ask: 'The hotel strikes the number for us on two bells. The small bell is a dot, the great bell is a dash.' }]
      }, {
        id: 's3', name: 'The silent servant', dial: 1,
        items: {
          F: [{ id: 'leaflet', name: 'Leaflet for guests', after: 'cash', kind: 'paper', data: { html: '<h4>The teleseme, your silent servant</h4><p>Turn the hand to your wish and press the button. The hand moves only when someone in your room turns it.</p><ul><li>Cold? Turn to <b>Fire</b>. Still cold? <b>Hot water</b> is two places further on, clockwise.</li><li><b>Lift</b> and <b>Sledge</b> are exactly opposite each other.</li><li>For the sake of the children, <b>Milk</b> is not next to <b>Champagne</b>.</li></ul>' } }],
          B: [{ id: 'log', name: 'Call book', after: 'calls', kind: 'log', data: { note: 'The word plate fell off the dial on Tuesday and broke. The numbers are still there, 1 to 8, clockwise. I know the words by heart. You, I fear, do not. Burri, bell man', rows: [['7:50', 203, 5, 'Took up the evening newspaper.'], ['8:20', 206, 3, 'Seen to.'], ['8:24', 302, 1, 'Seen to.'], ['8:30', '', '', 'All bell staff to church. The dial goes on writing by itself.'], ['9:16', 302, 4, ''], ['9:25', 104, 3, ''], ['9:25', 107, 7, ''], ['9:38', 305, 2, '']], foot: 'Times are from the electric wall clock, which is always right.' } }],
          T: [{ id: 'letter', name: 'Letter from the maker', after: 'disp', kind: 'paper', data: { html: '<h4>To the Grand Hotel Altenfels</h4><p>Gentlemen, the new word plate for your dials carries eight wishes, evenly spaced, as you asked:</p><ul><li><b>Doctor</b> exactly opposite <b>Champagne</b>.</li><li><b>Newspaper</b> between <b>Doctor</b> and <b>Lift</b>, touching both.</li><li><b>Fire</b> not next to <b>Lift</b>, for reasons of good sense.</li></ul>' } },
            { id: 'register', name: 'Evening register', after: 'disp', kind: 'paper', data: { html: '<h4>24 December, after nine</h4><p>Everything that goes down the mountain by telephone or telegraph passes through this office and is written down here.</p><p><b>9:08 to 9:36.</b> Telephone, from the cabin in the hotel to Geneva. Mr Roux with Mrs Roux. Both spoke without a pause.</p><p><b>9:23 to 9:44.</b> At the counter of the upper station, beside the hotel. Miss A. Winter in person. Telegram to a headmistress in Basel, at her home: I ACCEPT THE POST. PLEASE DO NOT WRITE TO ME HERE. She waited for the answer.</p>' } }]
        },
        locks: [{ id: 'd2', name: 'Madame Carrel’s middle drawer', rings: 1, ask: '“Three wishes are engraved on my second drawer: Lift, Fire, Doctor. Set the rings to their numbers on the dial, in that order.”' }]
      }, {
        id: 's4', name: 'The ladder',
        items: {
          F: [{ id: 'landing', name: 'Second-floor landing', kind: 'landing' }],
          B: [{ id: 'toni', name: 'What Toni saw', kind: 'sketch', data: { small: 347.5, long: 120, html: '<h4>Toni, lift boy</h4><p>“I was standing in the lift on the second floor, with the doors open. Somebody came out of the linen cupboard with the long ladder and went down the service stairs. I saw a long coat with the collar up, from behind. It could have been anyone.</p><p>I wanted to know the time, so I looked straight ahead at the clock. I cannot read that one, it has gold dots instead of figures. But I drew it for you, just as I saw it. If you ask me it says twenty past eleven, and it is not even eleven now. So it must have stopped, and I am no use to you.”</p>' } }],
          T: [{ id: 'lotte', name: 'What Lotte says', kind: 'paper', data: { html: '<h4>Lotte, chambermaid, sent down to the valley with the last car at ten</h4><p>“The landing clock on the second floor? That is the best clock in the house. I set my watch by it at nine tonight, and when I came down here my watch agreed with the telegraph office to the minute. It has not stopped, whatever Toni tells you.</p><p>But only I can read it. The decorators took it down in November and hung it back without looking, and as it has no figures, nobody else has noticed. Tonight at nine exactly I stood right in front of it, and the small hand pointed straight up.”</p>' } }]
        },
        locks: [{ id: 'd3', name: 'Madame Carrel’s bottom drawer', rings: 1, ask: '“When was my ladder carried across the second-floor landing?” Three figures, as before.' }]
      }],
      verdict: {
        name: 'Six statements', ask: 'One of these six carried the ladder and took the star. More than one of them is lying about where they were, but only one lie hides the theft.',
        suspects: [
          { id: 'pell', name: 'Mr Edmund Pell', room: 104, job: 'watch dealer from London', says: 'I was in my room all evening. At about twenty-five past nine I rang for a hot-water bottle. Nobody came.' },
          { id: 'cole', name: 'Mrs Harriet Cole', room: 107, job: 'traveller from Boston, with her dog Biscuit', says: 'Biscuit and I never left the room. I rang for his milk at twenty-five past nine, and he is still waiting.' },
          { id: 'roux', name: 'Mr Gaspard Roux', room: 203, job: 'jeweller from Geneva', says: 'I was on the telephone to my wife, from the cabin by the library. It was a long call. They are all long calls. Somebody dragged something heavy through the hall, but one does not interrupt my wife.' },
          { id: 'winter', name: 'Miss Ada Winter', room: 206, job: 'governess, whose employers are at church tonight', says: 'I had a headache. I went to bed before nine and I slept until all the shouting began.' },
          { id: 'moretti', name: 'Signora Bianca Moretti', room: 302, job: 'singer, resting her voice on doctor’s orders', says: 'I stayed in my room the whole evening. I certainly did not sing. Not one note.' },
          { id: 'lind', name: 'Mr Nils Lindqvist', room: 305, job: 'electrical engineer from Stockholm', says: 'I was in the boiler room from nine until half past nine, mending the dynamo. I did not leave it for a minute. Then I went up to my room.' }],
        proofs: { round: 'Rieder’s round book and the disc', calls: 'The call book', register: 'The evening register', toni: 'What Toni saw', lotte: 'What Lotte says', leaflet: 'The leaflet for guests' },
        note: 'Besides the six guests, only Rieder, Toni, Lotte and Madame Carrel were in the house between half past eight and ten, when you came on duty. Madame Carrel vouches for her staff.'
      }
    }
  },
  wishes: { F: ['Fire', 'Hot water', 'Lift', 'Milk'], T: ['Champagne', 'Doctor', 'Newspaper', 'Sledge'] },
  code: [['alba', 'one room with a single bed'], ['albaduo', 'one room with a double bed'], ['arab', 'one room with two beds'], ['abec', 'one room with three beds'], ['belab', 'two rooms, two beds in all'], ['birac', 'two rooms, three beds in all'], ['ciroc', 'three rooms, three beds in all'], ['best', 'very good rooms'], ['bon', 'good rooms'], ['plain', 'plain rooms'], ['bat', 'with bath'], ['sal', 'with private sitting room'], ['serv', 'with servant’s room'], ['kind', 'with child’s bed'], ['matin', 'arriving 7 am to noon'], ['sera', 'arriving noon to 7 pm'], ['gransera', 'arriving 7 pm to midnight'], ['pass', 'staying one night'], ['stop', 'staying several days']],
  morse: ['-----', '.----', '..---', '...--', '....-', '.....', '-....', '--...', '---..', '----.'],
  bellCode: '....- ----. ..---'
};
