import { useEffect, useRef, useState } from "react";
import Cropper, { type Area } from "react-easy-crop";
import { srcSet, type Picture } from "./art";

const sizes = [
  { id: "original", label: "Original", w: 0, h: 0 },
  { id: "phone", label: "Phone", w: 1080, h: 1920 },
  { id: "laptop", label: "Laptop", w: 1920, h: 1080 },
  { id: "square", label: "Square", w: 1080, h: 1080 },
];

function save(href: string, name: string) {
  const a = document.createElement("a");
  a.href = href;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
}

export default function Viewer({ picture: p, onClose }: { picture: Picture; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [size, setSize] = useState(sizes[0]);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [area, setArea] = useState<Area | null>(null);
  const [state, setState] = useState<"ready" | "busy" | "failed">("ready");
  const big = p.sizes[p.sizes.length - 1].src;

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  async function download() {
    const ext = p.full.slice(p.full.lastIndexOf("."));
    if (!size.w) return save(p.full, `${p.id}${ext}`);
    if (!area) return;
    setState("busy");
    try {
      const img = new Image();
      img.src = p.full;
      await img.decode();
      // The crop was chosen on a smaller copy, so scale it up to the full picture.
      const k = img.naturalWidth / Math.min(p.width, p.sizes[p.sizes.length - 1].w);
      const canvas = document.createElement("canvas");
      canvas.width = size.w;
      canvas.height = size.h;
      const ctx = canvas.getContext("2d")!;
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, size.w, size.h);
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, area.x * k, area.y * k, area.width * k, area.height * k, 0, 0, size.w, size.h);
      const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", 0.95));
      if (!blob) throw new Error("empty picture");
      const url = URL.createObjectURL(blob);
      save(url, `${p.id}-${size.id}.jpg`);
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
      setState("ready");
    } catch {
      setState("failed");
    }
  }

  return (
    <dialog ref={ref} className="viewer" aria-label={p.title} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()}>
      <div className="viewer-in">
        <div className="viewer-top"><h2>{p.title}</h2><button type="button" onClick={() => ref.current?.close()}>Close</button></div>
        <div className="stage">
          {size.w ? (
            <Cropper key={size.id} image={big} crop={crop} zoom={zoom} aspect={size.w / size.h} showGrid={false} onCropChange={setCrop} onZoomChange={setZoom} onCropComplete={(_, px) => setArea(px)} />
          ) : (
            <img src={big} srcSet={srcSet(p)} sizes="100vw" alt={p.title} />
          )}
        </div>
        <div className="viewer-tools">
          <fieldset>
            <legend>Download size</legend>
            {sizes.map((s) => (
              <label key={s.id}>
                <input type="radio" name="size" checked={s.id === size.id} onChange={() => { setSize(s); setCrop({ x: 0, y: 0 }); setZoom(1); setArea(null); setState("ready"); }} />
                <span>{s.label}</span>
              </label>
            ))}
          </fieldset>
          {size.w > 0 && <label className="zoom">Zoom<input type="range" min={1} max={3} step={0.05} value={zoom} onChange={(e) => setZoom(+e.target.value)} /></label>}
          <button type="button" className="button" onClick={download} disabled={state === "busy"}>{state === "busy" ? "Preparing…" : "Download"}</button>
          {state === "failed" && <p role="alert">That didn’t work. Try the Original size instead.</p>}
        </div>
      </div>
    </dialog>
  );
}
