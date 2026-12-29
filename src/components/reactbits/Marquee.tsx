import {
  Fragment,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

type MarqueeProps = {
  children: ReactNode;
  /** Velocidade constante em px/s (independente da largura da tela). */
  speed?: number;
  gap?: number;
  className?: string;
  fade?: boolean;
  pauseOnHover?: boolean;
};

/**
 * Faixa infinita e sem emenda: mede o conteúdo, clona o suficiente para
 * preencher a tela e anima até -50% (uma cópia exata).
 */
export default function Marquee({
  children,
  speed = 60,
  gap = 24,
  className = "",
  fade = true,
  pauseOnHover = true,
}: MarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const [unitWidth, setUnitWidth] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const measure = measureRef.current;
    if (!container || !measure) return;

    const update = () => {
      setUnitWidth(measure.scrollWidth);
      setContainerWidth(container.clientWidth);
    };
    update();

    const observer = new ResizeObserver(update);
    observer.observe(container);
    observer.observe(measure);
    return () => observer.disconnect();
  }, []);

  const copies =
    unitWidth > 0 && containerWidth > 0
      ? Math.max(1, Math.ceil(containerWidth / unitWidth))
      : 1;
  const duration = unitWidth > 0 ? (unitWidth * copies) / speed : 30;

  const style = {
    "--gap": `${gap}px`,
    "--dur": `${duration}s`,
  } as CSSProperties;

  return (
    <div
      ref={containerRef}
      style={style}
      className={[
        "marquee",
        fade ? "marquee--fade" : "",
        pauseOnHover ? "marquee--pause" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="marquee__track">
        {[0, 1].map((groupIndex) => (
          <div
            key={groupIndex}
            className="marquee__group"
            aria-hidden={groupIndex === 1 ? "true" : undefined}
          >
            {Array.from({ length: copies }).map((_, copyIndex) => (
              <Fragment key={copyIndex}>{children}</Fragment>
            ))}
          </div>
        ))}
      </div>
      <div
        ref={measureRef}
        className="marquee__group marquee__group--measure"
        aria-hidden="true"
      >
        {children}
      </div>
    </div>
  );
}
