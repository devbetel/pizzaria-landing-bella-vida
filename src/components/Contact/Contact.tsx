import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from "../SocialIcons";
import SplitText from "../reactbits/SplitText";
import BlurText from "../reactbits/BlurText";
import Reveal from "../reactbits/Reveal";
import { CONTACT, getOpenStatus, whatsappLink, type OpenStatus } from "../../data/site";
import "./Contact.css";

const SUBJECTS = [
  { id: "reserva", label: "Reserva" },
  { id: "delivery", label: "Delivery" },
  { id: "duvida", label: "Dúvida" },
  { id: "evento", label: "Evento" },
] as const;

type SubjectId = (typeof SUBJECTS)[number]["id"];

type Feedback = { type: "error" | "sent"; text: string } | null;

function maskPhone(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (!digits) return "";
  if (digits.length < 3) return `(${digits}`;
  if (digits.length <= 6) return digits.replace(/^(\d{2})(\d{0,4})/, "($1) $2");
  if (digits.length <= 10) return digits.replace(/^(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
  return digits.replace(/^(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3");
}

export default function Contact() {
  const [openStatus, setOpenStatus] = useState<OpenStatus>(() => getOpenStatus());
  const [subject, setSubject] = useState<SubjectId>("reserva");
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [lastLink, setLastLink] = useState("");

  useEffect(() => {
    const id = window.setInterval(() => setOpenStatus(getOpenStatus()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = form.name.trim();
    const digits = form.phone.replace(/\D/g, "");
    const message = form.message.trim();

    if (name.length < 2) {
      setFeedback({ type: "error", text: "Conte seu nome para sabermos com quem falar." });
      return;
    }
    if (digits.length < 10) {
      setFeedback({ type: "error", text: "Informe um telefone com DDD válido." });
      return;
    }
    if (message.length < 5) {
      setFeedback({
        type: "error",
        text: "Escreva uma mensagem curta contando como podemos ajudar.",
      });
      return;
    }

    const subjectLabel = SUBJECTS.find((item) => item.id === subject)?.label ?? "Contato";
    const composed = [
      `Olá, Bella Vida! Meu nome é ${name}.`,
      `Assunto: ${subjectLabel}`,
      `Telefone: ${form.phone}`,
      "",
      message,
    ].join("\n");

    const link = whatsappLink(composed);
    setLastLink(link);
    setFeedback({
      type: "sent",
      text: "Tudo certo! Abrimos o WhatsApp com sua mensagem pronta — é só enviar.",
    });
    window.open(link, "_blank", "noopener,noreferrer");
  };

  const orderMessage =
    "Olá! Vim pelo site da Bella Vida e gostaria de fazer um pedido.";

  return (
    <section className="section contact" id="contato">
      <div className="contact__glow" aria-hidden="true" />

      <div className="container">
        <div className="contact__head">
          <div>
            <p className="eyebrow">Reservas &amp; contato</p>
            <SplitText
              as="h2"
              className="section-title contact__title"
              text="Sua mesa está *quase pronta*."
            />
          </div>
          <BlurText
            as="p"
            className="lede contact__lede"
            text="Reserve uma mesa, tire dúvidas ou faça seu pedido pelo WhatsApp. Durante o horário de funcionamento, respondemos em poucos minutos."
          />
        </div>

        <div className="contact__grid">
          <Reveal className="contact__info">
            <ul className="contact-list">
              <li>
                <span className="contact-list__icon" aria-hidden="true">
                  <MapPin size={19} strokeWidth={1.8} />
                </span>
                <div>
                  <h3>Onde estamos</h3>
                  <p>
                    {CONTACT.address}
                    <br />
                    {CONTACT.city}
                  </p>
                  <a href={CONTACT.mapsUrl} target="_blank" rel="noreferrer">
                    Abrir no mapa <ArrowUpRight size={14} strokeWidth={2.2} />
                  </a>
                </div>
              </li>

              <li>
                <span className="contact-list__icon" aria-hidden="true">
                  <Phone size={19} strokeWidth={1.8} />
                </span>
                <div>
                  <h3>Telefone &amp; WhatsApp</h3>
                  <p>{CONTACT.phoneDisplay}</p>
                  <a href={whatsappLink(orderMessage)} target="_blank" rel="noreferrer">
                    Chamar no WhatsApp <ArrowUpRight size={14} strokeWidth={2.2} />
                  </a>
                </div>
              </li>

              <li>
                <span className="contact-list__icon" aria-hidden="true">
                  <Clock size={19} strokeWidth={1.8} />
                </span>
                <div>
                  <h3>Horário de funcionamento</h3>
                  <p>
                    Segunda a domingo
                    <br />
                    18h às 23h
                  </p>
                  <span
                    className={`open-badge ${openStatus.open ? "is-open" : "is-closed"}`}
                  >
                    <i aria-hidden="true" />
                    {openStatus.label} · {openStatus.detail}
                  </span>
                </div>
              </li>
            </ul>

            <div className="contact__socials">
              <span>Siga a Bella Vida</span>
              <div>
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
                  href={CONTACT.socials.tiktok}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="TikTok da Bella Vida"
                >
                  <TikTokIcon size={17} />
                </a>
                <a
                  className="social-btn"
                  href={whatsappLink(orderMessage)}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp da Bella Vida"
                >
                  <WhatsAppIcon size={18} />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal className="contact__form-wrap" delay={0.12}>
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-form__head">
                <h3>Envie sua mensagem</h3>
                <p>Responderemos o mais breve possível.</p>
              </div>

              <div className="contact-form__row">
                <label className="field">
                  <span>Nome</span>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="Como podemos te chamar?"
                    value={form.name}
                    onChange={(event) => {
                      setForm((prev) => ({ ...prev, name: event.target.value }));
                      if (feedback) setFeedback(null);
                    }}
                    required
                  />
                </label>

                <label className="field">
                  <span>Telefone</span>
                  <input
                    type="tel"
                    name="phone"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="(11) 99999-9999"
                    value={form.phone}
                    onChange={(event) => {
                      setForm((prev) => ({ ...prev, phone: maskPhone(event.target.value) }));
                      if (feedback) setFeedback(null);
                    }}
                    required
                  />
                </label>
              </div>

              <div className="field">
                <span id="subject-label">Assunto</span>
                <div
                  className="subject-chips"
                  role="radiogroup"
                  aria-labelledby="subject-label"
                >
                  {SUBJECTS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={subject === item.id}
                      className={`subject-chip${subject === item.id ? " is-active" : ""}`}
                      onClick={() => setSubject(item.id)}
                    >
                      {subject === item.id && <Check size={14} strokeWidth={2.6} />}
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <label className="field">
                <span>Mensagem</span>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Conte pra gente: data, número de pessoas ou o sabor que você quer pedir…"
                  value={form.message}
                  onChange={(event) => {
                    setForm((prev) => ({ ...prev, message: event.target.value }));
                    if (feedback) setFeedback(null);
                  }}
                  required
                />
              </label>

              {feedback && (
                <p
                  className={`form-feedback form-feedback--${feedback.type === "sent" ? "ok" : "error"}`}
                  role={feedback.type === "sent" ? "status" : "alert"}
                >
                  {feedback.type === "sent" ? (
                    <CheckCircle2 size={17} strokeWidth={2} aria-hidden="true" />
                  ) : null}
                  <span>
                    {feedback.text}
                    {feedback.type === "sent" && lastLink ? (
                      <>
                        {" "}
                        Se a janela não abrir,{" "}
                        <a href={lastLink} target="_blank" rel="noreferrer">
                          toque aqui
                        </a>
                        .
                      </>
                    ) : null}
                  </span>
                </p>
              )}

              <button type="submit" className="btn btn--primary contact-form__submit">
                Enviar mensagem
                <span className="btn__arrow">
                  <Send size={16} strokeWidth={2} />
                </span>
              </button>

              <p className="contact-form__note">
                Ao enviar, abrimos o WhatsApp com sua mensagem já preenchida. Nenhum dado
                é armazenado neste site.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
