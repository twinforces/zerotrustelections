# Changelog

Format is What / Why / How, plus the commit hash when there is one. Failures stay here.

## 2026-11-13

What: First load of the site into git. Home lockup, Receipts page, registration and counting flows, red-team cards.

Why: The design needed a repo, a face next to the title, and a bibliography that does not pretend a primer endorses the design.

How: See `docs/site.md` for why the pages are split. See `src/content/receipts.ts` for each claim.

Hash: aa19a4b

## 2026-11-13 later

What: Swapped the title portrait for the X image. Added the Crypto Fairy. Recorded that the gist no longer says PARTIAL.

Why: The GitHub avatar was the wrong face. The fairy is the author's way of marking cryptographic proof without pretending to take crypto seriously. The receipts were stale on PARTIAL.

How: `public/grumpy.jpg` is GrumpySource.jpg. The fairy is an inline mark on ledger, identity, and checksum terms, explained on the home page. Receipts were re-fetched against the gist.

Hash: ace0450.

## 2026-11-13 fairy

What: Replaced the stick-figure fairy with an illustrated one, and put it on the explanations that use a signature, a ledger, or a checksum.

Why: The line drawing did not read as a fairy, and the mark was only on glossary terms, so the prose looked unmarked.

How: `public/crypto-fairy.jpg` is an original animated-feature illustration. It is not a named character. The same component is used in the step text, the ledes, and the crypto primers.

Hash: 24fd075.

## 2026-11-13 receipts

What: Receipts is in the sticky navigation. Crypto receipts carry the fairy.

Why: The page was only a footer link, and the proof claims on it were unmarked.

How: Nav item in the header. Eight receipts get the fairy: ledger, Fabric, NIST, the move write, checksum, canary, and the fairy itself.

Hash: 781efbf.

## 2026-11-13 card

What: The link preview is the supplied ballot-box portrait, 1200 by 630.

Why: The share card should be that picture. The X feed banner was left alone because there is not one, and this is not a game card.

How: Cropped GrumpyBallots.jpg toward the face and the box, JPEG at q:v 4, handed over to public/og.jpg. site.json already said custom.

Hash: 8cef2ef.

## 2026-11-13 sell

What: The home page now sells in order: who you are, the job, why you cannot do it, what this does, what you get, and the value by audience.

Why: The opening page was a description of the design. The two marketing decks say to start from their jobs, pains, and gains.

How: `src/components/home-page.tsx`. The decks are the wording. The receipt says they are not evidence the design works.

Hash: 897ad23.

### What did not work

What: Writing Elections.md from this workspace to retire the leftover PARTIAL line.

Why: The gist outcome list says DETECTED, but an earlier bullet still tells the session to print PARTIAL. Leaving that line makes red-team sessions ignore the rename.

How: `github___update_gist` returned 403. The author updated the gist later the same day. PARTIAL is gone. Do not retry that write unless the gist drifts again.

## 2026-11-20 attacks

What: An Attacks page grades known cases HELD, DETECTED, RESIDUAL, or PARTIAL.

Why: The catalog is not the red-team card. A session is still FAILURE, DETECTED, or DESIGN HELD. PARTIAL here means the design only covers part of the case.

How: `src/content/attacks.ts` and `/attacks`. The receipt says the list is the author's catalog of 20 November 2026, not Elections.md.

Hash: 1adce94.

## 2026-11-20 prevent

What: The catalog grade HELD is now PREVENT.

Why: HELD was the wrong word. The red-team card is still DESIGN HELD.

How: The verdict id, the filter, and the copy that named the grade. DESIGN HELD was left alone.

Hash: 96f9150.

## 2026-11-20 scope

What: A dystopia is out of scope. A surfaced attack is a statutory mulligan.

Why: Some RESIDUAL cases assume the room is no longer an election. Repairing a tainted count is the harder problem, and the design refuses it.

How: Attacks, Counting, the two counting dives, the red-team DETECTED line, and a glossary principle. A poisoned oracle stays a residual. Receipt `mulligan` says this is not in the gist.

Hash: 9a4aba8.

## 2026-11-20 baseline

What: The site follows Elections.md version 2026-11-20, gist revision 5830600.

Why: The author pasted the new baseline so a cached raw URL would not be the design. The mulligan, the custody controls, the phone acknowledgements, and "detection is sufficient" are now in the gist.

How: The red-team link fetches that revision. Counting has a custody section. Registration states the check-in and provisional rules. Receipts no longer say the mulligan is missing from the gist. One operating bullet still paints DETECTED in the same dark red as FAILURE. The image rules, and this site, keep it amber.

Hash: 06b41e8.

## 2026-11-23 red team

What: Four red-team failures are on the Attacks page as resolved.

Why: Single-operator custody, the provisional side door, a lookalike emoji shirt, and a partisan marker were coming back as silent failures. The first three are closed by the 20 November baseline. Assisted marking was not named there.

How: Single-operator custody is DETECTED because the broken procedure is the signal. The provisional side door is DETECTED by the acknowledgement, the mailed notice, and the objection. The shirt is PREVENT because the sequence is printed on the ballot. Assisted marking is DETECTED only if a second person is required. That last rule is the site's, and the receipt says the gist does not name it.

Hash: 80f6efc.

## 2026-11-23 gist

What: The site follows Elections.md version 2026-11-23, gist revision 89bad82.

Why: This morning's gist adds assisted marking, a penalty for lookalike emoji materials, and an audio checksum. The red-team link was still pinned to 20 November.

How: The pin moved. Counting, the two attack rows, and the glossary match the new sections. The receipt no longer says assisted marking is missing from the gist.

Hash: 5408edd.

## 2026-11-24 firmware

What: Counting has a firmware section: three scanners, three counters, then public ballot images.

Why: Gist revision 298ba5a adds an image-and-count pipeline. The file's version line still says 2026-11-23.

How: The diagram is on `/counting#firmware`. Scanners make images only. At least three separate programs must match exactly. Disagreement throws out the electronic total. The red-team pin moved to that revision.

Hash: a9302c1.

## 2026-11-24 fan

What: The firmware picture is a double fan, not a stack of cards.

Why: One ballot has to be seen splitting into three scans, meeting as one image, splitting into three counts, and meeting as one tally.

How: An SVG on the firmware section. The second fan is three counters. A scanner still does not emit the tally.

Hash: 03736de.

## 2026-11-24 labels

What: The fan says Scanner and Counter, the lines have arrowheads, and public images mean anyone can run a counter.

Why: The boxes were abbreviated, the direction was unmarked, and publishing the pictures was left as a file dump instead of an open count.

How: Same SVG. The last box says anyone can run a counter.

Hash: 17efe1d.

## 2026-11-27 hardware

What: Hardware is its own page, and the baseline pin is gist revision 80a0c45, version 2026-11-27.

Why: The usual objection is no machine counting. The answer is a camera plus checks, not another firmware card.

How: Layout, scanners, test oracles, the shuffler, public images, captain canaries, and three counters. Counting still has the fan, and it points here.

Hash: ff75a0a.

## 2026-11-27 split

What: Imaging and counting are two drawings. Red tests are mixed in, then extracted.

Why: The sample ballot was three offices with bubbles, and one fan treated the camera and the count as the same step.

How: One contest on the sample sheet. Imaging ends at a canonical image set with the red still inside. Counting starts there, and the red comes back out when the test IDs are released.

Hash: 7c74c1f.

## 2026-11-27 captain

What: The captain ballot has its own diagram: Shuffle, Image, name the page ID, Count.

Why: That path was only a paragraph, and it does not need three scanners and three counters drawn again.

How: One ordinary sheet goes through the same shuffle, red tests included. A missing image is a detection. The sheet stays in the count.

Hash: 7b39819.

## 2026-11-27 stay

What: The captain diagram splits at the count. Red tests are subtracted. The captain stays.

Why: A captain ballot is a real vote. It is not a test sheet.

How: Same simplified path. After Count, two piles.

Hash: 295ee80.

## 2026-12-16 implementation

What: Implementation is in the nav. Home opens with the Gringotts post.

Why: The software is running in the zte repo. The design site still talked as if it were only a proposal. The lay article needed a door.

How: Built steps, what it cost, and what is stalled for money, from the 16 December implementation note. The home intro links the article.

Hash: 837e7b9.

## 2026-12-17 implementation

What: Implementation matches the updated note. Apple and Google are no longer the stall.

Why: The leftover list is now time, a priced check, and things money cannot buy.

How: Go and Rust carry the HTTP. iOS is Simulator stills. The check table is December 2026 street prices. The why-you-care section cites the July 2026 fact sheet and Pacioli.

Hash: f9f67ad.

## 2026-12-17 shots

What: The implementation screenshots are on the page, in the note's pairs.

Why: The running software is easier to believe when you can see the board, the ACK, the canary, and the letter.

How: Twelve stills under public/impl. Our nav stays. Their figure treatment: white card, rounded, phone beside web, the letter kept narrow.

Hash: 40ab78d.

## 2026-12-18 link

What: Implementation in the header goes to twinforces.github.io/zte.

Why: The running software was being written twice.

How: The nav item and the home link point there. /implementation redirects. The copied page and the copied stills are gone.

Hash: pending this commit.







