import Image from "next/image";
import { EMAIL, LINKEDIN_LABEL, LINKEDIN_URL } from "@/lib/contact";

const credentials = [
  "Former CISO, City of Los Angeles",
  "Founding CISO, Port of Los Angeles",
  "Founder, LA Cyber Lab",
  "StateScoop LocalSmart — Local IT Leader of the Year, Cybersecurity",
  "CISSP · PMP",
  "Former DHS SECRET clearance",
];

export default function FounderSection() {
  return (
    <section id="founder">
      <div className="container">
        <span className="eyebrow">Founder</span>
        <h2 className="section-heading">Timothy Lee</h2>
        <p className="section-sub">Operator. Architect. Advisor.</p>

        <div className="founder-grid">
          <div>
            <div className="headshot-frame">
              <Image
                src="/tl_headshot.jpeg"
                alt="Timothy Lee — Founder &amp; Principal, YUZANA"
                width={1200}
                height={1800}
                sizes="(max-width: 980px) 300px, 280px"
              />
            </div>
            <p className="founder-role">Founder &amp; Principal</p>

            <p className="aside-label">Credentials</p>
            <ul className="credential-list">
              {credentials.map((credential) => (
                <li key={credential}>{credential}</li>
              ))}
            </ul>

            <div className="direct-contact">
              <p>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <br />
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                  {LINKEDIN_LABEL}
                </a>
              </p>
            </div>
          </div>

          <div className="founder-body">
            <p>
              Timothy Lee has spent nearly two decades protecting some of the
              most complex public environments in the United States. He founded
              YUZANA to close the gap between the promise of security technology
              and the reality of operational defense — and because the leaders
              he most wanted to help were the ones no consultancy was actually
              speaking to as peers.
            </p>

            <blockquote className="pull-quote">
              &ldquo;Security is not about the absence of threats. It is the
              presence of resilience.&rdquo;
            </blockquote>

            <h3>Defense at scale</h3>
            <p>
              His approach is defined by operational reality rather than
              framework fluency. Before leading citywide strategy, he
              established the cybersecurity program at the Port of Los Angeles,
              designing and implementing the nation&apos;s first maritime Cyber
              Security Operations Center to protect the busiest container port
              in the Western Hemisphere.
            </p>
            <p>
              He later served as Chief Information Security Officer for the City
              of Los Angeles, where he built the City&apos;s Critical
              Infrastructure Protection program — securing the digital and
              physical lifelines of America&apos;s second-largest city across
              more than 40 departments. He directed the award-winning Integrated
              Security Operations Center, a command hub processing over one
              billion security events daily, and carried the executive and
              Council-facing case that kept it funded.
            </p>

            <h3>Collaborative intelligence</h3>
            <p>
              He founded the LA Cyber Lab, the nation&apos;s first city-led
              public-private partnership, to change how government and business
              share threat intelligence — building the governance structure and
              trust framework that made it work, not just the concept. A
              frequent speaker on governance and crisis leadership, he has been
              recognized with the StateScoop LocalSmart award as Local IT Leader
              of the Year for Cybersecurity.
            </p>

            <h3>Now</h3>
            <p>
              Through YUZANA, he advises public-sector and
              critical-infrastructure security leaders on strategy, operational
              architecture, and readiness — currently including an active
              executive advisory engagement with a major municipal law
              enforcement agency. His recent work has centered on cyber
              coordination, operational readiness, and executive
              decision-making during high-consequence incidents and major
              events, across the run of global events Los Angeles is hosting
              through 2028.
            </p>

            <div className="btn-row" style={{ marginTop: "2.5rem" }}>
              <a href="#engage" className="btn btn-primary">
                Request a Conversation
              </a>
              <a href="#work" className="btn btn-secondary">
                See the Operating Record →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
