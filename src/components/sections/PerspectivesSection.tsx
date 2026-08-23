const pieces = [
  {
    kind: "Doctrine",
    title: "The Dark SOC",
    dek: "Manufacturing moved to dark factories — fully autonomous operations. Security operations will follow, not because the technology is ready, but because the staffing math no longer works. The argument for moving from human-in-the-loop to human-on-the-loop, and what has to be true before you can.",
    status: "Featured",
    featured: true,
  },
  {
    kind: "Major Events",
    title: "Twelve months out is already late",
    dek: "What major-event cyber readiness actually requires, on the real timeline — and why the agencies that struggle are rarely the ones with the weakest tooling.",
    status: "Planned",
    featured: false,
  },
  {
    kind: "Public Sector",
    title: "The budget cycle is your threat model",
    dek: "Private-sector security advice assumes you can buy your way out of a gap this quarter. Public-sector security leaders cannot. What changes when procurement, council approval, and civil service hiring are part of the architecture.",
    status: "Planned",
    featured: false,
  },
  {
    kind: "Governance",
    title: "The assessment ends. The program has to keep running.",
    dek: "Most control assessments produce a defensible snapshot and no durable function. What it takes to leave behind governance that survives the consultant's departure.",
    status: "Planned",
    featured: false,
  },
  {
    kind: "Leadership",
    title: "Briefing people who cannot read a dashboard",
    dek: "Translating technical risk for mayors, councils, boards, and commissioners — where fear-based scoring fails, and what replaces it.",
    status: "Planned",
    featured: false,
  },
];

export default function PerspectivesSection() {
  return (
    <section id="perspectives">
      <div className="container">
        <span className="eyebrow">Perspectives</span>
        <h2 className="section-heading">
          Written from inside
          <br />
          the operation.
        </h2>
        <p className="section-sub">
          Notes on security leadership from someone who carried the pager, owned
          the budget, and briefed the elected officials. Published irregularly,
          when there is something worth saying.
        </p>

        <div className="persp-list">
          {pieces.map((piece) => (
            <div
              className={`persp-row${piece.featured ? " is-featured" : ""}`}
              key={piece.title}
            >
              <div className="persp-kind">{piece.kind}</div>
              <div>
                <h3 className="persp-title">{piece.title}</h3>
                <p className="persp-dek">{piece.dek}</p>
              </div>
              <div className="persp-status">{piece.status}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
