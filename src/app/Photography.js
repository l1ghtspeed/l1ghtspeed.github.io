import React from 'react';
import photos from '../content/photographs.json';

export const photographs = photos;

function columnCount() {
  if (window.matchMedia('(max-width: 28rem)').matches) return 1;
  if (window.matchMedia('(max-width: 55rem)').matches) return 2;
  return 3;
}

export default function Photography() {
  const [count, setCount] = React.useState(3);
  React.useEffect(() => {
    document.title = 'Photography · Zi Gao';
    const resize = () => setCount(columnCount());
    resize(); window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);
  // Keep the light-to-dark sequence, placing each image into the shortest column.
  // Separate tonal sections would leave empty space beneath shorter columns.
  const columns = Array.from({ length: count }, () => []);
  const heights = Array(count).fill(0);
  photographs.forEach((photo, index) => {
    const column = heights.indexOf(Math.min(...heights));
    columns[column].push({ ...photo, index });
    heights[column] += photo.height / photo.width + 0.05;
  });
  return <section className="photo-gallery" aria-label="Photography gallery" style={{ '--gallery-columns': count }}>
    {columns.map((column, index) => <div className="photo-column" key={index}>
      {column.map(photo => <img key={photo.src} src={`${process.env.PUBLIC_URL}${photo.src}`}
        srcSet={photo.srcSet.split(', ').map(source => `${process.env.PUBLIC_URL}${source}`).join(', ')}
        sizes="(max-width: 28rem) calc(100vw - 3rem), (max-width: 40rem) calc((100vw - 4rem) / 2), (max-width: 48.5rem) calc((100vw - 7rem) / 2), (max-width: 55rem) 20.75rem, (max-width: 58.5rem) calc((100vw - 8rem) / 3), 16.833rem"
        alt={photo.alt} width={photo.width} height={photo.height}
        loading={photo.index < 3 ? 'eager' : 'lazy'} decoding="async" />)}
    </div>)}
  </section>;
}
