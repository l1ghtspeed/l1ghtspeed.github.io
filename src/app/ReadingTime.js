import React from 'react';

export default function ReadingTime({ body, date, dateTime }) {
  const text = body.replace(/<!--[\s\S]*?-->/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');
  const minutes = Math.max(1, Math.ceil(text.split(/\s+/).filter(Boolean).length / 225));
  return <div className="reading-metadata"><time dateTime={dateTime}>{date}</time><span aria-hidden="true">·</span><span>{minutes} min read</span></div>;
}
