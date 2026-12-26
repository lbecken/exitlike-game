/* SPOILERS: Five Minutes of Night.

   THE TRUTH. Sir Edward Harcourt had found that Dr Aubrey Pike faked the check plates taken at
   Greenwich in January: they were exposed with the 13-inch glass and entered as the 4-inch, and the
   position of one star on them was altered outright. Measured against those plates, the eclipse
   result would have come out whatever Pike wanted it to come out. Harcourt wired Greenwich on the
   14th, had their answer on the 28th, and told Pike at lunch on the 29th that it would go in the
   report.

   During the five minutes of totality Pike left the 4-inch camera, walked the seventy-five paces
   down to the pier, struck Harcourt with the spare counterweight, and walked back. He then wrote up
   a log of eight plates to cover the time, which is more plates than his own dark-slide could have
   been changed in 312 seconds, and two of the eight are January plates out of the wrong box.

   The other five are each held by something a hand had to do: a shutter opened and closed to the
   count, a holder cranked between strips, a key struck every half minute, a drive nudged every
   ninety seconds, and a voice counting aloud that five people answered. */
export default {
  locks: {
    gmt: { ok: '217',
      near: { 219: 'That is the camp clock, which nobody has ever put right.', 222: 'That is near the hour the light came back, not the hour it went.', 200: 'That is when Greenwich sent the signal.', 215: 'Close. Mind which way the camp clock is wrong.', 221: 'Close. Mind which way the camp clock is wrong.' },
      hints: ['Everything you need is on the table: the wireless tape, which has the Greenwich signal and the camp clock written across it, and the photometer drum, which has the moment the pen fell.',
        'Greenwich sent the signal at two o’clock exactly. The camp clock read 2 h 01 m 48 s at the first stroke, so the camp clock is a minute and forty-eight seconds fast.',
        'The pen fell at 2 h 19 m 34 s by the camp clock. Take off the minute and forty-eight seconds.'],
      solution: 'The camp clock is 1 m 48 s fast. The pen fell at 2 h 19 m 34 s camp, which is 2 h 17 m 46 s at Greenwich. The answer is 217.',
      fact: 'The camp clock is one minute and forty-eight seconds fast. The dark began at 2 h 17 m 46 s, Greenwich.' },
    dark: { ok: '312',
      near: { 300: 'That is Miss Lowe’s count, and Miss Lowe counts slow.', 288: 'You have corrected her count the wrong way.', 320: 'Not quite. Use both pricks on the drum.', 310: 'Not quite.', 315: 'Not quite.' },
      hints: ['The drum and the count book are both on the table. The drum was pricked at her hundredth call and again at her two hundredth.',
        'She called nought as the pen fell. Her prick at 100 stands 104 seconds after it, and her prick at 200 stands at 208 seconds.',
        'So a hundred of her counts take 104 seconds. She counted to 300 before the light came back.'],
      solution: 'She called nought at the pen and her count runs slow: 100 counts to 104 seconds, 200 to 208. She reached 300, so the dark lasted 300 × 1.04 = 312 seconds.',
      fact: 'The dark lasted 312 seconds. Miss Lowe’s count runs 4 seconds slow in every hundred.' },
    paces: { ok: '150',
      near: { '075': 'That is the way there. He had to come back.', 100: 'Count the squares again.', 200: 'That is not the nearest instrument.', 250: 'That is not the nearest instrument.' },
      hints: ['The camp plan is ruled in squares, and the squares are counted in paces.',
        'Six instruments and the pier. Measure each one to the pier in squares, and find the shortest.',
        'Station 4, the 4-inch camera, stands three squares above the pier. A square is twenty-five paces.'],
      solution: 'Station 4, the 4-inch camera, is three squares from the pier: 75 paces. There and back is 150, which is two minutes of walking at most, in 312 seconds of darkness.',
      fact: 'The 4-inch camera, station 4, is 75 paces from the pier. There and back is 150 paces, and the dark lasted 312 seconds.' },
    slide: { ok: '005',
      near: { '008': 'That is what his log claims.', '006': 'One too many. The sixth would still have been in his hands when the light came back.', '007': 'Two too many.', '004': 'He had time for one more than that.' },
      hints: ['You want Dr Pike’s log, the maker’s card screwed to the slide, and the length of the dark you have already worked out.',
        'Fifty seconds to change a plate, and his own log says how long each exposure ran. Add them up in order until you pass 312 seconds.',
        'Plate 1 is 2 s; plate 2 is 5 s and a change, so 57; plate 3, 117; plate 4, 187; plate 5, 277; plate 6 would need 347.'],
      solution: '2 + 50 + 5 + 50 + 10 + 50 + 20 + 50 + 40 = 277 seconds for five plates. A sixth would need 347, and the dark lasted 312. Five — and five of his eight plates show a corona.',
      fact: 'Dr Pike’s log claims eight plates. His own exposures and the maker’s fifty seconds allow five.' },
    star: { ok: '103',
      near: { 101: 'That one sits where it should.', 104: 'That one sits where it should.', 110: 'That one sits where it should.', 112: 'That one sits where it should.', '090': 'A star’s number, three figures.' },
      hints: ['Both check plates are on the table, one over the other. Try the three scales.',
        'At the middle scale, and a little across and down, every star sits on its own. That is the first thing worth knowing: the January plate is drawn at another scale, so it was not taken with the same glass.',
        'With everything else sitting on everything else, one star stands away from itself. Sir Edward’s pocket book names it too.'],
      solution: 'At the middle scale the two fields coincide — which proves the January plate was taken with a different glass — and star 103 still stands away from itself, because its place was altered on the January plate.',
      fact: 'The January check plate is drawn at another scale, so it was taken with another glass; and star 103 was moved on it by hand.' },
    lens: { ok: '013',
      near: { '004': 'That is the glass the plates were entered against.', '014': 'Read the code again: CE is 1, FO is 3.', '101': 'That is the first of the plate numbers.', '160': 'That is the last of the plate numbers.' },
      hints: ['The cable and the two-letter code are both on the table. Every figure is two letters.',
        'CE BA CE is 101 and CE JE BA is 160: the check plates, the whole January box.',
        'The last group is CE FO. Read it as you read the others.'],
      solution: 'CE FO is 1 and 3. The January check plates were taken with the 13-inch glass and entered in the plate book against the 4-inch.',
      fact: 'Greenwich: the January check plates, 101 to 160, were taken with the 13-inch glass, though the plate book has them against the 4-inch.' }
  },
  stages: {
    n2: { title: 'The second drawer of his desk', text: ['The three locks of Sir Edward’s field desk give you the plates, and the cable that came in the night before he died.', 'Every one of the seven of you wrote a log this evening. Five of those logs say a hand was busy. Read the sixth.'] },
    end: { title: 'Everything is open', text: ['The officer of the Carnation will be ashore in an hour, and the glass is on the table with the plates and the traces and the logs.', 'One name, and the paper that catches whoever it is.'] }
  },
  verdict: {
    who: 'pike', proofs: ['pikelog', 'plates'],
    right: 'You named Aubrey Pike, and you were right.',
    wrong: 'You named the wrong person. Sir Edward Harcourt was killed by Dr Aubrey Pike.',
    story: ['The dark lasted 312 seconds, and his own log claims eight plates in it. His own exposures and the maker’s fifty seconds to a change allow five — and five is exactly how many of the eight show the corona. The other three carry the January notch along the edge and show no corona at all: they came out of the box he filled at Greenwich in January, and they were never in a camera on this island.',
      'What he was covering is seventy-five paces each way. The 4-inch camera stands three squares above the pier, and nothing else in the camp stands half so close. He had time to walk down, lift the spare counterweight, and walk back, and to be at his tripod with his hands shaking when the light came.',
      'Why: the January check plates are the ground every measurement of this expedition stands on. They were taken with the 13-inch glass and written into the book against the 4-inch, and the place of star 103 was altered outright. Measured against them the expedition would have found whatever Dr Pike wanted it to find. Sir Edward wired Greenwich on the 14th, had the answer on the 28th, and told him at lunch that it would go into the report.',
      'The other five are each held by something a hand had to do: a shutter opened and shut to the count, a holder cranked between strips, a key struck every half minute, a drive nudged every ninety seconds, and a voice counting aloud from the first second to the last.'],
    others: [['Mrs Verrall', 'opened her shutter at the count of 40 and closed it at 240, and her one plate is the plate the expedition came for.'],
      ['Signor Rastelli', 'cranked his holder between the three strips, and the counter heard him do it.'],
      ['Mr Dunne', 'kept answering Greenwich every half minute, and his own stroke is on the tape.'],
      ['Mr Veale', 'nudged the drive every ninety seconds, as he has at four eclipses.'],
      ['Miss Hester Lowe', 'counted aloud the whole time, and five of them answered her at one time or another — Dr Pike at the count of 60, and never again. Her count runs slow, which is the only dishonest thing on this island she is responsible for.']],
    teaser: 'The Carnation takes him off at noon, and the plates with him, under seal. The measurement will be made again at home, with the check field re-photographed, and it will say what it says. Sir Edward would have liked that better than being right.'
  },
  after: null
};
