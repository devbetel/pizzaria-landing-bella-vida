import { Fragment, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

type Tag = "h1" | "h2" | "h3" | "h4" | "p" | "span";

type SplitTextProps = {
  /** Texto com trechos entre *asteriscos* renderizados em itálico serifado de destaque. */
  text: string;
  as?: Tag;
  className?: string;
  delay?: number;
  stagger?: number;
  amount?: number;
};

export default function SplitText({
  text,
  as: Tag = "h2",
  className = "",
  delay = 0,
  stagger = 0.055,
  amount = 0.35,
}: SplitTextProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount });
  const reduce = useReducedMotion();

  // Palavras entre *asteriscos* ganham o itálico de destaque. Pontuação solta
  // (",", ".", "!"…) depois de um trecho em destaque gruda na palavra anterior
  // para nunca começar uma linha sozinha.
  const words: { text: string; accent: boolean }[] = [];
  text.split("*").forEach((segment, index) => {
    const accent = index % 2 === 1;
    segment
      .split(/\s+/)
      .filter(Boolean)
      .forEach((token) => {
        const previous = words[words.length - 1];
        if (previous && /^[,.;:!?…]+$/.test(token)) {
          previous.text += token;
        } else {
          words.push({ text: token, accent });
        }
      });
  });

  return (
    <Tag
      ref={ref as never}
      className={`split-text ${className}`}
      aria-label={text.replace(/\*/g, "")}
    >
      {words.map((word, i) => (
        <Fragment key={`${word.text}-${i}`}>
          <span className="st-word" aria-hidden="true">
            <motion.span
              className={`st-inner${word.accent ? " accent" : ""}`}
              initial={reduce ? false : { y: "118%" }}
              animate={inView || reduce ? { y: "0%" } : undefined}
              transition={{
                duration: 0.95,
                ease: [0.22, 1, 0.36, 1],
                delay: delay + i * stagger,
              }}
            >
              {word.text}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
