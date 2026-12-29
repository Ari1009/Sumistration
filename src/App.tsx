import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { volumes, type VolumeId } from "./art";
import { Cover, CutIn, End, Shelf, Story, TapSounds } from "./components";
import { Cat, InkTrail } from "./ink";
import { useSeen } from "./seen";
import { Volume } from "./volume";

const fromAddress = () => volumes.find((v) => `#${v.id}` === location.hash)?.id ?? null;

export default function App() {
  // Each volume has its own address (#phone), so the phone's back button works.
  const [volume, setVolume] = useState<VolumeId | null>(fromAddress);

  useEffect(() => {
    let current = fromAddress();
    const change = () => {
      const next = fromAddress();
      if (next === current) return;
      current = next;
      // The page is slashed away where the browser can do it, and simply changes where it can't.
      const page = document as Document & { startViewTransition?: (update: () => void) => unknown };
      if (page.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) page.startViewTransition(() => flushSync(() => setVolume(next)));
      else setVolume(next);
    };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);

  useEffect(() => {
    document.title = volume ? `${volumes.find((v) => v.id === volume)!.title} · Sumistration` : "Sumistration · Manga art portfolio";
    if (!volume && location.hash) document.querySelector(location.hash)?.scrollIntoView({ behavior: "instant" });
  }, [volume]);

  useSeen(volume);

  return (
    <>
      {volume ? <Volume id={volume} /> : <Home />}
      <Cat />
      <TapSounds />
      <InkTrail />
    </>
  );
}

function Home() {
  return (
    <>
      <Cover />
      <main>
        <Story />
        <CutIn />
        <Shelf />
      </main>
      <End />
    </>
  );
}
