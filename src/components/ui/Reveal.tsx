import { ReactNode, ElementType } from "react";
import { useReveal } from "../../hooks/useReveal";

export default function Reveal({
  children,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}) {
  const ref = useReveal<HTMLDivElement>();
  const Tag = as as any;
  return (
    <Tag ref={ref} data-reveal className={className}>
      {children}
    </Tag>
  );
}
