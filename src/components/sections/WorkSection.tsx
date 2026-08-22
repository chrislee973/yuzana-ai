const operatingRecord = [
  {
    when: ["Port of", "Los Angeles"],
    sector: "Maritime / Port Authority",
    title:
      "Founded the nation's first maritime Cyber Security Operations Center",
    body: "Established the cybersecurity program at the busiest container port in the Western Hemisphere and built its CSOC from nothing — architecture, staffing, funding case, and operating doctrine. The core challenge was securing operational technology alongside IT in a 24/7 logistics environment where downtime moves straight through the national supply chain.",
    tags: ["OT/IT Convergence", "CSOC Design", "Program Founding"],
  },
  {
    when: ["City of", "Los Angeles"],
    sector: "Municipal Government · CISO",
    title:
      "Built the citywide Critical Infrastructure Protection program for America's second-largest city",
    body: "Established security architecture and operating doctrine across more than 40 City departments — utilities, transportation, emergency services, and civic digital systems. Directed the Integrated Security Operations Center processing over one billion security events daily, and owned the executive and Council-facing risk narrative that funded it.",
    tags: [
      "SOC at Scale",
      "Critical Infrastructure",
      "Governance",
      "Executive Alignment",
    ],
  },
  {
    when: ["LA Cyber Lab"],
    sector: "Public-Private Partnership",
    title: "Founded the nation's first city-led threat intelligence sharing model",
    body: "Designed and launched the governance structure, trust framework, and operating model for a first-of-kind partnership — creating a mechanism for private-sector organizations to receive and contribute real-time threat intelligence that had previously stayed inside government channels.",
    tags: ["Threat Intelligence", "Partnership Design", "Policy & Governance"],
  },
  {
    when: ["World Cup 26", "Super Bowl LXI", "LA28"],
    sector: "Major-Event Cyber Readiness",
    title:
      "Cyber readiness planning across three consecutive global events in one city",
    body: "Multi-agency coordination, operational readiness, and executive decision-making structures for high-consequence events with immovable dates. The work is not venue security — it is making sure that when city systems, transit, utilities, law enforcement, and federal partners have to operate as one organization for two weeks, the seams have already been found.",
    tags: [
      "Major-Event Readiness",
      "Multi-Agency Coordination",
      "Crisis Decision-Making",
    ],
  },
];

export default function WorkSection() {
  return (
    <section id="work">
      <div className="container">
        <span className="eyebrow">The Record</span>
        <h2 className="section-heading">
          Built and run.
          <br />
          Not observed.
        </h2>
        <p className="section-sub">
          Most advisory firms sell frameworks they have read. What follows is
          what Timothy Lee built, staffed, funded, and ran — and what YUZANA
          advises on now. The two are listed separately, because the difference
          matters.
        </p>

        <span className="eyebrow">
          Operating Record — Programs Built and Directed
        </span>
        <div className="record-list">
          {operatingRecord.map((entry) => (
            <div className="rec-row" key={entry.title}>
              <div className="rec-when">
                {entry.when.map((line, index) => (
                  <span key={line}>
                    {line}
                    {index < entry.when.length - 1 && <br />}
                  </span>
                ))}
              </div>
              <div>
                <div className="rec-sector">{entry.sector}</div>
                <h3 className="rec-title">{entry.title}</h3>
                <p className="rec-body">{entry.body}</p>
                <div className="tag-row">
                  {entry.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <span className="eyebrow">YUZANA Advisory — Current Engagement</span>
        <p className="section-sub">
          YUZANA engages a limited number of organizations at a time to keep the
          work principal-led. Client names are not published without explicit
          permission.
        </p>

        <div className="record-list">
          <div className="rec-row">
            <div className="rec-when">
              2026 —
              <br />
              ongoing
            </div>
            <div>
              <div className="rec-sector">
                Law Enforcement · Major Municipal Agency
                <span className="active-badge">
                  <span className="active-dot" aria-hidden="true" />
                  Active
                </span>
              </div>
              <h3 className="rec-title">
                Executive cybersecurity advisory for a major municipal law
                enforcement agency
              </h3>
              <p className="rec-body">
                Ongoing principal-level advisory covering security strategy,
                operational architecture, incident response planning, and
                major-event readiness for a large law enforcement environment
                managing highly sensitive systems under sustained public
                accountability.
              </p>
              <div className="tag-row">
                {[
                  "Executive Advisory",
                  "Incident Response Planning",
                  "Major-Event Readiness",
                ].map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="note-block">
          <p>
            <strong>A note on confidentiality.</strong> YUZANA operates at the
            principal level in sensitive environments. Client names are not
            published without explicit permission, and engagement detail is
            shared at the level appropriate to each conversation. If you are
            evaluating a potential engagement, relevant experience is easier to
            speak to directly.
          </p>
        </div>

        <div className="btn-row">
          <a href="#engage" className="btn btn-primary">
            Start a Conversation
          </a>
          <a href="#what-we-do" className="btn btn-secondary">
            What We Do →
          </a>
        </div>
      </div>
    </section>
  );
}
