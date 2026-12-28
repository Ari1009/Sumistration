import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { art, srcSet, volumes, type Picture, type VolumeId } from "./art";

const Viewer = lazy(() => import("./viewer"));

export function Volume({ id }: { id: VolumeId }) {
  const [open, setOpen] = useState<Picture | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const v = volumes.find((x) => x.id === id)!;
  const pictures = art[id];

  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [id]);

  return (
    <main className={`volume ${id}`}>
      <nav className="volume-bar" aria-label="Volumes">
        <a href="#art">Back to the shelf</a>
        <ul>{volumes.map((x) => <li key={x.id}><a href={`#${x.id}`} aria-current={x.id === id ? "page" : undefined}>{x.title}</a></li>)}</ul>
      </nav>
      <div className="chapter"><span lang="ja" aria-hidden="true">第{v.no}巻</span><h1 ref={heading} tabIndex={-1}>{v.title}</h1></div>
      {pictures.length ? (
        <ul className="plates">
          {pictures.map((p, i) => (
            <li key={p.id}>
              <button type="button" onClick={() => setOpen(p)} aria-label={`Open ${p.title}`}>
                <img src={p.sizes[0].src} srcSet={srcSet(p)} sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 380px" width={p.width} height={p.height} alt={p.title} loading={i < 4 ? "eager" : "lazy"} decoding="async" />
              </button>
              <span>{p.title}</span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="blank">
          <span className="sfx" lang="ja" aria-hidden="true">シーン</span>
          <p className="bubble">These pages are still being drawn. Come back soon!</p>
        </div>
      )}
      {open && <Suspense fallback={null}><Viewer picture={open} onClose={() => setOpen(null)} /></Suspense>}
    </main>
  );
}
