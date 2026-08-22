export default function WhyYuzanaSection() {
  return (
    <section id="why-yuzana">
      <div className="container">
        <span className="eyebrow">The Philosophy</span>
        <h2 className="section-heading">Noise is the enemy.</h2>
        <p className="section-sub">
          The industry is obsessed with volume — more tools, more alerts, more
          compliance checklists. YUZANA exists to separate signal from noise,
          and to counter the security-theater mindset that mistakes activity for
          protection.
        </p>

        <div className="doctrine-row">
          <div className="doc-marker">01 — The Method</div>
          <div>
            <h3 className="doc-name">Precision Security.</h3>
            <div className="doc-body">
              <p>Legacy security relies on volume. We believe in precision.</p>
              <p>
                We focus on the <strong>Triple Threat Zone</strong> — the
                precise intersection of critical assets, active threats, and
                exploitable weaknesses. Everything outside that intersection is
                distraction, and distraction is what consumes the budget and the
                analyst hours you needed for the real thing.
              </p>
            </div>
          </div>
        </div>

        <div className="doctrine-row">
          <div className="doc-marker">02 — The Doctrine</div>
          <div>
            <h3 className="doc-name">Contextual Intelligence.</h3>
            <div className="doc-body">
              <p>Effective decision-making relies on truth, not volume.</p>
              <p>
                We practice <strong>Situational Convergence</strong> — deeply
                mapping your internal protection domain (<em>know yourself</em>)
                and filtering for strictly relevant external threat intelligence
                (<em>know your enemy</em>). Global noise is stripped away so the
                two realities integrate into a single operating picture,
                replacing anxiety with clarity.
              </p>
            </div>
          </div>
        </div>

        <div className="doctrine-row">
          <div className="doc-marker">03 — The Discipline</div>
          <div>
            <h3 className="doc-name">Minimum Effective Security.</h3>
            <div className="doc-body">
              <p>Complexity is the hiding place of failure.</p>
              <p>
                Every organization faces a unique threat landscape, and generic
                templates only create bloat. We design for the{" "}
                <strong>minimum effective posture</strong> — a defense
                precision-matched to your specific reality. Strip away the
                excess and what remains is lightweight, agile, and personal to
                the threats you actually face.
              </p>
            </div>
          </div>
        </div>

        <div className="note-block" style={{ marginTop: "3rem" }}>
          <p>
            <strong>Where this is heading.</strong> The logical end of these
            three disciplines is an operation that neutralizes routine threats
            at machine speed and reserves human judgment for the decisions that
            deserve it. That argument is set out in full in{" "}
            <em>The Dark SOC</em> — see Perspectives.
          </p>
        </div>

        <div className="btn-row">
          <a href="#engage" className="btn btn-primary">
            Start the Conversation
          </a>
          <a href="#perspectives" className="btn btn-secondary">
            Read The Dark SOC →
          </a>
        </div>
      </div>
    </section>
  );
}
