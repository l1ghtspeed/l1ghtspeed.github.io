import React from 'react';
import { Link } from 'react-router-dom';
import essay from '../content/productive-work.json';

export default function Writing() {
  React.useEffect(() => { document.title = 'Writing · Zi Gao'; }, []);
  return <section className="writing-index" aria-label="Writing"><article className="writing-entry">
    <h1><Link to={`/writing/${essay.slug}`}>{essay.title}</Link></h1>
    <p>{essay.summary}</p><time dateTime={essay.dateTime}>{essay.date}</time>
  </article></section>;
}
