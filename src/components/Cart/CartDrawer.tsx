import { useEffect, useMemo, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { PIZZAS, formatBRL, whatsappLink } from "../../data/site";
import "./CartDrawer.css";

type CartDrawerProps = {
  open: boolean;
  onClose: () => void;
  quantities: Record<number, number>;
  onAdd: (id: number) => void;
  onRemove: (id: number) => void;
  onDelete: (id: number) => void;
};

export default function CartDrawer({
  open,
  onClose,
  quantities,
  onAdd,
  onRemove,
  onDelete,
}: CartDrawerProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  const items = useMemo(
    () =>
      PIZZAS.filter((pizza) => (quantities[pizza.id] ?? 0) > 0).map((pizza) => ({
        pizza,
        qty: quantities[pizza.id],
      })),
    [quantities],
  );

  const count = items.reduce((total, item) => total + item.qty, 0);
  const subtotal = items.reduce((total, item) => total + item.pizza.price * item.qty, 0);

  const orderMessage = useMemo(() => {
    if (!items.length) return "";
    const lines = items.map(
      ({ pizza, qty }) => `• ${qty}x ${pizza.name} — ${formatBRL(pizza.price * qty)}`,
    );
    return [
      "Olá, Bella Vida! Quero fazer um pedido:",
      ...lines,
      "",
      `Subtotal: ${formatBRL(subtotal)}`,
      "Pode confirmar disponibilidade e o tempo de entrega?",
    ].join("\n");
  }, [items, subtotal]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const getFocusable = () =>
      Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((el) => el.getClientRects().length > 0);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = getFocusable();
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement;
      if (event.shiftKey) {
        if (current === first || !panelRef.current?.contains(current)) {
          event.preventDefault();
          last.focus();
        }
      } else if (current === last || !panelRef.current?.contains(current)) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cart"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="cart__backdrop" onClick={onClose} aria-hidden="true" />

          <motion.aside
            ref={panelRef}
            className="cart__panel"
            role="dialog"
            aria-modal="true"
            aria-label="Sua sacola"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="cart__head">
              <div className="cart__title">
                <span className="cart__title-icon" aria-hidden="true">
                  <ShoppingBag size={19} strokeWidth={1.8} />
                </span>
                <div>
                  <h2>Sua sacola</h2>
                  <small>
                    {count === 0
                      ? "Nenhum item por enquanto"
                      : count === 1
                        ? "1 item selecionado"
                        : `${count} itens selecionados`}
                  </small>
                </div>
              </div>
              <button
                ref={closeRef}
                type="button"
                className="cart__close"
                onClick={onClose}
                aria-label="Fechar sacola"
              >
                <X size={19} strokeWidth={2} />
              </button>
            </header>

            <div className="cart__body">
              {items.length === 0 ? (
                <div className="cart__empty">
                  <span className="cart__empty-icon" aria-hidden="true">
                    <ShoppingBag size={30} strokeWidth={1.4} />
                  </span>
                  <h3>Sua sacola está vazia</h3>
                  <p>
                    Escolha seus sabores favoritos no cardápio — a gente cuida do resto.
                  </p>
                  <a href="#cardapio" className="btn btn--primary" onClick={onClose}>
                    Ver cardápio
                    <span className="btn__arrow">
                      <ArrowUpRight size={16} strokeWidth={2.2} />
                    </span>
                  </a>
                </div>
              ) : (
                <ul className="cart__items">
                  {items.map(({ pizza, qty }) => (
                    <li className="cart-item" key={pizza.id}>
                      <img
                        src={pizza.image}
                        alt=""
                        width={72}
                        height={72}
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="cart-item__body">
                        <div className="cart-item__top">
                          <h4>{pizza.name}</h4>
                          <button
                            type="button"
                            className="cart-item__remove"
                            onClick={() => onDelete(pizza.id)}
                            aria-label={`Remover ${pizza.name} da sacola`}
                          >
                            <Trash2 size={15} strokeWidth={1.8} />
                          </button>
                        </div>
                        <div className="cart-item__bottom">
                          <div
                            className="cart-stepper"
                            role="group"
                            aria-label={`Quantidade de ${pizza.name}`}
                          >
                            <button
                              type="button"
                              onClick={() => onRemove(pizza.id)}
                              aria-label={`Remover uma unidade de ${pizza.name}`}
                            >
                              <Minus size={14} strokeWidth={2.4} />
                            </button>
                            <span aria-live="polite">{qty}</span>
                            <button
                              type="button"
                              onClick={() => onAdd(pizza.id)}
                              aria-label={`Adicionar uma unidade de ${pizza.name}`}
                            >
                              <Plus size={14} strokeWidth={2.4} />
                            </button>
                          </div>
                          <span className="cart-item__price">
                            {formatBRL(pizza.price * qty)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <footer className="cart__foot">
                <div className="cart__subtotal">
                  <span>Subtotal</span>
                  <strong>{formatBRL(subtotal)}</strong>
                </div>
                <p className="cart__note">
                  Taxa de entrega e tempo estimado são confirmados pelo WhatsApp no
                  momento do pedido.
                </p>
                <a
                  href={whatsappLink(orderMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--primary cart__order"
                >
                  Finalizar no WhatsApp
                  <span className="btn__arrow">
                    <ArrowUpRight size={16} strokeWidth={2.2} />
                  </span>
                </a>
                <button type="button" className="cart__continue" onClick={onClose}>
                  Continuar escolhendo
                </button>
              </footer>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
