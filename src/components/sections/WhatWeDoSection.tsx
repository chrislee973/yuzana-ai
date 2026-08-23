const capabilities = [
  {
    name: "Strategic Advisory",
    tagline: "The Retainer",
    forWhom:
      "For leaders who need a senior second opinion with no vendor incentive behind it.",
    body: (
      <>
        An extension of your leadership team — advising CISOs, CIOs,
        executives, and boards on strategy, prioritization, and long-term
        direction. Security strategy and risk prioritization · governance and
        executive decision support · vendor and tool rationalization ·
        board-level alignment.
      </>
    ),
  },
  {
    name: "Operational Architecture",
    tagline: "The Blueprint",
    forWhom:
      "For organizations moving from manual response to resilient, repeatable operations.",
    body: (
      <>
        The operational security blueprint — SOC modernization and automation
        strategy, critical infrastructure and mission-critical asset
        protection, and major-event and special-operations readiness. YUZANA
        delivers architecture and direction; your teams or partners execute.
      </>
    ),
  },
  {
    name: "Compliance & Governance Programs",
    tagline: "The Baseline",
    forWhom:
      "For programs that need a defensible control baseline — and a governance function that still runs after the assessment ends.",
    body: (
      <>
        Security control assessment and baselining against{" "}
        <strong>NIST SP 800-53 Rev. 5</strong> and{" "}
        <strong>NIST CSF 2.0</strong> · system categorization under FIPS 199 ·
        GRC platform implementation and operationalization · continuous
        compliance and evidence discipline. Structured in gated phases, so the
        organization can stop, redirect, or expand at each gate rather than
        committing to the whole program on day one.
      </>
    ),
  },
  {
    name: "Executive Risk Clarity",
    tagline: "The Bridge",
    forWhom:
      "For leaders who have to explain technical risk to people who do not speak it.",
    body: (
      <>
        Translating threats, vulnerabilities, and incidents into business
        consequence and leadership decisions. Board-level risk narratives ·
        crisis communication and executive briefings · security investment
        justification. No fear-based scoring. No dashboards for show.
      </>
    ),
  },
];

const models = [
  {
    name: "Strategic Sprint",
    tagline: "Fixed fee · Time-bound",
    body: "A ground-truth review: assess current reality, identify what actually matters, and deliver an executive-level roadmap. Defined scope, defined end date, no open-ended burn.",
  },
  {
    name: "Executive Advisory Retainer",
    tagline: "Ongoing counsel",
    body: "A standing advisory relationship — strategic counsel, architectural oversight, and leadership support through an evolving security environment. For leaders who need a peer on call, not a project.",
  },
  {
    name: "Fractional CISO",
    tagline: "Seated leadership, part-time",
    body: "For organizations without a seated CISO, between CISOs, or not yet at the scale to justify a full-time hire. Named security leadership with executive standing — accountable for the program, not just advising on it. Often the bridge that lets an organization define the role properly before hiring into it.",
  },
];

export default function WhatWeDoSection() {
  return (
    <section id="what-we-do">
      <div className="container">
        <span className="eyebrow">Capabilities</span>
        <h2 className="section-heading">Four ways YUZANA is brought in.</h2>
        <p className="section-sub">
          YUZANA does not sell products or predefined playbooks. Every
          engagement is led by the principal, and scoped to the decision the
          organization actually has to make.
        </p>

        <div className="cap-list">
          {capabilities.map((capability) => (
            <div className="cap-card" key={capability.name}>
              <div>
                <div className="cap-name">{capability.name}</div>
                <p className="cap-tagline">{capability.tagline}</p>
              </div>
              <div>
                <p className="cap-for">{capability.forWhom}</p>
                <p className="cap-body">{capability.body}</p>
              </div>
            </div>
          ))}
        </div>

        <span className="eyebrow">Engagement Models</span>
        <h2 className="section-heading">Three ways to start.</h2>
        <p className="section-sub">
          YUZANA operates on a principal-led model. Advisory work is not
          delegated to junior consultants.
        </p>

        <div className="cap-list">
          {models.map((model) => (
            <div className="cap-card" key={model.name}>
              <div>
                <div className="cap-name">{model.name}</div>
                <p className="cap-tagline">{model.tagline}</p>
              </div>
              <div>
                <p className="cap-body">{model.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="note-block">
          <p>
            <strong>On delivery.</strong> YUZANA is vendor-neutral and does not
            resell tools or staff bodies. Where a program requires hands-on
            implementation, YUZANA architects and governs the work and brings
            named delivery partners under its own direction — so the
            organization keeps one accountable principal rather than managing a
            bench.
          </p>
        </div>

        <div className="btn-row">
          <a href="#engage" className="btn btn-primary">
            Request a Conversation
          </a>
          <a href="#work" className="btn btn-secondary">
            See the Operating Record →
          </a>
        </div>
      </div>
    </section>
  );
}
