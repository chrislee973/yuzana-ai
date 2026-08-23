import EngageForm from "@/components/EngageForm";
import { EMAIL, LINKEDIN_URL } from "@/lib/contact";

const criteria = [
  "Security has become a board-level or council-level concern, and the questions coming down are ones the current reporting cannot answer.",
  "Mission continuity matters more than compliance theater — and the gap between the two has started to show.",
  "Leadership is ready to confront the ground truth of the environment rather than the version in the last assessment.",
  "A fixed date is coming — an event, an audit, a go-live — and the readiness window is closing.",
];

export default function EngageSection() {
  return (
    <>
      <section id="engage">
        <div className="container">
          <span className="eyebrow">Engage</span>
          <h2 className="section-heading">Navigate with confidence.</h2>
          <p className="section-sub">
            YUZANA works with a limited number of organizations at a time to
            keep the work principal-led. There is no sales pitch and no
            discovery gauntlet — just a direct conversation about your
            environment and what has to hold.
          </p>

          <div className="engage-grid">
            <div>
              <span className="eyebrow">
                When a conversation is usually worth having
              </span>
              {criteria.map((text, index) => (
                <div className="criteria-row" key={text}>
                  <div className="crit-num">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <p className="crit-text">{text}</p>
                </div>
              ))}

              <p className="aside-label aside-label-spaced">
                Prefer to skip the form
              </p>
              <div className="direct-contact is-flush">
                <p>
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                  {" · "}
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                </p>
              </div>
            </div>

            <div>
              <EngageForm />
              <p className="form-note">
                Timothy reads every submission personally and replies within two
                business days. Nothing you write here is added to a mailing
                list.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="cta-band-inner">
          <h2>
            &ldquo;Independent advice. Principal-led judgment.&rdquo;
          </h2>
          <p>
            If the stakes are high and the margin for error is small, the work
            begins with clarity.
          </p>
          <a href="#engage" className="btn btn-white">
            Start a Conversation
          </a>
        </div>
      </section>
    </>
  );
}
