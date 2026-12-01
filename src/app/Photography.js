import React from 'react';
import photos from '../content/photographs.json';

export const photographs = photos;

function columnCount() {
  if (window.matchMedia('(max-width: 28rem)').matches) return 1;
  if (window.matchMedia('(max-width: 55rem)').matches) return 2;
  return 3;
}

export default function Photography() {
  const galleryRef = React.useRef(null);
  const [galleryWidth, setGalleryWidth] = React.useState(840);
  const [count, setCount] = React.useState(3);
  React.useEffect(() => {
    document.title = 'Photography · Zi Gao';
    const resize = () => setCount(columnCount());
    resize(); window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);
  React.useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setGalleryWidth(entry.contentRect.width));
    observer.observe(galleryRef.current);
    return () => observer.disconnect();
  }, []);
  // Keep the light-to-dark sequence, placing each image into the shortest column.
  // Separate tonal sections would leave empty space beneath shorter columns.
  const columns = Array.from({ length: count }, () => []);
  const heights = Array(count).fill(0);
  photographs.forEach((photo, index) => {
    const column = heights.indexOf(Math.min(...heights));
    columns[column].push({ ...photo, index });
    const imageWidth = (galleryWidth - (count - 1) * 16) / count;
    heights[column] += imageWidth * photo.height / photo.width + (photo.camera ? 64 : 22) + (photo.metadataEstimated && imageWidth < 250 ? 20 : 0) + 16;
  });
  return <section ref={galleryRef} className="photo-gallery" aria-label="Photography gallery" style={{ '--gallery-columns': count }}>
    {columns.map((column, index) => <div className="photo-column" key={index}>
      {column.map(photo => <figure className="photo-print" key={photo.src}><img src={`${process.env.PUBLIC_URL}${photo.src}`}
        srcSet={photo.srcSet.split(', ').map(source => `${process.env.PUBLIC_URL}${source}`).join(', ')}
        sizes="(max-width: 28rem) calc(100vw - 3rem), (max-width: 40rem) calc((100vw - 4rem) / 2), (max-width: 48.5rem) calc((100vw - 7rem) / 2), (max-width: 55rem) 20.75rem, (max-width: 58.5rem) calc((100vw - 8rem) / 3), 16.833rem"
        alt={photo.alt} width={photo.width} height={photo.height}
        loading={photo.index < 3 ? 'eager' : 'lazy'} decoding="async" />
        {photo.camera ? <figcaption><span className="photo-camera">{photo.camera} · {photo.focalLength}{photo.metadataEstimated && <span aria-label="estimated camera settings"> · est.</span>}</span><span className="photo-exposure">{photo.exposure}</span></figcaption> : <div className="photo-caption-empty" aria-hidden="true" />}
      </figure>)}
    </div>)}
  </section>;
}
