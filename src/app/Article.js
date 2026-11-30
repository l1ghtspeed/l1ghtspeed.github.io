import React from 'react';
import { Link } from 'react-router-dom';
import { marked } from 'marked';
import essay from '../content/productive-work.json';
import ReadingTime from './ReadingTime';

export function EvidenceDiagram() {
  return <figure className="evidence-diagram" aria-labelledby="evidence-diagram-caption">
    <div className="diagram-group"><h3>Before AI-assisted implementation</h3><div className="diagram-track"><span className="phase plan" style={{width:'16%'}}>Plan</span><span className="phase build" style={{width:'44%'}}>Implement</span><span className="phase validate" style={{width:'38%'}}>Validate</span></div></div>
    <div className="diagram-group"><h3>With AI-assisted implementation</h3><div className="diagram-track"><span className="phase plan" style={{width:'16%'}}>Plan</span><span className="phase build" style={{width:'16%'}}>Build</span><span className="phase validate" style={{width:'38%'}}>Validate</span></div><div className="time-bracket ship-bracket">Time to ship</div><div className="time-bracket evidence-bracket">Time to evidence</div></div>
    <div className="diagram-group"><h3>The opportunity</h3><div className="diagram-track"><span className="phase plan" style={{width:'12%'}}>Plan</span><span className="phase build" style={{width:'14%'}}>Build</span><span className="phase validate" style={{width:'20%'}}>Validate</span><span className="phase build" style={{width:'14%'}}>Build</span><span className="phase validate" style={{width:'20%'}}>Validate</span></div></div>
    <figcaption id="evidence-diagram-caption">Shorten the feedback loop, not just the implementation step. Conceptual illustration; not measured data.</figcaption>
  </figure>;
}

export default function Article() {
  React.useEffect(() => { document.title = `${essay.title} · Zi Gao`; window.scrollTo(0, 0); }, []);
  const [before, after] = essay.body.split('<!-- time-to-evidence-diagram -->');
  return <article className="essay-page" aria-labelledby="essay-title">
    <Link className="back-to-writing" to="/">All writing</Link>
    <header className="essay-header"><h1 id="essay-title">{essay.title}</h1><ReadingTime body={essay.body} date={essay.date} dateTime={essay.dateTime} /></header>
    <div className="essay-content" dangerouslySetInnerHTML={{ __html: marked.parse(before) }} />
    <EvidenceDiagram />
    <div className="essay-content" dangerouslySetInnerHTML={{ __html: marked.parse(after) }} />
  </article>;
}
