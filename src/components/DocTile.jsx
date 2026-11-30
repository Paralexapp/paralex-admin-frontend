import { useState } from 'react';
import { PiArrowSquareOut, PiFileText } from 'react-icons/pi';

const box = 'aspect-[4/3] w-full rounded-xl ring-1 ring-stone-200';

/**
 * One uploaded document. Images show as a picture and PDFs as a page preview. Files whose type
 * can't be told from the link (or that won't preview) show a tile that opens the file.
 * Every tile has an "Open full size" link.
 */
export default function DocTile({ label, url }) {
  const ok = typeof url === 'string' && /^https:/i.test(url);
  const path = ok ? decodeURIComponent(url.split('?')[0]).toLowerCase() : '';
  const looksPdf = /\.pdf$/.test(path);
  const looksOther = /\.(docx?|xlsx?|pptx?|txt|rtf)$/.test(path);
  const [imageFailed, setImageFailed] = useState(false);

  const fileTile = (text) => (
    <a href={url} target="_blank" rel="noopener noreferrer"
      className={`${box} flex flex-col items-center justify-center gap-2 bg-stone-50 text-sm font-medium text-brand-800 hover:bg-stone-100`}>
      <PiFileText className="size-8 text-stone-400" />
      {text}
    </a>
  );

  let body;
  if (!ok) {
    body = <div className={`${box} flex items-center justify-center bg-stone-50 text-sm text-stone-400`}>Not uploaded</div>;
  } else if (looksPdf) {
    // Shows the first page where the browser can; otherwise falls back to a link.
    body = (
      <object data={`${url}#toolbar=0&view=FitH`} type="application/pdf" className={`${box} bg-stone-50`}>
        {fileTile('Open PDF')}
      </object>
    );
  } else if (looksOther || imageFailed) {
    body = fileTile('Open document');
  } else {
    body = (
      <a href={url} target="_blank" rel="noopener noreferrer">
        <img src={url} alt={label} loading="lazy" onError={() => setImageFailed(true)}
          className={`${box} object-cover hover:opacity-90`} />
      </a>
    );
  }

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className="text-sm font-medium text-stone-700">{label}</p>
        {ok && (
          <a href={url} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-brand-700 hover:underline">
            Open full size <PiArrowSquareOut className="size-3" />
          </a>
        )}
      </div>
      {body}
    </div>
  );
}
