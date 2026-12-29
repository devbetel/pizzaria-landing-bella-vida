import {
  useCallback,
  type HTMLAttributes,
  type PointerEvent as ReactPointerEvent,
} from "react";

type SpotlightCardProps = HTMLAttributes<HTMLDivElement>;

/** Cartão com um facho de luz que acompanha o cursor (variáveis CSS --mx / --my). */
export default function SpotlightCard({
  className = "",
  onPointerMove,
  children,
  ...rest
}: SpotlightCardProps) {
  const handleMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      const el = event.currentTarget;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      el.style.setProperty("--my", `${event.clientY - rect.top}px`);
      onPointerMove?.(event);
    },
    [onPointerMove],
  );

  return (
    <div {...rest} onPointerMove={handleMove} className={`spotlight ${className}`}>
      {children}
    </div>
  );
}
