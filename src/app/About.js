import React from 'react';
import { teamWork } from './aboutContent';
import { Link } from 'react-router-dom';

export default function About() {
  React.useEffect(() => { document.title = 'About · Zi Gao'; }, []);
  return <article className="about-page" aria-label="About Zi Gao">
    <div className="about-intro"><p>I'm a software engineer interested in building intelligent systems that work in the real world. I enjoy working at the intersection of research, engineering, and product—turning promising ideas into things people actually use.</p><p>Currently, I lead the Agent Platform team at Netic. Previously, I worked on large-scale infrastructure at Databricks and co-founded Belay.</p></div>
    <section className="experience" aria-labelledby="experience-title"><h2 className="section-label" id="experience-title">Experience</h2><div className="experience-list">
      <section className="experience-entry current-role" aria-labelledby="netic-title"><div className="role-heading"><h3 id="netic-title">Netic</h3><span className="tenure">2025–present</span></div><p className="role-label">Founding Engineer &amp; Technical Lead</p>
        <p>At Netic, I lead the Agent Platform team across voice, text, and email, driving applied research, engineering, and operations toward industry-leading conversational agent performance.</p><p>Our work spans agent architecture, model post-training, inference, and evaluation, alongside the production infrastructure that powers our agents.</p>
        <div className="team-work" aria-labelledby="team-work-title"><h4 id="team-work-title">Work from the team</h4><ul>{teamWork.map(post => <li key={post.href}><a className="external-link" href={post.href}>{post.title}<span className="external-mark" aria-hidden="true">↗</span><span className="sr-only"> (external site)</span></a><p className="publication-context">{post.description}</p></li>)}</ul></div>
      </section>
      <section className="experience-entry" aria-labelledby="databricks-title"><div className="role-heading"><h3 id="databricks-title">Databricks</h3><span className="tenure">2022–2025</span></div><p className="role-label">Software Engineer</p><p>At Databricks, I worked on observability infrastructure spanning logging, metrics, and data pipelines processing petabytes of data daily. I led an 18-month initiative to migrate all log sources within the company to Protobuf-based structured logging across control-plane services and data-plane runtimes.</p></section>
      <section className="experience-entry" aria-labelledby="belay-title"><div className="role-heading"><h3 id="belay-title">Belay</h3><span className="tenure">2021–2022</span></div><p className="role-label">Co-founder, Product</p><p>I co-founded Belay, an income-stabilization service for rideshare drivers. It didn’t work out, but I learned a lot about building a product and the gap between a promising idea and a sustainable business.</p><p className="belay-essay-note">More about the experience in a future essay.</p></section>
    </div></section>
    <section className="resume-section" aria-labelledby="internships-title"><h2 className="section-label" id="internships-title">Internships</h2><ul className="internship-list">{['Robinhood', 'Google', 'Tesla', 'Microsoft', 'Intel'].map(company => <li key={company}>{company}</li>)}</ul></section>
    <section className="resume-section" aria-labelledby="interests-title"><h2 className="section-label" id="interests-title">Interests</h2><div className="interest-copy">
      <p>Outside of work I enjoy punting in poker. I host home games in SF from time to time, <a href="https://www.instagram.com/zi_gaoo/">DM me</a> on Instagram if you want to join the action. Alternatively, <span className="poker-links"><a href="https://github.com/l1ghtspeed">play online against my agent</a>.</span></p>
      <p>I also shoot <Link to="/photography">street photography</Link>.</p>
    </div></section>
  </article>;
}
