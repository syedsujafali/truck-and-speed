import { useEffect, useState } from "react";
import { Icon } from "../../lib/icons";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      aria-label="Back to top"
      data-cursor-hover
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-8 right-8 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-ink text-volt shadow-xl shadow-ink/20 transition-all duration-500 hover:bg-primary hover:text-white ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
      style={{ width: "3.25rem", height: "3.25rem" }}
    >
      <Icon name="arrow-right" size={18} strokeWidth={2} className="-rotate-90" />
    </button>
  );
}
