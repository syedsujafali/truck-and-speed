import { Icon } from "../../lib/icons";

export default function IconBadge({
  name,
  variant = "light",
  size = "md",
}: {
  name: string;
  variant?: "light" | "dark" | "volt" | "outline-dark" | "outline-light";
  size?: "sm" | "md" | "lg";
}) {
  const sizes = {
    sm: { box: "h-10 w-10 rounded-xl", icon: 17 },
    md: { box: "h-13 w-13 rounded-2xl", icon: 21 },
    lg: { box: "h-16 w-16 rounded-2xl", icon: 25 },
  }[size];

  const variants: Record<string, string> = {
    light: "bg-primary-light text-primary",
    dark: "bg-primary text-white",
    volt: "bg-volt text-ink",
    "outline-dark": "border border-white/15 text-volt",
    "outline-light": "border border-line text-primary",
  };

  return (
    <span
      className={`inline-flex flex-shrink-0 items-center justify-center ${sizes.box} ${variants[variant]}`}
      style={{ width: size === "md" ? "3.25rem" : undefined, height: size === "md" ? "3.25rem" : undefined }}
    >
      <Icon name={name} size={sizes.icon} strokeWidth={1.6} />
    </span>
  );
}
