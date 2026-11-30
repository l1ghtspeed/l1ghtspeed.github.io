import React from 'react';
import { Link } from 'react-router-dom';
import essay from '../content/productive-work.json';
import ReadingTime from './ReadingTime';

export default function Writing() {
  React.useEffect(() => { document.title = 'Writing · Zi Gao'; }, []);
  return <section className="writing-index" aria-label="Writing"><article className="writing-entry">
    <h1><Link to={`/writing/${essay.slug}`}>{essay.title}</Link></h1>
    <p>{essay.summary}</p><ReadingTime body={essay.body} date={essay.date} dateTime={essay.dateTime} />
  </article></section>;
}
