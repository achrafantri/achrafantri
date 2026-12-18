import { useState, type CSSProperties } from 'react'

interface Props {
  layers: { t: string; d: string }[]
  hint: string
}

/** Exploded isometric view of the research pipeline, built with CSS 3D transforms. */
export default function ResearchStack({ layers, hint }: Props) {
  const [active, setActive] = useState(-1)
  const [pinned, setPinned] = useState(-1)
  const current = active !== -1 ? active : pinned

  return (
    <div className="stack">
      <div className="stack-view" onPointerLeave={() => setActive(-1)}>
        <div className="stack-scene" aria-hidden="true">
          {layers.map((_, i) => {
            const lift = current === -1 ? 0 : i === current ? 34 : i > current ? 62 : 0
            return (
              <div
                key={i}
                className={`layer layer-${i}${current === i ? ' on' : ''}`}
                style={{ '--i': i, '--lift': `${lift}px` } as CSSProperties}
                onPointerEnter={() => setActive(i)}
              />
            )
          })}
        </div>
        <p className="stack-hint">{hint}</p>
      </div>

      <ol className="stack-list">
        {layers.map((l, i) => (
          <li key={l.t}>
            <button
              type="button"
              className={current === i ? 'on' : ''}
              aria-pressed={pinned === i}
              onPointerEnter={() => setActive(i)}
              onPointerLeave={() => setActive(-1)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(-1)}
              onClick={() => setPinned(pinned === i ? -1 : i)}
            >
              <span className="n">{i + 1}</span>
              <span>
                <strong>{l.t}</strong>
                <small>{l.d}</small>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}
