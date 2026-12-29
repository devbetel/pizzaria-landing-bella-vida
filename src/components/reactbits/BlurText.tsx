import { Fragment, useMemo, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

type Tag = "p" | "span" | "div" | "h3";

type BlurTextProps = {
  text: string;
  as?: Tag;
  className?: string;
  delay?: number;
  stagger?: number;
  amount?: number;
};

/** Revela o texto palavra por palavra com desfoque e subida suave ao entrar na viewport. */
export default function BlurText({
  text,
  as: Tag = "p",
  className = "",
  delay = 0,
  stagger = 0.028,
  amount = 0.35,
}: BlurTextProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount });
  const reduce = useReducedMotion();

  const words = useMemo(() => {
    const list: { text: string; accent: boolean }[] = [];
    text.split("*").forEach((segment, index) => {
      const accent = index % 2 === 1;
      segment
        .split(/\s+/)
        .filter(Boolean)
        .forEach((token) => {
          const previous = list[list.length - 1];
          if (previous && /^[,.;:!?…]+$/.test(token)) {
            previous.text += token;
          } else {
            list.push({ text: token, accent });
          }
        });
    });
    return list;
  }, [text]);

  return (
    <Tag
      ref={ref as never}
      className={`blur-text ${className}`}
      aria-label={text.replace(/\*/g, "")}
    >
      {words.map((word, i) => (
        <Fragment key={`${word.text}-${i}`}>
          <motion.span
            aria-hidden="true"
            className={`bt-word${word.accent ? " accent" : ""}`}
            initial={reduce ? false : { opacity: 0, filter: "blur(8px)", y: 10 }}
            animate={
              inView || reduce
                ? { opacity: 1, filter: "blur(0px)", y: 0 }
                : undefined
            }
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
              delay: delay + i * stagger,
            }}
          >
            {word.text}
          </motion.span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
