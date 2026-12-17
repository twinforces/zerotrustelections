import { Link } from "@tanstack/react-router";
import { FlowBlock, PageIntro } from "@/components/flow";
import { CryptoFairy } from "@/components/crypto-fairy";

const OFFER = "https://zero-trust-elections.grok.me";
const CODE = "https://github.com/twinforces/zte";
const NOTE = "https://twinforces.github.io/zte/implementation.html";
const ARTICLE = "https://x.com/i/article/2124662040979537920";
const PHOTOS = "https://x.com/GrumpyTechBro/status/2133315893736448461";
const RED = "https://github.com/twinforces/zte/blob/main/docs/RED_TEAM.md";

const BUILT = [
  {
    n: "1. Register",
    items: [
      "A voter record needs three of five seats: government, two parties, civic, and auditor. One person cannot silently write the roll.",
      "Removal sets valid=false. The row stays. There is no hard-delete button.",
      "The public board shows active count, removed count, and name frequencies the same day. No roll of names. No marks.",
      "A voter lookup returns an ACK only: \"You voted. We got it.\" No contest list and no name on that screen.",
      "Officials can open a full record. Eligibility and aliveness queries do not return ballot content.",
      "Walk-up canaries use a physical hourly envelope. Loading it publishes a rate, not which slip went to whom.",
    ],
  },
  {
    n: "2. Build candidates",
    items: [
      "Contests and options are clerk commands, not a 3-of-5 roll mutation.",
      "A candidate line can carry an official emoji sequence. The jurisdiction publishes the allow-list. The software does not ship a blessed catalog.",
      "A write-in is an oval. The software crops the box. It does not read handwriting.",
      "A contest or option is soft-deleted the same way as a voter. The fact stays.",
    ],
  },
  {
    n: "3. Setup ballots",
    items: [
      "Contests are assigned to a precinct style. Local measures stay on the precincts that asked for them.",
      "Races pack onto a letter sheet, then paginate. Empty sheets are waste.",
      "The definition is published. A printed code and a signed QR are added when the sheet is issued.",
      "The face previews as PNG or an AirPrint PDF. Sheet ids are random, not a timestamp.",
      "A lab poison pack uses a cloned code and a bad signature, so a scanner shouts instead of inventing inventory.",
    ],
  },
  {
    n: "4. Setup personnel",
    items: [
      "Five writer seats. Government is permanent. Withholding a required co-sign is an attack.",
      "The rules call for FIPS 201 PIV cards. The demo console is a seat dropdown and a passkey labeled placeholder. Passkeys are not voter login.",
      "Observers file reports. Those notes are not the total.",
      "Officials get an ACK-only alert on disagreement and on a mulligan. A failed push does not unwind the ledger.",
    ],
  },
  {
    n: "5. Setup precinct hardware",
    items: [
      "Cameras, not tabulators. The driver returns a PNG, a device id, and a timestamp. If a box offers contest totals, do not call that URL.",
      "Live twins speak eSCL, TWAIN Direct, and IPP Scan. The lab hopper can feed PNG files when there is no box.",
      "Two physical scanners. Agreement is mark or no-mark, not pixels. Pair sheets by the QR after the shuffle.",
      "Three occupancy counters, in C++, Go, and Rust. Each has its own classifier. Python is not a fourth silent voter.",
      "A 6 to 12 bin collator is simulated. The shuffle is not an operator's notebook.",
    ],
  },
  {
    n: "6. Freeze rolls",
    items: [
      "The freeze cutoff is published. The public board shows the time.",
      "Election-day check-in uses the frozen mirror. Later facts do not sneak onto that list.",
      "How many days before election day is a legislative knob, not a silent default.",
    ],
  },
  {
    n: "7. Run election",
    items: [
      "The door log counts bodies, issued ballots, walk-aways, voids, held provisionals, and unused stock. A void is a log, not an extra vote.",
      "Before the box leaves, check-ins, paper, and processed sheets have to agree. That is door, paper, and images. Not a scanner tape.",
      "Two scans commit. Stray ink is an event. A duplicate code or a forged signature shouts.",
      "A canary is revealed only after the image is committed. Identified test ballots reveal on the same rule. Everyone subtracts the same pack.",
      "Cleaned images are published. Counters start then, not after they have already agreed.",
    ],
  },
  {
    n: "8. Process ballots",
    items: [
      "Each counter sees the same images in a different order. Three occupancy reports. Disagreement shouts. There is no average of cheats.",
      "Cast-vote and results hashes hang off the occupancy bits. Ordinary records have no voter id.",
      "An occupied write-in goes to a pre-registered human list. Humans who split are a disagreement, not a software majority.",
      "The risk-limiting audit uses a public seed and grows. A clerk cannot paste a record to win the comparison.",
      "A mulligan records a government decision. The software does not void a contest because a detector fired.",
    ],
  },
];

const SHIPPED = [
  ["$100 / month", "Grok Super. The rules, the attacks, then the code written against those rules."],
  ["$0 license", "MIT. Anyone can copy it. There is no product to sell to people who like the old machine."],
  ["$0 extra hardware", "A kitchen Epson for AirPrint and AirScan. Letter paper. Hands still shuffle. No vendor tabulator as ground truth."],
  [
    "Laptop time",
    "Registration, capture, counting, and audit over REST and JSON. C++, Go, and Rust occupancy binaries. Camera twins. A web ACK board and an official console.",
  ],
  [
    "Already owned",
    "A metrics relay from the textbook warehouse, so a job that quits still gets a one-minute flush. That is not election magic.",
  ],
];

const STALLED = [
  [
    "Hundreds of dollars",
    "Apple Developer and the App Store. Google Play. Push so an official alert can leave the laptop. Paid vendor accounts. The architecture is not missing.",
  ],
  [
    "Cloud bill, optional",
    "Hosted Redis, OpenSearch, Graylog, and Tempo, if a county will not run this on its own machines. Null drivers already let a laptop show a dashboard without Docker.",
  ],
  [
    "County money",
    "Real PIV cards. A physical 6 to 12 bin collator instead of the simulator. Sheet-fed 300 dpi scanners at every precinct. Observers, seals, and dual custody. That is people, not a SKU.",
  ],
];

const NOT_MONEY = [
  [
    "$0, time",
    "Native phone ACK apps. The demo is web on purpose. A richer canary view that ordinary voters never get. Live Redis wiring. Checking PIV signatures instead of a seat dropdown. Mail ballots as the same buckets, later.",
  ],
  [
    "Cannot buy",
    "A legislature to set the freeze. A government decision to mulligan. Arresting a decoy-emoji shirt. Saving an election if one office owns the paper, the observers, and the door.",
  ],
  [
    "$20M, refused",
    "Hire a product org, wait for half the protocols to be invented, spend two years, then sell change to customers who profit from the old count. That was the 2020 path. It was not taken.",
  ],
];

export function ImplementationPage() {
  return (
    <article>
      <PageIntro
        kicker="Implementation"
        title="We built the software. Paper is still the record."
        lede="Four weeks ago this was rules and a red-team catalog. It is now running code: registration, ballots, scanners that only take pictures, three independent counters, canaries, and a public board that never shows marks. MIT. Give it away."
      >
        <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <a className="prose-link" href={OFFER}>
            Public offer
          </a>
          <a className="prose-link" href={CODE}>
            github.com/twinforces/zte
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
          <a href="#shipped">What it cost</a>
          <a href="#stalled">Stalled</a>
          <a href="#break">Break it</a>
        </nav>
      </PageIntro>

      <FlowBlock
        id="built"
        n="Running"
        title="Eight steps a county already knows."
        lede="The office is treated as toxic by default. Ordinary ballots stay secret. Scanners produce images, not totals. Counting is a separate triple. Software names the cheat. A mulligan is a government decision."
      >
        <div className="impl-steps">
          {BUILT.map((step) => (
            <section key={step.n}>
              <h3 className="font-serif text-2xl font-medium text-ink">{step.n}</h3>
              <ul className="rule-list">
                {step.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </FlowBlock>

      <FlowBlock
        id="shipped"
        n="What it cost"
        title="A SuperGrok bill and a laptop. Not a $20M company."
        lede={
          <>
            Organized by what it cost, not by git commit. The ledger lab uses Hyperledger Fabric.
            <CryptoFairy /> That plumbing is not the public offer.
          </>
        }
      >
        <CostTable caption="What shipped" rows={SHIPPED} />
      </FlowBlock>

      <FlowBlock
        id="stalled"
        n="Stalled"
        title="These are waiting on money."
        lede="Not missing design. Paid accounts, an optional cloud bill, and the hardware and people a county has to buy."
      >
        <CostTable caption="Stalled for lack of funds" rows={STALLED} />
        <h3 className="mt-10 font-serif text-2xl font-medium text-ink">Not stalled for money</h3>
        <p className="fan-caption">Time, things no budget can buy, and a path that was refused.</p>
        <CostTable caption="Not a funding stall" rows={NOT_MONEY} />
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

function CostTable({ caption, rows }: { caption: string; rows: string[][] }) {
  return (
    <div className="cost-wrap">
      <table className="cost-table">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Cost</th>
            <th scope="col">{caption}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([cost, what]) => (
            <tr key={cost}>
              <th scope="row">{cost}</th>
              <td>{what}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
