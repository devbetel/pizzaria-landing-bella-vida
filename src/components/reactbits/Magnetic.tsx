import { useEffect, useRef, type ReactNode } from "react";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  /** Divisor do deslocamento: quanto maior, mais sutil. */
  strength?: number;
  /** Margem de ativação além da caixa do elemento, em px. */
  padding?: number;
};

/** Faz o elemento "seguir" levemente o cursor quando ele está por perto. */
export default function Magnetic({
  children,
  className = "",
  innerClassName = "",
  strength = 6,
  padding = 110,
}: MagneticProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const inner = innerRef.current;
    if (!wrap || !inner) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    let active = false;
    let raf = 0;
    let mx = 0;
    let my = 0;

    const update = () => {
      raf = 0;
      const r = wrap.getBoundingClientRect();
      const dx = mx - (r.left + r.width / 2);
      const dy = my - (r.top + r.height / 2);
      const inside =
        Math.abs(dx) < r.width / 2 + padding && Math.abs(dy) < r.height / 2 + padding;

      if (inside) {
        if (!active) {
          active = true;
          inner.style.transition = "transform .35s ease-out";
        }
        inner.style.transform = `translate3d(${(dx / strength).toFixed(2)}px, ${(dy / strength).toFixed(2)}px, 0)`;
      } else if (active) {
        active = false;
        inner.style.transition = "transform .7s cubic-bezier(.22,1,.36,1)";
        inner.style.transform = "translate3d(0,0,0)";
      }
    };

    const onMove = (event: MouseEvent) => {
      mx = event.clientX;
      my = event.clientY;
      if (!raf) raf = requestAnimationFrame(update);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [strength, padding]);

  return (
    <div ref={wrapRef} className={`magnetic ${className}`}>
      <div ref={innerRef} className={`magnetic__inner ${innerClassName}`}>
        {children}
      </div>
    </div>
  );
}
