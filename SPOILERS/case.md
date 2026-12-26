# The Dead Man Rang Twice — full case design

**Spoilers.** This is the whole solution of the main game. Draft of the design, written before the
puzzles are built; every number here is provisional and will be fixed, and proved unique, by
`check.mjs` as each act is built.

Continuity: the prologue (*The Altenfels Star*, 24 December 1910) happens three weeks earlier, with
the same house, the same staff and the same three players. Players arrive knowing the round book,
the watchman's disc, the teleseme dial, the call book and the hotel telegraph code. The main case
reuses those instruments and asks new questions of them.

---

## 1. The spine

Night of **Saturday 14 to Sunday 15 January 1911**.

**The dead man.** Aloys Brenner, 48, room 214, signed in as a commercial traveller from Basel. He is
an inspector of the Kantonalbank, sent up for two reasons: to value the hotel, which is three
payments behind, and to look for a cashier of the bank who absconded in November with 61,000 francs.

**The crime.** Brenner is struck down in his room at about 23:20 and dies at once. The door is
locked, its key on its hook at the front desk all night, the windows shut on the second floor above
a five-metre drop into fresh snow with no tracks.

**The contradiction the players are given.** Dr Kreis puts the death before midnight. The bell
room's self-writing call book says room 214 turned its dial twice afterwards: **01:00 Champagne**
and **02:00 Police**. The night porter's written log adds that he took the champagne up at 01:05 and
the gentleman answered through the door.

**The truth.** Brenner never rang. Two different people went into the dead man's room after
midnight, for opposite reasons, and the night porter's log is a lie told for an ordinary reason.

- **01:00, Champagne — Hugh Pelham, the killer.** He turns the dial so that the death will look
  later than it was, inside the hours he can account for.
- **02:00, Police — Countess Barantsova.** She lets herself in to take back the file of her unpaid
  bills, finds the body, turns the dial to Police out of decency, and runs, because she cannot be
  found there. She says nothing all day.
- **01:05, the champagne delivered — nobody.** Rieder slept from 00:40 in the luggage room and wrote
  up the round he never walked, as he has done for years. His lie is what makes the dead man seem
  alive and talking at one o'clock.

**Why the killer is caught.** The fake call is what hangs him. To turn that dial he had to leave the
card table in the smoking room for ten minutes, and three papers on three desks record the hole:
the waiter's bill (two brandies at one o'clock for a table of three), the valley operator's note of
who spoke on the telephone at 01:02, and the key rack.

---

## 2. Cast

| Who | Where | Truth | Alibi for 23:08–23:30 | Lies about |
|---|---|---|---|---|
| **Mme Hélène Carrel**, owner | the valley | Ruined if the bank forecloses. Asks the players to find the name | Went down on the last car at 20:15, before the avalanche; valley station register | nothing |
| **Josef Rieder**, night porter | the house | Has slept through his 01:00 round for years | His clock disc stamps stations 4, 5 and 2 between 23:05 and 23:38, all in the cellars | the 01:00 round and the champagne |
| **Dr Anselm Kreis**, house doctor | the house | Honest; his verdict is the key that unlocks everything | Setting the leg of a porter hurt in the avalanche, in the ski room: hot water sent down the dumbwaiter at 23:10, dressings billed to the house | hides that he gave the Countess morphine for years |
| **Countess Lidia Barantsova**, 207 | the house | Penniless for eleven years; keeps an old pass key from when she lived here | Signs the supper chit in the salon at 23:22 | being in 214 at two |
| **Mr Hugh Pelham**, 218 | the house | **The killer.** Really Hugo Pellmann, the absconded cashier | **None.** Says he was asleep from 23:00 | everything |
| **Mlle Simone Vaury**, 203 | the house | Sells telegraph code books; really the bank's own inquiry agent, hunting the cashier | Dictating a telegram by telephone to the valley, 23:14–23:23, in the office register | her trade |
| **Prof. Eduard Halm**, 210 | the house | Writes the same letter every day to his son's old regiment. The son died in 1909 | Night waiter serves him coffee in the hall at 23:10 and 23:35 | nothing; he is the sad red herring |

Also in the house, not suspects: Toni the lift boy, Lotte the chambermaid, Burri the bell man (all
three asleep in the attic by 22:30, and vouched for each other), and the hurt porter in the ski room.

Room 216 is empty. Its guest, a Mr Steiner, was stopped by the avalanche in the valley. **214 and 216
are a suite with a connecting door**, let separately that week.

---

## 3. Timeline of the murder night

| Time | What happens | Where it is recorded |
|---|---|---|
| 20:15 | Last car down. Mme Carrel on it | valley station register (T) |
| 20:50 | Avalanche cuts the line and the road. Telegraph wire survives | telegram to the valley (T) |
| 21:40 | Supper in the salon | waiter's chits (F) |
| 23:00 | Rieder begins his round; the desk and the key rack stand unwatched until 23:26 | round book (F), disc (B) |
| 23:02–23:08 | Brenner telephones the valley and dictates a coded telegram to Basel | office register and the message (T) |
| 23:10 | Pelham takes the 216 key from the rack | the gap in the rack, photographed at 23:30 by nobody; deduced |
| **23:20** | **Brenner dies** | medical verdict (F) |
| 23:26 | Pelham puts the key back | — |
| 23:40 | Cards begin in the smoking room: Pelham, Halm, Vaury, served by the night waiter | bill (F) |
| 00:40 | Rieder falls asleep in the luggage room | his disc stops stamping |
| 00:55–01:08 | Pelham leaves the table, takes the key again, turns the dial in 214 to Champagne | call book (B), bill (F), telephone register (T) |
| 01:02 | Halm telephones the valley from the smoking room to ask whether the line to Basel is open | office register (T) |
| 01:05 | Rieder writes up a delivery he never made | round book (F) |
| 02:00 | The Countess lets herself into 214 with her old key, takes her file, finds the body, turns the dial to Police | call book (B) |
| 02:20 | She rings for the doctor from 207 | call book (B) |
| 02:25 | Dr Kreis finds her dressed in her coat and outdoor boots, pulse 120, saying nothing | his night notes (F) |
| 07:30 | Lotte finds the body. Door locked, key on its hook | — |
| 08:00 | Kreis: death between eleven and half past | his certificate (F) |

The players work through the **following** night, 15–16 January, with the line to the valley open and
the police able to come up at dawn. They were not on duty on the night of the murder.

---

## 4. The eleven locks, as built

Three-digit codes. Four locks live at once in act 1, three in act 2, four in act 3. Each lock adds
its line to the case file. `check.mjs` proves every answer unique and every desk necessary.

### Act 1 — the night of the fourteenth

| id | ask | answer | needs |
|---|---|---|---|
| `count` (shared) | How many slept in the house | **013** | guest list (F) + rota (B) + station register (T) |
| `rounds` (F) | How many station keys in the book were never turned | **016** | round book (F) + disc (B) + standing order and signs (T) |
| `quarter` (B) | Which room nobody can place at 11:20 | **214** | chits and the waiter (F) + strip, disc, dumbwaiter (B) + telephone register (T) |
| `doctor` (T) | Which room asked for a doctor | **207** | wire card (F) + strip (B) + new word plate (T) |

### Act 2 — the valley answers

| id | ask | answer | needs |
|---|---|---|---|
| `reward` (F) | What the bank offers | **350** | code vol. II (F) + second form (B) + first form and vol. I (T) |
| `draft` (B) | The bank's file on the man he found | **509** | stationery list (F) + the sack of strips (B) + the check on the figure group (T) |
| `address` (T) | Which other room wires Basel | **203** | charges ledger (F) + errand book (B) + office register (T) |

The bank's reply is eleven five-letter code words, sent on two forms, with one letter lost. Read from
both ends and `DOMA` is stranded in the middle: the missing R of DOMAR. The torn draft is six cream
strips among four blue decoys, with two strips burnt; the middle figure of the file number is on a
burnt strip and comes from the office's check sum (the three figures add to fourteen).

### Act 3 — behind the locked door

| id | ask | answer | needs |
|---|---|---|---|
| `key` (F) | Which key is not where it should be | **216** | key board (F) + Lotte's round (B) + what went down the mountain (T) |
| `cupboard` (B) | When the wire that is on no card was pressed | **102** | wire card (F) + strip and chart (B) + maker's certificate (T) |
| `hands` (T) | How many people went into 214 after midnight | **002** | room inventory (F) + strip (B) + how the drum writes (T) |
| `missing` (shared) | What was owing on the leaf cut out | **940** | index of accounts (F) + cash book, with the trap of Pelham's cash payment (B) + the wired total of 1,860 (T) |

The shared table carries the torn strips in act 2 and, in act 3, the electrician's chart to be laid
over the architect's plan — scale 2 of 3, about 3% across and 3% down — which puts wire 11 in the
linen cupboard between 214 and 216.

### The finale — two names

- **Who killed Brenner?** `pelham`, proved by `chits` (brandy for three at 12:30, for two at 1:00,
  three again at 1:15).
- **Who turned the dial to Police at two?** `barantsova`, proved by `cert` (found at 2:25 in her coat
  and boots) or `house` (her violet pastilles over the floor of 207).

Five stars: both names right, both proofs right. The second question cannot be guessed, because the
Countess is cleared of the murder early and looks finished as a suspect.

**The planned lock that was cut.** Act 2 was to have a fourth lock built on the professor's daily
letter. Every version of it needed a contrived reason for a man to send the same words every day
with one word changed, so it went, as the plan allowed. Halm is cleared instead by the waiter, and
his daily telegrams to Innsbruck are explained in the closing scene.

## 5. The engine

| Need | Note |
|---|---|
| Acts, with a card at each boundary | done |
| Two-part accusation | done: seal, agreement and scoring for a pair of answers |
| Choose-and-place for the torn strips | done, shared through the live table |
| Lay one drawing over another | done: offset in 1% steps, three scales |
| The drum's strip and the twelve-hour disc | done, as new kinds of paper |
| Show to all | done |
| 11 locks × 3 hints + solution + near misses | done |
| About 40 papers | done |

## 6. How it gets checked

1. `check.mjs` solves every lock from the players' papers alone: exactly one answer, and no answer
   reachable without each desk's contribution. Same for both finale questions.
2. `play.mjs` plays the whole case through three browsers, local and online.
3. Three blind solvers, one per desk, per act, then one fresh solver over the whole case.
4. The two hardest locks (7 and 10) also go to a solver who sees nothing else.

## 7. Open risks

- **Length.** Twelve locks and a finale is 2 to 2.5 hours. The acts save, so it can be played over
  two or three evenings instead.
- **Act 2 is the thinnest.** Code books and telegrams are all reading puzzles. One lock was already
  cut; if testing says it still drags, `address` is the next to go.
- **Fun cannot be tested by machine.** Only the three players will show that.
- **`hands` is subtle.** It rests on one notch against three, and on nothing ever being carried up.
  If blind solvers miss it, the strip gets a clearer drawing, not a hint.
- **`quarter` is the one that cannot be checked by program.** The checker verifies that each of the
  thirteen is placed by the paper named and that exactly one is not; it cannot prove that a human
  reads those papers the same way.
