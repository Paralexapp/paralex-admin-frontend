/** One uploaded document: an image preview, or a link for a PDF. Opens full size in a new tab. */
export default function DocTile({ label, url }) {
  const ok = typeof url === 'string' && /^https:/i.test(url);
  const isPdf = ok && /\.pdf(\?|$)/i.test(url);
  return (
    <div>
      <p className="mb-2 text-sm font-medium text-stone-700">{label}</p>
      {!ok ? (
        <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-stone-50 text-sm text-stone-400 ring-1 ring-stone-200">
          Not uploaded
        </div>
      ) : isPdf ? (
        <a href={url} target="_blank" rel="noopener noreferrer"
          className="flex aspect-[4/3] items-center justify-center rounded-xl bg-stone-50 text-sm font-medium text-brand-800 ring-1 ring-stone-200 hover:bg-stone-100">
          Open PDF
        </a>
      ) : (
        <a href={url} target="_blank" rel="noopener noreferrer">
          <img src={url} alt={label} loading="lazy"
            className="aspect-[4/3] w-full rounded-xl object-cover ring-1 ring-stone-200 hover:opacity-90" />
        </a>
      )}
    </div>
  );
}
