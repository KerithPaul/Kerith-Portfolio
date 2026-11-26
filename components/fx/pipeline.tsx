import { Fragment, type CSSProperties } from 'react';
import type { Stage } from '@/lib/site';

/** Animated architecture diagram: stages connected by edges with packets flowing through. */
export function Pipeline({ stages, title }: { stages: Stage[]; title?: string }) {
  return (
    <figure className="pipe" aria-label={title ?? 'System architecture'}>
      <div className="pipe__flow">
        {stages.map((s, i) => (
          <Fragment key={s.label}>
            <div className="pipe__node" style={{ '--i': i } as CSSProperties}>
              <span className="pipe__idx">{String(i + 1).padStart(2, '0')}</span>
              <strong className="pipe__label">{s.label}</strong>
              <ul>
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
            {i < stages.length - 1 && (
              <div className="pipe__edge" style={{ '--i': i } as CSSProperties} aria-hidden="true">
                <span className="pipe__packet" />
              </div>
            )}
          </Fragment>
        ))}
      </div>
      {title && <figcaption className="pipe__caption">{title}</figcaption>}
    </figure>
  );
}
