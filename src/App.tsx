import { useEffect, useState } from "react";
import type { FormEvent } from "react";

type IconKind = "web" | "code" | "flow" | "people" | "link" | "spark";
const services = [
  { n: "01", icon: "web" as IconKind, title: "Websites & digital experiences", copy: "Fast, considered websites and online stores that explain your offer and make the next step clear.", tags: ["Business websites", "E-commerce", "Landing pages"] },
  { n: "02", icon: "code" as IconKind, title: "Custom software & portals", copy: "Purpose-built dashboards, customer portals and internal tools for work that generic software cannot quite fit.", tags: ["Web applications", "Portals", "Admin tools"] },
  { n: "03", icon: "flow" as IconKind, title: "Business automation", copy: "Connect everyday tools, reduce repetitive work and move information to the right place automatically.", tags: ["Workflows", "Notifications", "Integrations"] },
  { n: "04", icon: "people" as IconKind, title: "CRM & customer workflows", copy: "Keep enquiries, customer records and follow-ups organised in workflows your team can actually use.", tags: ["Lead management", "Customer records", "Follow-ups"] },
  { n: "05", icon: "link" as IconKind, title: "API & system integration", copy: "Make your existing services work together through reliable APIs and carefully designed data flows.", tags: ["API development", "Data sync", "Third-party tools"] },
  { n: "06", icon: "spark" as IconKind, title: "AI-enabled solutions", copy: "Use AI where it has a clear job: assist a workflow, organise information or improve access to knowledge.", tags: ["AI assistants", "Document workflows", "Practical AI"] },
];
const steps = [
  ["01", "Understand", "We learn about your goals, people and the friction you want to remove."],
  ["02", "Shape the scope", "We agree the first useful release, assumptions and how success will be reviewed."],
  ["03", "Build & review", "You see progress in clear stages and can give feedback before the next step."],
  ["04", "Launch & improve", "We prepare the release and define sensible support and improvement work."],
];
const faqs = [
  ["What kind of businesses can you work with?", "We can work with startups, local businesses, service providers and growing teams. A good starting point is a clear business problem, the people affected by it and the outcome you want to improve."],
  ["Do you build everything from scratch?", "No. We choose the simplest reliable approach. When an existing platform is a good fit, we prefer using it. Custom development is for requirements that genuinely need it."],
  ["How is a project priced?", "Pricing depends on scope, integrations, content and delivery needs. After an initial discussion, we outline deliverables, assumptions, milestones and an estimate before work begins."],
  ["Can you support a project after launch?", "Yes. Maintenance, updates and ongoing improvements can be agreed as a separate support plan with clear coverage, response windows and limits."],
  ["Does this enquiry form send my details?", "Not yet. This preview does not send or store form details. A verified business contact or secure server-side form endpoint must be connected before public launch."],
];

function Icon({ kind }: { kind: IconKind }) {
  const p = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.65, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  switch (kind) {
    case "web": return <svg {...p}><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 8h18M8 21h8m-4-3v3"/></svg>;
    case "code": return <svg {...p}><rect x="3" y="4" width="18" height="14" rx="2"/><path d="m8 10-2 2 2 2m4-4 2 2-2 2m4-5h2M8 21h8"/></svg>;
    case "flow": return <svg {...p}><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><path d="M10 6.5h4M17.5 10v4M6.5 10v7h7.5"/></svg>;
    case "people": return <svg {...p}><circle cx="9" cy="8" r="3.5"/><path d="M2.8 20v-1.5a4.5 4.5 0 0 1 4.5-4.5h3.4a4.5 4.5 0 0 1 4.5 4.5V20M16 5.2a3.3 3.3 0 0 1 0 6.3M17.2 14.2a4.2 4.2 0 0 1 4 4.2V20"/></svg>;
    case "link": return <svg {...p}><path d="M8 7V4m8 16v-3M4 8h4v4H4zM16 4h4v4h-4zM8 10h4a4 4 0 0 1 4 4v2m-4 2h8"/></svg>;
    case "spark": return <svg {...p}><path d="m12 2.8 2 6.1 6.2 2-6.2 2-2 6.2-2-6.2-6.2-2 6.2-2 2-6.1Z"/><path d="m19 15.5.8 2.2 2.2.8-2.2.8L19 21.5l-.8-2.2-2.2-.8 2.2-.8.8-2.2Z"/></svg>;
  }
}
function Arrow() { return <span className="arrow-mark" aria-hidden="true">↗</span>; }

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState(false);

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(".reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: .12, rootMargin: "0px 0px -28px 0px" });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(true);
    event.currentTarget.reset();
  }
  function closeMenu() { setMenuOpen(false); }

  return (
    <main id="top">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="nav-shell container">
          <a className="brand" href="#top" aria-label="Pravix Tech home" onClick={closeMenu}>
            <img className="brand-symbol" src="/assets/logo.png" alt="" width="44" height="44" />
            <span className="brand-name">Pravix <b>Tech</b></span>
          </a>
          <button className={menuOpen ? "menu-toggle is-open" : "menu-toggle"} type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((v) => !v)}><span/><span/></button>
          <nav id="primary-navigation" className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Primary navigation">
            <a href="#capabilities" onClick={closeMenu}>Capabilities</a><a href="#workflows" onClick={closeMenu}>What we build</a><a href="#approach" onClick={closeMenu}>Our approach</a><a href="#faq" onClick={closeMenu}>FAQs</a><a className="nav-cta" href="#contact" onClick={closeMenu}>Start a project <Arrow/></a>
          </nav>
        </div>
      </header>

      <div id="main-content">
        <section className="hero container" aria-labelledby="hero-title">
          <div className="hero-copy-block reveal">
            <div className="eyebrow"><i/> INDEPENDENT TECHNOLOGY STUDIO</div>
            <h1 id="hero-title">Digital systems<br/><span>that work better.</span></h1>
            <p className="hero-lede">Pravix Tech designs and builds thoughtful websites, custom software and connected workflows for businesses ready to work smarter.</p>
            <div className="hero-actions"><a className="button button-dark" href="#contact">Start a conversation <Arrow/></a><a className="button button-quiet" href="#capabilities">Explore our services <span>↓</span></a></div>
            <div className="hero-proof"><span><i/> Clear scope</span><span><i/> Thoughtful engineering</span><span><i/> Support beyond launch</span></div>
          </div>
          <div className="hero-visual reveal" aria-label="Illustrative preview of a connected business workflow">
            <div className="workspace-preview">
              <div className="preview-topbar">
                <div className="preview-brand"><img src="/assets/logo.png" alt="Pravix Tech P and V logo" width="34" height="34"/><span>PRAVIX <b>TECH</b></span></div>
                <span className="preview-kicker">DIGITAL WORKSPACE <i/></span>
              </div>
              <div className="preview-heading">
                <span className="preview-overline">DESIGNED AROUND YOUR BUSINESS</span>
                <h2>One connected view<br/><em>of the work that matters.</em></h2>
                <p>A considered system brings customer experiences and everyday operations together.</p>
              </div>
              <div className="preview-flow" aria-label="Example flow from website enquiry to team follow-up">
                <div className="preview-step">
                  <span className="step-index">01</span><span className="step-icon"><Icon kind="web"/></span>
                  <b>Website</b><small>Capture an enquiry</small>
                </div>
                <span className="preview-connector"><i/></span>
                <div className="preview-step">
                  <span className="step-index">02</span><span className="step-icon step-icon-cyan"><Icon kind="people"/></span>
                  <b>Customer record</b><small>Keep details together</small>
                </div>
                <span className="preview-connector"><i/></span>
                <div className="preview-step">
                  <span className="step-index">03</span><span className="step-icon step-icon-violet"><Icon kind="flow"/></span>
                  <b>Team follow-up</b><small>Make the next step clear</small>
                </div>
              </div>
              <div className="preview-bottom">
                <span><img src="/assets/logo-animated.png" alt="" width="30" height="30"/> <b>Built with purpose.</b></span>
                <small>ILLUSTRATIVE WORKFLOW · NOT A LIVE PRODUCT</small>
              </div>
            </div>
            <span className="preview-side-note">DESIGN <i/> BUILD <i/> CONNECT</span>
          </div>
        </section>

        <section className="ticker" aria-label="Core capabilities"><div className="container ticker-inner"><span>WHAT WE BRING TOGETHER</span><b>Web experiences</b><i/><b>Custom software</b><i/><b>Business automation</b><i/><b>Connected systems</b></div></section>

        <section className="section container" id="capabilities">
          <div className="section-heading reveal"><div><div className="eyebrow"><i/> OUR CAPABILITIES</div><h2>Good technology<br/><span>starts with good thinking.</span></h2></div><p>From customer-facing experiences to the systems behind them, we bring design and engineering together around a useful outcome.</p></div>
          <div className="service-grid">{services.map((item) => <article className="service-card reveal" key={item.n}><div className="service-top"><small>{item.n} / CAPABILITY</small><span className="service-icon"><Icon kind={item.icon}/></span></div><h3>{item.title}</h3><p>{item.copy}</p><div className="service-tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></article>)}</div>
        </section>

        <section className="workflow-section" id="workflows">
          <div className="container workflow-layout">
            <div className="workflow-copy reveal"><div className="eyebrow eyebrow-light"><i/> FROM FRAGMENTED TO CONNECTED</div><h2>Make the pieces<br/><span>work together.</span></h2><p>A website, a customer record and a team notification should not feel like three disconnected tasks. We look at the full journey and build the right connections.</p><a className="button button-light" href="#contact">Explore a solution <Arrow/></a><small className="workflow-note">Illustrative workflow — shaped around each project.</small></div>
            <div className="workflow-visual reveal" aria-label="Illustration of a connected customer workflow">
              <div className="workflow-window"><div className="window-bar"><span className="window-dots"><i/><i/><i/></span><span>WORKFLOW / OVERVIEW</span><b>CONNECTED</b></div>
                <div className="window-body"><aside className="window-sidebar"><i/><i/><i/><i/></aside><div className="window-main"><div className="window-heading"><span><small>WORKSPACE</small><b>Customer journey</b></span><em>All stages⌄</em></div>
                  <div className="journey-grid"><div className="journey-node"><span className="node-icon"><Icon kind="web"/></span><small>01 / CAPTURE</small><b>Website enquiry</b><em>New request</em></div><span className="journey-link"/><div className="journey-node"><span className="node-icon cyan"><Icon kind="people"/></span><small>02 / ORGANISE</small><b>Customer record</b><em>Details together</em></div><span className="journey-link"/><div className="journey-node"><span className="node-icon purple"><Icon kind="flow"/></span><small>03 / FOLLOW UP</small><b>Team action</b><em>Next step visible</em></div></div>
                  <div className="window-bottom"><span><i/> One considered flow</span><span>Designed around your process <b>↗</b></span></div>
                </div></div></div>
              <div className="workflow-float workflow-float-top"><b>✓</b><span><strong>Less friction</strong><small>Clearer hand-offs</small></span></div>
              <div className="workflow-float workflow-float-bottom"><b>⌁</b><span><strong>Connected tools</strong><small>Useful information, in context</small></span></div>
            </div>
          </div>
        </section>

        <section className="section container scenario-section">
          <div className="section-heading reveal"><div><div className="eyebrow"><i/> WHERE WE CAN HELP</div><h2>Start with the<br/><span>business challenge.</span></h2></div><p>Every business works differently. These examples show the outcomes that a well-designed digital system can support.</p></div>
          <div className="scenario-grid">
            <article className="scenario-card reveal"><small>01 / CUSTOMER EXPERIENCE</small><h3>Give every visitor a clear next step.</h3><p>Bring your story, services and enquiry journey together in a website that feels simple to use.</p><ul><li>✓ Responsive pages</li><li>✓ Useful forms</li><li>✓ Clear calls to action</li></ul><a href="#contact">Discuss this <Arrow/></a></article>
            <article className="scenario-card reveal"><small>02 / CONNECTED OPERATIONS</small><h3>Make everyday work flow better.</h3><p>Connect booking requests, records and internal tasks so people can see what needs attention.</p><ul><li>✓ Shared workflows</li><li>✓ Role-based access</li><li>✓ Useful notifications</li></ul><a href="#contact">Discuss this <Arrow/></a></article>
            <article className="scenario-card reveal"><small>03 / CUSTOMER FOLLOW-UP</small><h3>Keep conversations from getting lost.</h3><p>Capture enquiries and make the next action visible, from the first message through follow-up.</p><ul><li>✓ Lead capture</li><li>✓ Follow-up status</li><li>✓ Team visibility</li></ul><a href="#contact">Discuss this <Arrow/></a></article>
          </div>
        </section>

        <section className="approach-section" id="approach"><div className="container approach-layout">
          <div className="approach-copy reveal"><div className="eyebrow"><i/> A CLEAR PROCESS</div><h2>Thoughtful from<br/><span>first call to launch.</span></h2><p>Good delivery is more than writing code. It is agreeing on the right problem, keeping decisions clear and making progress visible.</p><a className="text-link" href="#contact">Tell us what you are building <Arrow/></a></div>
          <div className="process-list">{steps.map((step) => <article className="process-step reveal" key={step[0]}><b>{step[0]}</b><span><strong>{step[1]}</strong><small>{step[2]}</small></span><i>↗</i></article>)}</div>
        </div></section>

        <section className="principles-strip"><div className="container principles-grid"><article className="principle reveal"><b>01</b><span><strong>Clarity before code</strong><small>Agree the problem, scope and priorities before building.</small></span></article><article className="principle reveal"><b>02</b><span><strong>Security in the details</strong><small>Think about access, data and safe defaults from the start.</small></span></article><article className="principle reveal"><b>03</b><span><strong>Built to be maintained</strong><small>Prefer understandable systems that can evolve with the work.</small></span></article></div></section>

        <section className="section container faq-section" id="faq"><div className="faq-intro reveal"><div className="eyebrow"><i/> QUESTIONS, ANSWERED</div><h2>Before we<br/><span>get started.</span></h2><p>A few useful details about how projects are planned and delivered.</p></div>
          <div className="faq-list reveal">{faqs.map((faq, i) => <details className="faq-item" key={faq[0]}><summary><small>0{i + 1}</small><b>{faq[0]}</b><i>+</i></summary><p>{faq[1]}</p></details>)}</div>
        </section>

        <section className="contact-section" id="contact"><div className="container contact-layout">
          <div className="contact-copy reveal"><div className="eyebrow eyebrow-light"><i/> HAVE A PROJECT IN MIND?</div><h2>Let us make it<br/><span>work better.</span></h2><p>Tell us what you want to improve, build or connect. A useful first conversation starts with the problem, not a pre-written package.</p><div className="contact-promise"><b>✳</b><span><strong>A considered first step</strong><small>Clear questions. Honest scope. No pressure.</small></span></div></div>
          <form className="contact-form reveal" onSubmit={handleSubmit}><div className="form-heading"><b>PROJECT ENQUIRY</b><small>LET'S TALK ↗</small></div><div className="form-grid">
            <label>Your name<input name="name" autoComplete="name" placeholder="How should we address you?" required/></label>
            <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@company.com" required/></label>
            <label>What do you need?<select name="service" defaultValue=""><option value="" disabled>Select a service</option><option>Website or online store</option><option>Custom software or portal</option><option>Business automation</option><option>CRM or customer workflow</option><option>API or system integration</option><option>AI-enabled solution</option><option>Not sure yet</option></select></label>
            <label>Indicative budget<select name="budget" defaultValue="To be discussed"><option>To be discussed</option><option>Under ₹10,000</option><option>₹10,000–₹25,000</option><option>₹25,000–₹50,000</option><option>₹50,000–₹1 lakh</option><option>₹1 lakh+</option></select></label>
            <label className="field-wide">A little about the project<textarea name="details" rows={4} placeholder="What are you trying to make easier or possible?"/></label>
          </div><button className="button button-submit" type="submit">Prepare enquiry <Arrow/></button><p className="form-disclaimer">Preview form only. Your details are not sent or stored by this page.</p>{notice && <p className="form-status" role="status">Thanks. A verified contact method or secure form endpoint must be connected before launch. No information was sent or saved.</p>}</form>
        </div></section>
      </div>

      <footer className="site-footer"><div className="container footer-main"><div className="footer-brand-block"><a className="brand brand-footer" href="#top"><img className="brand-symbol" src="/assets/logo.png" alt="" width="42" height="42"/><span className="brand-name">Pravix <b>Tech</b></span></a><p>Thoughtful technology for real business needs. Websites, software and connected workflows built with purpose.</p></div><div className="footer-column"><b>EXPLORE</b><a href="#capabilities">Capabilities</a><a href="#workflows">What we build</a><a href="#approach">Our approach</a></div><div className="footer-column"><b>GET STARTED</b><a href="#faq">Frequently asked questions</a><a href="#contact">Project enquiry</a><a href="#top">Back to top ↑</a></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Pravix Tech. All rights reserved.</span><span>Build · Connect · Simplify</span></div></footer>
    </main>
  );
}
