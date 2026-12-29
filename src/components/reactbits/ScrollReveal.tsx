import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

type ScrollRevealProps = {
  /** Texto com trechos entre *asteriscos* em itálico de destaque. */
  text: string;
  className?: string;
};

type WordProps = {
  word: string;
  accent: boolean;
  progress: MotionValue<number>;
  start: number;
  end: number;
};

function RevealWord({ word, accent, progress, start, end }: WordProps) {
  const opacity = useTransform(progress, [start, end], [0.14, 1]);
  return (
    <motion.span className={accent ? "accent" : undefined} style={{ opacity }}>
      {word}{" "}
    </motion.span>
  );
}

/** Revela o parágrafo palavra por palavra conforme a rolagem avança. */
export default function ScrollReveal({ text, className = "" }: ScrollRevealProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.86", "end 0.46"],
  });

  const words: { text: string; accent: boolean }[] = [];
  text.split("*").forEach((segment, index) => {
    const accent = index % 2 === 1;
    segment
      .split(/\s+/)
      .filter(Boolean)
      .forEach((word) => words.push({ text: word, accent }));
  });

  if (reduce) {
    return (
      <p ref={ref} className={`scroll-reveal ${className}`}>
        {words.map((word, i) => (
          <span key={i} className={word.accent ? "accent" : undefined}>
            {word.text}{" "}
          </span>
        ))}
      </p>
    );
  }

  const step = 0.7 / Math.max(words.length, 1);

  return (
    <p ref={ref} className={`scroll-reveal ${className}`}>
      {words.map((word, i) => (
        <RevealWord
          key={i}
          word={word.text}
          accent={word.accent}
          progress={scrollYProgress}
          start={i * step}
          end={Math.min(i * step + 0.24, 1)}
        />
      ))}
    </p>
  );
}
