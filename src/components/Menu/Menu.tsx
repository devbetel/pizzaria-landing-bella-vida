import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Info, Minus, Plus } from "lucide-react";
import SplitText from "../reactbits/SplitText";
import BlurText from "../reactbits/BlurText";
import Reveal from "../reactbits/Reveal";
import SpotlightCard from "../reactbits/SpotlightCard";
import { FILTERS, PIZZAS, formatBRL, type PizzaCategory } from "../../data/site";
import "./Menu.css";

type FilterId = "todas" | PizzaCategory;

type MenuProps = {
  quantities: Record<number, number>;
  onAdd: (id: number) => void;
  onRemove: (id: number) => void;
};

const CATEGORY_LABEL: Record<PizzaCategory, string> = {
  classica: "Clássica",
  especial: "Especial",
};

export default function Menu({ quantities, onAdd, onRemove }: MenuProps) {
  const [filter, setFilter] = useState<FilterId>("todas");

  const visible = useMemo(
    () => (filter === "todas" ? PIZZAS : PIZZAS.filter((pizza) => pizza.category === filter)),
    [filter],
  );

  const countFor = (id: FilterId) =>
    id === "todas" ? PIZZAS.length : PIZZAS.filter((pizza) => pizza.category === id).length;

  return (
    <section className="section menu" id="cardapio">
      <div className="container">
        <div className="menu__head">
          <div>
            <p className="eyebrow">Cardápio</p>
            <SplitText
              as="h2"
              className="section-title menu__title"
              text="Feitas na hora, *uma a uma*."
            />
          </div>
          <BlurText
            as="p"
            className="lede menu__lede"
            text="Receitas de família, massa de longa fermentação e ingredientes que você reconhece no primeiro olhar. Escolha a sua — ou peça todas."
          />
        </div>

        <Reveal className="menu__bar" delay={0.05}>
          <div className="menu__filters" role="group" aria-label="Filtrar pizzas por categoria">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`chip${filter === item.id ? " is-active" : ""}`}
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
                <span className="chip__count">{countFor(item.id)}</span>
              </button>
            ))}
          </div>
          <p className="menu__hint">
            <Info size={15} strokeWidth={1.8} />
            Borda recheada + R$ 8 · Cada pizza serve até 3 pessoas
          </p>
        </Reveal>

        <motion.div layout className="menu__grid">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((pizza) => {
              const qty = quantities[pizza.id] ?? 0;
              const number = String(pizza.id).padStart(2, "0");
              return (
                <motion.article
                  key={pizza.id}
                  layout
                  className="menu-card-wrap"
                  initial={{ opacity: 0, scale: 0.96, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SpotlightCard className="menu-card">
                    <div className="menu-card__media">
                      <img
                        src={pizza.image}
                        alt={`Pizza ${pizza.name}: ${pizza.description}`}
                        loading="lazy"
                        decoding="async"
                        width={640}
                        height={420}
                      />
                      {pizza.tag && <span className="menu-card__tag">{pizza.tag}</span>}
                      <span className="menu-card__index" aria-hidden="true">
                        {number}
                      </span>
                    </div>

                    <div className="menu-card__body">
                      <div className="menu-card__top">
                        <h3>{pizza.name}</h3>
                        <span className="menu-card__price">{formatBRL(pizza.price)}</span>
                      </div>
                      <p className="menu-card__desc">{pizza.description}</p>

                      <div className="menu-card__foot">
                        <span className="menu-card__meta">{CATEGORY_LABEL[pizza.category]}</span>

                        {qty > 0 ? (
                          <div
                            className="stepper"
                            role="group"
                            aria-label={`Quantidade de ${pizza.name} na sacola`}
                          >
                            <button
                              type="button"
                              onClick={() => onRemove(pizza.id)}
                              aria-label={`Remover uma unidade de ${pizza.name}`}
                            >
                              <Minus size={15} strokeWidth={2.4} />
                            </button>
                            <span aria-live="polite">{qty}</span>
                            <button
                              type="button"
                              onClick={() => onAdd(pizza.id)}
                              aria-label={`Adicionar uma unidade de ${pizza.name}`}
                            >
                              <Plus size={15} strokeWidth={2.4} />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            className="add-btn"
                            onClick={() => onAdd(pizza.id)}
                            aria-label={`Adicionar ${pizza.name} à sacola`}
                          >
                            <Plus size={15} strokeWidth={2.4} />
                            Adicionar
                          </button>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.1}>
          <p className="menu__note">
            Todos os sabores podem ser preparados com massa fina ou tradicional. Avise sobre
            alergias ao fazer seu pedido.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
