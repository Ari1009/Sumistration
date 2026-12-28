import list from "./art.json";

export type VolumeId = "phone" | "laptop" | "profile";
export type Picture = { id: string; title: string; width: number; height: number; full: string; sizes: { w: number; src: string }[] };

export const art = list as Record<VolumeId, Picture[]>;

export const volumes: { id: VolumeId; no: string; title: string; about: string }[] = [
  { id: "phone", no: "一", title: "Phone", about: "Tall wallpapers for your phone" },
  { id: "laptop", no: "二", title: "Laptop", about: "Wide backgrounds for your desktop" },
  { id: "profile", no: "三", title: "Profile", about: "Character portraits and avatars" },
];

export const srcSet = (p: Picture) => p.sizes.map((s) => `${s.src} ${s.w}w`).join(", ");
