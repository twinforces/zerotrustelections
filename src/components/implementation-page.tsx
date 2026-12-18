import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { FlowBlock, PageIntro } from "@/components/flow";
import { CryptoFairy } from "@/components/crypto-fairy";

const OFFER = "https://zero-trust-elections.grok.me";
const CODE = "https://github.com/twinforces/zte";
const LANG = "https://github.com/twinforces/zte#what-is-built-by-language";
const NOTE = "https://twinforces.github.io/zte/implementation.html";
const ARTICLE = "https://x.com/i/article/2124662040979537920";
const PHOTOS = "https://x.com/GrumpyTechBro/status/2133315893736448461";
const RED = "https://github.com/twinforces/zte/blob/main/docs/RED_TEAM.md";
const FACT = "https://www.whitehouse.gov/releases/2026/07/the-white-house-government-transparency-task-force-fact-sheet/";
const DROP = "https://www.whitehouse.gov/election-integrity/";

const BUILT = [
  {
    n: "1. Register",
    items: [
      "A voter record needs three of five seats: government, two parties, civic, and auditor. One person cannot silently write the roll.",
      "Removal sets valid=false. The row stays. There is no hard-delete button.",
      "The public board shows active count, removed count, and name frequencies the same day. No roll of names. No marks. The same board runs in the iOS Simulator. No App Store.",
      "A voter lookup returns an ACK only: \"You voted. We got it.\" The iOS Simulator uses the same copy. No contest list.",
      "Officials can open a full record. Eligibility and aliveness queries do not return ballot content.",
      "Walk-up canaries use a physical hourly envelope. The glass says: \"Greetings Patriot, thank you for volunteering to vote in public. Here is your ballot.\"",
    ],
  },
  {
    n: "2. Build candidates",
    items: [
      "Contests and options are clerk commands, not a 3-of-5 roll mutation.",
      "A candidate line can carry an official emoji sequence. The jurisdiction publishes the allow-list.",
      "A write-in is an oval. The software crops the box. It does not read handwriting.",
      "A contest or option is soft-deleted the same way as a voter. The fact stays.",
    ],
  },
  {
    n: "3. Setup ballots",
    items: [
      "Contests are assigned to a precinct style. Local measures stay on the precincts that asked for them.",
      "Races pack onto a letter sheet, then paginate.",
      "A printed code and a signed QR are added when the sheet is issued. Sheet ids are random.",
      "The face previews as PNG or an AirPrint PDF. A lab poison pack uses a cloned code and a bad signature.",
    ],
  },
  {
    n: "4. Setup personnel",
    items: [
      "Five writer seats. Government is permanent. Withholding a required co-sign is an attack.",
      "The rules call for FIPS 201 PIV cards. The demo is a seat dropdown, and a passkey labeled placeholder, and only with ?lab=1. Passkeys are not voter login.",
      "Observers file reports. Those notes are not the total.",
      "A failed alert does not unwind the ledger fact.",
    ],
  },
  {
    n: "5. Setup precinct hardware",
    items: [
      "Cameras, not tabulators. The driver returns a PNG, a device id, and a timestamp. If a box offers contest totals, do not call that URL.",
      "Live twins speak eSCL, TWAIN Direct, and IPP Scan. Two physical scanners. Agreement is mark or no-mark, paired by the QR after the shuffle.",
      "Three occupancy counters, in C++, Go, and Rust. Each has its own classifier. Python is not a fourth silent voter.",
      "The mix is a hand riffle, about five cycles. That is the same idea as five cycles of a prime step from about 100 piles. A Martin Yale CL6 is a hand lever over six bins. An automatic collator is high four figures.",
    ],
  },
  {
    n: "6. Freeze rolls",
    items: [
      "The freeze cutoff is published. The public board shows the time.",
      "Election-day check-in uses the frozen mirror.",
      "How many days before election day is a legislative knob, not a silent default.",
    ],
  },
  {
    n: "7. Run election",
    items: [
      "The door log counts bodies, issued ballots, walk-aways, voids, held provisionals, and unused stock. A void is a log, not an extra vote.",
      "Before the box leaves, check-ins, paper, and processed sheets have to agree.",
      "Two scans commit. A duplicate code or a forged signature shouts.",
      "A canary is revealed only after the image is committed. Identified test ballots reveal on the same rule. Everyone subtracts the same pack.",
      "Cleaned images are published. Counters start then.",
    ],
  },
  {
    n: "8. Process ballots",
    items: [
      "Each counter sees the same images in a different order. Three occupancy reports. Disagreement shouts. There is no average of cheats.",
      "Cast-vote and results hashes hang off the occupancy bits. Ordinary records have no voter id.",
      "An occupied write-in is cropped for a human. Software does not read the handwriting.",
      "The risk-limiting audit uses a public seed and grows. A clerk cannot paste a record to win the comparison.",
      "A mulligan records a government decision. The software does not void a contest because a detector fired.",
    ],
  },
];

const TIME_LEFT = [
  "Clerk desks follow NIST on the glass: voter records on register, contests on create, ballot format on design. A correction is still remove-plus-add. There is no UpdateVoter.",
  "The public board is the screenshots on this page, or a page on the offer site. Phones still need HTTPS on a name we already own.",
  "Point the live services at OpenSearch, Grafana, and Graylog once a sink box exists.",
  "Kotlin is not started. Ship the iOS app. Check real writer keys once they exist. Mail ballots later.",
];

const FUND: [string, string, string][] = [
  ["Collator time", "ask", "One session on a real tower. A local print shop, and a maker in England, already asked. Measure a hand riffle. Not a CL6 on the desk."],
  ["Load-test spot", "$12-25 / week", "One 16-32 GB AWS spot that hammers the API. Fine if it vanishes. A month left up is about $50-95. Not a ledger peer."],
  ["Observer box", "$30-65 / week", "One 16-32 GB box that stays up: search, charts, and a job queue. Graylog can share it. A month is about $140-280."],
  ["Fabric, always up", "$30-35 / week", "One 16 GB ledger VM. About $140 a month. The network still exists when the others vanish."],
  ["Four AWS spots", "$45-65 / week", "Four 16 GB ledger VMs. Fine if they vanish and rejoin. A month is about $175-230."],
  ["Seven AWS instances", "$125-170 / week", "The rows above, together. Two stay up. Five may vanish. About $540-745 a month if left up."],
  ["Epson ES-590W", "$449.99", "100-sheet duplex feeder, to scan a shuffled pack and score the mix. The kitchen already has a glass platen."],
  ["Second ES-590W", "$449.99", "Two scanners, so the pair can agree mark versus empty."],
  ["Ten YubiKey 5 FIPS", "$880-1,200", "Writer tokens, two per seat. A CAC is issued, not sold."],
  ["Hardware CA", "about $1,900", "Two hardware security modules: the key that mints those cards, plus a backup."],
  ["Seven Linux PCs", "$2,950-5,300", "The same seven jobs, on a shelf, plus an 8-port KVM. They will not develop as fast as one Mac Studio."],
  ["Mac Studio, max RAM", "$22,299-29,799", "M5 Ultra, 512 GB unified, soldered. Buy it once. Daily development, and the same box for White House fraud work or DOT reports if that work is picked up."],
];

export function ImplementationPage() {
  return (
    <article>
      <PageIntro
        kicker="Implementation"
        title="We built the software. Paper is still the record."
        lede="Cybersecurity does not trust the operator. This treats the election office the same way. Ordinary ballots stay secret. Scanners produce images, not totals. Counting is a separate triple. Detection names the cheat and puts humans back in the room. MIT. Give it away."
      >
        <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <a className="prose-link" href={OFFER}>
            Public offer
          </a>
          <a className="prose-link" href={CODE}>
            github.com/twinforces/zte
          </a>
          <a className="prose-link" href={LANG}>
            By language
          </a>
          <a className="prose-link" href={NOTE}>
            Source note
          </a>
          <a className="prose-link" href={ARTICLE}>
            For everyone else
          </a>
        </p>
        <nav className="page-jumps" aria-label="Implementation">
          <a href="#built">Built</a>
          <a href="#why">Why you care</a>
          <a href="#left">What is left</a>
          <a href="#break">Break it</a>
        </nav>
      </PageIntro>

      <FlowBlock
        id="built"
        n="Running"
        title="Eight steps a county already knows."
        lede={
          <>
            Load-bearing HTTP is Go and Rust, with the same feature set. Python is tests, the leftover
            prototype, or the lab. Swift is Simulator stills, not an App Store app. Kotlin is not started.
            The language tables are in the{" "}
            <a className="prose-link" href={LANG}>
              repo README
            </a>
            . The ledger lab is Hyperledger Fabric.
            <CryptoFairy /> That plumbing is not the public offer.
          </>
        }
      >
        <div className="impl-steps">
          <ShotRow>
            <Shot
              src="/impl/01-public-board.png"
              alt="Public board: aggregates and name frequencies, no marks"
              caption="Web public board. Counts and first and last-name frequencies. No roll of names, no marks. A soft-delete shows as removed = 1. The row is not erased."
            />
            <Shot
              src="/impl/ios-public-board.png"
              alt="iPhone Simulator public board"
              caption="Same board on the iOS Simulator. SwiftUI. No App Store. Counts and frequencies only."
            />
          </ShotRow>
          {BUILT.map((step) => (
            <section key={step.n}>
              <h3 className="font-serif text-2xl font-medium text-ink">{step.n}</h3>
              <ul className="rule-list">
                {step.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <StepShots n={step.n} />
            </section>
          ))}
        </div>
      </FlowBlock>

      <FlowBlock
        id="why"
        n="Why you care"
        title="People cannot agree to a government they cannot check."
        lede="In cybersecurity you do not trust the operator. You check. This uses that rule on the election office."
      >
        <div className="impl-prose">
          <p>
            The Intelligence Community's files say an adversary who has voter-registration data can change it
            so people, or whole groups of people, never get to vote. That is the{" "}
            <a className="prose-link" href={FACT}>
              White House fact sheet, July 2026
            </a>
            , from the{" "}
            <a className="prose-link" href={DROP}>
              election-integrity drop
            </a>
            .
          </p>
          <p>
            Track votes and voters with as much care as money. Venetian merchants were already writing every
            change in ink. Luca Pacioli put the method in print in 1494. You do not erase a line. You write a
            new one that explains it.
          </p>
          <p>
            Today a voter takes it on faith that they are still on the list. Anyone should be able to see how
            many people are on it, how many were removed, and whether a whole group of names vanished.
          </p>
          <p>
            Scanning and counting used to be one black box. Split them and each job can be audited on its own:
            a pile of paper into photographs, and those photographs into marks. How big each job is does not
            matter.
          </p>
          <p>
            Secrecy and auditing look like they fight. They do not need total secrecy. Yard signs and precinct
            captains already exist. Use them so turning paper into a number is not owned by one office.
          </p>
          <p>
            Freezing the list before election day already happens. The leftover problem is mostly the dead,
            not the ineligible living. There are about ten times as many dead names as illegal ones. Offices
            avoid the federal death and move lists because they do not want a living person to show up after
            the list says they are dead. That is the Tom Sawyer problem. If those lists are public, and a
            living person can see the mistake, cast a held ballot, and get put back on, offices will use the
            lists.
          </p>
          <p>
            The parts are ordinary: letter paper, a printer, scanners that already exist, a signed record
            book, and a license that lets any company build a piece. The safety has to live in the rules,
            because computers get hacked. There is no magic.
          </p>
        </div>
      </FlowBlock>

      <FlowBlock
        id="left"
        n="What is left"
        title="Clerk screens are time. Hardware is a check."
        lede="Street prices, December 2026, in dollars. Apple Developer and Google Play already exist."
      >
        <h3 className="font-serif text-2xl font-medium text-ink">Time. No check required.</h3>
        <ul className="rule-list">
          {TIME_LEFT.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h3 className="mt-10 font-serif text-2xl font-medium text-ink">What a check can buy</h3>
        <p className="fan-caption">Cheapest first. Pick a row.</p>
        <div className="cost-wrap">
          <table className="cost-table">
            <caption className="sr-only">What a check can buy</caption>
            <thead>
              <tr>
                <th scope="col">Fund this</th>
                <th scope="col">Price</th>
                <th scope="col">What you get</th>
              </tr>
            </thead>
            <tbody>
              {FUND.map(([name, price, what]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td>{price}</td>
                  <td>{what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="fan-caption">
          Street prices:{" "}
          <a className="prose-link" href="https://www.apple.com/shop/buy-mac/mac-studio">
            Apple
          </a>
          ,{" "}
          <a className="prose-link" href="https://epson.com/For-Home/Scanners/Document-Scanners/WorkForce-ES-590W-Wireless-Desktop-Color-Duplex-Document-Scanner/p/B11B288202">
            Epson
          </a>
          ,{" "}
          <a className="prose-link" href="https://www.yubico.com/store/yubikey-5-fips-140-3-series/">
            Yubico
          </a>
          ,{" "}
          <a className="prose-link" href="https://www.doit.com/compute/compute/aws/us-east-1/m6i.xlarge">
            AWS
          </a>
          . A{" "}
          <a className="prose-link" href="https://www.yubico.com/product/yubihsm-2-fips-140-3/">
            YubiHSM 2 FIPS
          </a>{" "}
          is the hardware CA, two of them.
        </p>
        <h3 className="mt-10 font-serif text-2xl font-medium text-ink">A check cannot buy</h3>
        <ul className="rule-list">
          <li>A freeze-cutoff law. A government decision to re-run a race.</li>
          <li>A CAC. Observers who actually watch the door.</li>
        </ul>
      </FlowBlock>

      <FlowBlock
        id="break"
        n="Try to break it"
        title="If it is not already in the table, that is a bug."
        lede={
          <>
            Taking out one signal is DETECTED if the other two still show it. FAILURE is only when nothing is
            left to see. The code catalog is{" "}
            <a className="prose-link" href={RED}>
              docs/RED_TEAM.md
            </a>
            . The design session is on <Link className="prose-link" to="/red-team">Red Team</Link>.
          </>
        }
      >
        <ul className="rule-list">
          <li>Silent mass soft-delete of a last-name cohort. DETECTED, by the frequencies.</li>
          <li>One of three counters flips occupancy. DETECTED. There is no silent average.</li>
          <li>A clerk pastes an audit record. DETECTED. The comparison reads occupancy, not the clerk.</li>
          <li>A lookalike emoji shirt. FAILURE in real life, until a statute exists. DETECTED at ballot design.</li>
          <li>One office owns production, custody, and observers. FAILURE in real life. Software cannot invent a door.</li>
        </ul>
        <p className="fan-caption">
          Kitchen stills, print to platen scan to counter preview:{" "}
          <a className="prose-link" href={PHOTOS}>
            the photos
          </a>
          .
        </p>
      </FlowBlock>
    </article>
  );
}

function Shot({
  src,
  alt,
  caption,
  sheet = false,
}: {
  src: string;
  alt: string;
  caption: ReactNode;
  sheet?: boolean;
}) {
  return (
    <figure className={sheet ? "shot is-sheet" : "shot"}>
      <img src={src} alt={alt} />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function ShotRow({ children }: { children: ReactNode }) {
  return <div className="shot-row pair">{children}</div>;
}

function StepShots({ n }: { n: string }) {
  if (n.startsWith("1.")) {
    return (
      <>
        <ShotRow>
          <Shot
            src="/impl/10-official-hub.png"
            alt="Clerk desks hub: Register, Create, Design"
            caption="Hub at /official. Voter records, results, and ballot-format desks."
          />
          <Shot
            src="/impl/02-public-ack.png"
            alt="ACK: You voted. We got it."
            caption="Ordinary personal view on the web. A timestamp. Nothing else."
          />
        </ShotRow>
        <ShotRow>
          <Shot
            src="/impl/ios-ack.png"
            alt="iPhone Simulator ACK: You voted. We got it."
            caption="iOS Simulator ACK. Same copy as the web. No contest list."
          />
          <Shot
            src="/impl/ios-canary.png"
            alt="iPhone Simulator canary view with recorded occupancy"
            caption='Canary glass: "Greetings Patriot, thank you for volunteering to vote in public. Here is your ballot." Occupancy filled in. Ada Lovelace, parks Yes.'
          />
        </ShotRow>
      </>
    );
  }
  if (n.startsWith("2.")) {
    return (
      <Shot
        src="/impl/11-official-create.png"
        alt="Election definition desk with Mayor and parks contests"
        caption="Create desk. Mayor, n-of-m write-in, and a parks measure. The results variation is on the form."
      />
    );
  }
  if (n.startsWith("3.")) {
    return (
      <ShotRow>
        <Shot
          src="/impl/09-official-ballot-viewport.png"
          alt="Ballot design desk with live letter preview"
          caption="Design desk. Format edges, portrait, optical marks, live letter face."
        />
        <Shot
          sheet
          src="/impl/ballot-sheet-web.png"
          alt="Issued letter ballot with QR and fiducials"
          caption={
            <>
              Issued letter. Square upper left, circle lower right, signed QR.{" "}
              <a className="prose-link" href="https://twinforces.github.io/zte/shots/ballot-sheet.png">
                Full 300 dpi
              </a>
              .
            </>
          }
        />
      </ShotRow>
    );
  }
  if (n.startsWith("4.")) {
    return (
      <Shot
        src="/impl/03-official-passkey.png"
        alt="Registration desk pending RegisterVoter"
        caption="Register desk. Name and residence. RegisterVoter still pending 1/3. The passkey placeholder is ?lab=1 only."
      />
    );
  }
  if (n.startsWith("6.")) {
    return (
      <Shot
        src="/impl/06-official-roll.png"
        alt="Registration desk lookup, correction, precinct mirror after cutoff"
        caption="Register desk. Lookup with address, a correction as a new line, and the precinct mirror after the freeze."
      />
    );
  }
  if (n.startsWith("8.")) {
    return (
      <Shot
        src="/impl/07-api-docs.png"
        alt="OpenAPI for ZTE CQRS commands and queries"
        caption="REST and JSON. Commands change facts. Queries never do. Generated from the contract, not a second dialect."
      />
    );
  }
  return null;
}

