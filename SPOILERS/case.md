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

## 4. The twelve locks

Three-digit codes, as in the prologue. Each lock yields one line for the case file. Every answer
must be proved unique and three-desk-dependent by `check.mjs` before it ships.

### Act 1 — The night of the fourteenth

1. **The last car down.** *(easy opener, difficulty 2.)* F: guest list and the arrivals of the 14th.
   B: the house clocks and the bell board cleared at eight. T: the valley station's departure
   register and the avalanche telegram. → Who was in the house that night, and from when.
   *Answer: the time the last car reached the top.*
2. **The round book and the disc.** *(2–3)* The prologue's instruments, reversed: now the written
   book claims a station the disc never stamped. The tag on the clock says it was put right on 2
   January, so this time no correction is needed; players who subtract six minutes out of habit get
   a near-miss message. *Answer: the minute of the gap.*
3. **Supper, and who ate it.** *(3)* F: waiter's chits. B: dumbwaiter record. T: telephone register.
   Reconcile three records into one table of the hour before midnight. *Answer: the room of the only
   guest nobody can place.*
4. **Two calls after midnight.** *(3)* The self-writing strip from the bell room, read against the
   dial's eight wishes (known from the prologue, but the word plate has been renewed and the order
   has changed). *Answer: the two hand positions.*

Act 1 ends with the case file holding: death before midnight; two calls from 214 after it.

### Act 2 — The valley answers

5. **A word that is two words.** *(3)* The bank's reply arrives as joined ten-letter code words, two
   five-letter words charged as one. T has the code book, F the tariff and the ledger, B the time the
   message was taken. *Answer: a sum in francs.*
6. **The letter he writes every day.** *(3–4)* Seven copies of the professor's daily letter. They are
   identical but for one word each. In date order the different words make a sentence. The dates come
   from the post book (F), the copies from the writing-room blotter (B) and the registered-post
   receipts (T). *Answer: a number in the sentence.*
7. **What was torn up.** *(4)* Strips of a telegram from the waste basket, to be dragged back
   together on screen. Two strips are missing and must be inferred from the code book. *Answer: a
   room number.*
8. **New boots.** *(3)* The bank's description of the missing cashier (T), the boot-cleaning list
   (B), the valley shop's delivery note and the registration cards (F). *Answer: the room of a guest
   who is not what the ledger says.* Note: this identifies **Vaury** as the bank's agent, not
   Pelham. Pelham is identified in act 3 by his handwriting.

Act 2 ends with: Brenner was hunting an absconded cashier; two guests are not who the ledger says.

### Act 3 — Behind the locked door

9. **The key that left its hook.** *(4)* The rack, the hourly rounds and the one hook whose key is
   warm. *Answer: the room whose key was borrowed, and in which round.*
10. **Under the floorboards.** *(4)* The browser's own trick, used once: the bell-wire diagram is
    dragged over the floor plan until the wires meet their rooms. It shows which pairs of rooms share
    a wire, a cupboard and a connecting door. *Answer: the pair.*
11. **The hand on the dial.** *(4)* The strip records which way the hand travelled. At one o'clock it
    was turned clockwise from rest, at two anticlockwise from Champagne, which is how a person who
    has never used a teleseme turns it. Two hands, not one. *Answer: the time of the second hand.*
12. **What is missing from his case.** *(3–4)* The bank's inventory of what an inspector carries (T)
    against the list of what lies in the room (F) and what the laundry and boot lists prove he had
    (B). *Answer: the number of the missing file.*

### The finale — Two names

The accusation has **two** parts, each sealed privately first, then agreed:

- **Who killed Aloys Brenner?** → Pelham. Proof paper: the smoking-room bill, or the key rack.
- **Who turned the dial to Police at two o'clock?** → the Countess. Proof paper: the doctor's night
  notes, or the call book.

Both must be right for five stars. Question two cannot be guessed from character alone, because the
Countess is cleared of the murder early and looks finished as a suspect.

**The reasoning the finale rewards:** the death window is 23:08 (the telephone call) to 23:30 (the
medical verdict), not one o'clock. In that window every other person in the house is placed by a
record that nobody wrote on purpose: a stamped disc, a chit, a dumbwaiter, an operator's register.
Only Pelham has nothing, and three strands meet on him: the key, the handwriting, the hole in the
card game.

---

## 5. What the engine still needs

| Need | Note |
|---|---|
| Acts, with a recap card and a save point | The room already stores everything; add act boundaries and a "where we left off" screen |
| Two-part accusation | Form, seal, agreement and scoring for a pair of answers |
| Drag to reorder (torn strips) | New component, pointer and keyboard |
| Drag to overlay (plan and wires) | New component, the once-only "the page itself is the puzzle" moment |
| A strip reader | Scrolling paper with time along its length |
| Show to all | Put one of your papers on the shared table for the other two |
| 12 locks × 3 hints + solution | Same shape as the prologue |
| About 40 new drawings | The heaviest part of the work |

## 6. How it gets checked

1. `check.mjs` solves every lock from the players' papers alone: exactly one answer, and no answer
   reachable without each desk's contribution. Same for both finale questions.
2. `play.mjs` plays the whole case through three browsers, local and online.
3. Three blind solvers, one per desk, per act, then one fresh solver over the whole case.
4. The two hardest locks (7 and 10) also go to a solver who sees nothing else.

## 7. Open risks

- **Length.** Twelve locks and a finale is 2 to 2.5 hours. The acts save, so it can be played over
  two or three evenings instead.
- **Act 2 is the weakest.** Code books, letters and telegrams are all reading puzzles. If testing
  says it drags, lock 6 or 7 is cut and act 2 becomes three locks.
- **Fun cannot be tested by machine.** Only the three players will show that.
- **Lock 11 is subtle.** If blind solvers miss the direction of travel, the strip gets a clearer
  drawing, not a hint.
