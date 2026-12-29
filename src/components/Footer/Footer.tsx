import { useState, type FormEvent } from "react";
import { ArrowUp, ArrowUpRight, CheckCircle2 } from "lucide-react";
import BrandMark from "../BrandMark";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "../SocialIcons";
import { CONTACT, NAV_LINKS, whatsappLink } from "../../data/site";
import "./Footer.css";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState(false);

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(true);
      return;
    }
    setError(false);
    setSubscribed(true);
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#inicio" className="footer__logo" aria-label="Pizzaria Bella Vida — início">
              <BrandMark size={40} />
              <span>
                Bella Vida
                <small>Pizzaria · dal 2009</small>
              </span>
            </a>
            <p>
              Massa de fermentação natural, forno a lenha e receitas de família. Feita com
              calma, servida com amore — desde 2009, no Centro de São Paulo.
            </p>
            <div className="footer__socials">
              <a
                className="social-btn"
                href={CONTACT.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram da Bella Vida"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                className="social-btn"
                href={CONTACT.socials.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook da Bella Vida"
              >
                <FacebookIcon size={18} />
              </a>
              <a
                className="social-btn"
                href={whatsappLink("Olá! Quero fazer um pedido na Bella Vida.")}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp da Bella Vida"
              >
                <WhatsAppIcon size={18} />
              </a>
            </div>
          </div>

          <div className="footer__col">
            <h3>Explorar</h3>
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
              <li>
                <a href="#depoimentos">Depoimentos</a>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h3>Onde &amp; quando</h3>
            <p>
              {CONTACT.address}
              <br />
              {CONTACT.city}
            </p>
            <p>{CONTACT.hoursShort}</p>
            <p>
              <a href={CONTACT.phoneHref} className="footer__phone">
                {CONTACT.phoneDisplay}
              </a>
            </p>
          </div>

          <div className="footer__col footer__news">
            <h3>Newsletter</h3>
            <p>
              Receba as promoções da semana e os sabores do mês. Nada de spam — só pizza.
            </p>

            {subscribed ? (
              <p className="footer__ok" role="status">
                <CheckCircle2 size={17} aria-hidden="true" /> Pronto! Você está na lista.
              </p>
            ) : (
              <form className="newsletter" onSubmit={handleSubscribe} noValidate>
                <label className="sr-only" htmlFor="newsletter-email">
                  Seu e-mail
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="seu@email.com"
                  value={email}
                  aria-invalid={error}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (error) setError(false);
                  }}
                />
                <button type="submit" aria-label="Assinar a newsletter">
                  <ArrowUpRight size={17} strokeWidth={2.2} />
                </button>
              </form>
            )}
            {error && (
              <p className="footer__err" role="alert">
                Digite um e-mail válido para receber nossas novidades.
              </p>
            )}
          </div>
        </div>

        <div className="footer__wordmark" aria-hidden="true">
          Bella Vida
        </div>

        <div className="footer__bottom">
          <p>© 2026 Pizzaria Bella Vida · Todos os direitos reservados.</p>
          <p className="footer__made">Feito com amore em São Paulo.</p>
          <a href="#inicio" className="footer__to-top">
            Voltar ao topo <ArrowUp size={15} strokeWidth={2} />
          </a>
        </div>
      </div>
    </footer>
  );
}
