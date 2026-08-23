import { EMAIL, LINKEDIN_LABEL, LINKEDIN_URL } from "@/lib/contact";

const credentials = [
  "Chief Information Security Officer — City of Los Angeles",
  "Founding CISO, Port of Los Angeles — built the nation's first maritime CSOC",
  "Founded LA Cyber Lab — first city-led public-private threat intelligence partnership",
  "StateScoop LocalSmart — Local IT Leader of the Year, Cybersecurity",
  "CISSP · PMP · former DHS SECRET clearance",
];

const horizon = [
  {
    status: "Delivered · Summer 2026",
    event: "FIFA World Cup 26",
    detail:
      "Multi-agency cyber coordination across venue, transit, and civic systems.",
    past: true,
  },
  {
    status: "Feb 14, 2027 · SoFi Stadium",
    event: "Super Bowl LXI",
    detail:
      "Readiness windows are closing now. Planning cycles run 12–18 months, not 12–18 weeks.",
    past: false,
  },
  {
    status: "July 2028",
    event: "LA28 Olympic Games",
    detail:
      "The largest coordinated critical-infrastructure exposure in modern US civic history.",
    past: false,
  },
];

const proof = [
  {
    num: "1B+",
    desc: "Security events per day at the City of LA's Integrated SOC, under his direction",
  },
  {
    num: "40+",
    desc: "City departments secured under a single citywide program",
  },
  {
    num: "2",
    desc: "National firsts founded — maritime CSOC and city-led cyber lab",
  },
  {
    num: "2nd",
    desc: "Largest city in the United States, secured as its CISO",
  },
];

const audiences = [
  {
    title: "Seated CISOs",
    desc: "A peer with the same scars to pressure-test strategy against — no vendor incentive, no seat to protect.",
  },
  {
    title: "CIOs carrying security",
    desc: "Security ownership without a security background, and a board asking questions that need real answers.",
  },
  {
    title: "Organizations without a CISO",
    desc: "Between leaders, or not yet at the scale to seat one — but already at the scale to be targeted.",
  },
  {
    title: "Programs facing an audit",
    desc: "A control baseline that has to be defensible, and a governance function that has to survive the assessment.",
  },
];

export default function HomeSection() {
  return (
    <>
      <section className="hero hero-split" id="home">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">
                Advisory · Architecture · Alignment
              </span>
              <h1>
                Security That Holds.
                <br className="hero-headline-break" />
                <em>Under Real Pressure.</em>
              </h1>
              <p className="subhead">
                Most security programs are built to look impressive. YUZANA is
                built to work — when the stakes are highest, the threat is
                real, and the margin for error is zero.
              </p>

              <p className="hero-audience">
                Built for public-sector and critical-infrastructure leaders:
                cities, ports, airports, transit, utilities, and law
                enforcement — and for the organizations carrying that risk
                without a seated CISO.
              </p>

              <div className="hero-btns">
                <a href="#engage" className="btn btn-primary">
                  Request a Conversation
                </a>
                <a href="#work" className="btn btn-secondary">
                  See the Operating Record →
                </a>
              </div>
            </div>

            <aside className="hero-aside">
              <div className="hero-quote-block">
                <p className="hero-quote">
                  &ldquo;YUZANA was the name of my childhood home — the place
                  where my family felt most secure. I chose this name to remind
                  us that security is not about fear, but about the ability to
                  operate with confidence.&rdquo;
                </p>
                <p className="hero-quote-attr">
                  — Timothy Lee, Founder &amp; Principal
                  <br />
                  Former CISO, City of Los Angeles
                </p>
              </div>

              <p className="aside-label">Selected credentials</p>
              <ul className="credential-list">
                {credentials.map((credential) => (
                  <li key={credential}>{credential}</li>
                ))}
              </ul>

              <div className="direct-contact">
                <p className="aside-label">Reach Timothy directly</p>
                <p>
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                  <br />
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {LINKEDIN_LABEL}
                  </a>
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="horizon">
        <div className="container">
          <p className="horizon-label">The Readiness Horizon</p>
          <p className="horizon-lede">
            Los Angeles is hosting three of the largest events on earth inside
            twenty-four months. Timothy Lee has been inside the cyber readiness
            planning for all three.
          </p>
          <div className="horizon-track">
            {horizon.map((node) => (
              <div
                className={`horizon-node${node.past ? " is-past" : ""}`}
                key={node.event}
              >
                <p className="horizon-status">{node.status}</p>
                <p className="horizon-event">{node.event}</p>
                <p className="horizon-detail">{node.detail}</p>
              </div>
            ))}
          </div>
          <p className="horizon-foot">
            Major events do not create new vulnerabilities.{" "}
            <strong>
              They remove the option of postponing the ones you already have.
            </strong>{" "}
            Every dependency, every unowned system, every handoff between
            agencies becomes load-bearing on a fixed date that will not move.
          </p>
        </div>
      </section>

      <section className="proof-strip">
        <div className="container">
          <div className="proof-inner">
            {proof.map((item) => (
              <div className="proof-item" key={item.num + item.desc}>
                <div className="proof-num">{item.num}</div>
                <p className="proof-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <span className="eyebrow">Who We Work With</span>
          <h2 className="section-heading">
            Public accountability.
            <br />
            Operational consequence.
          </h2>
          <p className="section-sub">
            YUZANA works with organizations where a security failure is a
            public event — where the mission cannot pause and the
            decision-makers answer to more than a board.
          </p>
          <div className="aud-grid">
            {audiences.map((audience) => (
              <div className="aud-card" key={audience.title}>
                <div className="aud-title">{audience.title}</div>
                <p className="aud-desc">{audience.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="cta-band-inner">
          <h2>&ldquo;Complexity is the hiding place of failure.&rdquo;</h2>
          <p>
            Fewer tools. Less noise. Total confidence. YUZANA exists to restore
            clarity to leaders responsible for complex, high-stakes
            environments.
          </p>
          <a href="#engage" className="btn btn-white">
            Start a Conversation
          </a>
        </div>
      </section>
    </>
  );
}
