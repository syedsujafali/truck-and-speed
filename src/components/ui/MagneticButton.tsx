import { ReactNode, useRef } from "react";
import { Link } from "react-router-dom";

type Props = {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "volt" | "outline" | "outline-dark" | "ghost";
  className?: string;
  type?: "button" | "submit";
};

export default function MagneticButton({
  children,
  to,
  href,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
  };
  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };

  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-colors duration-300 whitespace-nowrap";
  const variants: Record<string, string> = {
    primary: "bg-ink text-white hover:bg-primary",
    volt: "bg-volt text-ink hover:bg-white",
    outline: "border border-white/25 text-white hover:border-volt hover:bg-volt hover:text-ink",
    "outline-dark": "border border-ink/15 text-ink hover:border-primary hover:bg-primary hover:text-white",
    ghost: "text-ink hover:text-primary",
  };

  const content = (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      data-cursor-hover
      className={`${base} ${variants[variant]} ${className}`}
      style={{ transition: "transform 0.2s ease, background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease" }}
    >
      {children}
    </div>
  );

  if (to) return <Link to={to}>{content}</Link>;
  if (href) return <a href={href}>{content}</a>;
  return (
    <button type={type} onClick={onClick}>
      {content}
    </button>
  );
}
