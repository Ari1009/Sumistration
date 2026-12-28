import { useEffect } from "react";
import cat from "./img/cat.webp";
import eyesFlow from "./img/eyes-flow.webp";
import eyesHaikyuu from "./img/eyes-haikyuu.webp";
import eyesYumeko from "./img/eyes-yumeko.webp";
import ice from "./img/ice.webp";
import mirage from "./img/mirage-1600.webp";
import mirageSmall from "./img/mirage-900.webp";
import { art, volumes } from "./art";
import { Skills } from "./skills";

/** Focus lines (集中線): thin wedges of ink pointing at one spot, drawn twice so the ink can flicker like animation frames. */
const focusLines = [7, 4021].map((start) => {
  let seed = start;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let d = "";
  for (let a = 0; a < 360; a += 1.1 + rnd() * 2.6) {
    const half = 0.12 + rnd() * 0.75;
    const inner = 330 + rnd() * 190;
    const at = (deg: number, r: number) => `${Math.round(500 + r * Math.cos((deg * Math.PI) / 180))} ${Math.round(500 + r * Math.sin((deg * Math.PI) / 180))}`;
    d += `M${at(a, inner)}L${at(a - half, 1500)} ${at(a + half, 1500)}Z`;
  }
  return d;
});

export function Cover() {
  return (
    <header className="cover" id="top">
      <div className="lines" aria-hidden="true">
        {focusLines.map((d, i) => <svg key={i} className="focus" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice"><path d={d} /></svg>)}
      </div>
      <div className="hero">
        <div className="cuts">
          {/* The same picture three times, each showing one slice, so it can slam in as sword cuts. */}
          {[0, 1, 2].map((i) => <img key={i} src="/cover-1150.webp" srcSet="/cover-800.webp 800w, /cover-1150.webp 1150w, /cover-1500.webp 1500w" sizes="(max-width: 720px) 164vw, (max-aspect-ratio: 9/10) 164vw, 71vw" width={1500} height={1918} alt={i ? "" : "Ink sketch of a long-haired character in a dark suit and tie, leaning back beside a cat cushion"} {...{ fetchpriority: "high" }} />)}
        </div>
      </div>
      <p className="jp-title" lang="ja" aria-hidden="true"><span>スミスト</span><span>レーション</span></p>
      <p className="bubble">I’m a programmer who likes to sketch in his free time.</p>
      <span className="sfx scratch" lang="ja" aria-hidden="true">カリカリ</span>
      <div className="plate">
        <h1>Sumistration</h1>
        <a className="button" href="#art">See the art</a>
      </div>
    </header>
  );
}

export function Story() {
  return (
    <section className="story" id="journey" aria-labelledby="journey-title">
      <div className="chapter"><span lang="ja" aria-hidden="true">第一話</span><h2 id="journey-title">My journey</h2></div>
      <div className="page">
        <article className="panel p1"><div><img src={cat} width={1100} height={814} alt="Ink drawing of a cat’s face" loading="lazy" /><div className="caption"><h3>The beginning</h3><p>Started doodling as a kid.</p></div></div></article>
        <article className="panel p2"><div><img src={ice} width={1000} height={1000} alt="Purple ink drawing of a laughing girl with an ice cream" loading="lazy" /><div className="caption"><h3>The growth</h3><p>Got into sketching and learned anatomy.</p></div></div></article>
        <article className="panel p3"><div><img src={mirage} srcSet={`${mirageSmall} 900w, ${mirage} 1600w`} sizes="(max-width: 720px) 200vw, 1280px" width={1600} height={879} alt="Two characters in round pink sunglasses on a bright pink background" loading="lazy" /><div className="caption"><h3>The present</h3><p>Now a fan of stylized and digital art.</p></div></div></article>
      </div>
      <Skills />
    </section>
  );
}

/** Eye cut-ins: the slanted strips anime uses right before a fight. Purely decorative. */
export function CutIn() {
  return (
    <div className="cutin" aria-hidden="true">
      {[eyesHaikyuu, eyesFlow, eyesYumeko].map((src) => <div className="strip" key={src}><img src={src} alt="" loading="lazy" width={1400} height={460} /></div>)}
      <p className="gogo" lang="ja">{["ゴ", "ゴ", "ゴ", "ゴ"].map((c, i) => <span key={i}>{c}</span>)}</p>
    </div>
  );
}

const sounds = ["ドン!", "バン!", "ポン!", "シュッ", "キラッ"];

/** Every tap lands with a little manga sound effect. */
export function TapSounds() {
  useEffect(() => {
    let n = 0;
    const tap = (e: MouseEvent) => {
      if (!e.detail || e.composedPath().some((n) => n instanceof Element && n.matches("dialog, .cat")) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const el = document.createElement("span");
      el.className = "pop";
      el.lang = "ja";
      el.setAttribute("aria-hidden", "true");
      el.textContent = sounds[n++ % sounds.length];
      el.style.left = `${Math.min(Math.max(e.clientX, 60), innerWidth - 60)}px`;
      el.style.top = `${Math.max(e.clientY, 60)}px`;
      el.addEventListener("animationend", () => el.remove());
      document.body.append(el);
    };
    document.addEventListener("click", tap);
    return () => document.removeEventListener("click", tap);
  }, []);
  return null;
}

const shapes = {
  phone: <><rect x="62" y="20" width="76" height="150" rx="12" /><path d="M88 34h24M62 128l28-30 20 22 14-12 14 14" /></>,
  laptop: <><rect x="28" y="44" width="144" height="94" rx="8" /><path d="M10 154h180M28 118l40-38 34 32 22-18 48 40" /></>,
  profile: <><circle cx="100" cy="74" r="38" /><path d="M32 170c4-42 34-54 68-54s64 12 68 54M62 74c10-6 18-18 22-30 14 16 34 22 54 24" /></>,
};

export function Shelf() {
  return (
    <section className="shelf" id="art" aria-labelledby="art-title">
      <div className="chapter"><span lang="ja" aria-hidden="true">画集</span><h2 id="art-title">Pick a volume</h2></div>
      <ul className="books">
        {volumes.map((v) => {
          const first = art[v.id][0];
          const n = art[v.id].length;
          return (
            <li key={v.id}>
              <a className={`book ${v.id}`} href={`#${v.id}`}>
                <span className="spine" aria-hidden="true"><b lang="ja">{v.no}</b></span>
                <span className="front">
                  {first ? <img src={first.sizes[0].src} alt="" loading="lazy" width={first.width} height={first.height} /> : <svg viewBox="0 0 200 190" aria-hidden="true">{shapes[v.id]}</svg>}
                  <strong>{v.title}</strong>
                </span>
                <span className="obi">{v.about}<small>{n ? `${n} ${n === 1 ? "picture" : "pictures"}` : "Coming soon"}</small></span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function End() {
  return (
    <footer className="end">
      <p className="tbc" lang="ja" aria-hidden="true">つづく</p>
      <div>
        <h2>To be continued</h2>
        <p>Thank you for visiting my art portfolio. Say hello:</p>
        <ul>
          <li><a href="https://www.instagram.com/arihant09/">Instagram</a></li>
          <li><a href="https://github.com/Ari1009">GitHub</a></li>
          <li><a href="https://buymeacoffee.com/ari1009">Buy me a coffee</a></li>
          <li><a href="mailto:arihant09pal@gmail.com">Email</a></li>
        </ul>
        <small>Drawn and built by Ari1009</small>
      </div>
    </footer>
  );
}
