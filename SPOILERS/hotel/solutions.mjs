import main from './solutions-main.mjs';
const CASES = {
  practice: {
    locks: {
      holm: { ok: '211', near: { 104: 'Right idea, but one of the three desks says no.', 215: 'Right idea, but one of the three desks says no.', 308: 'Right idea, but one of the three desks says no.', 107: 'Right idea, but one of the three desks says no.', 203: 'Right idea, but one of the three desks says no.', 302: 'Right idea, but one of the three desks says no.' },
        hints: ['You have everything you need: one paper at the front desk, one at the bell room, two at the telegraph office.', 'Each desk rules out rooms that the other two would accept. Start with what the telegram ordered.', 'The telegram asks for two beds and a bath, for a guest arriving after 7 pm. Which rooms with their key handed out fit that? Which of those has rung?'],
        solution: 'The telegram orders a room with two beds and a bath. Four of those have their key handed out: 104, 211, 215 and 308. Only one of them has rung: 211.' }
    },
    after: ['The safe opens. That is all there is to it: talk, compare, and set the rings together.', 'If all three of you saw this message, the connection works. You are ready for the real evening.']
  },
  prologue: {
    locks: {
      d1: { ok: '914',
        near: { 902: 'That sign belongs to another station.', 907: 'That sign belongs to another station.', 920: 'That is what the disc says. Madame Carrel asked for the true time.', 926: 'Close. Is the clock early or late?', 942: 'At that time the star was already gone.', 948: 'At that time the star was already gone.', 954: 'At that time the star was already gone.' },
        hints: ['You have everything you need. It takes all five kinds of paper: the plan, the round book, the disc, the station signs, and what two of you know about 8 o’clock.', 'Rieder’s clock stamps a sign, not a place. Find out which sign belongs to the great hall. Then ask yourselves whether Rieder’s clock can be trusted.', 'The great hall is station 3, and its sign is the fish. The first fish on the disc is the moment you want. But at 8:00 exactly this clock showed 8:06.'],
        solution: 'The great hall is station 3, whose sign is the fish. The first fish on the disc is at 9:20. At the 8:00 signal the clock showed 8:06, so it runs six minutes fast. The true time is 9:14, which gives 914.' },
      cash: { ok: '155',
        near: { 143: 'Close. How many beds did they order?', 147: 'Close. Read the last two words of the telegram again.', 110: 'Close, but something they ordered is missing.', 140: 'Close, but something they ordered is missing.', 125: 'Close, but something they ordered is missing.' },
        hints: ['You need the tariff at the front desk, and the telegram and the code book at the telegraph office.', 'One word in the telegram is not in the code book. There was wind on the line, and one letter arrived wrong. Which word was meant?', 'BIRAB must be BIRAC: only one letter differs. So: two good rooms with three beds in all, a sitting room, a servant’s room, arriving after 7 in the evening, for one night.'],
        solution: 'BIRAB is BIRAC with one wrong letter: two rooms, three beds. Two good rooms are 90, one further bed 12, sitting room 30, servant’s room 15, late arrival 8. Together: 155.' },
      calls: { ok: '638',
        near: { grille: 'The plate fits the rack, but not this way round.' },
        hints: ['You need the brass plate in the bell room and the letter rack at the front desk.', 'The plate has a word engraved along one edge. The front desk can tell you which side of the rack that is.', 'The word is STAIRS, and the stairs are to the right of the rack. Turn the plate until STAIRS is on the right. Then describe the three holes: which row, and which place in the row.'],
        solution: 'With STAIRS on the right, the holes are in row 1, place 4; row 3, place 2; and row 5, place 3. The letter rack shows 6, 3 and 8 there: 638.' },
      disp: { ok: '492',
        near: { 947: 'The wire crackles. Have you mixed up the two bells?' },
        hints: ['You need the two bells in the bell room and the telegraph figures in the valley.', 'The bells strike three groups of five. Every group is one figure.', 'The first group is: small, small, small, small, great. That is four dots and a dash.'],
        solution: 'The bells strike ....- then ----. then ..--- and the table turns that into 4, 9 and 2: 492.' },
      d2: { ok: '416',
        hints: ['The leaflet and the maker’s letter say how the wishes stand to each other. One entry in the call book ties them to the numbers.', 'At 7:50 the hand stood at 5, and the bell man took up a newspaper. So Newspaper is 5. Who are its two neighbours?', 'Newspaper is 5, so Lift and Doctor are 4 and 6, one way or the other. Sledge and Champagne stand opposite them. Try both ways, and keep the one where Fire does not touch Lift and Milk does not touch Champagne.'],
        solution: 'Clockwise from 1: Fire, Champagne, Hot water, Lift, Newspaper, Doctor, Milk, Sledge. Lift is 4, Fire is 1 and Doctor is 6: 416.' },
      d3: { ok: '925',
        near: { ...Object.fromEntries([805, 835, 905].map(k => [k, 'The clock hangs the right way now. But was Toni really looking at the clock?'])), ...Object.fromEntries([235, 355, 455, 510, 550, 610].map(k => [k, 'Something is still the wrong way round.'])) },
        hints: ['You have one paper each, and you need all three. Both witnesses are telling the truth, and the clock is going perfectly. But two things stand between Toni’s drawing and the time.', 'Toni was standing in the lift and looked straight ahead. Ask the front desk what hangs there. And Lotte knows where nine is on that clock.', 'Toni saw the clock in the looking glass, so left and right are swapped. Copy the drawing on thin paper and look at it from the back, against a lamp. On the real clock the dot at the top is nine. Now turn your copy until that dot is on the left, where nine belongs.'],
        solution: 'Toni drew the landing clock as it looked in the looking glass, so it must be read from the back. The clock also hangs a quarter turn out: the dot at the top is nine. Turned until that dot is on the left, the hands show 9:25. That gives 925.' }
    },
    stages: {
      s2: { title: 'The top drawer opens', text: ['“So the star was there at 9:14, and Rieder found the tree bare at 9:42,” says Madame Carrel down the line. “Twenty-eight minutes. That is all my thief had.”', 'The drawer holds only a note: “The day staff locked their boxes before church. Each of them left the number with the wrong colleague.”'], fact: 'The star was still on the tree at 9:14 and gone at 9:42, true time.' },
      s3: { title: 'All three boxes are open', text: ['The front desk has found a leaflet for guests. The bell room has the call book of the whole evening. The telegraph office has a letter from the maker of the dials, and the evening register.', 'Every room in the hotel has a teleseme: a dial with eight wishes. The words have broken off the dial in the bell room. The front desk and the telegraph office can rebuild it on the table together. Only the bell room can see the numbers.'], fact: 'The call book records which room asked for what, by number.' },
      s4: { title: 'The middle drawer opens', text: ['“Good. Now you can read my call book,” says Madame Carrel. “Read it carefully. The dial is the most honest thing in this hotel.”', 'The drawer holds a plan and two notes. The star hung five metres up, so nobody could reach it without the long ladder. And somebody saw the ladder.'], fact: 'The dial, clockwise from 1: Fire, Champagne, Hot water, Lift, Newspaper, Doctor, Milk, Sledge.' },
      end: { title: 'The bottom drawer opens', text: ['“Twenty-five past nine,” says Madame Carrel. “Then I need to know where each of my guests was at twenty-five past nine.”', 'The last drawer holds six statements. All papers are on the table now, for all of you. Take your time.'], fact: 'At 9:25, true time, the thief was on the second floor with the ladder.' }
    },
    verdict: {
      who: 'lind', proofs: ['round'],
      right: 'You named Nils Lindqvist, and you were right.', wrong: 'You named the wrong guest. The star was in the case of Nils Lindqvist.',
      story: ['Lindqvist said he was in the boiler room from nine until half past nine. Rieder stamped the boiler room at 9:33, and that looks like three minutes too late to matter. But Rieder’s clock was six minutes fast. It was 9:27, and he found nobody there.',
        'At 9:38 the call book shows room 305 with the hand at 2. Back in his room, the thief rang for champagne.',
        'Toni finds the long ladder in the dark chapel, ten steps from the tree, and the star wrapped in a towel inside the case of the dynamo tools. At a quarter past eleven it is back on the tree. When the sledges come up from church, nobody notices a thing.'],
      others: [['Mr Pell', 'rang from room 104 at 9:25 for hot water, just as he said.'], ['Mrs Cole', 'rang from room 107 at 9:25 for milk, just as she said.'], ['Mr Roux', 'was on the telephone from 9:08 to 9:36.'], ['Miss Winter', 'lied. She was at the upper station from 9:23 to 9:44, accepting a new post in Basel, and did not want her employers to know.'], ['Signora Moretti', 'lied too. She took the lift at 9:16 and was singing in the winter garden at 9:24, against her doctor’s orders.']],
      teaser: 'Madame Carrel has your three names written in the book of the house. She will need them again. In January it begins to snow, and it does not stop.'
    }
  }
};
CASES.main = main;
export default CASES;
