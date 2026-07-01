import { useEffect, useState } from "react";

export default function Loader() {
  const [hide, setHide] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setDone(true), 650);
    const t2 = setTimeout(() => setHide(true), 1150);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (hide) return null;

  return (
    <div
      className={`fixed inset-0 z-[9998] flex flex-col items-center justify-center bg-ink transition-opacity duration-500 ${
        done ? "opacity-0" : "opacity-100"
      }`}
    >
      <span className="flex items-center gap-2.5 font-display text-2xl font-semibold text-white">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-sm text-volt">TS</span>
        Truck<span className="text-primary">&amp;</span>Speed
      </span>
      <div className="mt-7 h-[3px] w-56 overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-volt" style={{ animation: "loaderBar 0.9s ease forwards" }} />
      </div>
    </div>
  );
}
