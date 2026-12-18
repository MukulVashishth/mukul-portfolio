import { ThemeToggle } from './theme-toggle';
import { emailLink, linkedInUrl, resumePath } from './site';

export function SiteHeader() {
  return (
    <header className="site">
      <div className="wrap">
        <a className="brand" href="#top" aria-label="Mukul Vashishth, home">Mukul Vashishth</a>
        <div className="nav-right">
          <nav aria-label="Primary">
            <ul>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <div className="wrap hero" id="top">
      <div>
        <p className="mono reveal">Senior Frontend Engineer · Gurugram, India</p>
        <h1 className="reveal" data-reveal-delay=".08s">I build web and mobile products that <em>hold up</em> in production.</h1>
        <p className="lead reveal" data-reveal-delay=".16s">5+ years building production apps in React, Next.js and TypeScript, now shipping React Native apps on iOS and Android. Frontend architecture, design systems and performance are where I do my best work.</p>
        <p className="note reveal" data-reveal-delay=".22s">Currently a Senior Engineer at Hughes Systique, building web and mobile products for a global travel and hospitality client.</p>
        <div className="btns reveal" data-reveal-delay=".28s">
          <a className="btn primary" href={resumePath} download>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12m0 0l-5-5m5 5l5-5M4 21h16"/></svg>
            Download résumé
          </a>
          <a className="btn" href={emailLink}>Email me</a>
          <a className="btn" href={linkedInUrl} target="_blank" rel="noopener">LinkedIn <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <div className="portrait-col reveal" data-reveal-delay=".2s">
        <aside className="glance" aria-label="At a glance">
          <p className="mono">At a glance</p>
          <dl>
            <div><dt>Role</dt><dd>Senior Engineer, Hughes Systique</dd></div>
            <div><dt>Focus</dt><dd>Frontend architecture across web and mobile</dd></div>
            <div><dt>Strengths</dt><dd><ul className="str">
              <li>Architecture and migrations (micro-frontends to Next.js)</li>
              <li>End-to-end ownership, from UI to production</li>
              <li>Performance and Core Web Vitals</li>
              <li>Design systems and reusable component libraries</li>
              <li>AI-powered product features</li>
            </ul></dd></div>
            <div><dt>Location</dt><dd>Gurugram, India</dd></div>
          </dl>
        </aside>
      </div>

      <div className="stats reveal" role="list">
        <div role="listitem"><strong>5+</strong><span>years shipping production apps</span></div>
        <div role="listitem"><strong>40%</strong><span>faster UI performance</span></div>
        <div role="listitem"><strong>30%</strong><span>faster authentication</span></div>
        <div role="listitem"><strong>35%</strong><span>better app responsiveness</span></div>
      </div>
    </div>
  );
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-h">
      <div className="wrap">
        <div className="contact reveal">
          <h2 id="contact-h">Let&apos;s build something that ships.</h2>
          <p>I&apos;m happy to talk about frontend architecture, performance, React Native or taking a product from idea to production.</p>
          <div className="btns">
            <a className="btn primary" href={emailLink}>mukulvashishth8@gmail.com</a>
            <a className="btn" href={resumePath} download>Download résumé</a>
            <a className="btn" href={linkedInUrl} target="_blank" rel="noopener">LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
