/* Murder for Fifty Centimes: the whole truth. Nothing here is served to the player
   except through sealed.js, which is built from this file. */

/* WHAT HAPPENED
   Hector Valbonne was suing the Salle Fontanes over the théâtrophone money: he held that a
   voice sent down a wire is a performance sold twice, and he would have had the line taken out
   of the house. The line is a third of what the house clears. Casimir Lebas, administrateur,
   has held the only key to the arms room since Monday.
   Some time before the issue of 9 h 40 he put No. 109 — a heavy blade struck off the inventory
   in January, reground three millimetres narrower and never sent to the cutler — into No. 104’s
   place on the rack. Numbers are stamped on the tang, under the grip. Gombault issued it and
   Dancourt countersigned it, both of them reading the rack and the pattern, as they always do.
   Prache fought the duel he has fought a hundred times, and Valbonne walked onto the blade.
   He was dead on the boards at 10 h 24 m 12 s.
   Then Théodore Crest, the understudy, who had come in at five past ten for his music and was
   standing in the wing where he always stands, heard no voice come off the floor and sang the
   dying page himself, from two feet inside the wing. He has sung it four hundred times to a wall.
   He thought Valbonne had fainted; he thought he was saving the house. The wire heard him three
   times as strong in the left ear as the right, which puts him at mark 56, which is not on the
   stage at all. He stopped at bar 258, mid-phrase, when he saw the blood, and went out through
   the only door that opens, forty-five seconds later.
   The four minutes of applause that let a dead man lie unnoticed were ordered on the Wednesday,
   at the administration, and charged to the cabinet of M. l’administrateur. */

export default {
  locks: {
  turn: { ok: '024',
    hints: ['The attendant’s slip and the Compagnie’s card are both on the table. Fifty centimes the turn, a turn is five minutes, and the box is the count of the turns.',
      'Twelve francs is twenty-four turns. Lay them out from 8 h 12, five minutes each, and remember the seventeen minutes when the post stood empty.',
      'Eleven turns run from 8 h 12 to 9 h 07. The twelfth begins at 9 h 24, and the rest follow it without a gap.'],
    solution: 'Twelve francs at fifty centimes is twenty-four turns. Eleven of them run from 8 h 12 to 9 h 07; the post is idle until 9 h 24; the twelfth begins there and the twenty-fourth begins at 10 h 24 and runs to 10 h 29, which is the turn that carried the curtain. The answer is 024.',
    fact: 'Mme Carvalho’s turn began at 10 h 24 and ended at 10 h 29. Everything she wrote on her programme is counted from 10 h 24.',
    near: { '012': 'That is when the third act began, not when her turn did.', '019': 'You have forgotten the seventeen minutes when the post stood empty.', '029': 'That is where her turn ended.', '028': 'That is near the curtain, not near the start of her five minutes.', '024': '' } },

  bar: { ok: '221',
    hints: ['Her third mark is the one that matters: the dying page begins, and it is not his voice. Put a clock time on it first.',
      'Her turn began at 10 h 24, so the mark at forty seconds is 10 h 24 m 40 s. The curtain went up on the act at 10 h 13 m 00 s.',
      'Seven hundred seconds of music. The first hundred and twenty bars are beaten at twenty-four a minute — two and a half seconds each, three hundred seconds in all. The rest are beaten at fifteen a minute.'],
    solution: '10 h 24 m 40 s is seven hundred seconds after the curtain. The first 120 bars take 300 of them, at two and a half seconds a bar. The remaining 400 seconds, at four seconds a bar, are 100 bars more. Bar 121 plus 100 is bar 221.',
    fact: 'The voice that sang the dying page came in at bar 221, which is eight bars after M. Valbonne was already on the floor.',
    near: { '214': 'That is the bar of the duel, where he was struck.', '215': 'That is the régisseur’s bell for the lamps.', '258': 'That is where the voice stopped, not where it began.', '280': 'That is the curtain.', '200': 'Count the two tempi separately.', '241': 'You have beaten the whole act at one tempo.' } },

  mark: { ok: '056',
    hints: ['The Compagnie’s card gives you the rule: the strength of a voice falls off as its distance from the mouthpiece. Three times as strong in the left ear means three times as near the left mouthpiece.',
      'The mouthpieces stand at 20 and at 44. You want the mark whose distance from 20 is three times its distance from 44. Be warned: there are two such marks on that rule.',
      'One of the two is 38, and 38 is where M. Valbonne was lying. A dead man does not sing. Take the other.'],
    solution: 'Distance to 20 is three times the distance to 44 at two marks only: 38 and 56. The body was at 38. The other is 56, which is two pieds past the edge of the boards — in the wing, behind the cloth, where the understudy stands. The answer is 056.',
    fact: 'The voice that sang the dying page stood at mark 56: two pieds inside the prompt-side wing, off the stage altogether, where eleven hundred people could not see it.',
    near: { '038': 'You have the arithmetic. That is one of the two marks — and it is where the body was lying.', '032': 'That is the prompt box, where he stood square between the two mouthpieces earlier in the act.', '044': 'That is the left-hand mouthpiece itself.', '054': 'That is the edge of the boards. Work the rule again.', '020': 'That is the right-hand mouthpiece.' } },

  blade: { ok: '109',
    hints: ['The surgeon gives the wound as nineteen millimetres across. The maker’s card gives you the two patterns, and neither of them is nineteen.',
      'No blade leaves that house at nineteen millimetres. One blade in the book was altered after it was made.',
      'The repair book: a heavy blade taken down three millimetres at the shoulder in January. Twenty-two less three.'],
    solution: 'The patterns are sixteen and twenty-two. No. 109 is a heavy, reground in January with three millimetres off the shoulder: nineteen. It was struck off the inventory and left at the back of the arms room, and the cutler has had nothing from that house since the eleventh of December, so it never left. The answer is 109.',
    fact: 'The wound was made by No. 109, which had no business being out of the arms room at all — and the arms room has one key, signed out for the week by M. Lebas.',
    near: { '104': 'That is the blade M. Prache signed for, and it is still twenty-two millimetres.', '106': 'That is the blade in M. Valbonne’s own hand.', '103': 'A heavy, but not the one that was reground.', '110': 'A heavy, but not the one that was reground.' } },

  bill: { ok: '080',
    hints: ['Every other line of M. Bérard’s account can be priced from his own tariff. Price them, and the one he has left blank is what remains of the total.',
      'Monday 25, Tuesday 60, Wednesday 40, Thursday’s entrance and air 25, Friday 35, the matinée 15. That is two hundred francs.',
      'Two hundred and eighty less two hundred. Then divide by the twenty francs a minute he charges for applause held at a curtain.'],
    solution: 'The priced lines come to 200 fr. The total is 280. The Thursday curtain is 80 fr, which at 20 fr the minute is four minutes exactly — the four minutes the house applauded a dead man. The answer is 080.',
    fact: 'The four minutes were bought at twenty francs the minute, and the slip pinned in M. Bérard’s book shows they were ordered on the Wednesday — the day before.',
    near: { '020': 'That is one minute of it.', '040': 'That is two minutes of it.', '060': 'That is three minutes of it.', '280': 'That is his whole week.', '200': 'That is the rest of his week, which is not what was asked.' } },

  door: { ok: '045',
    hints: ['Two people were listening, and they did not begin at the same minute. Put both of their marks on the same clock.',
      'Mme Carvalho’s turn began at 10 h 24; her voice stops at a hundred and eighty-eight seconds. M. Ozanne took the instrument at the Cercle at 10 h 25; his door is at a hundred and seventy-three seconds.',
      'The voice stops at 10 h 27 m 08 s. The door is latched at 10 h 27 m 53 s. If you doubt the alignment, their two curtains should fall at the same second — and they do.'],
    solution: 'The voice stops at 10 h 27 m 08 s and the door is latched at 10 h 27 m 53 s: forty-five seconds. The two traces check each other at the curtain, which both of them put at 10 h 28 m 36 s. The answer is 045.',
    fact: 'Forty-five seconds after the singing stopped, the only door that opens off the prompt-side wing was pulled to and latched: somebody was standing in that wing, and went out of it before the curtain. Beyond the door is the corridor, and off the corridor are the arms room and the administration.',
    near: { '173': 'That is M. Ozanne’s own mark, counted from his own start.', '188': 'That is Mme Carvalho’s own mark, counted from hers.', '015': 'You have taken their two starts as the same minute.', '105': 'That is the gap between the two curtains, which is nothing at all — they fall together.', '060': 'Close. Both turns are on the table, and they do not begin together.' } }
  },
  stages: {
    o2: { title: 'The commissaire’s man brings a second bundle', text: ['The three locks of the first bundle have told you what the wire heard: a turn that began at 10 h 24, a page that began at bar 221, and a voice standing at a mark that is not on the stage at all.', 'Now the house itself. The arms book, the keys, the claque’s account, and a second subscriber who had one ear of a bad line and wrote down everything he heard with it.'] },
    end: { title: 'Everything is open', text: ['M. Trélat is in the outer office with his hat on, and the first edition goes to press at four.', 'One name, and the paper that catches whoever it is.'] }
  },
  verdict: {
  who: 'lebas', proofs: ['order', 'keys'],
  story: [
    'Hector Valbonne was suing the house over the wire. He held that a voice sent down a telephone is a performance sold twice, and he was likely to win; the line is a third of what the Salle Fontanes clears, and Casimir Lebas would have gone out of his chair with it.',
    'Lebas has held the only key to the arms room since Monday. Some time before the issue of a quarter to ten he put No. 109 into No. 104’s place on the rack — a heavy blade struck off the inventory in January, reground three millimetres narrower, never sent to the cutler. The numbers are stamped on the tang, under the grip. Gombault issued it by its place and its pattern and Dancourt countersigned it, as they have both done six nights a week for years. Lucien Prache fought the duel he has fought a hundred times, and a man walked onto a live blade in front of eleven hundred people.',
    'What Lebas could not arrange was the music. The part sings a page from the floor after it dies, and a silent floor would have emptied that house in thirty seconds. So he bought the noise instead: eighty francs to the chef de claque, ordered on the Wednesday, four minutes at the curtain whatever the house did. He meant the applause to cover the silence.',
    'He did not need it. Théodore Crest had come in at five past ten for his music and was standing in the wing, two pieds off the boards, where he always stands and where nobody has ever wanted him. When no voice came off the floor he sang the dying page himself. He has sung it four hundred times to a wall. He thought the man had fainted; he thought he was saving the house. He stopped mid-phrase at bar 258, when he saw what was spreading on the boards, and went out through the only door that opens, forty-five seconds later, and was sick in the corridor.',
    'And so the one thing that could not be bought or covered went down a wire to a café on the boulevard des Capucines, where a singing teacher of eleven years’ standing heard a dead man’s part sung by a living man standing in the wrong place, and wrote it on the back of her programme while the attendant laughed at her.'],
  others: [
    ['prache', 'He held it, and he did not know. The blade was changed on the rack before the issue, inside a locked room, and he has no key to it.'],
    ['reuilly', 'She knelt and took a dead hand and sang over it. The wax has her voice through the whole of it.'],
    ['crest', 'He sang the page, and that is all he did. He signed in at five past ten, twenty-five minutes after the arms room was locked, and it was his own hand on the latch of the wing door, going out, forty-five seconds after he stopped.'],
    ['gombault', 'He issued two heavy blades and wrote them down. The key has not been his since Monday, and he has had to ask for his own room all week.'],
    ['dancourt', 'Four bells, at bars 100, 215, 274 and 280, three feet from the left-hand mouthpiece. The wire heard every one of them and he never left the corner.'],
    ['lebas', 'The only key to the arms room, signed out on the Monday and not given back, which is the one hand that could change a blade on the rack. And eighty francs of applause ordered the day before, charged to his own cabinet: four minutes bought on the Wednesday to cover a silence that had not happened yet.']],
  teaser: 'The Compagnie paid M. Ozanne his refund in the end, and the line came out of the Salle Fontanes in June.',
    right: 'You named Casimir Lebas, and you were right.',
    wrong: 'You named the wrong person. Hector Valbonne was killed by Casimir Lebas, the administrateur of the house.'
  }
};
