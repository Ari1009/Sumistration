import { useState, type PointerEvent } from "react";

const files = import.meta.glob<string>("./img/skills/*.webp", { eager: true, import: "default" });
const picture = (name: string) => files[`./img/skills/${name}.webp`];

const skills = [
  { id: "digital", name: "Digital drawing", sound: "" },
  { id: "manga", name: "Manga style", sound: "ドン!" },
  { id: "character", name: "Character design", sound: "" },
  { id: "inking", name: "Inking", sound: "シュッ" },
  { id: "creative", name: "Creative vision", sound: "ゴゴゴ" },
  { id: "coffee", name: "Coffee fuel", sound: "ホッ" },
  { id: "sketchbook", name: "Sketchbook", sound: "" },
  { id: "panels", name: "Panel layouts", sound: "" },
];

/** A manga page of skills. Each panel is printed in screentone and floods with colour from where it is touched. */
export function Skills() {
  const [lit, setLit] = useState<Record<string, boolean>>({});
  const from = (e: PointerEvent<HTMLButtonElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
  };
  return (
    <>
      <div className="skills-head"><h3>What I work with</h3><p>Touch a panel to bring out its colour.</p></div>
      <ul className="skills">
        {skills.map(({ id, name, sound }) => (
          <li key={id} className={`s-${id}`}>
            <button type="button" aria-pressed={!!lit[id]} onPointerEnter={from} onPointerDown={from} onClick={() => setLit((l) => ({ ...l, [id]: !l[id] }))}>
              <img src={picture(`${id}-ink`)} alt="" loading="lazy" />
              <img className="colour" src={picture(id)} alt="" loading="lazy" />
              {sound && <span className="sfx" lang="ja" aria-hidden="true">{sound}</span>}
              <span className="name">{name}</span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
