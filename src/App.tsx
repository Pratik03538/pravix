import { useState } from "react";
import type { FormEvent } from "react";

const services = [
  { number: "01", title: "Web Development", description: "Fast, responsive websites built around your business." },
  { number: "02", title: "Business Automation", description: "Reduce repetitive work with practical automations." },
  { number: "03", title: "Custom Software", description: "Purpose-built tools for real operational needs." },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent("Project enquiry — Pravix Tech");
    const body = encodeURIComponent(`Please contact me at: ${email}\n\nI would like to discuss a project.`);
    window.location.href = `mailto:hello@pravix.tech?subject=${subject}&body=${body}`;
  }

  return (
    <main>
      <nav className="nav container">
        <a className="brand" href="#" aria-label="Pravix Tech home"><span className="brand-mark">P</span> pravix<span className="brand-dot">.</span>tech</a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>☰</button>
        <div className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Start a project ↗</a>
        </div>
      </nav>

      <section className="hero container">
        <div className="eyebrow"><span className="pulse" /> INDEPENDENT TECHNOLOGY STUDIO</div>
        <h1>Build smarter.<br /><span>Move faster.</span></h1>
        <p className="hero-copy">Pravix Tech helps ambitious businesses turn ideas into useful digital products, modern websites and efficient workflows.</p>
        <div className="hero-actions">
          <a className="button primary" href="#contact">Discuss your project <span>↗</span></a>
          <a className="button secondary" href="#services">Explore services</a>
        </div>
        <div className="hero-note"><span>✳</span> Thoughtful technology. Practical outcomes.</div>
        <div className="orb orb-one" /><div className="orb orb-two" />
      </section>

      <section className="services container" id="services">
        <div className="section-heading"><div><div className="eyebrow">WHAT WE DO</div><h2>Technology that<br />gets work moving.</h2></div><p>From your first online presence to better business operations, start with the problem worth solving.</p></div>
        <div className="service-grid">
          {services.map((service) => <article className="service-card" key={service.number}><span className="service-number">{service.number}</span><h3>{service.title}</h3><p>{service.description}</p><span className="service-arrow">↗</span></article>)}
        </div>
      </section>

      <section className="about container" id="about">
        <div className="about-panel"><div className="eyebrow">THE PRAVIX APPROACH</div><h2>Less complexity.<br /><span>More momentum.</span></h2><p>We believe good technology should make things clearer, simpler and more useful. Every project starts with understanding what you need to achieve.</p><a href="#contact" className="text-link">Tell us what you're building ↗</a></div>
        <div className="about-aside"><div className="stat"><strong>01</strong><span>Understand the goal</span></div><div className="stat"><strong>02</strong><span>Build the right solution</span></div><div className="stat"><strong>03</strong><span>Improve with feedback</span></div></div>
      </section>

      <section className="contact container" id="contact">
        <div><div className="eyebrow">HAVE A PROJECT IN MIND?</div><h2>Let's make it<br /><span>practical.</span></h2><p>Share your email to start a conversation.</p></div>
        <form className="contact-form" onSubmit={handleSubmit}><label htmlFor="email">Your email address</label><div className="input-row"><input id="email" type="email" placeholder="you@company.com" value={email} onChange={(event) => setEmail(event.target.value)} required /><button type="submit" aria-label="Send enquiry">↗</button></div><small>This demo opens your email app. No data is stored.</small></form>
      </section>

      <footer className="footer container"><a className="brand" href="#"><span className="brand-mark">P</span> pravix<span className="brand-dot">.</span>tech</a><span>© {new Date().getFullYear()} Pravix Tech. Technology that gets work moving.</span><a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Back to top ↑</a></footer>
    </main>
  );
}
