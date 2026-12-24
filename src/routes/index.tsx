import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, FlaskConical, Handshake, Leaf, Mail, Phone } from "lucide-react";
import natureMedLogo from "@/assets/nature-med-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nature Med Pharma | Pharmaceutical Partnerships" },
      {
        name: "description",
        content:
          "Nature Med Pharma welcomes conversations with distributors and buyers about product sourcing and manufacturing opportunities.",
      },
      { property: "og:title", content: "Nature Med Pharma | Pharmaceutical Partnerships" },
      {
        property: "og:description",
        content:
          "Connect with Nature Med Pharma about product sourcing, manufacturing and distributor partnerships.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Nature Med Pharma home">
          <span className="wordmark-symbol" aria-hidden="true"><Leaf size={21} strokeWidth={1.7} /></span>
          <span className="wordmark-copy">
            <span className="wordmark-name">Nature Med</span>
            <span className="wordmark-subtitle">PHARMA</span>
          </span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">Our approach</a>
          <a href="#partnerships">Partnerships</a>
          <a className="nav-contact" href="#contact">Contact <ArrowUpRight size={14} /></a>
        </nav>
      </header>

      <section className="hero-section" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> Pharmaceutical partnerships</p>
          <h1>Better connections<br />for a <em>healthier</em> world.</h1>
          <p className="hero-description">
            Nature Med Pharma welcomes distributor and buyer conversations about product sourcing and manufacturing opportunities.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#contact">Talk with our team <ArrowUpRight size={17} /></a>
            <a className="text-link" href="#about">Get to know us <ArrowDown size={15} /></a>
          </div>
          <div className="hero-note">
            <span className="note-mark"><Leaf size={15} /></span>
            <span>Nature-led perspective. Healthcare-focused partnerships.</span>
          </div>
        </div>

        <div className="hero-art" aria-label="Nature Med Pharma brand mark">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <span className="art-spark spark-one" />
          <span className="art-spark spark-two" />
          <div className="art-caption caption-top"><span>01</span> A thoughtful approach</div>
          <div className="logo-card">
            <div className="logo-card-topline"><span /> Nature Med Pharma</div>
            <img
              className="hero-logo"
              src={natureMedLogo.url}
              alt="Nature Med Pharma logo"
              fetchPriority="high"
            />
            <div className="logo-card-bottomline">Nature <span>·</span> Medicine <span>·</span> Partnership</div>
          </div>
          <div className="art-caption caption-bottom"><span className="caption-dot" /> Building meaningful connections</div>
        </div>
      </section>

      <div className="focus-strip" aria-label="Areas of conversation">
        <span className="focus-label">A place to start</span>
        <span className="focus-item"><span className="focus-number">01</span> Product sourcing</span>
        <span className="focus-item"><span className="focus-number">02</span> Manufacturing</span>
        <span className="focus-item"><span className="focus-number">03</span> Distributor relationships</span>
      </div>

      <section className="about-section" id="about">
        <div className="section-index"><span>01</span><span className="index-rule" /> Our approach</div>
        <div className="about-grid">
          <h2>A good partnership<br />starts with <em>a conversation.</em></h2>
          <div className="about-copy">
            <p>
              Clear communication is a good place to begin. We welcome conversations with distributors and buyers exploring pharmaceutical sourcing and manufacturing possibilities.
            </p>
            <a className="text-link text-link-dark" href="#contact">Connect with Nature Med Pharma <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="partnership-section" id="partnerships">
        <div className="partnership-heading">
          <div>
            <div className="section-index"><span>02</span><span className="index-rule" /> Areas of conversation</div>
            <h2>Let’s explore<br /><em>what’s possible.</em></h2>
          </div>
          <p>Every business has different needs. Start with the conversation that fits yours.</p>
        </div>

        <div className="partnership-cards">
          <article className="partnership-card">
            <div className="card-icon"><Leaf size={21} strokeWidth={1.6} /></div>
            <span className="card-index">01 / SOURCING</span>
            <h3>Product sourcing</h3>
            <p>Discuss your product requirements and explore potential sourcing opportunities.</p>
            <a href="mailto:lokeshsomineni@gail.com?subject=Product%20sourcing%20enquiry" aria-label="Email about product sourcing"><ArrowUpRight size={19} /></a>
          </article>
          <article className="partnership-card">
            <div className="card-icon"><FlaskConical size={21} strokeWidth={1.6} /></div>
            <span className="card-index">02 / MANUFACTURING</span>
            <h3>Manufacturing</h3>
            <p>Open a discussion about manufacturing needs and possible business fit.</p>
            <a href="mailto:lokeshsomineni@gail.com?subject=Manufacturing%20discussion" aria-label="Email about manufacturing"><ArrowUpRight size={19} /></a>
          </article>
          <article className="partnership-card">
            <div className="card-icon"><Handshake size={21} strokeWidth={1.6} /></div>
            <span className="card-index">03 / DISTRIBUTION</span>
            <h3>Distribution</h3>
            <p>Connect with us to begin a conversation about distributor relationships.</p>
            <a href="mailto:lokeshsomineni@gail.com?subject=Distribution%20partnership" aria-label="Email about distribution"><ArrowUpRight size={19} /></a>
          </article>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-orb" aria-hidden="true"><Leaf size={180} strokeWidth={0.65} /></div>
        <div className="contact-intro">
          <div className="section-index section-index-light"><span>03</span><span className="index-rule" /> Get in touch</div>
          <h2>Let’s start with<br /><em>a conversation.</em></h2>
          <p>Reach out directly. We’d be glad to hear from you.</p>
        </div>
        <div className="contact-details">
          <a className="contact-detail" href="tel:9036047478">
            <span className="contact-icon"><Phone size={19} strokeWidth={1.7} /></span>
            <span><small>Call us</small><strong>9036047478</strong></span>
            <ArrowUpRight className="contact-arrow" size={18} />
          </a>
          <a className="contact-detail" href="mailto:lokeshsomineni@gail.com">
            <span className="contact-icon"><Mail size={19} strokeWidth={1.7} /></span>
            <span><small>Email us</small><strong>lokeshsomineni@gail.com</strong></span>
            <ArrowUpRight className="contact-arrow" size={18} />
          </a>
          <span className="contact-note">For sourcing, manufacturing and distributor discussions.</span>
        </div>
      </section>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#home" aria-label="Nature Med Pharma, back to top">
          <span className="wordmark-symbol" aria-hidden="true"><Leaf size={19} strokeWidth={1.7} /></span>
          <span className="wordmark-copy">
            <span className="wordmark-name">Nature Med</span>
            <span className="wordmark-subtitle">PHARMA</span>
          </span>
        </a>
        <span className="footer-note">Nature-led perspective. Healthcare-focused partnerships.</span>
        <a className="back-to-top" href="#home">Back to top <ArrowUpRight size={14} /></a>
      </footer>
    </main>
  );
}
