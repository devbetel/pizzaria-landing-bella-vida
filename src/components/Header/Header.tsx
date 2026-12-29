import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Phone, ShoppingBag } from "lucide-react";
import BrandMark from "../BrandMark";
import { CONTACT, NAV_LINKS } from "../../data/site";
import "./Header.css";

type HeaderProps = {
  cartCount: number;
  onOpenCart: () => void;
};

export default function Header({ cartCount, onOpenCart }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#inicio");
  const burgerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.href.slice(1)),
    ).filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    const burger = burgerRef.current;
    const main = document.querySelector("main");
    const footer = document.querySelector("footer");
    document.body.style.overflow = "hidden";
    if (main) main.inert = true;
    if (footer) footer.inert = true;

    const focusTimer = window.setTimeout(() => {
      menuRef.current
        ?.querySelector<HTMLElement>(".mobile-nav__link")
        ?.focus({ preventScroll: true });
    }, 80);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 980) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previous;
      if (main) main.inert = false;
      if (footer) footer.inert = false;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      burger?.focus({ preventScroll: true });
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  const handleOpenCart = () => {
    setOpen(false);
    onOpenCart();
  };

  return (
    <>
      <header
        className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}
      >
        <div className="header-shell">
          <a href="#inicio" className="brand" aria-label="Pizzaria Bella Vida — início" onClick={closeMenu}>
            <BrandMark size={36} />
            <span className="brand__text">
              <span className="brand__name">Bella Vida</span>
              <span className="brand__sub">Pizzaria · dal 2009</span>
            </span>
          </a>

          <nav className="nav-desktop" aria-label="Navegação principal">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link${active === link.href ? " is-active" : ""}`}
                aria-current={active === link.href ? "location" : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={handleOpenCart}
              aria-label={`Abrir sacola (${cartCount} ${cartCount === 1 ? "item" : "itens"})`}
            >
              <ShoppingBag size={18} strokeWidth={1.8} />
              {cartCount > 0 && <span className="icon-btn__count">{cartCount}</span>}
            </button>

            <a href="#cardapio" className="btn btn--primary btn--sm header-cta">
              Pedir agora
              <span className="btn__arrow">
                <ArrowUpRight size={16} strokeWidth={2.2} />
              </span>
            </a>

            <button
              ref={burgerRef}
              type="button"
              className="burger"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <div className="mobile-menu__inner">
              <nav className="mobile-nav" aria-label="Navegação móvel">
                {NAV_LINKS.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className="mobile-nav__link"
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay: 0.06 + index * 0.06,
                      duration: 0.65,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <span className="mobile-nav__index">0{index + 1}</span>
                    {link.label}
                  </motion.a>
                ))}
              </nav>

              <motion.div
                className="mobile-menu__foot"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <a href={CONTACT.phoneHref}>
                  <Phone size={16} /> {CONTACT.phoneDisplay}
                </a>
                <p>{CONTACT.hoursShort}</p>
                <p>
                  {CONTACT.address} · {CONTACT.city}
                </p>
                <button type="button" className="btn btn--primary mobile-menu__cta" onClick={handleOpenCart}>
                  Ver minha sacola
                  <span className="btn__arrow">
                    <ArrowUpRight size={16} strokeWidth={2.2} />
                  </span>
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
