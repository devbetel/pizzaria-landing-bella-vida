import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { formatBRL } from "../../data/site";
import "./CartDrawer.css";

type CartPillProps = {
  count: number;
  subtotal: number;
  visible: boolean;
  onClick: () => void;
};

export default function CartPill({ count, subtotal, visible, onClick }: CartPillProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          className="cart-pill"
          onClick={onClick}
          aria-label={`Ver sacola com ${count} ${count === 1 ? "item" : "itens"}, total ${formatBRL(subtotal)}`}
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.94 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="cart-pill__icon" aria-hidden="true">
            <ShoppingBag size={18} strokeWidth={2} />
            <i>{count}</i>
          </span>
          <span className="cart-pill__label">
            <small>Ver sacola</small>
            <strong>{formatBRL(subtotal)}</strong>
          </span>
          <ArrowUpRight size={17} strokeWidth={2.2} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
