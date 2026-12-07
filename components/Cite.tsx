import { SOURCES } from '@/lib/sources';

/** Superscript citation linking to the numbered entry on the Sources page. */
export function Cite({ ids }: { ids: string | string[] }) {
  const list = Array.isArray(ids) ? ids : [ids];
  return (
    <sup className="cite">
      [
      {list.map((id, i) => {
        const n = SOURCES.findIndex((s) => s.id === id) + 1;
        const s = SOURCES[n - 1];
        return (
          <span key={id}>
            {i > 0 && ', '}
            <a href={`/methodology/#${id}`} title={s ? `${s.cite}: ${s.title}` : id}>
              {n || '?'}
            </a>
          </span>
        );
      })}
      ]
    </sup>
  );
}
